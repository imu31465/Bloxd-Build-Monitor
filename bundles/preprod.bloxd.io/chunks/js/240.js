export const id = 240;
export const ids = [240];
export const modules = {
  38717: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      GiftOpening: () => Wj
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1314),
      tF = pF(20),
      KF = pF(1692),
      zF = pF(36104),
      CF = pF(5687),
      qF = pF(1665),
      gF = pF(1550),
      iF = pF(3492),
      lF = pF(3861),
      sF = pF(3447),
      ZF = pF(1247),
      yF = pF(4655),
      JF = pF(1429);
    const RF = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function DF(FF) {
      let {
        wrap: jF,
        className: pF,
        rootRef: HF,
        bodyRef: oF,
        lidRef: WF,
        seamRef: tF
      } = FF;
      const KF = RF[jF];
      return (0, JF.jsxs)("div", {
        className: vF()("GiftBox", `GiftBoxWrap_${jF}`, pF),
        ref: HF,
        children: [(0, JF.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, JF.jsxs)("div", {
          className: "GiftBoxBody",
          ref: oF,
          children: [(0, JF.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, JF.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [KF && (0, JF.jsx)("span", {
                className: "GiftBoxPrint",
                children: KF
              }), "blocks" === jF && (0, JF.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, JF.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, JF.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, JF.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, JF.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, JF.jsxs)("div", {
              className: "GiftBoxLid",
              ref: WF,
              children: [(0, JF.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, JF.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, JF.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, JF.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, JF.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, JF.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, JF.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, JF.jsx)("div", {
            className: "GiftBoxSeam",
            ref: tF
          })]
        })]
      })
    }
    var hF = pF(5418),
      bF = pF(4501),
      OF = pF(3295);

    function YF(FF, jF) {
      const [pF] = jF.cosmeticPacks;
      return void 0 !== pF ? (0, OF.h)(pF) : jF.superDays > 0 ? FF("paymentHistory:superRankDays", {
        count: jF.superDays
      }) : jF.hyperDays > 0 ? FF("paymentHistory:hyperRankDays", {
        count: jF.hyperDays
      }) : FF("paymentHistory:premiumCurrency", {
        count: jF.premiumCurrency
      })
    }

    function XF(FF) {
      var jF, pF;
      const {
        t: HF
      } = (0, WF.C)(), oF = bF.j.find((jF => jF.id === FF.message));
      return {
        message: void 0 === oF ? null : HF(oF.key, {
          name: FF.recipientName,
          level: null !== (jF = FF.senderLevel) && void 0 !== jF ? jF : 1,
          tier: null !== (pF = FF.tierLabel) && void 0 !== pF ? pF : ""
        }),
        level: null === FF.senderLevel || "levelFlex" === (null === oF || void 0 === oF ? void 0 : oF.kind) ? null : HF("giftOpening:gifterLevel", {
          level: FF.senderLevel
        })
      }
    }

    function QF(FF) {
      let {
        gift: jF,
        shown: pF
      } = FF;
      const {
        t: HF
      } = (0, WF.C)(), {
        message: oF,
        level: tF
      } = XF(jF);
      return (0, JF.jsxs)("div", {
        className: vF()("GiftOpeningCard", {
          GiftOpeningCardShown: pF
        }),
        children: [(0, JF.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: YF(HF, jF.items)
        }), null !== oF && (0, JF.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: oF
        }), (0, JF.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [jF.senderName, null !== tF && ` \xb7 ${tF}`]
        })]
      })
    }

    function mF(FF) {
      let {
        gift: jF
      } = FF;
      const {
        message: pF,
        level: HF
      } = XF(jF);
      return (0, JF.jsxs)(JF.Fragment, {
        children: [null !== pF && (0, JF.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${pF}"`
        }), null !== HF && (0, JF.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: HF
        })]
      })
    }

    function IF(FF) {
      let {
        gift: jF,
        preview: pF,
        analyticsValue: HF,
        onReplay: oF,
        onClose: vF
      } = FF;
      const {
        t: zF
      } = (0, WF.C)(), {
        gameState: CF
      } = (0, tF.p)(["gameState"]), iF = !pF && jF.items.cosmeticPacks.length > 0 && !(0, tF.i)(CF);
      return (0, JF.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [pF && (0, JF.jsxs)(qF.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: oF,
          children: [(0, JF.jsx)(gF.e, {
            name: "rotate-right"
          }), " ", zF("giftOpening:replay")]
        }), iF && (0, JF.jsx)(qF.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, KF.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: HF
            }), (0, OF.k)(), vF()
          },
          children: zF("general:customize")
        }), (0, JF.jsx)(qF.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !iF,
          touchPressOn: "pointerup",
          onClick: vF,
          children: zF(pF ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var MF = pF(38721);
    const TF = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      LF = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      xF = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function fF(FF, jF) {
      return "sting" === FF ? TF[jF] : LF[FF]
    }

    function aF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        MF.b.play(fF(FF, jF), xF[FF]).rate(Math.pow(2, 2 * pF / 12))
      } catch (HF) {
        console.warn("[gift-opening] a sound failed to play", HF)
      }
    }
    const VF = "cubic-bezier(0.22, 1, 0.36, 1)";
    class EF {
      constructor(FF, jF) {
        this.parts = FF, this.options = jF, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(FF) {
        this.phase = FF, this.options.onPhase(FF)
      }
      at(FF, jF) {
        this.timers.push(setTimeout(jF, FF))
      }
      animate(FF, jF, pF) {
        this.animations.push(FF.animate(jF, {
          fill: "forwards",
          ...pF
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: FF,
          reducedMotion: jF
        } = this.options, pF = jF ? [{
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
        this.animate(this.parts.body, pF, {
          duration: jF ? 200 : FF.arriveMs,
          fill: "none"
        }), this.at(jF ? 200 : FF.arriveMs, (() => {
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
        }), aF("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: FF,
          tier: jF,
          fx: pF
        } = this.options;
        this.setPhase("charge");
        const HF = FF.wobbles,
          oF = FF.burstAt,
          vF = (FF.chargeMs - 80) / HF.length,
          WF = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / oF
          }];
        HF.forEach(((FF, pF) => {
          const HF = 80 + pF * vF;
          WF.push({
            transform: `rotate(${FF}deg) translateX(${.3*FF}px)`,
            offset: (HF + .3 * vF) / oF
          }), WF.push({
            transform: `rotate(${-FF}deg) translateX(${.3*-FF}px)`,
            offset: (HF + .75 * vF) / oF
          }), this.at(HF, (() => {
            aF("wobble", jF, pF)
          }))
        })), WF.push({
          transform: "rotate(0deg)",
          offset: FF.chargeMs / oF
        }), WF.push({
          transform: "scale(1.12, 0.84)",
          offset: (FF.chargeMs + 40) / oF
        }), WF.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, WF, {
          duration: oF
        });
        const tF = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        HF.forEach(((FF, jF) => {
          const pF = (jF + 1) / (HF.length + .5);
          tF.push({
            opacity: pF,
            transform: `translate(-50%, -50%) scale(${.7+.5*pF})`,
            offset: (80 + (jF + 1) * vF) / oF
          })
        })), tF.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, tF, {
          duration: oF,
          easing: "linear"
        });
        const KF = this.parts.box.querySelector(".GiftBoxCracks");
        KF && this.animate(KF, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: oF,
          easing: "steps(3, end)"
        });
        const {
          x: zF,
          y: CF
        } = this.boxCentre();
        null === pF || void 0 === pF || pF.charge(zF, CF, FF.chargeMs), this.at(oF, (() => {
          this.burst(oF)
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
          timeline: jF,
          tier: pF,
          fx: HF
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const oF = jF => Math.max(0, jF - FF),
          vF = {
            duration: 620,
            easing: VF
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], vF);
        for (const zF of this.parts.lid.querySelectorAll(":scope > *")) this.animate(zF, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], vF);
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
            easing: VF
          }), jF.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: jF.flashAlpha,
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
            easing: VF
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
            easing: VF
          }), jF.kickPx > 0) {
          const FF = jF.kickPx;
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
        aF("pop", pF), aF("sparkle", pF, 2);
        const {
          x: WF,
          y: tF,
          floorY: KF
        } = this.boxCentre();
        null === HF || void 0 === HF || HF.burst(WF, tF, jF.burstParticles, KF), this.at(oF(jF.revealAt), (() => {
          this.reveal()
        })), this.at(oF(jF.cardAt), (() => {
          this.setPhase("card")
        })), this.at(oF(jF.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: FF,
          tier: jF,
          fx: pF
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
          easing: VF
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
        }), aF("sting", jF), null === pF || void 0 === pF || pF.linger(this.boxCentre().x, FF.buttonsAt - FF.revealAt + 1500, FF.rain)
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
    const dF = {
      2: 500,
      3: 1200
    };
    const nF = {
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

    function BF(FF) {
      const jF = nF[FF];
      return {
        ...jF,
        burstAt: jF.chargeMs + jF.hitStopMs
      }
    }
    const AF = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function UF(FF, jF, pF) {
      const HF = document.createElement("canvas"),
        oF = Math.ceil(FF * jF);
      HF.width = oF, HF.height = oF;
      const vF = HF.getContext("2d");
      return vF && pF(vF, oF), {
        image: HF
      }
    }

    function eF(FF, jF) {
      return UF(16, jF, ((jF, pF) => {
        jF.fillStyle = FF, jF.fillRect(.3 * pF, 0, .4 * pF, pF)
      }))
    }

    function GF(FF, jF, pF) {
      return UF(14, pF, ((pF, HF) => {
        pF.fillStyle = jF, pF.fillRect(0, 0, HF, HF), pF.fillStyle = FF, pF.fillRect(0, 0, HF, .35 * HF)
      }))
    }

    function SF(FF, jF) {
      return UF(18, jF, ((jF, pF) => {
        jF.fillStyle = FF, jF.beginPath(), jF.moveTo(pF / 2, 0), jF.lineTo(.85 * pF, .55 * pF), jF.lineTo(pF / 2, pF), jF.lineTo(.2 * pF, .45 * pF), jF.closePath(), jF.fill(), jF.fillStyle = "rgba(255,255,255,0.55)", jF.beginPath(), jF.moveTo(pF / 2, 0), jF.lineTo(.6 * pF, .5 * pF), jF.lineTo(.2 * pF, .45 * pF), jF.closePath(), jF.fill()
      }))
    }

    function wF(FF, jF) {
      return UF(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, jF, ((jF, pF) => {
        const HF = pF / 2;
        jF.fillStyle = FF, jF.beginPath();
        for (let FF = 0; FF < 10; FF++) {
          const pF = FF % 2 === 0 ? HF : .45 * HF,
            oF = -Math.PI / 2 + FF * Math.PI / 5;
          jF.lineTo(HF + Math.cos(oF) * pF, HF + Math.sin(oF) * pF)
        }
        jF.closePath(), jF.fill()
      }))
    }

    function cF(FF, jF) {
      return UF(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, jF, ((jF, pF) => {
        const HF = jF.createRadialGradient(pF / 2, pF / 2, 0, pF / 2, pF / 2, pF / 2);
        HF.addColorStop(0, "rgba(255,255,255,1)"), HF.addColorStop(.25, FF), HF.addColorStop(1, "rgba(0,0,0,0)"), jF.fillStyle = HF, jF.fillRect(0, 0, pF, pF)
      }))
    }
    const uF = {
      classic: FF => [eF("#e63946", FF), eF("#ffffff", FF), eF("#ffd166", FF), eF("#2a9d8f", FF), wF("#ffd166", FF, 14)],
      blocks: FF => [GF("#6abe30", "#8a5a33", FF), GF("#8a5a33", "#6d4426", FF), GF("#9da3a6", "#7b8083", FF), GF("#7ff3f0", "#3fb7c0", FF)],
      gems: FF => [SF("#b673ff", FF), SF("#ff7ad9", FF), SF("#6fe0ff", FF), SF("#ffffff", FF)],
      stars: FF => [wF("#fff6b0", FF), wF("#ffffff", FF, 14), wF("#9fd0ff", FF, 12), cF("#9fd0ff", FF, 16)],
      legend: FF => [eF("#ffc83d", FF), eF("#ff5d8f", FF), eF("#5ab8ff", FF), eF("#7cf29a", FF), wF("#ffc83d", FF), wF("#fff4c2", FF, 14)],
      sweater: FF => [cF("#ffffff", FF, 18), cF("#dff3ff", FF, 12), wF("#ffffff", FF, 12)],
      festive: FF => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((jF => function(FF, jF) {
        return UF(26, jF, ((jF, pF) => {
          jF.font = `${Math.round(.8*pF)}px sans-serif`, jF.textAlign = "center", jF.textBaseline = "middle", jF.fillText(FF, pF / 2, pF / 2 + .05 * pF)
        }))
      }(jF, FF)))
    };
    const rF = {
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

    function kF(FF) {
      let [jF, pF] = FF;
      return jF + Math.random() * (pF - jF)
    }

    function PF(FF) {
      return FF[Math.floor(Math.random() * FF.length)]
    }
    class NF {
      constructor(FF, jF) {
        var pF, HF, oF;
        this.canvas = FF, this.options = jF, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.Mq = FF => {
          const jF = Math.min(FF - this.lastAt, 50);
          this.lastAt = FF, this.spawnLingering(jF), this.step(jF), this.draw();
          const pF = FF < this.embersUntil || FF < this.rainUntil;
          this.frame = this.particles.length > 0 || pF ? requestAnimationFrame(this.Mq) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = FF.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, jF.phone ? 1.5 : 2), this.sprites = (pF = jF.wrap, HF = AF[jF.tier], oF = this.scale, {
          burst: uF[pF](oF),
          spark: cF(HF, oF),
          rain: [wF("#ffc83d", oF, 16), eF("#ffc83d", oF), eF("#fff1b8", oF)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: FF,
          clientHeight: jF
        } = this.canvas;
        this.canvas.width = Math.round(FF * this.scale), this.canvas.height = Math.round(jF * this.scale)
      }
      count(FF) {
        return Math.round(this.options.phone ? FF / 2 : FF)
      }
      add(FF) {
        this.particles.push({
          motion: "fall",
          Bx: 0,
          vy: 0,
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
      charge(FF, jF, pF) {
        for (let HF = 0; HF < this.count(18 + 8 * this.options.tier); HF++) {
          const HF = Math.random() * Math.PI * 2,
            oF = kF([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: FF,
            y: jF,
            fromX: FF + Math.cos(HF) * oF,
            fromY: jF + Math.sin(HF) * oF,
            size: kF([.5, 1]),
            lifeMs: pF * kF([.55, 1]),
            additive: !0
          })
        }
      }
      burst(FF, jF, pF, HF) {
        const oF = rF[this.options.wrap];
        for (let vF = 0; vF < this.count(pF); vF++) {
          const pF = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            vF = kF(oF.speed);
          this.add({
            sprite: PF(this.sprites.burst),
            x: FF + 30 * (Math.random() - .5),
            y: jF,
            Bx: Math.cos(pF) * vF,
            vy: Math.sin(pF) * vF,
            gravity: oF.gravity,
            drag: oF.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: oF.flutter ? kF([8, 16]) : 0,
            size: kF([.7, 1.15]),
            lifeMs: kF(oF.lifeMs),
            floorY: oF.bounce ? HF : 1 / 0
          })
        }
        for (let vF = 0; vF < this.count(16 + 8 * this.options.tier); vF++) {
          const pF = Math.random() * Math.PI * 2,
            HF = kF([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: FF,
            y: jF,
            Bx: Math.cos(pF) * HF,
            vy: Math.sin(pF) * HF,
            gravity: 200,
            drag: .05,
            size: kF([.4, .9]),
            lifeMs: kF([350, 700]),
            additive: !0
          })
        }
      }
      linger(FF, jF, pF) {
        const HF = performance.now();
        this.embersX = FF, this.embersUntil = HF + jF, this.rainUntil = pF ? HF + Math.min(jF, 1800) : 0, this.wake()
      }
      spawnLingering(FF) {
        const {
          clientWidth: jF,
          clientHeight: pF
        } = this.canvas, HF = performance.now(), oF = (HF < this.embersUntil ? this.count(14) : 0) + (HF < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += oF * FF / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, HF < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: PF(this.sprites.rain),
          x: Math.random() * jF,
          y: -20,
          Bx: 60 * (Math.random() - .5),
          vy: kF([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: kF([6, 12]),
          size: kF([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(jF, 420),
          y: pF * kF([.55, .8]),
          Bx: 20 * (Math.random() - .5),
          vy: -kF([30, 70]),
          drag: .6,
          size: kF([.3, .6]),
          lifeMs: kF([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Mq), this.canvas.style.visibility = "visible")
      }
      step(FF) {
        const jF = FF / 1e3;
        let pF = 0;
        for (const HF of this.particles)
          if (HF.ageMs += FF, !(HF.ageMs >= HF.lifeMs)) {
            if ("converge" === HF.motion) {
              const FF = HF.ageMs / HF.lifeMs,
                jF = FF * FF * FF;
              HF.x = HF.fromX + (HF.toX - HF.fromX) * jF, HF.y = HF.fromY + (HF.toY - HF.fromY) * jF
            } else {
              const FF = Math.pow(1 - HF.drag, jF);
              HF.Bx *= FF, HF.vy = HF.vy * FF + HF.gravity * jF, HF.x += HF.Bx * jF, HF.y += HF.vy * jF, HF.y > HF.floorY && HF.vy > 0 && (HF.y = HF.floorY, HF.vy *= -.35, HF.Bx *= .6, HF.floorY = 1 / 0)
            }
            HF.rotation += HF.spin * jF, HF.flutter += HF.flutterSpeed * jF, this.particles[pF++] = HF
          } this.particles.length = pF
      }
      draw() {
        const FF = this.context;
        if (FF) {
          FF.setTransform(1, 0, 0, 1, 0, 0), FF.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const jF of this.particles) {
            const pF = jF.ageMs / jF.lifeMs,
              HF = "converge" === jF.motion ? .35 + .65 * pF : Math.min(1, 4 * (1 - pF)),
              oF = jF.size,
              vF = Math.cos(jF.rotation) * oF,
              WF = Math.sin(jF.rotation) * oF,
              tF = 0 === jF.flutterSpeed ? 1 : Math.cos(jF.flutter);
            FF.globalAlpha = HF, FF.globalCompositeOperation = jF.additive ? "lighter" : "source-over", FF.setTransform(vF * tF, WF * tF, -WF, vF, jF.x * this.scale, jF.y * this.scale);
            const {
              image: KF
            } = jF.sprite;
            FF.drawImage(KF, -KF.width / 2, -KF.height / 2)
          }
          FF.globalAlpha = 1, FF.globalCompositeOperation = "source-over"
        }
      }
    }
    var Fj = pF(3420),
      jj = pF(1775),
      pj = pF(1777),
      Hj = pF(3223);
    var oj = pF(4612);
    const vj = 5e3;

    function Wj(FF) {
      let {
        request: jF
      } = FF;
      const {
        t: pF
      } = (0, WF.C)(), {
        userContext: oF
      } = (0, ZF.c)(), {
        gift: RF,
        preview: OF
      } = jF, {
        isTouchScreen: YF
      } = (0, tF.p)(["isTouchScreen"]), XF = function(FF) {
        var jF;
        const pF = bF.m.find((jF => jF.id === FF));
        return null !== (jF = null === pF || void 0 === pF ? void 0 : pF.id) && void 0 !== jF ? jF : "classic"
      }(RF.wrap), TF = (LF = RF.gems) >= dF[3] ? 3 : LF >= dF[2] ? 2 : 1;
      var LF;
      const xF = `${XF}:t${TF}`,
        [aF] = (0, HF.useState)((() => function(FF, jF) {
          const [pF] = FF.cosmeticPacks;
          let HF = null;
          if ((0, Fj.h)(FF) ? HF = "rank" : void 0 === pF && FF.premiumCurrency > 0 && (HF = "gems"), void 0 === pF) return {
            cosmetics: jF,
            badge: HF
          };
          const oF = (0, jj.g)(pF),
            vF = void 0 === oF ? void 0 : pj.c[oF];
          if (void 0 !== vF) return {
            cosmetics: vF.cosmetics,
            badge: HF
          };
          const WF = {
              ...jF
            },
            tF = new Set;
          for (const KF of (0, Hj.i)(pF)) {
            const [FF, jF] = KF.split("|");
            tF.has(FF) || (tF.add(FF), WF[FF] = jF)
          }
          return {
            cosmetics: WF,
            badge: HF
          }
        }(RF.items, {
          ...oF.getPlayerCosmetics()
        }))),
        [VF, nF] = (0, HF.useState)("arrive"),
        [UF, eF] = (0, HF.useState)(0),
        [GF, SF] = (0, HF.useState)(!1),
        [wF, cF] = (0, HF.useState)(!1),
        [uF, rF] = (0, HF.useState)(!1),
        kF = (0, HF.useRef)(null),
        PF = (0, HF.useRef)(null),
        Wj = {
          box: (0, HF.useRef)(null),
          body: (0, HF.useRef)(null),
          lid: (0, HF.useRef)(null),
          seam: (0, HF.useRef)(null),
          character: (0, HF.useRef)(null),
          ring: (0, HF.useRef)(null),
          beam: (0, HF.useRef)(null),
          flash: (0, HF.useRef)(null),
          shake: (0, HF.useRef)(null),
          canvas: (0, HF.useRef)(null)
        };
      (0, yF.d)("paused"), (0, HF.useEffect)((() => {
        const FF = setTimeout((() => {
          rF(!0)
        }), vj);
        return () => {
          clearTimeout(FF)
        }
      }), []), (0, HF.useEffect)((() => {
        const FF = (0, oj.b)(),
          pF = Wj.canvas.current,
          HF = pF && !FF ? new NF(pF, {
            wrap: XF,
            tier: TF,
            phone: YF
          }) : null,
          oF = () => {
            null === HF || void 0 === HF || HF.resize()
          };
        window.addEventListener("resize", oF),
          function(FF) {
            for (const jF of ["wobble", "pop", "sparkle", "sting"]) MF.b.preload(fF(jF, FF))
          }(TF), nF("arrive");
        const vF = new EF({
          box: Wj.box.current,
          body: Wj.body.current,
          lid: Wj.lid.current,
          seam: Wj.seam.current,
          character: Wj.character.current,
          ring: Wj.ring.current,
          beam: Wj.beam.current,
          flash: Wj.flash.current,
          shake: Wj.shake.current
        }, {
          tier: TF,
          timeline: BF(TF),
          reducedMotion: FF,
          fx: HF,
          onPhase: nF,
          onOpened: () => {
            var FF;
            OF || ((0, KF.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: xF
            }), null === (FF = jF.onOpened) || void 0 === FF || FF.call(jF))
          }
        });
        return PF.current = vF, vF.arrive(), () => {
          window.removeEventListener("resize", oF), vF.dispose(), HF && (! function(FF) {
            if (FF.frameMs.length < 10) return;
            const jF = [...FF.frameMs].sort(((FF, jF) => FF - jF)),
              pF = {
                frames: jF.length,
                medianFps: Math.round(1e3 / Math.max(jF[Math.floor(jF.length / 2)], 1)),
                p95FrameMs: Math.round(jF[Math.floor(.95 * jF.length)])
              };
            window.giftOpeningFrames = pF, console.info("[gift-opening] frames", pF)
          }(HF), HF.stop())
        }
      }), [UF]);
      const tj = () => {
          (0, hF.e)(jF)
        },
        Kj = () => {
          var FF;
          OF || (0, KF.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${xF}:${VF}`
          }), null === (FF = PF.current) || void 0 === FF || FF.skip()
        },
        zj = GF || wF || uF,
        Cj = "arrive" === VF || "wait" === VF || "charge" === VF,
        qj = "charge" === VF || "reveal" === VF || "card" === VF || "wait" === VF && zj,
        gj = {
          "--gift-tier": AF[TF]
        };
      return (0, JF.jsx)(CF.b, {
        className: "GiftOpeningScreen",
        close: "done" === VF ? tj : qj ? Kj : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, JF.jsxs)("div", {
          className: vF()("GiftOpening", `GiftOpeningTier${TF}`, `GiftOpeningPhase_${VF}`, {
            GiftOpeningDrawn: GF
          }),
          style: gj,
          ref: Wj.shake,
          children: [(0, JF.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, JF.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, JF.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, JF.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Wj.beam
            }), (0, JF.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Wj.character,
              children: [(0, JF.jsx)(HF.Suspense, {
                fallback: null,
                children: (0, JF.jsx)(lF.d, {
                  ref: kF,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: Cj ? null : zF.b.store.yaw,
                  onNoWebGl: () => {
                    cF(!0)
                  },
                  onReady: () => {
                    var FF, jF;
                    null === (FF = kF.current) || void 0 === FF || FF.resetCamera(), null === (jF = kF.current) || void 0 === jF || jF.setAllCosmetics(aF.cosmetics)
                  },
                  onDrawn: () => {
                    SF(!0)
                  }
                })
              }), (wF || !Cj && !GF) && (0, JF.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, JF.jsx)(sF.d, {
                  cosmetics: aF.cosmetics
                })
              }), aF.badge && (0, JF.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === aF.badge ? (0, JF.jsx)(iF.g, {}) : (0, JF.jsx)(gF.e, {
                  name: "bolt"
                })
              })]
            }), (0, JF.jsx)(DF, {
              wrap: XF,
              className: vF()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === VF
              }),
              rootRef: Wj.box,
              bodyRef: Wj.body,
              lidRef: Wj.lid,
              seamRef: Wj.seam
            }), (0, JF.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Wj.ring
            })]
          }), (0, JF.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Wj.canvas
          }), (0, JF.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Wj.flash
          }), Cj && (0, JF.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, JF.jsx)("div", {
              className: "SmallTextBold",
              children: pF("giftOpening:sentYou", {
                name: RF.senderName
              })
            }), (0, JF.jsx)(mF, {
              gift: RF
            })]
          }), "wait" === VF && zj && (0, JF.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: pF("giftOpening:tapToOpen")
          }), (0, JF.jsx)(QF, {
            gift: RF,
            shown: "card" === VF || "done" === VF
          }), "done" !== VF && (0, JF.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": pF("giftOpening:tapToOpen"),
            onClick: () => {
              var FF;
              ("wait" !== VF || zj) && (null === (FF = PF.current) || void 0 === FF || FF.tap())
            }
          }), qj && (0, JF.jsxs)(qF.g, {
            className: "GiftOpeningSkip",
            onClick: Kj,
            children: [pF("giftOpening:skip"), " ", (0, JF.jsx)(gF.e, {
              name: "arrow-right"
            })]
          }), "done" === VF && (0, JF.jsx)(IF, {
            gift: RF,
            preview: OF,
            analyticsValue: xF,
            onReplay: () => {
              eF(UF + 1)
            },
            onClose: tj
          })]
        })
      })
    }
  },
  36108: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      f: () => oF,
      i: () => qF
    });
    var HF = pF(1777);

    function oF(FF) {
      var jF;
      return {
        ...tF.store,
        yaw: tF.store.yaw + (null !== (jF = HF.c[FF].previewYaw) && void 0 !== jF ? jF : 0)
      }
    }
    const vF = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      WF = {
        ...vF,
        radius: 33,
        target: [0, 3.9, 0]
      },
      tF = {
        player: vF,
        store: WF,
        showcase: {
          ...WF,
          target: [0, 1.9, 0]
        }
      };

    function KF(FF, jF) {
      FF instanceof Promise ? FF.then(jF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : jF(FF)
    }
    class zF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var jF;
        this.view = FF, null === (jF = this.opened) || void 0 === jF || jF.show(FF)
      }
      resize(FF, jF) {
        var pF;
        this.size = {
          width: FF,
          height: jF
        }, null === (pF = this.opened) || void 0 === pF || pF.resize(FF, jF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class CF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), KF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, jF;
        return null !== (FF = null === (jF = this.opened) || void 0 === jF ? void 0 : jF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, jF) {
        var pF;
        null === (pF = this.opened) || void 0 === pF || pF.setCosmetic(FF, jF)
      }
      setNametag(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.setNametag(FF)
      }
      playEmote(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.playEmote(FF)
      }
      setOrbit(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      async untilDrawn(FF) {
        var jF;
        await this.ready, await (null === (jF = this.opened) || void 0 === jF ? void 0 : jF.untilDrawn(FF))
      }
      resize() {
        for (var FF, jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        this.size = pF, null === (FF = this.opened) || void 0 === FF || FF.resize(...pF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const qF = new class {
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
        return new zF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new zF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new zF(this.current().openMobLineup(FF))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(FF, jF) {
        return new CF(this.current().openCharacter(FF, jF))
      }
    }
  },
  36104: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF.c,
      e: () => HF.f,
      f: () => HF.i
    });
    var HF = pF(36108);
    class oF {
      constructor(FF) {
        this.load = FF, this.loaded = null, this.loading = null
      }
      run(FF) {
        return null !== this.loaded ? FF(this.loaded) : (this.loading ??= this.load().then((FF => (this.loaded = FF, FF)), (FF => {
          throw this.loading = null, FF
        })), this.loading.then(FF))
      }
    }
    class vF {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new oF((() => Promise.all([pF.e(89), pF.e(278), pF.e(277), pF.e(302), pF.e(119), pF.e(303), pF.e(93), pF.e(90), pF.e(300), pF.e(91), pF.e(92), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(322), pF.e(274), pF.e(290), pF.e(305), pF.e(308), pF.e(95), pF.e(267), pF.e(118), pF.e(280), pF.e(219), pF.e(271), pF.e(136), pF.e(94), pF.e(186)]).then((() => pF(43693))))), this.characterScene = new oF((() => Promise.all([pF.e(89), pF.e(278), pF.e(277), pF.e(302), pF.e(119), pF.e(303), pF.e(93), pF.e(90), pF.e(300), pF.e(91), pF.e(92), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(322), pF.e(177), pF.e(274), pF.e(290), pF.e(305), pF.e(308), pF.e(95), pF.e(236), pF.e(267), pF.e(118), pF.e(280), pF.e(219), pF.e(271), pF.e(136), pF.e(94), pF.e(291), pF.e(185)]).then((() => pF(43790)))))
      }
      openMob(FF) {
        return this.mobScene.run((jF => jF.openMobPreview(FF)))
      }
      openPet(FF) {
        return this.mobScene.run((jF => jF.openPetPreview(FF)))
      }
      openMobLineup(FF) {
        return this.mobScene.run((jF => jF.openMobLineupPreview(FF)))
      }
      openCharacter(FF, jF) {
        return this.characterScene.run((pF => pF.openCharacterPreview(FF, jF)))
      }
    }
    HF.i.setDefaultHost((() => new vF))
  },
  38745: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      h: () => zF,
      i: () => WF,
      l: () => tF
    });
    var HF = pF(654),
      oF = pF(2511);

    function vF(FF) {
      return FF === (0, oF.g)().OE ? (0, oF.g)().XE : FF
    }

    function WF(FF, jF) {
      const pF = vF(jF);
      return String(pF) === String(FF.XE) ? FF.XE : pF
    }

    function tF(FF) {
      return !(0, HF.P)(FF) && vF(FF) === (0, oF.g)().XE
    }
    const KF = "gravity";

    function zF() {
      return (0, oF.g)().physics[KF][1]
    }
  },
  38721: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => XF
    });
    var HF = pF(38723),
      oF = pF(182),
      vF = pF(6131),
      WF = pF(38729),
      tF = pF(38736),
      KF = pF(38795),
      zF = pF(38745),
      CF = pF(375),
      qF = pF.n(CF),
      gF = pF(2511),
      iF = pF(38790),
      lF = pF(23),
      sF = pF(20),
      ZF = pF(38748),
      yF = pF(38753),
      JF = pF(38756),
      RF = pF(38758),
      DF = pF(38772),
      hF = pF(38781);
    const bF = new Set(["note"]);
    const OF = {
      stop: () => OF,
      fade: () => OF,
      rate: () => OF,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => OF,
      setPannerAttr: () => OF,
      setPosition: () => OF
    };
    class YF {
      constructor(FF) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new KF.h, this._howl = (0, tF.countDecodesAs)(new vF.Howl({
          src: [...(0, HF.q)(FF).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = this._howl.play(WF.e);
        FF && this._howl.loop(!0, jF);
        let pF = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), jF);
        const HF = {
          stop: () => {
            var FF;
            return null === (FF = this.liveHowl()) || void 0 === FF || FF.stop(jF), HF
          },
          fade: (FF, pF, oF) => {
            var vF;
            return null === (vF = this.liveHowl()) || void 0 === vF || vF.fade(FF, pF, oF, jF), HF
          },
          rate: FF => {
            var pF;
            return null === (pF = this.liveHowl()) || void 0 === pF || pF.rate(FF, jF), HF
          },
          stopsAtOnce: () => this._howl.playing(jF) && !this._howl._playLock,
          isAlive: () => {
            const FF = this._howl._soundById(jF);
            return !this._loadFailed && !!FF && !FF._ended
          },
          getDurationMs: () => this._howl._soundById(jF) ? 1e3 * this._howl.duration(jF) / this._howl.rate(jF) : 0,
          getVolume: () => pF * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => pF,
          setRelativeVolume: FF => {
            var oF;
            if (FF > 1) throw new Error("Volume should be <= 1");
            return pF = sF.e.get("soundOnFromAd") ? FF : 0, null === (oF = this.liveHowl()) || void 0 === oF || oF.volume(Math.min(1, pF * this._volumeMultiplier.getTotalMultipliedVal()), jF), HF
          },
          setPannerAttr: FF => {
            let {
              coneInnerAngle: pF,
              coneOuterAngle: oF = 360,
              coneOuterGain: vF,
              distanceModel: WF,
              maxDistance: tF,
              panningModel: KF,
              refDistance: zF,
              rolloffFactor: CF
            } = FF;
            return this._setPannerAttr({
              id: jF,
              coneInnerAngle: pF,
              coneOuterAngle: oF,
              coneOuterGain: vF,
              distanceModel: WF,
              maxDistance: tF,
              panningModel: KF,
              refDistance: zF,
              rolloffFactor: CF
            }), HF
          },
          setPosition: FF => {
            var pF;
            return null === (pF = this.liveHowl()) || void 0 === pF || pF.pos(FF[2], FF[1], FF[0], jF), HF
          }
        };
        return HF
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, WF.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(FF) {
        this._volumeMultiplier.setMultiplierType("globalVolume", FF), this._howl.volume(FF)
      }
      _setPannerAttr(FF) {
        let {
          id: jF,
          coneInnerAngle: pF = 360,
          coneOuterAngle: HF = 360,
          coneOuterGain: oF = 0,
          distanceModel: vF = "inverse",
          maxDistance: WF = 1e3,
          panningModel: tF = "HRTF",
          refDistance: KF = iF.i,
          rolloffFactor: zF = 1
        } = FF;
        const CF = this.liveHowl();
        if (null === CF) return;
        CF.pannerAttr({
          coneOuterAngle: HF
        }, jF);
        const qF = {
          coneInnerAngle: pF,
          coneOuterAngle: HF,
          coneOuterGain: oF,
          distanceModel: vF,
          maxDistance: WF,
          panningModel: tF,
          refDistance: KF,
          rolloffFactor: zF
        };
        CF.pannerAttr(qF, jF)
      }
    }
    const XF = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ZF.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, lF.l.subscribe("appManagerUpdated|soundVolume", (FF => {
          const jF = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const pF of jF) pF.setGlobalVolume(FF)
        }))
      }
      play(FF, jF) {
        var pF;
        let vF, WF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (pF = (0, gF.g)()) || void 0 === pF ? void 0 : pF.XE,
          tF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iF.e,
          KF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : iF.i,
          CF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var lF;
        (0, gF.g)() ? vF = !!Array.isArray(WF) || (0, zF.d)(WF) !== (null === (lF = (0, gF.g)()) || void 0 === lF ? void 0 : lF.XE): vF = !1;
        const sF = (0, HF.i)(FF),
          yF = this.loadSound(vF ? this.spatialSounds : this.stereoSounds, FF);
        if (!vF) {
          const FF = yF.play(CF);
          return FF.setRelativeVolume(jF), FF
        }
        const JF = (0, gF.g)(),
          RF = Array.isArray(WF) ? WF : JF.HO.LJ(WF),
          DF = JF.HO.LJ(JF.XE);
        if (!RF || qF().sqrDist(RF, DF) > tF * tF) return OF;
        let YF;
        if (!CF) {
          if (!this.spatialVoices.admit({
              group: bF.has(sF) ? null : (0, ZF.g)(FF),
              loudness: (0, ZF.e)(jF, qF().gt(RF, DF), KF),
              startMs: performance.now(),
              getDurationMs: () => {
                var FF, jF;
                return null !== (FF = null === (jF = YF) || void 0 === jF ? void 0 : jF.getDurationMs()) && void 0 !== FF ? FF : 0
              },
              isAlive: () => {
                var FF, jF;
                return null !== (FF = null === (jF = YF) || void 0 === jF ? void 0 : jF.isAlive()) && void 0 !== FF && FF
              },
              canStop: () => {
                var FF, jF;
                return null !== (FF = null === (jF = YF) || void 0 === jF ? void 0 : jF.stopsAtOnce()) && void 0 !== FF && FF
              },
              stop: () => {
                var FF;
                null === (FF = YF) || void 0 === FF || FF.stop()
              }
            })) return OF
        }
        return YF = yF.play(CF), YF.setRelativeVolume(jF), YF.setPannerAttr({
          refDistance: KF
        }), YF.setPosition([RF[0], RF[1] + oF.i.Jy * oF.i.playerEyeToHeightRatio, RF[2]]), !CF && (0, hF.i)() && (0, hF.g)(sF, FF, RF[0] - DF[0], RF[2] - DF[2]), YF
      }
      preload(FF) {
        const jF = (0, HF.m)(FF) ? [FF] : (0, HF.s)(FF);
        if (0 === jF.length) throw new Error(`Invalid sound name ${FF} (no sound has it or starts with it)`);
        for (const pF of jF) this.loadSound(this.stereoSounds, pF)
      }
      preloadAtIdle(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RF.e;
        const pF = FF.filter((FF => !this.idlePreloads.has(FF)));
        for (const oF of pF) this.idlePreloads.add(oF);
        const HF = this.idlePreloadGeneration;
        (0, JF.c)(pF, {
          ...jF,
          xF: () => HF !== this.idlePreloadGeneration,
          fetchFile: FF => {
            this.idlePreloads.delete(FF);
            try {
              return this.preload(FF), Promise.resolve()
            } catch (jF) {
              return Promise.reject(jF)
            }
          }
        })
      }
      loadSound(FF, jF) {
        const pF = FF[jF];
        if (pF) return pF;
        const oF = this.makeSound(FF, jF);
        for (const WF of null !== (vF = (0, HF.n)(jF)) && void 0 !== vF ? vF : []) {
          var vF;
          FF[WF] || this.makeSound(FF, WF)
        }
        return oF
      }
      makeSound(FF, jF) {
        (0, RF.h)(jF);
        const pF = new YF(jF);
        return pF.setGlobalVolume(sF.e.get("soundVolume")), FF[jF] = pF, pF
      }
      freeSoundsAfterGame() {
        (0, DF.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const FF of [this.stereoSounds, this.spatialSounds])
          for (const [jF, pF] of Object.entries(FF)) !yF.c.has((0, HF.i)(jF)) && pF.loaded() && (pF.unloadOnceIdle(), delete FF[jF])
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);