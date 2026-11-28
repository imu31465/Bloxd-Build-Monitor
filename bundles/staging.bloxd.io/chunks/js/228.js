export const id = 228;
export const ids = [228];
export const modules = {
  37876: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      GiftOpening: () => nZ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(1201),
      PJ = cJ(16),
      xJ = cJ(1572),
      FJ = cJ(35509),
      iJ = cJ(5337),
      hJ = cJ(1536),
      SJ = cJ(1409),
      RJ = cJ(3425),
      CJ = cJ(3788),
      tJ = cJ(3380),
      gJ = cJ(1138),
      pJ = cJ(4444),
      qJ = cJ(1317);
    const jJ = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function IJ(JJ) {
      let {
        wrap: ZJ,
        className: cJ,
        rootRef: eJ,
        bodyRef: sJ,
        lidRef: WJ,
        seamRef: PJ
      } = JJ;
      const xJ = jJ[ZJ];
      return (0, qJ.jsxs)("div", {
        className: nJ()("GiftBox", `GiftBoxWrap_${ZJ}`, cJ),
        ref: eJ,
        children: [(0, qJ.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, qJ.jsxs)("div", {
          className: "GiftBoxBody",
          ref: sJ,
          children: [(0, qJ.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, qJ.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [xJ && (0, qJ.jsx)("span", {
                className: "GiftBoxPrint",
                children: xJ
              }), "blocks" === ZJ && (0, qJ.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, qJ.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, qJ.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, qJ.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, qJ.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, qJ.jsxs)("div", {
              className: "GiftBoxLid",
              ref: WJ,
              children: [(0, qJ.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, qJ.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, qJ.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, qJ.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, qJ.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, qJ.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, qJ.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, qJ.jsx)("div", {
            className: "GiftBoxSeam",
            ref: PJ
          })]
        })]
      })
    }
    var wJ = cJ(5101),
      LJ = cJ(4351),
      AJ = cJ(3099);

    function bJ(JJ, ZJ) {
      const [cJ] = ZJ.cosmeticPacks;
      return void 0 !== cJ ? (0, AJ.h)(cJ) : ZJ.superDays > 0 ? JJ("paymentHistory:superRankDays", {
        count: ZJ.superDays
      }) : ZJ.hyperDays > 0 ? JJ("paymentHistory:hyperRankDays", {
        count: ZJ.hyperDays
      }) : JJ("paymentHistory:premiumCurrency", {
        count: ZJ.premiumCurrency
      })
    }

    function EJ(JJ) {
      var ZJ, cJ;
      const {
        t: eJ
      } = (0, WJ.y)(), sJ = LJ.l.find((ZJ => ZJ.id === JJ.message));
      return {
        message: void 0 === sJ ? null : eJ(sJ.key, {
          name: JJ.recipientName,
          level: null !== (ZJ = JJ.senderLevel) && void 0 !== ZJ ? ZJ : 1,
          tier: null !== (cJ = JJ.tierLabel) && void 0 !== cJ ? cJ : ""
        }),
        level: null === JJ.senderLevel || "levelFlex" === (null === sJ || void 0 === sJ ? void 0 : sJ.kind) ? null : eJ("giftOpening:gifterLevel", {
          level: JJ.senderLevel
        })
      }
    }

    function HJ(JJ) {
      let {
        gift: ZJ,
        shown: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)(), {
        message: sJ,
        level: PJ
      } = EJ(ZJ);
      return (0, qJ.jsxs)("div", {
        className: nJ()("GiftOpeningCard", {
          GiftOpeningCardShown: cJ
        }),
        children: [(0, qJ.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: bJ(eJ, ZJ.items)
        }), null !== sJ && (0, qJ.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: sJ
        }), (0, qJ.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [ZJ.senderName, null !== PJ && ` \xb7 ${PJ}`]
        })]
      })
    }

    function aJ(JJ) {
      let {
        gift: ZJ
      } = JJ;
      const {
        message: cJ,
        level: eJ
      } = EJ(ZJ);
      return (0, qJ.jsxs)(qJ.Fragment, {
        children: [null !== cJ && (0, qJ.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${cJ}"`
        }), null !== eJ && (0, qJ.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: eJ
        })]
      })
    }

    function vJ(JJ) {
      let {
        gift: ZJ,
        preview: cJ,
        analyticsValue: eJ,
        onReplay: sJ,
        onClose: nJ
      } = JJ;
      const {
        t: FJ
      } = (0, WJ.y)(), {
        gameState: iJ
      } = (0, PJ.n)(["gameState"]), RJ = !cJ && ZJ.items.cosmeticPacks.length > 0 && !(0, PJ.f)(iJ);
      return (0, qJ.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [cJ && (0, qJ.jsxs)(hJ.e, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: sJ,
          children: [(0, qJ.jsx)(SJ.e, {
            name: "rotate-right"
          }), " ", FJ("giftOpening:replay")]
        }), RJ && (0, qJ.jsx)(hJ.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, xJ.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: eJ
            }), (0, AJ.l)(), nJ()
          },
          children: FJ("general:customize")
        }), (0, qJ.jsx)(hJ.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !RJ,
          touchPressOn: "pointerup",
          onClick: nJ,
          children: FJ(cJ ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var zJ = cJ(37883);
    const QJ = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      VJ = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      GJ = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function kJ(JJ, ZJ) {
      return "sting" === JJ ? QJ[ZJ] : VJ[JJ]
    }

    function dJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        zJ.c.play(kJ(JJ, ZJ), GJ[JJ]).rate(Math.pow(2, 2 * cJ / 12))
      } catch (eJ) {
        console.warn("[gift-opening] a sound failed to play", eJ)
      }
    }
    const MJ = "cubic-bezier(0.22, 1, 0.36, 1)";
    class YJ {
      constructor(JJ, ZJ) {
        this.parts = JJ, this.options = ZJ, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(JJ) {
        this.phase = JJ, this.options.onPhase(JJ)
      }
      at(JJ, ZJ) {
        this.timers.push(setTimeout(ZJ, JJ))
      }
      animate(JJ, ZJ, cJ) {
        this.animations.push(JJ.animate(ZJ, {
          fill: "forwards",
          ...cJ
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: JJ,
          reducedMotion: ZJ
        } = this.options, cJ = ZJ ? [{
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
        this.animate(this.parts.body, cJ, {
          duration: ZJ ? 200 : JJ.arriveMs,
          fill: "none"
        }), this.at(ZJ ? 200 : JJ.arriveMs, (() => {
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
        }), dJ("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: JJ,
          tier: ZJ,
          fx: cJ
        } = this.options;
        this.setPhase("charge");
        const eJ = JJ.wobbles,
          sJ = JJ.burstAt,
          nJ = (JJ.chargeMs - 80) / eJ.length,
          WJ = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / sJ
          }];
        eJ.forEach(((JJ, cJ) => {
          const eJ = 80 + cJ * nJ;
          WJ.push({
            transform: `rotate(${JJ}deg) translateX(${.3*JJ}px)`,
            offset: (eJ + .3 * nJ) / sJ
          }), WJ.push({
            transform: `rotate(${-JJ}deg) translateX(${.3*-JJ}px)`,
            offset: (eJ + .75 * nJ) / sJ
          }), this.at(eJ, (() => {
            dJ("wobble", ZJ, cJ)
          }))
        })), WJ.push({
          transform: "rotate(0deg)",
          offset: JJ.chargeMs / sJ
        }), WJ.push({
          transform: "scale(1.12, 0.84)",
          offset: (JJ.chargeMs + 40) / sJ
        }), WJ.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, WJ, {
          duration: sJ
        });
        const PJ = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        eJ.forEach(((JJ, ZJ) => {
          const cJ = (ZJ + 1) / (eJ.length + .5);
          PJ.push({
            opacity: cJ,
            transform: `translate(-50%, -50%) scale(${.7+.5*cJ})`,
            offset: (80 + (ZJ + 1) * nJ) / sJ
          })
        })), PJ.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, PJ, {
          duration: sJ,
          easing: "linear"
        });
        const xJ = this.parts.box.querySelector(".GiftBoxCracks");
        xJ && this.animate(xJ, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: sJ,
          easing: "steps(3, end)"
        });
        const {
          x: FJ,
          y: iJ
        } = this.boxCentre();
        null === cJ || void 0 === cJ || cJ.charge(FJ, iJ, JJ.chargeMs), this.at(sJ, (() => {
          this.burst(sJ)
        }))
      }
      boxCentre() {
        const JJ = this.parts.box.getBoundingClientRect();
        return {
          x: JJ.left + JJ.width / 2,
          y: JJ.top + .45 * JJ.height,
          floorY: JJ.bottom
        }
      }
      burst(JJ) {
        const {
          timeline: ZJ,
          tier: cJ,
          fx: eJ
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const sJ = ZJ => Math.max(0, ZJ - JJ),
          nJ = {
            duration: 620,
            easing: MJ
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], nJ);
        for (const FJ of this.parts.lid.querySelectorAll(":scope > *")) this.animate(FJ, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], nJ);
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
            easing: MJ
          }), ZJ.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: ZJ.flashAlpha,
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
            easing: MJ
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
            easing: MJ
          }), ZJ.kickPx > 0) {
          const JJ = ZJ.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${JJ}px, ${-JJ}px)`
          }, {
            transform: `translate(${.7*-JJ}px, ${.5*JJ}px)`
          }, {
            transform: `translate(${.4*JJ}px, ${.3*JJ}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        dJ("pop", cJ), dJ("sparkle", cJ, 2);
        const {
          x: WJ,
          y: PJ,
          floorY: xJ
        } = this.boxCentre();
        null === eJ || void 0 === eJ || eJ.burst(WJ, PJ, ZJ.burstParticles, xJ), this.at(sJ(ZJ.revealAt), (() => {
          this.reveal()
        })), this.at(sJ(ZJ.cardAt), (() => {
          this.setPhase("card")
        })), this.at(sJ(ZJ.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: JJ,
          tier: ZJ,
          fx: cJ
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
          easing: MJ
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
        }), dJ("sting", ZJ), null === cJ || void 0 === cJ || cJ.linger(this.boxCentre().x, JJ.buttonsAt - JJ.revealAt + 1500, JJ.rain)
      }
      skip() {
        var JJ;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (JJ = this.options.fx) || void 0 === JJ || JJ.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const JJ of this.animations) JJ.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const JJ of this.timers) clearTimeout(JJ);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const uJ = {
      2: 500,
      3: 1200
    };
    const OJ = {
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

    function KJ(JJ) {
      const ZJ = OJ[JJ];
      return {
        ...ZJ,
        burstAt: ZJ.chargeMs + ZJ.hitStopMs
      }
    }
    const lJ = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function NJ(JJ, ZJ, cJ) {
      const eJ = document.createElement("canvas"),
        sJ = Math.ceil(JJ * ZJ);
      eJ.width = sJ, eJ.height = sJ;
      const nJ = eJ.getContext("2d");
      return nJ && cJ(nJ, sJ), {
        image: eJ
      }
    }

    function yJ(JJ, ZJ) {
      return NJ(16, ZJ, ((ZJ, cJ) => {
        ZJ.fillStyle = JJ, ZJ.fillRect(.3 * cJ, 0, .4 * cJ, cJ)
      }))
    }

    function DJ(JJ, ZJ, cJ) {
      return NJ(14, cJ, ((cJ, eJ) => {
        cJ.fillStyle = ZJ, cJ.fillRect(0, 0, eJ, eJ), cJ.fillStyle = JJ, cJ.fillRect(0, 0, eJ, .35 * eJ)
      }))
    }

    function BJ(JJ, ZJ) {
      return NJ(18, ZJ, ((ZJ, cJ) => {
        ZJ.fillStyle = JJ, ZJ.beginPath(), ZJ.moveTo(cJ / 2, 0), ZJ.lineTo(.85 * cJ, .55 * cJ), ZJ.lineTo(cJ / 2, cJ), ZJ.lineTo(.2 * cJ, .45 * cJ), ZJ.closePath(), ZJ.fill(), ZJ.fillStyle = "rgba(255,255,255,0.55)", ZJ.beginPath(), ZJ.moveTo(cJ / 2, 0), ZJ.lineTo(.6 * cJ, .5 * cJ), ZJ.lineTo(.2 * cJ, .45 * cJ), ZJ.closePath(), ZJ.fill()
      }))
    }

    function rJ(JJ, ZJ) {
      return NJ(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, ZJ, ((ZJ, cJ) => {
        const eJ = cJ / 2;
        ZJ.fillStyle = JJ, ZJ.beginPath();
        for (let JJ = 0; JJ < 10; JJ++) {
          const cJ = JJ % 2 === 0 ? eJ : .45 * eJ,
            sJ = -Math.PI / 2 + JJ * Math.PI / 5;
          ZJ.lineTo(eJ + Math.cos(sJ) * cJ, eJ + Math.sin(sJ) * cJ)
        }
        ZJ.closePath(), ZJ.fill()
      }))
    }

    function mJ(JJ, ZJ) {
      return NJ(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, ZJ, ((ZJ, cJ) => {
        const eJ = ZJ.createRadialGradient(cJ / 2, cJ / 2, 0, cJ / 2, cJ / 2, cJ / 2);
        eJ.addColorStop(0, "rgba(255,255,255,1)"), eJ.addColorStop(.25, JJ), eJ.addColorStop(1, "rgba(0,0,0,0)"), ZJ.fillStyle = eJ, ZJ.fillRect(0, 0, cJ, cJ)
      }))
    }
    const fJ = {
      classic: JJ => [yJ("#e63946", JJ), yJ("#ffffff", JJ), yJ("#ffd166", JJ), yJ("#2a9d8f", JJ), rJ("#ffd166", JJ, 14)],
      blocks: JJ => [DJ("#6abe30", "#8a5a33", JJ), DJ("#8a5a33", "#6d4426", JJ), DJ("#9da3a6", "#7b8083", JJ), DJ("#7ff3f0", "#3fb7c0", JJ)],
      gems: JJ => [BJ("#b673ff", JJ), BJ("#ff7ad9", JJ), BJ("#6fe0ff", JJ), BJ("#ffffff", JJ)],
      stars: JJ => [rJ("#fff6b0", JJ), rJ("#ffffff", JJ, 14), rJ("#9fd0ff", JJ, 12), mJ("#9fd0ff", JJ, 16)],
      legend: JJ => [yJ("#ffc83d", JJ), yJ("#ff5d8f", JJ), yJ("#5ab8ff", JJ), yJ("#7cf29a", JJ), rJ("#ffc83d", JJ), rJ("#fff4c2", JJ, 14)],
      sweater: JJ => [mJ("#ffffff", JJ, 18), mJ("#dff3ff", JJ, 12), rJ("#ffffff", JJ, 12)],
      festive: JJ => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((ZJ => function(JJ, ZJ) {
        return NJ(26, ZJ, ((ZJ, cJ) => {
          ZJ.font = `${Math.round(.8*cJ)}px sans-serif`, ZJ.textAlign = "center", ZJ.textBaseline = "middle", ZJ.fillText(JJ, cJ / 2, cJ / 2 + .05 * cJ)
        }))
      }(ZJ, JJ)))
    };
    const XJ = {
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

    function UJ(JJ) {
      let [ZJ, cJ] = JJ;
      return ZJ + Math.random() * (cJ - ZJ)
    }

    function TJ(JJ) {
      return JJ[Math.floor(Math.random() * JJ.length)]
    }
    class oJ {
      constructor(JJ, ZJ) {
        var cJ, eJ, sJ;
        this.canvas = JJ, this.options = ZJ, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.rh = JJ => {
          const ZJ = Math.min(JJ - this.lastAt, 50);
          this.lastAt = JJ, this.spawnLingering(ZJ), this.step(ZJ), this.draw();
          const cJ = JJ < this.embersUntil || JJ < this.rainUntil;
          this.frame = this.particles.length > 0 || cJ ? requestAnimationFrame(this.rh) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = JJ.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, ZJ.phone ? 1.5 : 2), this.sprites = (cJ = ZJ.wrap, eJ = lJ[ZJ.tier], sJ = this.scale, {
          burst: fJ[cJ](sJ),
          spark: mJ(eJ, sJ),
          rain: [rJ("#ffc83d", sJ, 16), yJ("#ffc83d", sJ), yJ("#fff1b8", sJ)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: JJ,
          clientHeight: ZJ
        } = this.canvas;
        this.canvas.width = Math.round(JJ * this.scale), this.canvas.height = Math.round(ZJ * this.scale)
      }
      count(JJ) {
        return Math.round(this.options.phone ? JJ / 2 : JJ)
      }
      add(JJ) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          hG: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: JJ.x,
          fromY: JJ.y,
          toX: JJ.x,
          toY: JJ.y,
          floorY: 1 / 0,
          additive: !1,
          ...JJ,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(JJ, ZJ, cJ) {
        for (let eJ = 0; eJ < this.count(18 + 8 * this.options.tier); eJ++) {
          const eJ = Math.random() * Math.PI * 2,
            sJ = UJ([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: JJ,
            y: ZJ,
            fromX: JJ + Math.cos(eJ) * sJ,
            fromY: ZJ + Math.sin(eJ) * sJ,
            size: UJ([.5, 1]),
            lifeMs: cJ * UJ([.55, 1]),
            additive: !0
          })
        }
      }
      burst(JJ, ZJ, cJ, eJ) {
        const sJ = XJ[this.options.wrap];
        for (let nJ = 0; nJ < this.count(cJ); nJ++) {
          const cJ = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            nJ = UJ(sJ.speed);
          this.add({
            sprite: TJ(this.sprites.burst),
            x: JJ + 30 * (Math.random() - .5),
            y: ZJ,
            vx: Math.cos(cJ) * nJ,
            hG: Math.sin(cJ) * nJ,
            gravity: sJ.gravity,
            drag: sJ.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: sJ.flutter ? UJ([8, 16]) : 0,
            size: UJ([.7, 1.15]),
            lifeMs: UJ(sJ.lifeMs),
            floorY: sJ.bounce ? eJ : 1 / 0
          })
        }
        for (let nJ = 0; nJ < this.count(16 + 8 * this.options.tier); nJ++) {
          const cJ = Math.random() * Math.PI * 2,
            eJ = UJ([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: JJ,
            y: ZJ,
            vx: Math.cos(cJ) * eJ,
            hG: Math.sin(cJ) * eJ,
            gravity: 200,
            drag: .05,
            size: UJ([.4, .9]),
            lifeMs: UJ([350, 700]),
            additive: !0
          })
        }
      }
      linger(JJ, ZJ, cJ) {
        const eJ = performance.now();
        this.embersX = JJ, this.embersUntil = eJ + ZJ, this.rainUntil = cJ ? eJ + Math.min(ZJ, 1800) : 0, this.wake()
      }
      spawnLingering(JJ) {
        const {
          clientWidth: ZJ,
          clientHeight: cJ
        } = this.canvas, eJ = performance.now(), sJ = (eJ < this.embersUntil ? this.count(14) : 0) + (eJ < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += sJ * JJ / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, eJ < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: TJ(this.sprites.rain),
          x: Math.random() * ZJ,
          y: -20,
          vx: 60 * (Math.random() - .5),
          hG: UJ([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: UJ([6, 12]),
          size: UJ([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(ZJ, 420),
          y: cJ * UJ([.55, .8]),
          vx: 20 * (Math.random() - .5),
          hG: -UJ([30, 70]),
          drag: .6,
          size: UJ([.3, .6]),
          lifeMs: UJ([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var JJ;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (JJ = this.context) || void 0 === JJ || JJ.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.rh), this.canvas.style.visibility = "visible")
      }
      step(JJ) {
        const ZJ = JJ / 1e3;
        let cJ = 0;
        for (const eJ of this.particles)
          if (eJ.ageMs += JJ, !(eJ.ageMs >= eJ.lifeMs)) {
            if ("converge" === eJ.motion) {
              const JJ = eJ.ageMs / eJ.lifeMs,
                ZJ = JJ * JJ * JJ;
              eJ.x = eJ.fromX + (eJ.toX - eJ.fromX) * ZJ, eJ.y = eJ.fromY + (eJ.toY - eJ.fromY) * ZJ
            } else {
              const JJ = Math.pow(1 - eJ.drag, ZJ);
              eJ.vx *= JJ, eJ.hG = eJ.hG * JJ + eJ.gravity * ZJ, eJ.x += eJ.vx * ZJ, eJ.y += eJ.hG * ZJ, eJ.y > eJ.floorY && eJ.hG > 0 && (eJ.y = eJ.floorY, eJ.hG *= -.35, eJ.vx *= .6, eJ.floorY = 1 / 0)
            }
            eJ.rotation += eJ.spin * ZJ, eJ.flutter += eJ.flutterSpeed * ZJ, this.particles[cJ++] = eJ
          } this.particles.length = cJ
      }
      draw() {
        const JJ = this.context;
        if (JJ) {
          JJ.setTransform(1, 0, 0, 1, 0, 0), JJ.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const ZJ of this.particles) {
            const cJ = ZJ.ageMs / ZJ.lifeMs,
              eJ = "converge" === ZJ.motion ? .35 + .65 * cJ : Math.min(1, 4 * (1 - cJ)),
              sJ = ZJ.size,
              nJ = Math.cos(ZJ.rotation) * sJ,
              WJ = Math.sin(ZJ.rotation) * sJ,
              PJ = 0 === ZJ.flutterSpeed ? 1 : Math.cos(ZJ.flutter);
            JJ.globalAlpha = eJ, JJ.globalCompositeOperation = ZJ.additive ? "lighter" : "source-over", JJ.setTransform(nJ * PJ, WJ * PJ, -WJ, nJ, ZJ.x * this.scale, ZJ.y * this.scale);
            const {
              image: xJ
            } = ZJ.sprite;
            JJ.drawImage(xJ, -xJ.width / 2, -xJ.height / 2)
          }
          JJ.globalAlpha = 1, JJ.globalCompositeOperation = "source-over"
        }
      }
    }
    var JZ = cJ(3350),
      ZZ = cJ(1656),
      cZ = cJ(1660),
      eZ = cJ(3311);
    const sZ = 5e3;

    function nZ(JJ) {
      let {
        request: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, WJ.y)(), {
        userContext: sJ
      } = (0, gJ.b)(), {
        gift: jJ,
        preview: AJ
      } = ZJ, {
        isTouchScreen: bJ
      } = (0, PJ.n)(["isTouchScreen"]), EJ = function(JJ) {
        var ZJ;
        const cJ = LJ.m.find((ZJ => ZJ.id === JJ));
        return null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.id) && void 0 !== ZJ ? ZJ : "classic"
      }(jJ.wrap), QJ = (VJ = jJ.gems) >= uJ[3] ? 3 : VJ >= uJ[2] ? 2 : 1;
      var VJ;
      const GJ = `${EJ}:t${QJ}`,
        [dJ] = (0, eJ.useState)((() => function(JJ, ZJ) {
          const [cJ] = JJ.cosmeticPacks;
          let eJ = null;
          if ((0, JZ.i)(JJ) ? eJ = "rank" : void 0 === cJ && JJ.premiumCurrency > 0 && (eJ = "gems"), void 0 === cJ) return {
            cosmetics: ZJ,
            badge: eJ
          };
          const sJ = (0, ZZ.e)(cJ),
            nJ = void 0 === sJ ? void 0 : cZ.d[sJ];
          if (void 0 !== nJ) return {
            cosmetics: nJ.cosmetics,
            badge: eJ
          };
          const WJ = {
              ...ZJ
            },
            PJ = new Set;
          for (const xJ of (0, eZ.j)(cJ)) {
            const [JJ, ZJ] = xJ.split("|");
            PJ.has(JJ) || (PJ.add(JJ), WJ[JJ] = ZJ)
          }
          return {
            cosmetics: WJ,
            badge: eJ
          }
        }(jJ.items, {
          ...sJ.getPlayerCosmetics()
        }))),
        [MJ, OJ] = (0, eJ.useState)("arrive"),
        [NJ, yJ] = (0, eJ.useState)(0),
        [DJ, BJ] = (0, eJ.useState)(!1),
        [rJ, mJ] = (0, eJ.useState)(!1),
        [fJ, XJ] = (0, eJ.useState)(!1),
        UJ = (0, eJ.useRef)(null),
        TJ = (0, eJ.useRef)(null),
        nZ = {
          box: (0, eJ.useRef)(null),
          body: (0, eJ.useRef)(null),
          lid: (0, eJ.useRef)(null),
          seam: (0, eJ.useRef)(null),
          character: (0, eJ.useRef)(null),
          ring: (0, eJ.useRef)(null),
          beam: (0, eJ.useRef)(null),
          flash: (0, eJ.useRef)(null),
          shake: (0, eJ.useRef)(null),
          canvas: (0, eJ.useRef)(null)
        };
      (0, pJ.f)("paused"), (0, eJ.useEffect)((() => {
        const JJ = setTimeout((() => {
          XJ(!0)
        }), sZ);
        return () => {
          clearTimeout(JJ)
        }
      }), []), (0, eJ.useEffect)((() => {
        const JJ = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          cJ = nZ.canvas.current,
          eJ = cJ && !JJ ? new oJ(cJ, {
            wrap: EJ,
            tier: QJ,
            phone: bJ
          }) : null,
          sJ = () => {
            null === eJ || void 0 === eJ || eJ.resize()
          };
        window.addEventListener("resize", sJ),
          function(JJ) {
            for (const ZJ of ["wobble", "pop", "sparkle", "sting"]) zJ.c.preload(kJ(ZJ, JJ))
          }(QJ), OJ("arrive");
        const nJ = new YJ({
          box: nZ.box.current,
          body: nZ.body.current,
          lid: nZ.lid.current,
          seam: nZ.seam.current,
          character: nZ.character.current,
          ring: nZ.ring.current,
          beam: nZ.beam.current,
          flash: nZ.flash.current,
          shake: nZ.shake.current
        }, {
          tier: QJ,
          timeline: KJ(QJ),
          reducedMotion: JJ,
          fx: eJ,
          onPhase: OJ,
          onOpened: () => {
            var JJ;
            AJ || ((0, xJ.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: GJ
            }), null === (JJ = ZJ.onOpened) || void 0 === JJ || JJ.call(ZJ))
          }
        });
        return TJ.current = nJ, nJ.arrive(), () => {
          window.removeEventListener("resize", sJ), nJ.dispose(), eJ && (! function(JJ) {
            if (JJ.frameMs.length < 10) return;
            const ZJ = [...JJ.frameMs].sort(((JJ, ZJ) => JJ - ZJ)),
              cJ = {
                frames: ZJ.length,
                medianFps: Math.round(1e3 / Math.max(ZJ[Math.floor(ZJ.length / 2)], 1)),
                p95FrameMs: Math.round(ZJ[Math.floor(.95 * ZJ.length)])
              };
            window.giftOpeningFrames = cJ, console.info("[gift-opening] frames", cJ)
          }(eJ), eJ.stop())
        }
      }), [NJ]);
      const WZ = () => {
          (0, wJ.d)(ZJ)
        },
        PZ = () => {
          var JJ;
          AJ || (0, xJ.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${GJ}:${MJ}`
          }), null === (JJ = TJ.current) || void 0 === JJ || JJ.skip()
        },
        xZ = DJ || rJ || fJ,
        FZ = "arrive" === MJ || "wait" === MJ || "charge" === MJ,
        iZ = "charge" === MJ || "reveal" === MJ || "card" === MJ || "wait" === MJ && xZ,
        hZ = {
          "--gift-tier": lJ[QJ]
        };
      return (0, qJ.jsx)(iJ.e, {
        className: "GiftOpeningScreen",
        close: "done" === MJ ? WZ : iZ ? PZ : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, qJ.jsxs)("div", {
          className: nJ()("GiftOpening", `GiftOpeningTier${QJ}`, `GiftOpeningPhase_${MJ}`, {
            GiftOpeningDrawn: DJ
          }),
          style: hZ,
          ref: nZ.shake,
          children: [(0, qJ.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, qJ.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, qJ.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, qJ.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: nZ.beam
            }), (0, qJ.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: nZ.character,
              children: [(0, qJ.jsx)(eJ.Suspense, {
                fallback: null,
                children: (0, qJ.jsx)(CJ.d, {
                  ref: UJ,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: FZ ? null : FJ.b.store.yaw,
                  onNoWebGl: () => {
                    mJ(!0)
                  },
                  onReady: () => {
                    var JJ, ZJ;
                    null === (JJ = UJ.current) || void 0 === JJ || JJ.resetCamera(), null === (ZJ = UJ.current) || void 0 === ZJ || ZJ.setAllCosmetics(dJ.cosmetics)
                  },
                  onDrawn: () => {
                    BJ(!0)
                  }
                })
              }), (rJ || !FZ && !DJ) && (0, qJ.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, qJ.jsx)(tJ.b, {
                  cosmetics: dJ.cosmetics
                })
              }), dJ.badge && (0, qJ.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === dJ.badge ? (0, qJ.jsx)(RJ.i, {}) : (0, qJ.jsx)(SJ.e, {
                  name: "bolt"
                })
              })]
            }), (0, qJ.jsx)(IJ, {
              wrap: EJ,
              className: nJ()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === MJ
              }),
              rootRef: nZ.box,
              bodyRef: nZ.body,
              lidRef: nZ.lid,
              seamRef: nZ.seam
            }), (0, qJ.jsx)("div", {
              className: "GiftOpeningRing",
              ref: nZ.ring
            })]
          }), (0, qJ.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: nZ.canvas
          }), (0, qJ.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: nZ.flash
          }), FZ && (0, qJ.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, qJ.jsx)("div", {
              className: "SmallTextBold",
              children: cJ("giftOpening:sentYou", {
                name: jJ.senderName
              })
            }), (0, qJ.jsx)(aJ, {
              gift: jJ
            })]
          }), "wait" === MJ && xZ && (0, qJ.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: cJ("giftOpening:tapToOpen")
          }), (0, qJ.jsx)(HJ, {
            gift: jJ,
            shown: "card" === MJ || "done" === MJ
          }), "done" !== MJ && (0, qJ.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": cJ("giftOpening:tapToOpen"),
            onClick: () => {
              var JJ;
              ("wait" !== MJ || xZ) && (null === (JJ = TJ.current) || void 0 === JJ || JJ.tap())
            }
          }), iZ && (0, qJ.jsxs)(hJ.i, {
            className: "GiftOpeningSkip",
            onClick: PZ,
            children: [cJ("giftOpening:skip"), " ", (0, qJ.jsx)(SJ.e, {
              name: "arrow-right"
            })]
          }), "done" === MJ && (0, qJ.jsx)(vJ, {
            gift: jJ,
            preview: AJ,
            analyticsValue: GJ,
            onReplay: () => {
              yJ(NJ + 1)
            },
            onClose: WZ
          })]
        })
      })
    }
  },
  35516: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      d: () => sJ,
      h: () => hJ
    });
    var eJ = cJ(1660);

    function sJ(JJ) {
      var ZJ;
      return {
        ...PJ.store,
        yaw: PJ.store.yaw + (null !== (ZJ = eJ.d[JJ].previewYaw) && void 0 !== ZJ ? ZJ : 0)
      }
    }
    const nJ = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      WJ = {
        ...nJ,
        radius: 33,
        target: [0, 3.9, 0]
      },
      PJ = {
        player: nJ,
        store: WJ,
        showcase: {
          ...WJ,
          target: [0, 1.9, 0]
        }
      };

    function xJ(JJ, ZJ) {
      JJ instanceof Promise ? JJ.then(ZJ).catch((JJ => {
        console.error("Couldn't open the preview", JJ)
      })) : ZJ(JJ)
    }
    class FJ {
      constructor(JJ) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xJ(JJ, (JJ => {
          this.closed ? JJ.close() : (this.opened = JJ, null !== this.size && JJ.resize(this.size.width, this.size.height), null !== this.view && JJ.show(this.view))
        }))
      }
      show(JJ) {
        var ZJ;
        this.view = JJ, null === (ZJ = this.opened) || void 0 === ZJ || ZJ.show(JJ)
      }
      resize(JJ, ZJ) {
        var cJ;
        this.size = {
          width: JJ,
          height: ZJ
        }, null === (cJ = this.opened) || void 0 === cJ || cJ.resize(JJ, ZJ)
      }
      close() {
        var JJ;
        this.closed = !0, null === (JJ = this.opened) || void 0 === JJ || JJ.close(), this.opened = null
      }
    }
    class iJ {
      constructor(JJ) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(JJ).then((JJ => JJ.ready)), xJ(JJ, (JJ => {
          this.closed ? JJ.close() : (this.opened = JJ, null !== this.size && JJ.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.opened) || void 0 === ZJ ? void 0 : ZJ.isReady()) && void 0 !== JJ && JJ
      }
      setCosmetic(JJ, ZJ) {
        var cJ;
        null === (cJ = this.opened) || void 0 === cJ || cJ.setCosmetic(JJ, ZJ)
      }
      setNametag(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.setNametag(JJ)
      }
      playEmote(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.playEmote(JJ)
      }
      setOrbit(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.setOrbit(JJ)
      }
      resetCamera() {
        var JJ;
        null === (JJ = this.opened) || void 0 === JJ || JJ.resetCamera()
      }
      async untilDrawn(JJ) {
        var ZJ;
        await this.ready, await (null === (ZJ = this.opened) || void 0 === ZJ ? void 0 : ZJ.untilDrawn(JJ))
      }
      resize(JJ, ZJ) {
        var cJ;
        this.size = {
          width: JJ,
          height: ZJ
        }, null === (cJ = this.opened) || void 0 === cJ || cJ.resize(JJ, ZJ)
      }
      close() {
        var JJ;
        this.closed = !0, null === (JJ = this.opened) || void 0 === JJ || JJ.close(), this.opened = null
      }
    }
    const hJ = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(JJ) {
        this.host = JJ
      }
      setDefaultHost(JJ) {
        this.makeDefault = JJ
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(JJ) {
        return new FJ(this.current().openMob(JJ))
      }
      openPet(JJ) {
        return new FJ(this.current().openPet(JJ))
      }
      openMobLineup(JJ) {
        return new FJ(this.current().openMobLineup(JJ))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(JJ, ZJ) {
        return new iJ(this.current().openCharacter(JJ, ZJ))
      }
    }
  },
  35509: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ.b,
      e: () => eJ.d,
      f: () => eJ.h
    });
    var eJ = cJ(35516);
    class sJ {
      constructor(JJ) {
        this.load = JJ, this.loaded = null, this.loading = null
      }
      run(JJ) {
        return null !== this.loaded ? JJ(this.loaded) : (this.loading ??= this.load().then((JJ => (this.loaded = JJ, JJ)), (JJ => {
          throw this.loading = null, JJ
        })), this.loading.then(JJ))
      }
    }
    class nJ {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new sJ((() => Promise.all([cJ.e(85), cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(113), cJ.e(291), cJ.e(89), cJ.e(86), cJ.e(288), cJ.e(87), cJ.e(88), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(312), cJ.e(261), cJ.e(279), cJ.e(293), cJ.e(296), cJ.e(91), cJ.e(253), cJ.e(267), cJ.e(112), cJ.e(124), cJ.e(258), cJ.e(142), cJ.e(90), cJ.e(122), cJ.e(311)]).then((() => cJ(43051))))), this.characterScene = new sJ((() => Promise.all([cJ.e(85), cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(113), cJ.e(291), cJ.e(89), cJ.e(86), cJ.e(288), cJ.e(87), cJ.e(88), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(312), cJ.e(177), cJ.e(261), cJ.e(279), cJ.e(293), cJ.e(296), cJ.e(91), cJ.e(225), cJ.e(253), cJ.e(267), cJ.e(112), cJ.e(124), cJ.e(258), cJ.e(142), cJ.e(90), cJ.e(122), cJ.e(280), cJ.e(184)]).then((() => cJ(43166)))))
      }
      openMob(JJ) {
        return this.mobScene.run((ZJ => ZJ.openMobPreview(JJ)))
      }
      openPet(JJ) {
        return this.mobScene.run((ZJ => ZJ.openPetPreview(JJ)))
      }
      openMobLineup(JJ) {
        return this.mobScene.run((ZJ => ZJ.openMobLineupPreview(JJ)))
      }
      openCharacter(JJ, ZJ) {
        return this.characterScene.run((cJ => cJ.openCharacterPreview(JJ, ZJ)))
      }
    }
    eJ.h.setDefaultHost((() => new nJ))
  },
  37909: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => xJ,
      j: () => WJ
    });
    var eJ = cJ(640),
      sJ = cJ(2396);

    function nJ(JJ) {
      return JJ === (0, sJ.e)().Vk ? (0, sJ.e)().Yk : JJ
    }

    function WJ(JJ) {
      return !(0, eJ.G)(JJ) && nJ(JJ) === (0, sJ.e)().Yk
    }
    const PJ = "gravity";

    function xJ() {
      return (0, sJ.e)().physics[PJ][1]
    }
  },
  37883: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => bJ
    });
    var eJ = cJ(37888),
      sJ = cJ(186),
      nJ = cJ(5730),
      WJ = cJ(37894),
      PJ = cJ(37902),
      xJ = cJ(37955),
      FJ = cJ(37909),
      iJ = cJ(387),
      hJ = cJ.n(iJ),
      SJ = cJ(2396),
      RJ = cJ(37946),
      CJ = cJ(18),
      tJ = cJ(16),
      gJ = cJ(37912),
      pJ = cJ(37916),
      qJ = cJ(37918),
      jJ = cJ(37927),
      IJ = cJ(37940);
    const wJ = new Set(["note"]);
    const LJ = {
      stop: () => LJ,
      fade: () => LJ,
      rate: () => LJ,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => LJ,
      setPannerAttr: () => LJ,
      setPosition: () => LJ
    };
    class AJ {
      constructor(JJ) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new xJ.g, this._howl = (0, PJ.countDecodesAs)(new nJ.Howl({
          src: [...(0, eJ.q)(JJ).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = this._howl.play(WJ.b);
        JJ && this._howl.loop(!0, ZJ);
        let cJ = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), ZJ);
        const eJ = {
          stop: () => {
            var JJ;
            return null === (JJ = this.liveHowl()) || void 0 === JJ || JJ.stop(ZJ), eJ
          },
          fade: (JJ, cJ, sJ) => {
            var nJ;
            return null === (nJ = this.liveHowl()) || void 0 === nJ || nJ.fade(JJ, cJ, sJ, ZJ), eJ
          },
          rate: JJ => {
            var cJ;
            return null === (cJ = this.liveHowl()) || void 0 === cJ || cJ.rate(JJ, ZJ), eJ
          },
          stopsAtOnce: () => this._howl.playing(ZJ) && !this._howl._playLock,
          isAlive: () => {
            const JJ = this._howl._soundById(ZJ);
            return !this._loadFailed && !!JJ && !JJ._ended
          },
          getDurationMs: () => this._howl._soundById(ZJ) ? 1e3 * this._howl.duration(ZJ) / this._howl.rate(ZJ) : 0,
          getVolume: () => cJ * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => cJ,
          setRelativeVolume: JJ => {
            var sJ;
            if (JJ > 1) throw new Error("Volume should be <= 1");
            return cJ = tJ.d.get("soundOnFromAd") ? JJ : 0, null === (sJ = this.liveHowl()) || void 0 === sJ || sJ.volume(Math.min(1, cJ * this._volumeMultiplier.getTotalMultipliedVal()), ZJ), eJ
          },
          setPannerAttr: JJ => {
            let {
              coneInnerAngle: cJ,
              coneOuterAngle: sJ = 360,
              coneOuterGain: nJ,
              distanceModel: WJ,
              maxDistance: PJ,
              panningModel: xJ,
              refDistance: FJ,
              rolloffFactor: iJ
            } = JJ;
            return this._setPannerAttr({
              id: ZJ,
              coneInnerAngle: cJ,
              coneOuterAngle: sJ,
              coneOuterGain: nJ,
              distanceModel: WJ,
              maxDistance: PJ,
              panningModel: xJ,
              refDistance: FJ,
              rolloffFactor: iJ
            }), eJ
          },
          setPosition: JJ => {
            var cJ;
            return null === (cJ = this.liveHowl()) || void 0 === cJ || cJ.pos(JJ[2], JJ[1], JJ[0], ZJ), eJ
          }
        };
        return eJ
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, WJ.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(JJ) {
        this._volumeMultiplier.setMultiplierType("globalVolume", JJ), this._howl.volume(JJ)
      }
      _setPannerAttr(JJ) {
        let {
          id: ZJ,
          coneInnerAngle: cJ = 360,
          coneOuterAngle: eJ = 360,
          coneOuterGain: sJ = 0,
          distanceModel: nJ = "inverse",
          maxDistance: WJ = 1e3,
          panningModel: PJ = "HRTF",
          refDistance: xJ = RJ.f,
          rolloffFactor: FJ = 1
        } = JJ;
        const iJ = this.liveHowl();
        if (null === iJ) return;
        iJ.pannerAttr({
          coneOuterAngle: eJ
        }, ZJ);
        const hJ = {
          coneInnerAngle: cJ,
          coneOuterAngle: eJ,
          coneOuterGain: sJ,
          distanceModel: nJ,
          maxDistance: WJ,
          panningModel: PJ,
          refDistance: xJ,
          rolloffFactor: FJ
        };
        iJ.pannerAttr(hJ, ZJ)
      }
    }
    const bJ = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new gJ.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, CJ.j.subscribe("appManagerUpdated|soundVolume", (JJ => {
          const ZJ = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const cJ of ZJ) cJ.setGlobalVolume(JJ)
        }))
      }
      play(JJ, ZJ) {
        var cJ;
        let nJ, WJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (cJ = (0, SJ.e)()) || void 0 === cJ ? void 0 : cJ.Yk,
          PJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RJ.d,
          xJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : RJ.f,
          iJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var CJ;
        (0, SJ.e)() ? nJ = !!Array.isArray(WJ) || (0, FJ.d)(WJ) !== (null === (CJ = (0, SJ.e)()) || void 0 === CJ ? void 0 : CJ.Yk): nJ = !1;
        const tJ = (0, eJ.f)(JJ),
          pJ = this.loadSound(nJ ? this.spatialSounds : this.stereoSounds, JJ);
        if (!nJ) {
          const JJ = pJ.play(iJ);
          return JJ.setRelativeVolume(ZJ), JJ
        }
        const qJ = (0, SJ.e)(),
          jJ = Array.isArray(WJ) ? WJ : qJ.aE.vI(WJ),
          AJ = qJ.aE.vI(qJ.Yk);
        if (!jJ || hJ().sqrDist(jJ, AJ) > PJ * PJ) return LJ;
        let bJ;
        if (!iJ) {
          if (!this.spatialVoices.admit({
              group: wJ.has(tJ) ? null : (0, gJ.i)(JJ),
              loudness: (0, gJ.e)(ZJ, hJ().NW(jJ, AJ), xJ),
              startMs: performance.now(),
              getDurationMs: () => {
                var JJ, ZJ;
                return null !== (JJ = null === (ZJ = bJ) || void 0 === ZJ ? void 0 : ZJ.getDurationMs()) && void 0 !== JJ ? JJ : 0
              },
              isAlive: () => {
                var JJ, ZJ;
                return null !== (JJ = null === (ZJ = bJ) || void 0 === ZJ ? void 0 : ZJ.isAlive()) && void 0 !== JJ && JJ
              },
              canStop: () => {
                var JJ, ZJ;
                return null !== (JJ = null === (ZJ = bJ) || void 0 === ZJ ? void 0 : ZJ.stopsAtOnce()) && void 0 !== JJ && JJ
              },
              stop: () => {
                var JJ;
                null === (JJ = bJ) || void 0 === JJ || JJ.stop()
              }
            })) return LJ
        }
        return bJ = pJ.play(iJ), bJ.setRelativeVolume(ZJ), bJ.setPannerAttr({
          refDistance: xJ
        }), bJ.setPosition([jJ[0], jJ[1] + sJ.h.Ip * sJ.h.playerEyeToHeightRatio, jJ[2]]), !iJ && (0, IJ.i)() && (0, IJ.h)(tJ, JJ, jJ[0] - AJ[0], jJ[2] - AJ[2]), bJ
      }
      preload(JJ) {
        const ZJ = (0, eJ.l)(JJ) ? [JJ] : (0, eJ.r)(JJ);
        if (0 === ZJ.length) throw new Error(`Invalid sound name ${JJ} (no sound has it or starts with it)`);
        for (const cJ of ZJ) this.loadSound(this.stereoSounds, cJ)
      }
      preloadAtIdle(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jJ.d;
        const cJ = JJ.filter((JJ => !this.idlePreloads.has(JJ)));
        for (const sJ of cJ) this.idlePreloads.add(sJ);
        const eJ = this.idlePreloadGeneration;
        (0, qJ.d)(cJ, {
          ...ZJ,
          QJ: () => eJ !== this.idlePreloadGeneration,
          fetchFile: JJ => {
            this.idlePreloads.delete(JJ);
            try {
              return this.preload(JJ), Promise.resolve()
            } catch (ZJ) {
              return Promise.reject(ZJ)
            }
          }
        })
      }
      loadSound(JJ, ZJ) {
        const cJ = JJ[ZJ];
        if (cJ) return cJ;
        const sJ = this.makeSound(JJ, ZJ);
        for (const WJ of null !== (nJ = (0, eJ.m)(ZJ)) && void 0 !== nJ ? nJ : []) {
          var nJ;
          JJ[WJ] || this.makeSound(JJ, WJ)
        }
        return sJ
      }
      makeSound(JJ, ZJ) {
        (0, jJ.f)(ZJ);
        const cJ = new AJ(ZJ);
        return cJ.setGlobalVolume(tJ.d.get("soundVolume")), JJ[ZJ] = cJ, cJ
      }
      freeSoundsAfterGame() {
        this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const JJ of [this.stereoSounds, this.spatialSounds])
          for (const [ZJ, cJ] of Object.entries(JJ)) !pJ.c.has((0, eJ.f)(ZJ)) && cJ.loaded() && (cJ.unloadOnceIdle(), delete JJ[ZJ])
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);