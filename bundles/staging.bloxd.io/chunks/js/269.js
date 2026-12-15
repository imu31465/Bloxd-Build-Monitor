export const id = 269;
export const ids = [268, 269];
export const modules = {
  41731: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      GiftOpening: () => xJ
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1447),
      dD = FD(18),
      uD = FD(1902),
      pD = FD(4706),
      zD = FD(6738),
      jD = FD(1862),
      tD = FD(1788),
      eD = FD(2449),
      yD = FD(4682),
      hD = FD(4108),
      rD = FD(1385),
      GD = FD(5868),
      BD = FD(1349);
    const LD = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function SD(DD) {
      let {
        wrap: JD,
        className: FD,
        rootRef: kD,
        bodyRef: sD,
        lidRef: xD,
        seamRef: dD
      } = DD;
      const uD = LD[JD];
      return (0, BD.jsxs)("div", {
        className: UD()("GiftBox", `GiftBoxWrap_${JD}`, FD),
        ref: kD,
        children: [(0, BD.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, BD.jsxs)("div", {
          className: "GiftBoxBody",
          ref: sD,
          children: [(0, BD.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, BD.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [uD && (0, BD.jsx)("span", {
                className: "GiftBoxPrint",
                children: uD
              }), "blocks" === JD && (0, BD.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, BD.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, BD.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, BD.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, BD.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, BD.jsxs)("div", {
              className: "GiftBoxLid",
              ref: xD,
              children: [(0, BD.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, BD.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, BD.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, BD.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, BD.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, BD.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, BD.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, BD.jsx)("div", {
            className: "GiftBoxSeam",
            ref: dD
          })]
        })]
      })
    }
    var fD = FD(6548),
      nD = FD(4874),
      qD = FD(3940);

    function ID(DD, JD) {
      const [FD] = JD.cosmeticPacks;
      return void 0 !== FD ? (0, qD.j)(FD) : JD.superDays > 0 ? DD("paymentHistory:superRankDays", {
        count: JD.superDays
      }) : JD.hyperDays > 0 ? DD("paymentHistory:hyperRankDays", {
        count: JD.hyperDays
      }) : void 0 !== JD.seasonPassLevel ? DD("paymentHistory:seasonPassLevel", {
        level: JD.seasonPassLevel
      }) : DD("paymentHistory:premiumCurrency", {
        count: JD.premiumCurrency
      })
    }

    function cD(DD) {
      var JD, FD;
      const {
        t: kD
      } = (0, xD.I)(), sD = (0, nD.h)(null !== (JD = DD.message) && void 0 !== JD ? JD : "");
      return null === sD ? null : kD(sD.key, {
        name: DD.recipientName,
        tier: null !== (FD = DD.tierLabel) && void 0 !== FD ? FD : ""
      })
    }

    function CD(DD) {
      let {
        gift: JD,
        shown: FD
      } = DD;
      const {
        t: kD
      } = (0, xD.I)(), sD = cD(JD);
      return (0, BD.jsxs)("div", {
        className: UD()("GiftOpeningCard", {
          GiftOpeningCardShown: FD
        }),
        children: [(0, BD.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: ID(kD, JD.items)
        }), null !== sD && (0, BD.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: sD
        }), (0, BD.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: JD.senderName
        })]
      })
    }

    function ZD(DD) {
      let {
        gift: JD
      } = DD;
      const FD = cD(JD);
      return null === FD ? null : (0, BD.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${FD}"`
      })
    }

    function VD(DD) {
      let {
        gift: JD,
        preview: FD,
        analyticsValue: kD,
        onReplay: sD,
        onClose: UD
      } = DD;
      const {
        t: pD
      } = (0, xD.I)(), {
        gameState: zD
      } = (0, dD.p)(["gameState"]), eD = !FD && JD.items.cosmeticPacks.length > 0 && !(0, dD.i)(zD);
      return (0, BD.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [FD && (0, BD.jsxs)(jD.h, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: sD,
          children: [(0, BD.jsx)(tD.e, {
            name: "rotate-right"
          }), " ", pD("giftOpening:replay")]
        }), eD && (0, BD.jsx)(jD.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, uD.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: kD
            }), (0, qD.o)(), UD()
          },
          children: pD("general:customize")
        }), (0, BD.jsx)(jD.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !eD,
          touchPressOn: "pointerup",
          onClick: UD,
          children: pD(FD ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var bD = FD(38034);
    const TD = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      iD = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      mD = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function KD(DD, JD) {
      return "sting" === DD ? TD[JD] : iD[DD]
    }

    function ED(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        bD.soundManager.play(KD(DD, JD), mD[DD]).rate(Math.pow(2, 2 * FD / 12))
      } catch (kD) {
        console.warn("[gift-opening] a sound failed to play", kD)
      }
    }
    const YD = "cubic-bezier(0.22, 1, 0.36, 1)";
    class MD {
      constructor(DD, JD) {
        this.parts = DD, this.options = JD, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(DD) {
        this.phase = DD, this.options.onPhase(DD)
      }
      at(DD, JD) {
        this.timers.push(setTimeout(JD, DD))
      }
      animate(DD, JD, FD) {
        this.animations.push(DD.animate(JD, {
          fill: "forwards",
          ...FD
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: DD,
          reducedMotion: JD
        } = this.options, FD = JD ? [{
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
        this.animate(this.parts.body, FD, {
          duration: JD ? 200 : DD.arriveMs,
          fill: "none"
        }), this.at(JD ? 200 : DD.arriveMs, (() => {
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
        }), ED("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: DD,
          tier: JD,
          fx: FD
        } = this.options;
        this.setPhase("charge");
        const kD = DD.wobbles,
          sD = DD.burstAt,
          UD = (DD.chargeMs - 80) / kD.length,
          xD = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / sD
          }];
        kD.forEach(((DD, FD) => {
          const kD = 80 + FD * UD;
          xD.push({
            transform: `rotate(${DD}deg) translateX(${.3*DD}px)`,
            offset: (kD + .3 * UD) / sD
          }), xD.push({
            transform: `rotate(${-DD}deg) translateX(${.3*-DD}px)`,
            offset: (kD + .75 * UD) / sD
          }), this.at(kD, (() => {
            ED("wobble", JD, FD)
          }))
        })), xD.push({
          transform: "rotate(0deg)",
          offset: DD.chargeMs / sD
        }), xD.push({
          transform: "scale(1.12, 0.84)",
          offset: (DD.chargeMs + 40) / sD
        }), xD.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, xD, {
          duration: sD
        });
        const dD = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        kD.forEach(((DD, JD) => {
          const FD = (JD + 1) / (kD.length + .5);
          dD.push({
            opacity: FD,
            transform: `translate(-50%, -50%) scale(${.7+.5*FD})`,
            offset: (80 + (JD + 1) * UD) / sD
          })
        })), dD.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, dD, {
          duration: sD,
          easing: "linear"
        });
        const uD = this.parts.box.querySelector(".GiftBoxCracks");
        uD && this.animate(uD, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: sD,
          easing: "steps(3, end)"
        });
        const {
          x: pD,
          y: zD
        } = this.boxCentre();
        null === FD || void 0 === FD || FD.charge(pD, zD, DD.chargeMs), this.at(sD, (() => {
          this.burst(sD)
        }))
      }
      boxCentre() {
        const DD = this.parts.box.getBoundingClientRect();
        return {
          x: DD.left + DD.width / 2,
          y: DD.top + .45 * DD.height,
          floorY: DD.bottom
        }
      }
      burst(DD) {
        const {
          timeline: JD,
          tier: FD,
          fx: kD
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const sD = JD => Math.max(0, JD - DD),
          UD = {
            duration: 620,
            easing: YD
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], UD);
        for (const pD of this.parts.lid.querySelectorAll(":scope > *")) this.animate(pD, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], UD);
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
            easing: YD
          }), JD.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: JD.flashAlpha,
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
            easing: YD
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
            easing: YD
          }), JD.kickPx > 0) {
          const DD = JD.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${DD}px, ${-DD}px)`
          }, {
            transform: `translate(${.7*-DD}px, ${.5*DD}px)`
          }, {
            transform: `translate(${.4*DD}px, ${.3*DD}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        ED("pop", FD), ED("sparkle", FD, 2);
        const {
          x: xD,
          y: dD,
          floorY: uD
        } = this.boxCentre();
        null === kD || void 0 === kD || kD.burst(xD, dD, JD.burstParticles, uD), this.at(sD(JD.revealAt), (() => {
          this.reveal()
        })), this.at(sD(JD.cardAt), (() => {
          this.setPhase("card")
        })), this.at(sD(JD.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: DD,
          tier: JD,
          fx: FD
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
          easing: YD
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
        }), ED("sting", JD), null === FD || void 0 === FD || FD.linger(this.boxCentre().x, DD.buttonsAt - DD.revealAt + 1500, DD.rain)
      }
      skip() {
        var DD;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (DD = this.options.fx) || void 0 === DD || DD.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const DD of this.animations) DD.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const DD of this.timers) clearTimeout(DD);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var ND = FD(4880);
    const aD = {
      2: 500,
      3: 1200
    };
    const RD = {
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

    function HD(DD) {
      const JD = RD[DD];
      return {
        ...JD,
        burstAt: JD.chargeMs + JD.hitStopMs
      }
    }
    const oD = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function gD(DD, JD, FD) {
      const kD = document.createElement("canvas"),
        sD = Math.ceil(DD * JD);
      kD.width = sD, kD.height = sD;
      const UD = kD.getContext("2d");
      return UD && FD(UD, sD), {
        image: kD
      }
    }

    function vD(DD, JD) {
      return gD(16, JD, ((JD, FD) => {
        JD.fillStyle = DD, JD.fillRect(.3 * FD, 0, .4 * FD, FD)
      }))
    }

    function PD(DD, JD, FD) {
      return gD(14, FD, ((FD, kD) => {
        FD.fillStyle = JD, FD.fillRect(0, 0, kD, kD), FD.fillStyle = DD, FD.fillRect(0, 0, kD, .35 * kD)
      }))
    }

    function lD(DD, JD) {
      return gD(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, JD, ((JD, FD) => {
        const kD = FD / 2;
        JD.fillStyle = DD, JD.beginPath();
        for (let DD = 0; DD < 10; DD++) {
          const FD = DD % 2 === 0 ? kD : .45 * kD,
            sD = -Math.PI / 2 + DD * Math.PI / 5;
          JD.lineTo(kD + Math.cos(sD) * FD, kD + Math.sin(sD) * FD)
        }
        JD.closePath(), JD.fill()
      }))
    }

    function OD(DD, JD) {
      return gD(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, JD, ((JD, FD) => {
        const kD = JD.createRadialGradient(FD / 2, FD / 2, 0, FD / 2, FD / 2, FD / 2);
        kD.addColorStop(0, "rgba(255,255,255,1)"), kD.addColorStop(.25, DD), kD.addColorStop(1, "rgba(0,0,0,0)"), JD.fillStyle = kD, JD.fillRect(0, 0, FD, FD)
      }))
    }
    const QD = {
      classic: DD => [vD("#e63946", DD), vD("#ffffff", DD), vD("#ffd166", DD), vD("#2a9d8f", DD), lD("#ffd166", DD, 14)],
      blocks: DD => [PD("#6abe30", "#8a5a33", DD), PD("#8a5a33", "#6d4426", DD), PD("#9da3a6", "#7b8083", DD), PD("#7ff3f0", "#3fb7c0", DD)],
      sweater: DD => [OD("#ffffff", DD, 18), OD("#dff3ff", DD, 12), lD("#ffffff", DD, 12)],
      festive: DD => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((JD => function(DD, JD) {
        return gD(26, JD, ((JD, FD) => {
          JD.font = `${Math.round(.8*FD)}px sans-serif`, JD.textAlign = "center", JD.textBaseline = "middle", JD.fillText(DD, FD / 2, FD / 2 + .05 * FD)
        }))
      }(JD, DD)))
    };
    const XD = {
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

    function wD(DD) {
      let [JD, FD] = DD;
      return JD + Math.random() * (FD - JD)
    }

    function WD(DD) {
      return DD[Math.floor(Math.random() * DD.length)]
    }
    class AD {
      constructor(DD, JD) {
        var FD, kD, sD;
        this.canvas = DD, this.options = JD, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.Yj = DD => {
          const JD = Math.min(DD - this.lastAt, 50);
          this.lastAt = DD, this.spawnLingering(JD), this.step(JD), this.draw();
          const FD = DD < this.embersUntil || DD < this.rainUntil;
          this.frame = this.particles.length > 0 || FD ? requestAnimationFrame(this.Yj) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = DD.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, JD.phone ? 1.5 : 2), this.sprites = (FD = JD.wrap, kD = oD[JD.tier], sD = this.scale, {
          burst: QD[FD](sD),
          spark: OD(kD, sD),
          rain: [lD("#ffc83d", sD, 16), vD("#ffc83d", sD), vD("#fff1b8", sD)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: DD,
          clientHeight: JD
        } = this.canvas;
        this.canvas.width = Math.round(DD * this.scale), this.canvas.height = Math.round(JD * this.scale)
      }
      count(DD) {
        return Math.round(this.options.phone ? DD / 2 : DD)
      }
      add(DD) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: DD.x,
          fromY: DD.y,
          toX: DD.x,
          toY: DD.y,
          floorY: 1 / 0,
          additive: !1,
          ...DD,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(DD, JD, FD) {
        for (let kD = 0; kD < this.count(18 + 8 * this.options.tier); kD++) {
          const kD = Math.random() * Math.PI * 2,
            sD = wD([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: DD,
            y: JD,
            fromX: DD + Math.cos(kD) * sD,
            fromY: JD + Math.sin(kD) * sD,
            size: wD([.5, 1]),
            lifeMs: FD * wD([.55, 1]),
            additive: !0
          })
        }
      }
      burst(DD, JD, FD, kD) {
        const sD = XD[this.options.wrap];
        for (let UD = 0; UD < this.count(FD); UD++) {
          const FD = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            UD = wD(sD.speed);
          this.add({
            sprite: WD(this.sprites.burst),
            x: DD + 30 * (Math.random() - .5),
            y: JD,
            vx: Math.cos(FD) * UD,
            vy: Math.sin(FD) * UD,
            gravity: sD.gravity,
            drag: sD.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: sD.flutter ? wD([8, 16]) : 0,
            size: wD([.7, 1.15]),
            lifeMs: wD(sD.lifeMs),
            floorY: sD.bounce ? kD : 1 / 0
          })
        }
        for (let UD = 0; UD < this.count(16 + 8 * this.options.tier); UD++) {
          const FD = Math.random() * Math.PI * 2,
            kD = wD([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: DD,
            y: JD,
            vx: Math.cos(FD) * kD,
            vy: Math.sin(FD) * kD,
            gravity: 200,
            drag: .05,
            size: wD([.4, .9]),
            lifeMs: wD([350, 700]),
            additive: !0
          })
        }
      }
      linger(DD, JD, FD) {
        const kD = performance.now();
        this.embersX = DD, this.embersUntil = kD + JD, this.rainUntil = FD ? kD + Math.min(JD, 1800) : 0, this.wake()
      }
      spawnLingering(DD) {
        const {
          clientWidth: JD,
          clientHeight: FD
        } = this.canvas, kD = performance.now(), sD = (kD < this.embersUntil ? this.count(14) : 0) + (kD < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += sD * DD / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, kD < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: WD(this.sprites.rain),
          x: Math.random() * JD,
          y: -20,
          vx: 60 * (Math.random() - .5),
          vy: wD([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: wD([6, 12]),
          size: wD([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(JD, 420),
          y: FD * wD([.55, .8]),
          vx: 20 * (Math.random() - .5),
          vy: -wD([30, 70]),
          drag: .6,
          size: wD([.3, .6]),
          lifeMs: wD([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var DD;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (DD = this.context) || void 0 === DD || DD.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Yj), this.canvas.style.visibility = "visible")
      }
      step(DD) {
        const JD = DD / 1e3;
        let FD = 0;
        for (const kD of this.particles)
          if (kD.ageMs += DD, !(kD.ageMs >= kD.lifeMs)) {
            if ("converge" === kD.motion) {
              const DD = kD.ageMs / kD.lifeMs,
                JD = DD * DD * DD;
              kD.x = kD.fromX + (kD.toX - kD.fromX) * JD, kD.y = kD.fromY + (kD.toY - kD.fromY) * JD
            } else {
              const DD = Math.pow(1 - kD.drag, JD);
              kD.vx *= DD, kD.vy = kD.vy * DD + kD.gravity * JD, kD.x += kD.vx * JD, kD.y += kD.vy * JD, kD.y > kD.floorY && kD.vy > 0 && (kD.y = kD.floorY, kD.vy *= -.35, kD.vx *= .6, kD.floorY = 1 / 0)
            }
            kD.rotation += kD.spin * JD, kD.flutter += kD.flutterSpeed * JD, this.particles[FD++] = kD
          } this.particles.length = FD
      }
      draw() {
        const DD = this.context;
        if (DD) {
          DD.setTransform(1, 0, 0, 1, 0, 0), DD.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const JD of this.particles) {
            const FD = JD.ageMs / JD.lifeMs,
              kD = "converge" === JD.motion ? .35 + .65 * FD : Math.min(1, 4 * (1 - FD)),
              sD = JD.size,
              UD = Math.cos(JD.rotation) * sD,
              xD = Math.sin(JD.rotation) * sD,
              dD = 0 === JD.flutterSpeed ? 1 : Math.cos(JD.flutter);
            DD.globalAlpha = kD, DD.globalCompositeOperation = JD.additive ? "lighter" : "source-over", DD.setTransform(UD * dD, xD * dD, -xD, UD, JD.x * this.scale, JD.y * this.scale);
            const {
              image: uD
            } = JD.sprite;
            DD.drawImage(uD, -uD.width / 2, -uD.height / 2)
          }
          DD.globalAlpha = 1, DD.globalCompositeOperation = "source-over"
        }
      }
    }
    var DJ = FD(4095),
      JJ = FD(1978),
      FJ = FD(1984),
      kJ = FD(2420);
    var sJ = FD(4575);
    const UJ = 5e3;

    function xJ(DD) {
      let {
        request: JD
      } = DD;
      const {
        t: FD
      } = (0, xD.I)(), {
        userContext: sD
      } = (0, rD.b)(), {
        gift: LD,
        preview: nD
      } = JD, {
        isTouchScreen: qD
      } = (0, dD.p)(["isTouchScreen"]), ID = function(DD) {
        var JD;
        const FD = ND.i.find((JD => JD.id === DD));
        return null !== (JD = null === FD || void 0 === FD ? void 0 : FD.id) && void 0 !== JD ? JD : "classic"
      }(LD.wrap), cD = (TD = LD.gems) >= aD[3] ? 3 : TD >= aD[2] ? 2 : 1;
      var TD;
      const iD = `${ID}:t${cD}`,
        [mD] = (0, kD.useState)((() => function(DD, JD) {
          const [FD] = DD.cosmeticPacks;
          let kD = null;
          if ((0, DJ.f)(DD) ? kD = "rank" : void 0 === FD && DD.premiumCurrency > 0 && (kD = "gems"), void 0 === FD) return {
            cosmetics: JD,
            badge: kD
          };
          const sD = (0, JJ.i)(FD),
            UD = void 0 === sD ? void 0 : FJ.d[sD];
          if (void 0 !== UD) return {
            cosmetics: UD.cosmetics,
            badge: kD
          };
          const xD = {
              ...JD
            },
            dD = new Set;
          for (const uD of (0, kJ.i)(FD)) {
            const [DD, JD] = uD.split("|");
            dD.has(DD) || (dD.add(DD), xD[DD] = JD)
          }
          return {
            cosmetics: xD,
            badge: kD
          }
        }(LD.items, {
          ...sD.getPlayerCosmetics()
        }))),
        [ED, YD] = (0, kD.useState)("arrive"),
        [RD, gD] = (0, kD.useState)(0),
        [vD, PD] = (0, kD.useState)(!1),
        [lD, OD] = (0, kD.useState)(!1),
        QD = (0, kD.useRef)(null),
        XD = (0, kD.useRef)(null),
        wD = {
          box: (0, kD.useRef)(null),
          body: (0, kD.useRef)(null),
          lid: (0, kD.useRef)(null),
          seam: (0, kD.useRef)(null),
          character: (0, kD.useRef)(null),
          ring: (0, kD.useRef)(null),
          beam: (0, kD.useRef)(null),
          flash: (0, kD.useRef)(null),
          shake: (0, kD.useRef)(null),
          canvas: (0, kD.useRef)(null)
        };
      (0, GD.h)("paused"), (0, kD.useEffect)((() => {
        const DD = setTimeout((() => {
          OD(!0)
        }), UJ);
        return () => {
          clearTimeout(DD)
        }
      }), []), (0, kD.useEffect)((() => {
        const DD = (0, sJ.b)(),
          FD = wD.canvas.current,
          kD = FD && !DD ? new AD(FD, {
            wrap: ID,
            tier: cD,
            phone: qD
          }) : null,
          sD = () => {
            null === kD || void 0 === kD || kD.resize()
          };
        window.addEventListener("resize", sD),
          function(DD) {
            for (const JD of ["wobble", "pop", "sparkle", "sting"]) bD.soundManager.preload(KD(JD, DD))
          }(cD), YD("arrive");
        const UD = new MD({
          box: wD.box.current,
          body: wD.body.current,
          lid: wD.lid.current,
          seam: wD.seam.current,
          character: wD.character.current,
          ring: wD.ring.current,
          beam: wD.beam.current,
          flash: wD.flash.current,
          shake: wD.shake.current
        }, {
          tier: cD,
          timeline: HD(cD),
          reducedMotion: DD,
          fx: kD,
          onPhase: YD,
          onOpened: () => {
            var DD;
            nD || ((0, uD.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: iD
            }), null === (DD = JD.onOpened) || void 0 === DD || DD.call(JD))
          }
        });
        return XD.current = UD, UD.arrive(), () => {
          window.removeEventListener("resize", sD), UD.dispose(), kD && (! function(DD) {
            if (DD.frameMs.length < 10) return;
            const JD = [...DD.frameMs].sort(((DD, JD) => DD - JD)),
              FD = {
                frames: JD.length,
                medianFps: Math.round(1e3 / Math.max(JD[Math.floor(JD.length / 2)], 1)),
                p95FrameMs: Math.round(JD[Math.floor(.95 * JD.length)])
              };
            window.giftOpeningFrames = FD, console.info("[gift-opening] frames", FD)
          }(kD), kD.stop())
        }
      }), [RD]);
      const WD = () => {
          (0, fD.b)(JD)
        },
        xJ = () => {
          var DD;
          nD || (0, uD.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${iD}:${ED}`
          }), null === (DD = XD.current) || void 0 === DD || DD.skip()
        },
        dJ = vD || lD,
        uJ = "arrive" === ED || "wait" === ED || "charge" === ED,
        pJ = "charge" === ED || "reveal" === ED || "card" === ED || "wait" === ED && dJ,
        zJ = {
          "--gift-tier": oD[cD]
        };
      return (0, BD.jsx)(zD.d, {
        className: "GiftOpeningScreen",
        close: "done" === ED ? WD : pJ ? xJ : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, BD.jsxs)("div", {
          className: UD()("GiftOpening", `GiftOpeningTier${cD}`, `GiftOpeningPhase_${ED}`, {
            GiftOpeningDrawn: vD
          }),
          style: zJ,
          ref: wD.shake,
          children: [(0, BD.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, BD.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, BD.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, BD.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: wD.beam
            }), (0, BD.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: wD.character,
              children: [(0, BD.jsx)(kD.Suspense, {
                fallback: null,
                children: (0, BD.jsx)(yD.b, {
                  ref: QD,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: uJ ? null : pD.c.store.yaw,
                  loadingCover: vD,
                  onReady: () => {
                    var DD, JD;
                    null === (DD = QD.current) || void 0 === DD || DD.resetCamera(), null === (JD = QD.current) || void 0 === JD || JD.setAllCosmetics(mD.cosmetics)
                  },
                  onDrawn: () => {
                    PD(!0)
                  }
                })
              }), !uJ && !vD && (0, BD.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, BD.jsx)(hD.b, {
                  cosmetics: mD.cosmetics
                })
              }), mD.badge && (0, BD.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === mD.badge ? (0, BD.jsx)(eD.f, {}) : (0, BD.jsx)(tD.e, {
                  name: "bolt"
                })
              })]
            }), (0, BD.jsx)(SD, {
              wrap: ID,
              className: UD()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === ED
              }),
              rootRef: wD.box,
              bodyRef: wD.body,
              lidRef: wD.lid,
              seamRef: wD.seam
            }), (0, BD.jsx)("div", {
              className: "GiftOpeningRing",
              ref: wD.ring
            })]
          }), (0, BD.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: wD.canvas
          }), (0, BD.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: wD.flash
          }), uJ && (0, BD.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, BD.jsx)("div", {
              className: "SmallTextBold",
              children: FD("giftOpening:sentYou", {
                name: LD.senderName
              })
            }), (0, BD.jsx)(ZD, {
              gift: LD
            })]
          }), "wait" === ED && dJ && (0, BD.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: FD("giftOpening:tapToOpen")
          }), (0, BD.jsx)(CD, {
            gift: LD,
            shown: "card" === ED || "done" === ED
          }), "done" !== ED && (0, BD.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": FD("giftOpening:tapToOpen"),
            onClick: () => {
              var DD;
              ("wait" !== ED || dJ) && (null === (DD = XD.current) || void 0 === DD || DD.tap())
            }
          }), pJ && (0, BD.jsxs)(jD.l, {
            className: "GiftOpeningSkip",
            onClick: xJ,
            children: [FD("giftOpening:skip"), " ", (0, BD.jsx)(tD.e, {
              name: "arrow-right"
            })]
          }), "done" === ED && (0, BD.jsx)(VD, {
            gift: LD,
            preview: nD,
            analyticsValue: iD,
            onReplay: () => {
              gD(RD + 1)
            },
            onClose: WD
          })]
        })
      })
    }
  },
  38043: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(3278);

    function sD(DD) {
      return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
    }
  },
  38034: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      soundManager: () => ZD,
      soundVolumes: () => ID
    });
    var kD = FD(12619),
      sD = FD(870),
      UD = FD(7616),
      xD = FD(12612),
      dD = FD(38040),
      uD = FD(38095),
      pD = FD(38043),
      zD = FD(439),
      jD = FD.n(zD),
      tD = FD(3278),
      eD = FD(38087),
      yD = FD(22),
      hD = FD(18),
      rD = FD(38047),
      GD = FD(38054),
      BD = FD(38059),
      LD = FD(38062),
      SD = FD(38075),
      fD = FD(38077),
      nD = FD(38084);
    const qD = new Set(["note"]),
      ID = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const cD = {
      stop: () => cD,
      fade: () => cD,
      rate: () => cD,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cD,
      setPannerAttr: () => cD,
      setPosition: () => cD,
      setMuffle: () => cD
    };
    class CD {
      constructor(DD, JD) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new uD.f, this._volumeMultiplier.setMultiplierType("globalVolume", JD), this._howl = (0, dD.countDecodesAs)(new UD.Howl({
          src: [...(0, kD.z)(DD).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JD = this._howl.play(xD.c);
        DD && this._howl.loop(!0, JD);
        let FD = 1;
        (0, xD.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JD);
        const kD = {
          stop: () => {
            var DD;
            return null === (DD = this.liveHowl()) || void 0 === DD || DD.stop(JD), kD
          },
          fade: (DD, FD, sD) => {
            var UD;
            return null === (UD = this.liveHowl()) || void 0 === UD || UD.fade(DD, FD, sD, JD), kD
          },
          rate: DD => {
            var FD;
            return null === (FD = this.liveHowl()) || void 0 === FD || FD.rate(DD, JD), kD
          },
          stopsAtOnce: () => this._howl.playing(JD) && !this._howl._playLock,
          isAlive: () => {
            const DD = this._howl._soundById(JD);
            return !this._loadFailed && !!DD && !DD._ended
          },
          getDurationMs: () => this._howl._soundById(JD) ? 1e3 * this._howl.duration(JD) / this._howl.rate(JD) : 0,
          getVolume: () => FD * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => FD,
          setRelativeVolume: DD => {
            if (DD > 1) throw new Error("Volume should be <= 1");
            FD = hD.e.get("soundOnFromAd") ? DD : 0;
            const sD = this.liveHowl();
            return sD && (0, xD.e)(sD, Math.min(1, FD * this._volumeMultiplier.getTotalMultipliedVal()), JD), kD
          },
          setPannerAttr: DD => {
            let {
              coneInnerAngle: FD,
              coneOuterAngle: sD = 360,
              coneOuterGain: UD,
              distanceModel: xD,
              maxDistance: dD,
              panningModel: uD,
              refDistance: pD,
              rolloffFactor: zD
            } = DD;
            return this._setPannerAttr({
              id: JD,
              coneInnerAngle: FD,
              coneOuterAngle: sD,
              coneOuterGain: UD,
              distanceModel: xD,
              maxDistance: dD,
              panningModel: uD,
              refDistance: pD,
              rolloffFactor: zD
            }), kD
          },
          setPosition: DD => {
            var FD;
            return null === (FD = this.liveHowl()) || void 0 === FD || FD.pos(DD[2], DD[1], DD[0], JD), kD
          },
          setMuffle: DD => {
            const FD = this.liveHowl();
            return FD && (0, nD.d)(FD, JD, DD), kD
          }
        };
        return kD
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, xD.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(DD) {
        this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
      }
      _setPannerAttr(DD) {
        let {
          id: JD,
          coneInnerAngle: FD = 360,
          coneOuterAngle: kD = 360,
          coneOuterGain: sD = 0,
          distanceModel: UD = "inverse",
          maxDistance: xD = 1e3,
          panningModel: dD = "HRTF",
          refDistance: uD = eD.e,
          rolloffFactor: pD = 1
        } = DD;
        const zD = this.liveHowl();
        if (null === zD) return;
        zD.pannerAttr({
          coneOuterAngle: kD
        }, JD);
        const jD = {
          coneInnerAngle: FD,
          coneOuterAngle: kD,
          coneOuterGain: sD,
          distanceModel: UD,
          maxDistance: xD,
          panningModel: dD,
          refDistance: uD,
          rolloffFactor: pD
        };
        zD.pannerAttr(jD, JD)
      }
    }
    const ZD = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
          const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const FD of JD) FD.setGlobalVolume(DD)
        }))
      }
      play(DD, JD) {
        var FD;
        let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
          dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
          uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
          zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var yD;
        (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
        const hD = (0, kD.o)(DD),
          GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
        if (!UD) {
          const DD = GD.play(zD);
          return DD.setRelativeVolume(JD), DD
        }
        const BD = (0, tD.e)(),
          LD = Array.isArray(xD) ? xD : BD.wZ.PB(xD),
          SD = BD.wZ.PB(BD.pY);
        if (!LD || jD().sqrDist(LD, SD) > dD * dD) return cD;
        let nD;
        if (!zD) {
          if (!this.spatialVoices.admit({
              group: qD.has(hD) ? null : (0, rD.j)(DD),
              loudness: (0, rD.g)(JD, jD().Dp(LD, SD), uD),
              startMs: performance.now(),
              getDurationMs: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.getDurationMs()) && void 0 !== DD ? DD : 0
              },
              isAlive: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.isAlive()) && void 0 !== DD && DD
              },
              canStop: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.stopsAtOnce()) && void 0 !== DD && DD
              },
              stop: () => {
                var DD;
                null === (DD = nD) || void 0 === DD || DD.stop()
              }
            })) return cD
        }
        return nD = GD.play(zD), nD.setRelativeVolume(JD), nD.setPannerAttr({
          refDistance: uD
        }), nD.setPosition([LD[0], LD[1] + sD.g.ke * sD.g.playerEyeToHeightRatio, LD[2]]), !zD && (0, fD.k)() && (0, fD.h)(hD, DD, LD[0] - SD[0], LD[2] - SD[2]), nD
      }
      preload(DD) {
        const JD = (0, kD.v)(DD) ? [DD] : (0, kD.A)(DD);
        if (0 === JD.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
        for (const FD of JD) this.loadSound(this.stereoSounds, FD)
      }
      preloadAtIdle(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD.d;
        const FD = DD.filter((DD => !this.idlePreloads.has(DD)));
        for (const sD of FD) this.idlePreloads.add(sD);
        const kD = this.idlePreloadGeneration;
        (0, BD.b)(FD, {
          ...JD,
          yD: () => kD !== this.idlePreloadGeneration,
          fetchFile: DD => {
            this.idlePreloads.delete(DD);
            try {
              return this.preload(DD), Promise.resolve()
            } catch (JD) {
              return Promise.reject(JD)
            }
          }
        })
      }
      loadSound(DD, JD) {
        const FD = DD[JD];
        if (FD) return FD;
        const sD = this.makeSound(DD, JD);
        for (const xD of null !== (UD = (0, kD.y)(JD)) && void 0 !== UD ? UD : []) {
          var UD;
          DD[xD] || this.makeSound(DD, xD)
        }
        return sD
      }
      makeSound(DD, JD) {
        (0, LD.g)(JD);
        const FD = new CD(JD, hD.e.get("soundVolume"));
        return DD[JD] = FD, FD
      }
      freeSoundsAfterGame() {
        (0, SD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const DD of [this.stereoSounds, this.spatialSounds])
          for (const [JD, FD] of Object.entries(DD)) !GD.c.has((0, kD.o)(JD)) && FD.loaded() && (FD.unloadOnceIdle(), delete DD[JD])
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);