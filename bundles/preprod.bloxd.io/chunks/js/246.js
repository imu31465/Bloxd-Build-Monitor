export const id = 246;
export const ids = [246];
export const modules = {
  39334: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      GiftOpening: () => uc
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1393),
      iF = IF(26),
      bF = IF(1745),
      oF = IF(36535),
      rF = IF(5858),
      GF = IF(1714),
      kF = IF(1625),
      QF = IF(3722),
      YF = IF(4084),
      zF = IF(3675),
      BF = IF(1316),
      JF = IF(4954),
      SF = IF(1490);
    const VF = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function tF(FF) {
      let {
        wrap: cF,
        className: IF,
        rootRef: KF,
        bodyRef: sF,
        lidRef: uF,
        seamRef: iF
      } = FF;
      const bF = VF[cF];
      return (0, SF.jsxs)("div", {
        className: AF()("GiftBox", `GiftBoxWrap_${cF}`, IF),
        ref: KF,
        children: [(0, SF.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, SF.jsxs)("div", {
          className: "GiftBoxBody",
          ref: sF,
          children: [(0, SF.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, SF.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [bF && (0, SF.jsx)("span", {
                className: "GiftBoxPrint",
                children: bF
              }), "blocks" === cF && (0, SF.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, SF.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, SF.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, SF.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, SF.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, SF.jsxs)("div", {
              className: "GiftBoxLid",
              ref: uF,
              children: [(0, SF.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, SF.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, SF.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, SF.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, SF.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, SF.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, SF.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, SF.jsx)("div", {
            className: "GiftBoxSeam",
            ref: iF
          })]
        })]
      })
    }
    var RF = IF(5603),
      pF = IF(4813),
      fF = IF(3506);

    function MF(FF, cF) {
      const [IF] = cF.cosmeticPacks;
      return void 0 !== IF ? (0, fF.h)(IF) : cF.superDays > 0 ? FF("paymentHistory:superRankDays", {
        count: cF.superDays
      }) : cF.hyperDays > 0 ? FF("paymentHistory:hyperRankDays", {
        count: cF.hyperDays
      }) : FF("paymentHistory:premiumCurrency", {
        count: cF.premiumCurrency
      })
    }

    function eF(FF) {
      var cF, IF;
      const {
        t: KF
      } = (0, uF.F)(), sF = pF.k.find((cF => cF.id === FF.message));
      return {
        message: void 0 === sF ? null : KF(sF.key, {
          name: FF.recipientName,
          level: null !== (cF = FF.senderLevel) && void 0 !== cF ? cF : 1,
          tier: null !== (IF = FF.tierLabel) && void 0 !== IF ? IF : ""
        }),
        level: null === FF.senderLevel || "levelFlex" === (null === sF || void 0 === sF ? void 0 : sF.kind) ? null : KF("giftOpening:gifterLevel", {
          level: FF.senderLevel
        })
      }
    }

    function DF(FF) {
      let {
        gift: cF,
        shown: IF
      } = FF;
      const {
        t: KF
      } = (0, uF.F)(), {
        message: sF,
        level: iF
      } = eF(cF);
      return (0, SF.jsxs)("div", {
        className: AF()("GiftOpeningCard", {
          GiftOpeningCardShown: IF
        }),
        children: [(0, SF.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: MF(KF, cF.items)
        }), null !== sF && (0, SF.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: sF
        }), (0, SF.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [cF.senderName, null !== iF && ` \xb7 ${iF}`]
        })]
      })
    }

    function LF(FF) {
      let {
        gift: cF
      } = FF;
      const {
        message: IF,
        level: KF
      } = eF(cF);
      return (0, SF.jsxs)(SF.Fragment, {
        children: [null !== IF && (0, SF.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${IF}"`
        }), null !== KF && (0, SF.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: KF
        })]
      })
    }

    function CF(FF) {
      let {
        gift: cF,
        preview: IF,
        analyticsValue: KF,
        onReplay: sF,
        onClose: AF
      } = FF;
      const {
        t: oF
      } = (0, uF.F)(), {
        gameState: rF
      } = (0, iF.n)(["gameState"]), QF = !IF && cF.items.cosmeticPacks.length > 0 && !(0, iF.d)(rF);
      return (0, SF.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [IF && (0, SF.jsxs)(GF.e, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: sF,
          children: [(0, SF.jsx)(kF.b, {
            name: "rotate-right"
          }), " ", oF("giftOpening:replay")]
        }), QF && (0, SF.jsx)(GF.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, bF.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: KF
            }), (0, fF.k)(), AF()
          },
          children: oF("general:customize")
        }), (0, SF.jsx)(GF.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !QF,
          touchPressOn: "pointerup",
          onClick: AF,
          children: oF(IF ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var xF = IF(39339);
    const aF = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      qF = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      PF = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function TF(FF, cF) {
      return "sting" === FF ? aF[cF] : qF[FF]
    }

    function dF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        xF.c.play(TF(FF, cF), PF[FF]).rate(Math.pow(2, 2 * IF / 12))
      } catch (KF) {
        console.warn("[gift-opening] a sound failed to play", KF)
      }
    }
    const XF = "cubic-bezier(0.22, 1, 0.36, 1)";
    class yF {
      constructor(FF, cF) {
        this.parts = FF, this.options = cF, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(FF) {
        this.phase = FF, this.options.onPhase(FF)
      }
      at(FF, cF) {
        this.timers.push(setTimeout(cF, FF))
      }
      animate(FF, cF, IF) {
        this.animations.push(FF.animate(cF, {
          fill: "forwards",
          ...IF
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: FF,
          reducedMotion: cF
        } = this.options, IF = cF ? [{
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
        this.animate(this.parts.body, IF, {
          duration: cF ? 200 : FF.arriveMs,
          fill: "none"
        }), this.at(cF ? 200 : FF.arriveMs, (() => {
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
        }), dF("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: FF,
          tier: cF,
          fx: IF
        } = this.options;
        this.setPhase("charge");
        const KF = FF.wobbles,
          sF = FF.burstAt,
          AF = (FF.chargeMs - 80) / KF.length,
          uF = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / sF
          }];
        KF.forEach(((FF, IF) => {
          const KF = 80 + IF * AF;
          uF.push({
            transform: `rotate(${FF}deg) translateX(${.3*FF}px)`,
            offset: (KF + .3 * AF) / sF
          }), uF.push({
            transform: `rotate(${-FF}deg) translateX(${.3*-FF}px)`,
            offset: (KF + .75 * AF) / sF
          }), this.at(KF, (() => {
            dF("wobble", cF, IF)
          }))
        })), uF.push({
          transform: "rotate(0deg)",
          offset: FF.chargeMs / sF
        }), uF.push({
          transform: "scale(1.12, 0.84)",
          offset: (FF.chargeMs + 40) / sF
        }), uF.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, uF, {
          duration: sF
        });
        const iF = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        KF.forEach(((FF, cF) => {
          const IF = (cF + 1) / (KF.length + .5);
          iF.push({
            opacity: IF,
            transform: `translate(-50%, -50%) scale(${.7+.5*IF})`,
            offset: (80 + (cF + 1) * AF) / sF
          })
        })), iF.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, iF, {
          duration: sF,
          easing: "linear"
        });
        const bF = this.parts.box.querySelector(".GiftBoxCracks");
        bF && this.animate(bF, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: sF,
          easing: "steps(3, end)"
        });
        const {
          x: oF,
          y: rF
        } = this.boxCentre();
        null === IF || void 0 === IF || IF.charge(oF, rF, FF.chargeMs), this.at(sF, (() => {
          this.burst(sF)
        }))
      }
      boxCentre() {
        const FF = this.parts.box.getBoundingClientRect();
        return {
          x: FF.left + FF.width / 2,
          y: FF.top + .45 * FF.height,
          floorY: FF.bottom
        }
      }
      burst(FF) {
        const {
          timeline: cF,
          tier: IF,
          fx: KF
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const sF = cF => Math.max(0, cF - FF),
          AF = {
            duration: 620,
            easing: XF
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], AF);
        for (const oF of this.parts.lid.querySelectorAll(":scope > *")) this.animate(oF, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], AF);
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
            easing: XF
          }), cF.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: cF.flashAlpha,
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
            easing: XF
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
            easing: XF
          }), cF.kickPx > 0) {
          const FF = cF.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${FF}px, ${-FF}px)`
          }, {
            transform: `translate(${.7*-FF}px, ${.5*FF}px)`
          }, {
            transform: `translate(${.4*FF}px, ${.3*FF}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        dF("pop", IF), dF("sparkle", IF, 2);
        const {
          x: uF,
          y: iF,
          floorY: bF
        } = this.boxCentre();
        null === KF || void 0 === KF || KF.burst(uF, iF, cF.burstParticles, bF), this.at(sF(cF.revealAt), (() => {
          this.reveal()
        })), this.at(sF(cF.cardAt), (() => {
          this.setPhase("card")
        })), this.at(sF(cF.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: FF,
          tier: cF,
          fx: IF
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
          easing: XF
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
        }), dF("sting", cF), null === IF || void 0 === IF || IF.linger(this.boxCentre().x, FF.buttonsAt - FF.revealAt + 1500, FF.rain)
      }
      skip() {
        var FF;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (FF = this.options.fx) || void 0 === FF || FF.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const FF of this.animations) FF.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const FF of this.timers) clearTimeout(FF);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const lF = {
      2: 500,
      3: 1200
    };
    const HF = {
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

    function OF(FF) {
      const cF = HF[FF];
      return {
        ...cF,
        burstAt: cF.chargeMs + cF.hitStopMs
      }
    }
    const UF = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function hF(FF, cF, IF) {
      const KF = document.createElement("canvas"),
        sF = Math.ceil(FF * cF);
      KF.width = sF, KF.height = sF;
      const AF = KF.getContext("2d");
      return AF && IF(AF, sF), {
        image: KF
      }
    }

    function mF(FF, cF) {
      return hF(16, cF, ((cF, IF) => {
        cF.fillStyle = FF, cF.fillRect(.3 * IF, 0, .4 * IF, IF)
      }))
    }

    function nF(FF, cF, IF) {
      return hF(14, IF, ((IF, KF) => {
        IF.fillStyle = cF, IF.fillRect(0, 0, KF, KF), IF.fillStyle = FF, IF.fillRect(0, 0, KF, .35 * KF)
      }))
    }

    function ZF(FF, cF) {
      return hF(18, cF, ((cF, IF) => {
        cF.fillStyle = FF, cF.beginPath(), cF.moveTo(IF / 2, 0), cF.lineTo(.85 * IF, .55 * IF), cF.lineTo(IF / 2, IF), cF.lineTo(.2 * IF, .45 * IF), cF.closePath(), cF.fill(), cF.fillStyle = "rgba(255,255,255,0.55)", cF.beginPath(), cF.moveTo(IF / 2, 0), cF.lineTo(.6 * IF, .5 * IF), cF.lineTo(.2 * IF, .45 * IF), cF.closePath(), cF.fill()
      }))
    }

    function jF(FF, cF) {
      return hF(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, cF, ((cF, IF) => {
        const KF = IF / 2;
        cF.fillStyle = FF, cF.beginPath();
        for (let FF = 0; FF < 10; FF++) {
          const IF = FF % 2 === 0 ? KF : .45 * KF,
            sF = -Math.PI / 2 + FF * Math.PI / 5;
          cF.lineTo(KF + Math.cos(sF) * IF, KF + Math.sin(sF) * IF)
        }
        cF.closePath(), cF.fill()
      }))
    }

    function NF(FF, cF) {
      return hF(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, cF, ((cF, IF) => {
        const KF = cF.createRadialGradient(IF / 2, IF / 2, 0, IF / 2, IF / 2, IF / 2);
        KF.addColorStop(0, "rgba(255,255,255,1)"), KF.addColorStop(.25, FF), KF.addColorStop(1, "rgba(0,0,0,0)"), cF.fillStyle = KF, cF.fillRect(0, 0, IF, IF)
      }))
    }
    const wF = {
      classic: FF => [mF("#e63946", FF), mF("#ffffff", FF), mF("#ffd166", FF), mF("#2a9d8f", FF), jF("#ffd166", FF, 14)],
      blocks: FF => [nF("#6abe30", "#8a5a33", FF), nF("#8a5a33", "#6d4426", FF), nF("#9da3a6", "#7b8083", FF), nF("#7ff3f0", "#3fb7c0", FF)],
      gems: FF => [ZF("#b673ff", FF), ZF("#ff7ad9", FF), ZF("#6fe0ff", FF), ZF("#ffffff", FF)],
      stars: FF => [jF("#fff6b0", FF), jF("#ffffff", FF, 14), jF("#9fd0ff", FF, 12), NF("#9fd0ff", FF, 16)],
      legend: FF => [mF("#ffc83d", FF), mF("#ff5d8f", FF), mF("#5ab8ff", FF), mF("#7cf29a", FF), jF("#ffc83d", FF), jF("#fff4c2", FF, 14)],
      sweater: FF => [NF("#ffffff", FF, 18), NF("#dff3ff", FF, 12), jF("#ffffff", FF, 12)],
      festive: FF => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((cF => function(FF, cF) {
        return hF(26, cF, ((cF, IF) => {
          cF.font = `${Math.round(.8*IF)}px sans-serif`, cF.textAlign = "center", cF.textBaseline = "middle", cF.fillText(FF, IF / 2, IF / 2 + .05 * IF)
        }))
      }(cF, FF)))
    };
    const EF = {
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

    function gF(FF) {
      let [cF, IF] = FF;
      return cF + Math.random() * (IF - cF)
    }

    function WF(FF) {
      return FF[Math.floor(Math.random() * FF.length)]
    }
    class vF {
      constructor(FF, cF) {
        var IF, KF, sF;
        this.canvas = FF, this.options = cF, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.mG = FF => {
          const cF = Math.min(FF - this.lastAt, 50);
          this.lastAt = FF, this.spawnLingering(cF), this.step(cF), this.draw();
          const IF = FF < this.embersUntil || FF < this.rainUntil;
          this.frame = this.particles.length > 0 || IF ? requestAnimationFrame(this.mG) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = FF.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, cF.phone ? 1.5 : 2), this.sprites = (IF = cF.wrap, KF = UF[cF.tier], sF = this.scale, {
          burst: wF[IF](sF),
          spark: NF(KF, sF),
          rain: [jF("#ffc83d", sF, 16), mF("#ffc83d", sF), mF("#fff1b8", sF)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: FF,
          clientHeight: cF
        } = this.canvas;
        this.canvas.width = Math.round(FF * this.scale), this.canvas.height = Math.round(cF * this.scale)
      }
      count(FF) {
        return Math.round(this.options.phone ? FF / 2 : FF)
      }
      add(FF) {
        this.particles.push({
          motion: "fall",
          rU: 0,
          KU: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: FF.x,
          fromY: FF.y,
          toX: FF.x,
          toY: FF.y,
          floorY: 1 / 0,
          additive: !1,
          ...FF,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(FF, cF, IF) {
        for (let KF = 0; KF < this.count(18 + 8 * this.options.tier); KF++) {
          const KF = Math.random() * Math.PI * 2,
            sF = gF([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: FF,
            y: cF,
            fromX: FF + Math.cos(KF) * sF,
            fromY: cF + Math.sin(KF) * sF,
            size: gF([.5, 1]),
            lifeMs: IF * gF([.55, 1]),
            additive: !0
          })
        }
      }
      burst(FF, cF, IF, KF) {
        const sF = EF[this.options.wrap];
        for (let AF = 0; AF < this.count(IF); AF++) {
          const IF = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            AF = gF(sF.speed);
          this.add({
            sprite: WF(this.sprites.burst),
            x: FF + 30 * (Math.random() - .5),
            y: cF,
            rU: Math.cos(IF) * AF,
            KU: Math.sin(IF) * AF,
            gravity: sF.gravity,
            drag: sF.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: sF.flutter ? gF([8, 16]) : 0,
            size: gF([.7, 1.15]),
            lifeMs: gF(sF.lifeMs),
            floorY: sF.bounce ? KF : 1 / 0
          })
        }
        for (let AF = 0; AF < this.count(16 + 8 * this.options.tier); AF++) {
          const IF = Math.random() * Math.PI * 2,
            KF = gF([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: FF,
            y: cF,
            rU: Math.cos(IF) * KF,
            KU: Math.sin(IF) * KF,
            gravity: 200,
            drag: .05,
            size: gF([.4, .9]),
            lifeMs: gF([350, 700]),
            additive: !0
          })
        }
      }
      linger(FF, cF, IF) {
        const KF = performance.now();
        this.embersX = FF, this.embersUntil = KF + cF, this.rainUntil = IF ? KF + Math.min(cF, 1800) : 0, this.wake()
      }
      spawnLingering(FF) {
        const {
          clientWidth: cF,
          clientHeight: IF
        } = this.canvas, KF = performance.now(), sF = (KF < this.embersUntil ? this.count(14) : 0) + (KF < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += sF * FF / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, KF < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: WF(this.sprites.rain),
          x: Math.random() * cF,
          y: -20,
          rU: 60 * (Math.random() - .5),
          KU: gF([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: gF([6, 12]),
          size: gF([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(cF, 420),
          y: IF * gF([.55, .8]),
          rU: 20 * (Math.random() - .5),
          KU: -gF([30, 70]),
          drag: .6,
          size: gF([.3, .6]),
          lifeMs: gF([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var FF;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (FF = this.context) || void 0 === FF || FF.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.mG), this.canvas.style.visibility = "visible")
      }
      step(FF) {
        const cF = FF / 1e3;
        let IF = 0;
        for (const KF of this.particles)
          if (KF.ageMs += FF, !(KF.ageMs >= KF.lifeMs)) {
            if ("converge" === KF.motion) {
              const FF = KF.ageMs / KF.lifeMs,
                cF = FF * FF * FF;
              KF.x = KF.fromX + (KF.toX - KF.fromX) * cF, KF.y = KF.fromY + (KF.toY - KF.fromY) * cF
            } else {
              const FF = Math.pow(1 - KF.drag, cF);
              KF.rU *= FF, KF.KU = KF.KU * FF + KF.gravity * cF, KF.x += KF.rU * cF, KF.y += KF.KU * cF, KF.y > KF.floorY && KF.KU > 0 && (KF.y = KF.floorY, KF.KU *= -.35, KF.rU *= .6, KF.floorY = 1 / 0)
            }
            KF.rotation += KF.spin * cF, KF.flutter += KF.flutterSpeed * cF, this.particles[IF++] = KF
          } this.particles.length = IF
      }
      draw() {
        const FF = this.context;
        if (FF) {
          FF.setTransform(1, 0, 0, 1, 0, 0), FF.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const cF of this.particles) {
            const IF = cF.ageMs / cF.lifeMs,
              KF = "converge" === cF.motion ? .35 + .65 * IF : Math.min(1, 4 * (1 - IF)),
              sF = cF.size,
              AF = Math.cos(cF.rotation) * sF,
              uF = Math.sin(cF.rotation) * sF,
              iF = 0 === cF.flutterSpeed ? 1 : Math.cos(cF.flutter);
            FF.globalAlpha = KF, FF.globalCompositeOperation = cF.additive ? "lighter" : "source-over", FF.setTransform(AF * iF, uF * iF, -uF, AF, cF.x * this.scale, cF.y * this.scale);
            const {
              image: bF
            } = cF.sprite;
            FF.drawImage(bF, -bF.width / 2, -bF.height / 2)
          }
          FF.globalAlpha = 1, FF.globalCompositeOperation = "source-over"
        }
      }
    }
    var Fc = IF(3639),
      cc = IF(1821),
      Ic = IF(1826),
      Kc = IF(3440);
    var sc = IF(4913);
    const Ac = 5e3;

    function uc(FF) {
      let {
        request: cF
      } = FF;
      const {
        t: IF
      } = (0, uF.F)(), {
        userContext: sF
      } = (0, BF.e)(), {
        gift: VF,
        preview: fF
      } = cF, {
        isTouchScreen: MF
      } = (0, iF.n)(["isTouchScreen"]), eF = function(FF) {
        var cF;
        const IF = pF.l.find((cF => cF.id === FF));
        return null !== (cF = null === IF || void 0 === IF ? void 0 : IF.id) && void 0 !== cF ? cF : "classic"
      }(VF.wrap), aF = (qF = VF.gems) >= lF[3] ? 3 : qF >= lF[2] ? 2 : 1;
      var qF;
      const PF = `${eF}:t${aF}`,
        [dF] = (0, KF.useState)((() => function(FF, cF) {
          const [IF] = FF.cosmeticPacks;
          let KF = null;
          if ((0, Fc.f)(FF) ? KF = "rank" : void 0 === IF && FF.premiumCurrency > 0 && (KF = "gems"), void 0 === IF) return {
            cosmetics: cF,
            badge: KF
          };
          const sF = (0, cc.f)(IF),
            AF = void 0 === sF ? void 0 : Ic.c[sF];
          if (void 0 !== AF) return {
            cosmetics: AF.cosmetics,
            badge: KF
          };
          const uF = {
              ...cF
            },
            iF = new Set;
          for (const bF of (0, Kc.j)(IF)) {
            const [FF, cF] = bF.split("|");
            iF.has(FF) || (iF.add(FF), uF[FF] = cF)
          }
          return {
            cosmetics: uF,
            badge: KF
          }
        }(VF.items, {
          ...sF.getPlayerCosmetics()
        }))),
        [XF, HF] = (0, KF.useState)("arrive"),
        [hF, mF] = (0, KF.useState)(0),
        [nF, ZF] = (0, KF.useState)(!1),
        [jF, NF] = (0, KF.useState)(!1),
        [wF, EF] = (0, KF.useState)(!1),
        gF = (0, KF.useRef)(null),
        WF = (0, KF.useRef)(null),
        uc = {
          box: (0, KF.useRef)(null),
          body: (0, KF.useRef)(null),
          lid: (0, KF.useRef)(null),
          seam: (0, KF.useRef)(null),
          character: (0, KF.useRef)(null),
          ring: (0, KF.useRef)(null),
          beam: (0, KF.useRef)(null),
          flash: (0, KF.useRef)(null),
          shake: (0, KF.useRef)(null),
          canvas: (0, KF.useRef)(null)
        };
      (0, JF.h)("paused"), (0, KF.useEffect)((() => {
        const FF = setTimeout((() => {
          EF(!0)
        }), Ac);
        return () => {
          clearTimeout(FF)
        }
      }), []), (0, KF.useEffect)((() => {
        const FF = (0, sc.b)(),
          IF = uc.canvas.current,
          KF = IF && !FF ? new vF(IF, {
            wrap: eF,
            tier: aF,
            phone: MF
          }) : null,
          sF = () => {
            null === KF || void 0 === KF || KF.resize()
          };
        window.addEventListener("resize", sF),
          function(FF) {
            for (const cF of ["wobble", "pop", "sparkle", "sting"]) xF.c.preload(TF(cF, FF))
          }(aF), HF("arrive");
        const AF = new yF({
          box: uc.box.current,
          body: uc.body.current,
          lid: uc.lid.current,
          seam: uc.seam.current,
          character: uc.character.current,
          ring: uc.ring.current,
          beam: uc.beam.current,
          flash: uc.flash.current,
          shake: uc.shake.current
        }, {
          tier: aF,
          timeline: OF(aF),
          reducedMotion: FF,
          fx: KF,
          onPhase: HF,
          onOpened: () => {
            var FF;
            fF || ((0, bF.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: PF
            }), null === (FF = cF.onOpened) || void 0 === FF || FF.call(cF))
          }
        });
        return WF.current = AF, AF.arrive(), () => {
          window.removeEventListener("resize", sF), AF.dispose(), KF && (! function(FF) {
            if (FF.frameMs.length < 10) return;
            const cF = [...FF.frameMs].sort(((FF, cF) => FF - cF)),
              IF = {
                frames: cF.length,
                medianFps: Math.round(1e3 / Math.max(cF[Math.floor(cF.length / 2)], 1)),
                p95FrameMs: Math.round(cF[Math.floor(.95 * cF.length)])
              };
            window.giftOpeningFrames = IF, console.info("[gift-opening] frames", IF)
          }(KF), KF.stop())
        }
      }), [hF]);
      const ic = () => {
          (0, RF.d)(cF)
        },
        bc = () => {
          var FF;
          fF || (0, bF.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${PF}:${XF}`
          }), null === (FF = WF.current) || void 0 === FF || FF.skip()
        },
        oc = nF || jF || wF,
        rc = "arrive" === XF || "wait" === XF || "charge" === XF,
        Gc = "charge" === XF || "reveal" === XF || "card" === XF || "wait" === XF && oc,
        kc = {
          "--gift-tier": UF[aF]
        };
      return (0, SF.jsx)(rF.c, {
        className: "GiftOpeningScreen",
        close: "done" === XF ? ic : Gc ? bc : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, SF.jsxs)("div", {
          className: AF()("GiftOpening", `GiftOpeningTier${aF}`, `GiftOpeningPhase_${XF}`, {
            GiftOpeningDrawn: nF
          }),
          style: kc,
          ref: uc.shake,
          children: [(0, SF.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, SF.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, SF.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, SF.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: uc.beam
            }), (0, SF.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: uc.character,
              children: [(0, SF.jsx)(KF.Suspense, {
                fallback: null,
                children: (0, SF.jsx)(YF.c, {
                  ref: gF,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: rc ? null : oF.e.store.yaw,
                  onNoWebGl: () => {
                    NF(!0)
                  },
                  onReady: () => {
                    var FF, cF;
                    null === (FF = gF.current) || void 0 === FF || FF.resetCamera(), null === (cF = gF.current) || void 0 === cF || cF.setAllCosmetics(dF.cosmetics)
                  },
                  onDrawn: () => {
                    ZF(!0)
                  }
                })
              }), (jF || !rc && !nF) && (0, SF.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, SF.jsx)(zF.b, {
                  cosmetics: dF.cosmetics
                })
              }), dF.badge && (0, SF.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === dF.badge ? (0, SF.jsx)(QF.h, {}) : (0, SF.jsx)(kF.b, {
                  name: "bolt"
                })
              })]
            }), (0, SF.jsx)(tF, {
              wrap: eF,
              className: AF()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === XF
              }),
              rootRef: uc.box,
              bodyRef: uc.body,
              lidRef: uc.lid,
              seamRef: uc.seam
            }), (0, SF.jsx)("div", {
              className: "GiftOpeningRing",
              ref: uc.ring
            })]
          }), (0, SF.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: uc.canvas
          }), (0, SF.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: uc.flash
          }), rc && (0, SF.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, SF.jsx)("div", {
              className: "SmallTextBold",
              children: IF("giftOpening:sentYou", {
                name: VF.senderName
              })
            }), (0, SF.jsx)(LF, {
              gift: VF
            })]
          }), "wait" === XF && oc && (0, SF.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: IF("giftOpening:tapToOpen")
          }), (0, SF.jsx)(DF, {
            gift: VF,
            shown: "card" === XF || "done" === XF
          }), "done" !== XF && (0, SF.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": IF("giftOpening:tapToOpen"),
            onClick: () => {
              var FF;
              ("wait" !== XF || oc) && (null === (FF = WF.current) || void 0 === FF || FF.tap())
            }
          }), Gc && (0, SF.jsxs)(GF.h, {
            className: "GiftOpeningSkip",
            onClick: bc,
            children: [IF("giftOpening:skip"), " ", (0, SF.jsx)(kF.b, {
              name: "arrow-right"
            })]
          }), "done" === XF && (0, SF.jsx)(CF, {
            gift: VF,
            preview: fF,
            analyticsValue: PF,
            onReplay: () => {
              mF(hF + 1)
            },
            onClose: ic
          })]
        })
      })
    }
  },
  36544: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    const KF = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      sF = {
        ...KF,
        radius: 33,
        target: [0, 3.9, 0]
      },
      AF = {
        player: KF,
        store: sF,
        showcase: {
          ...sF,
          target: [0, 1.9, 0]
        }
      }
  },
  36538: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF.d,
      g: () => AF,
      j: () => oF
    });
    var KF = IF(1826),
      sF = IF(36544);

    function AF(FF) {
      var cF;
      return {
        ...sF.d.store,
        yaw: sF.d.store.yaw + (null !== (cF = KF.c[FF].previewYaw) && void 0 !== cF ? cF : 0)
      }
    }

    function uF(FF, cF) {
      FF instanceof Promise ? FF.then(cF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : cF(FF)
    }
    class iF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var cF;
        this.view = FF, null === (cF = this.opened) || void 0 === cF || cF.show(FF)
      }
      resize(FF, cF) {
        var IF;
        this.size = {
          width: FF,
          height: cF
        }, null === (IF = this.opened) || void 0 === IF || IF.resize(FF, cF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class bF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), uF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, cF;
        return null !== (FF = null === (cF = this.opened) || void 0 === cF ? void 0 : cF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, cF) {
        var IF;
        null === (IF = this.opened) || void 0 === IF || IF.setCosmetic(FF, cF)
      }
      setNametag(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.setNametag(FF)
      }
      playEmote(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.playEmote(FF)
      }
      setOrbit(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      async untilDrawn(FF) {
        var cF;
        await this.ready, await (null === (cF = this.opened) || void 0 === cF ? void 0 : cF.untilDrawn(FF))
      }
      resize() {
        for (var FF, cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        this.size = IF, null === (FF = this.opened) || void 0 === FF || FF.resize(...IF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const oF = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(FF) {
        this.host = FF
      }
      setDefaultHost(FF) {
        this.makeDefault = FF
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(FF) {
        return new iF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new iF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new iF(this.current().openMobLineup(FF))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(FF, cF) {
        return new bF(this.current().openCharacter(FF, cF))
      }
    }
  },
  36535: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF.e,
      f: () => KF.g,
      i: () => KF.j
    });
    var KF = IF(36538);
    class sF {
      constructor(FF) {
        this.load = FF, this.loaded = null, this.loading = null
      }
      run(FF) {
        return null !== this.loaded ? FF(this.loaded) : (this.loading ??= this.load().then((FF => (this.loaded = FF, FF)), (FF => {
          throw this.loading = null, FF
        })), this.loading.then(FF))
      }
    }
    class AF {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new sF((() => Promise.all([IF.e(92), IF.e(291), IF.e(290), IF.e(315), IF.e(123), IF.e(316), IF.e(96), IF.e(93), IF.e(97), IF.e(313), IF.e(94), IF.e(95), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(340), IF.e(287), IF.e(303), IF.e(318), IF.e(321), IF.e(99), IF.e(280), IF.e(122), IF.e(293), IF.e(224), IF.e(140), IF.e(98), IF.e(186)]).then((() => IF(44450))))), this.characterScene = new sF((() => Promise.all([IF.e(92), IF.e(291), IF.e(290), IF.e(315), IF.e(123), IF.e(316), IF.e(96), IF.e(93), IF.e(97), IF.e(313), IF.e(94), IF.e(95), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(340), IF.e(176), IF.e(287), IF.e(303), IF.e(318), IF.e(321), IF.e(99), IF.e(242), IF.e(280), IF.e(122), IF.e(293), IF.e(224), IF.e(140), IF.e(269), IF.e(98), IF.e(304), IF.e(184)]).then((() => IF(44559)))))
      }
      openMob(FF) {
        return this.mobScene.run((cF => cF.openMobPreview(FF)))
      }
      openPet(FF) {
        return this.mobScene.run((cF => cF.openPetPreview(FF)))
      }
      openMobLineup(FF) {
        return this.mobScene.run((cF => cF.openMobLineupPreview(FF)))
      }
      openCharacter(FF, cF) {
        return this.characterScene.run((IF => IF.openCharacterPreview(FF, cF)))
      }
    }
    KF.j.setDefaultHost((() => new AF))
  },
  39357: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      e: () => oF,
      g: () => uF,
      h: () => iF
    });
    var KF = IF(741),
      sF = IF(2707);

    function AF(FF) {
      return FF === (0, sF.h)().yN ? (0, sF.h)().lN : FF
    }

    function uF(FF, cF) {
      const IF = AF(cF);
      return String(IF) === String(FF.lN) ? FF.lN : IF
    }

    function iF(FF) {
      return !(0, KF.y)(FF) && AF(FF) === (0, sF.h)().lN
    }
    const bF = "gravity";

    function oF() {
      return (0, sF.h)().physics[bF][1]
    }
  },
  39339: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => DF
    });
    var KF = IF(39344),
      sF = IF(879),
      AF = IF(6568),
      uF = IF(39346),
      iF = IF(39350),
      bF = IF(39411),
      oF = IF(39357),
      rF = IF(462),
      GF = IF.n(rF),
      kF = IF(2707),
      QF = IF(39404),
      YF = IF(34),
      zF = IF(26),
      BF = IF(39359),
      JF = IF(39364),
      SF = IF(39370),
      VF = IF(39378),
      tF = IF(39386),
      RF = IF(39391),
      pF = IF(39399);
    const fF = new Set(["note"]);
    const MF = {
      stop: () => MF,
      fade: () => MF,
      rate: () => MF,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => MF,
      setPannerAttr: () => MF,
      setPosition: () => MF,
      setMuffle: () => MF
    };
    class eF {
      constructor(FF) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new bF.g, this._howl = (0, iF.countDecodesAs)(new AF.Howl({
          src: [...(0, KF.t)(FF).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = this._howl.play(uF.d);
        FF && this._howl.loop(!0, cF);
        let IF = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), cF);
        const KF = {
          stop: () => {
            var FF;
            return null === (FF = this.liveHowl()) || void 0 === FF || FF.stop(cF), KF
          },
          fade: (FF, IF, sF) => {
            var AF;
            return null === (AF = this.liveHowl()) || void 0 === AF || AF.fade(FF, IF, sF, cF), KF
          },
          rate: FF => {
            var IF;
            return null === (IF = this.liveHowl()) || void 0 === IF || IF.rate(FF, cF), KF
          },
          stopsAtOnce: () => this._howl.playing(cF) && !this._howl._playLock,
          isAlive: () => {
            const FF = this._howl._soundById(cF);
            return !this._loadFailed && !!FF && !FF._ended
          },
          getDurationMs: () => this._howl._soundById(cF) ? 1e3 * this._howl.duration(cF) / this._howl.rate(cF) : 0,
          getVolume: () => IF * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => IF,
          setRelativeVolume: FF => {
            var sF;
            if (FF > 1) throw new Error("Volume should be <= 1");
            return IF = zF.c.get("soundOnFromAd") ? FF : 0, null === (sF = this.liveHowl()) || void 0 === sF || sF.volume(Math.min(1, IF * this._volumeMultiplier.getTotalMultipliedVal()), cF), KF
          },
          setPannerAttr: FF => {
            let {
              coneInnerAngle: IF,
              coneOuterAngle: sF = 360,
              coneOuterGain: AF,
              distanceModel: uF,
              maxDistance: iF,
              panningModel: bF,
              refDistance: oF,
              rolloffFactor: rF
            } = FF;
            return this._setPannerAttr({
              id: cF,
              coneInnerAngle: IF,
              coneOuterAngle: sF,
              coneOuterGain: AF,
              distanceModel: uF,
              maxDistance: iF,
              panningModel: bF,
              refDistance: oF,
              rolloffFactor: rF
            }), KF
          },
          setPosition: FF => {
            var IF;
            return null === (IF = this.liveHowl()) || void 0 === IF || IF.pos(FF[2], FF[1], FF[0], cF), KF
          },
          setMuffle: FF => {
            const IF = this.liveHowl();
            return IF && (0, pF.e)(IF, cF, FF), KF
          }
        };
        return KF
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, uF.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(FF) {
        this._volumeMultiplier.setMultiplierType("globalVolume", FF), this._howl.volume(FF)
      }
      _setPannerAttr(FF) {
        let {
          id: cF,
          coneInnerAngle: IF = 360,
          coneOuterAngle: KF = 360,
          coneOuterGain: sF = 0,
          distanceModel: AF = "inverse",
          maxDistance: uF = 1e3,
          panningModel: iF = "HRTF",
          refDistance: bF = QF.h,
          rolloffFactor: oF = 1
        } = FF;
        const rF = this.liveHowl();
        if (null === rF) return;
        rF.pannerAttr({
          coneOuterAngle: KF
        }, cF);
        const GF = {
          coneInnerAngle: IF,
          coneOuterAngle: KF,
          coneOuterGain: sF,
          distanceModel: AF,
          maxDistance: uF,
          panningModel: iF,
          refDistance: bF,
          rolloffFactor: oF
        };
        rF.pannerAttr(GF, cF)
      }
    }
    const DF = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new BF.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, YF.k.subscribe("appManagerUpdated|soundVolume", (FF => {
          const cF = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const IF of cF) IF.setGlobalVolume(FF)
        }))
      }
      play(FF, cF) {
        var IF;
        let AF, uF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (IF = (0, kF.h)()) || void 0 === IF ? void 0 : IF.lN,
          iF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QF.f,
          bF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : QF.h,
          rF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var YF;
        (0, kF.h)() ? AF = !!Array.isArray(uF) || (0, oF.b)(uF) !== (null === (YF = (0, kF.h)()) || void 0 === YF ? void 0 : YF.lN): AF = !1;
        const zF = (0, KF.l)(FF),
          JF = this.loadSound(AF ? this.spatialSounds : this.stereoSounds, FF);
        if (!AF) {
          const FF = JF.play(rF);
          return FF.setRelativeVolume(cF), FF
        }
        const SF = (0, kF.h)(),
          VF = Array.isArray(uF) ? uF : SF.dD.VV(uF),
          tF = SF.dD.VV(SF.lN);
        if (!VF || GF().sqrDist(VF, tF) > iF * iF) return MF;
        let pF;
        if (!rF) {
          if (!this.spatialVoices.admit({
              group: fF.has(zF) ? null : (0, BF.g)(FF),
              loudness: (0, BF.d)(cF, GF().wr(VF, tF), bF),
              startMs: performance.now(),
              getDurationMs: () => {
                var FF, cF;
                return null !== (FF = null === (cF = pF) || void 0 === cF ? void 0 : cF.getDurationMs()) && void 0 !== FF ? FF : 0
              },
              isAlive: () => {
                var FF, cF;
                return null !== (FF = null === (cF = pF) || void 0 === cF ? void 0 : cF.isAlive()) && void 0 !== FF && FF
              },
              canStop: () => {
                var FF, cF;
                return null !== (FF = null === (cF = pF) || void 0 === cF ? void 0 : cF.stopsAtOnce()) && void 0 !== FF && FF
              },
              stop: () => {
                var FF;
                null === (FF = pF) || void 0 === FF || FF.stop()
              }
            })) return MF
        }
        return pF = JF.play(rF), pF.setRelativeVolume(cF), pF.setPannerAttr({
          refDistance: bF
        }), pF.setPosition([VF[0], VF[1] + sF.g.MJ * sF.g.playerEyeToHeightRatio, VF[2]]), !rF && (0, RF.g)() && (0, RF.e)(zF, FF, VF[0] - tF[0], VF[2] - tF[2]), pF
      }
      preload(FF) {
        const cF = (0, KF.o)(FF) ? [FF] : (0, KF.w)(FF);
        if (0 === cF.length) throw new Error(`Invalid sound name ${FF} (no sound has it or starts with it)`);
        for (const IF of cF) this.loadSound(this.stereoSounds, IF)
      }
      preloadAtIdle(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF.c;
        const IF = FF.filter((FF => !this.idlePreloads.has(FF)));
        for (const sF of IF) this.idlePreloads.add(sF);
        const KF = this.idlePreloadGeneration;
        (0, SF.c)(IF, {
          ...cF,
          NF: () => KF !== this.idlePreloadGeneration,
          fetchFile: FF => {
            this.idlePreloads.delete(FF);
            try {
              return this.preload(FF), Promise.resolve()
            } catch (cF) {
              return Promise.reject(cF)
            }
          }
        })
      }
      loadSound(FF, cF) {
        const IF = FF[cF];
        if (IF) return IF;
        const sF = this.makeSound(FF, cF);
        for (const uF of null !== (AF = (0, KF.p)(cF)) && void 0 !== AF ? AF : []) {
          var AF;
          FF[uF] || this.makeSound(FF, uF)
        }
        return sF
      }
      makeSound(FF, cF) {
        (0, VF.d)(cF);
        const IF = new eF(cF);
        return IF.setGlobalVolume(zF.c.get("soundVolume")), FF[cF] = IF, IF
      }
      freeSoundsAfterGame() {
        (0, tF.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const FF of [this.stereoSounds, this.spatialSounds])
          for (const [cF, IF] of Object.entries(FF)) !JF.d.has((0, KF.l)(cF)) && IF.loaded() && (IF.unloadOnceIdle(), delete FF[cF])
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);