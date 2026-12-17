export const id = 279;
export const ids = [278, 279];
export const modules = {
  41706: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      GiftOpening: () => ID
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1489),
      uO = MO(13),
      kO = MO(1960),
      aO = MO(4811),
      QO = MO(6974),
      LO = MO(1940),
      gO = MO(1844),
      zO = MO(4203),
      EO = MO(4798),
      PO = MO(4189),
      xO = MO(1410),
      XO = MO(6029),
      pO = MO(1386);
    const wO = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function CO(OO) {
      let {
        wrap: DO,
        className: MO,
        rootRef: TO,
        bodyRef: SO,
        lidRef: IO,
        seamRef: uO
      } = OO;
      const kO = wO[DO];
      return (0, pO.jsxs)("div", {
        className: HO()("GiftBox", `GiftBoxWrap_${DO}`, MO),
        ref: TO,
        children: [(0, pO.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, pO.jsxs)("div", {
          className: "GiftBoxBody",
          ref: SO,
          children: [(0, pO.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, pO.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [kO && (0, pO.jsx)("span", {
                className: "GiftBoxPrint",
                children: kO
              }), "blocks" === DO && (0, pO.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, pO.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, pO.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, pO.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, pO.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, pO.jsxs)("div", {
              className: "GiftBoxLid",
              ref: IO,
              children: [(0, pO.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, pO.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, pO.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, pO.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, pO.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, pO.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, pO.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, pO.jsx)("div", {
            className: "GiftBoxSeam",
            ref: uO
          })]
        })]
      })
    }
    var ZO = MO(6760),
      KO = MO(4999),
      UO = MO(3986);

    function sO(OO, DO) {
      const [MO] = DO.cosmeticPacks;
      return void 0 !== MO ? (0, UO.g)(MO) : DO.superDays > 0 ? OO("paymentHistory:superRankDays", {
        count: DO.superDays
      }) : DO.hyperDays > 0 ? OO("paymentHistory:hyperRankDays", {
        count: DO.hyperDays
      }) : void 0 !== DO.seasonPassLevel ? OO("paymentHistory:seasonPassLevel", {
        level: DO.seasonPassLevel
      }) : OO("paymentHistory:premiumCurrency", {
        count: DO.premiumCurrency
      })
    }

    function AO(OO) {
      var DO, MO;
      const {
        t: TO
      } = (0, IO.E)(), SO = (0, KO.g)(null !== (DO = OO.message) && void 0 !== DO ? DO : "");
      return null === SO ? null : TO(SO.key, {
        name: OO.recipientName,
        tier: null !== (MO = OO.tierLabel) && void 0 !== MO ? MO : ""
      })
    }

    function RO(OO) {
      let {
        gift: DO,
        shown: MO
      } = OO;
      const {
        t: TO
      } = (0, IO.E)(), SO = AO(DO);
      return (0, pO.jsxs)("div", {
        className: HO()("GiftOpeningCard", {
          GiftOpeningCardShown: MO
        }),
        children: [(0, pO.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: sO(TO, DO.items)
        }), null !== SO && (0, pO.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: SO
        }), (0, pO.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: DO.senderName
        })]
      })
    }

    function jO(OO) {
      let {
        gift: DO
      } = OO;
      const MO = AO(DO);
      return null === MO ? null : (0, pO.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${MO}"`
      })
    }

    function eO(OO) {
      let {
        gift: DO,
        preview: MO,
        analyticsValue: TO,
        onReplay: SO,
        onClose: HO
      } = OO;
      const {
        t: aO
      } = (0, IO.E)(), {
        gameState: QO
      } = (0, uO.n)(["gameState"]), zO = !MO && DO.items.cosmeticPacks.length > 0 && !(0, uO.g)(QO);
      return (0, pO.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [MO && (0, pO.jsxs)(LO.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: SO,
          children: [(0, pO.jsx)(gO.b, {
            name: "rotate-right"
          }), " ", aO("giftOpening:replay")]
        }), zO && (0, pO.jsx)(LO.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, kO.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: TO
            }), (0, UO.k)(), HO()
          },
          children: aO("general:customize")
        }), (0, pO.jsx)(LO.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !zO,
          touchPressOn: "pointerup",
          onClick: HO,
          children: aO(MO ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var yO = MO(38521);
    const iO = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      YO = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      WO = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function fO(OO, DO) {
      return "sting" === OO ? iO[DO] : YO[OO]
    }

    function NO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        yO.soundManager.play(fO(OO, DO), WO[OO]).rate(Math.pow(2, 2 * MO / 12))
      } catch (TO) {
        console.warn("[gift-opening] a sound failed to play", TO)
      }
    }
    const lO = "cubic-bezier(0.22, 1, 0.36, 1)";
    class dO {
      constructor(OO, DO) {
        this.parts = OO, this.options = DO, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(OO) {
        this.phase = OO, this.options.onPhase(OO)
      }
      at(OO, DO) {
        this.timers.push(setTimeout(DO, OO))
      }
      animate(OO, DO, MO) {
        this.animations.push(OO.animate(DO, {
          fill: "forwards",
          ...MO
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: OO,
          reducedMotion: DO
        } = this.options, MO = DO ? [{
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
        this.animate(this.parts.body, MO, {
          duration: DO ? 200 : OO.arriveMs,
          fill: "none"
        }), this.at(DO ? 200 : OO.arriveMs, (() => {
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
        }), NO("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: OO,
          tier: DO,
          fx: MO
        } = this.options;
        this.setPhase("charge");
        const TO = OO.wobbles,
          SO = OO.burstAt,
          HO = (OO.chargeMs - 80) / TO.length,
          IO = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / SO
          }];
        TO.forEach(((OO, MO) => {
          const TO = 80 + MO * HO;
          IO.push({
            transform: `rotate(${OO}deg) translateX(${.3*OO}px)`,
            offset: (TO + .3 * HO) / SO
          }), IO.push({
            transform: `rotate(${-OO}deg) translateX(${.3*-OO}px)`,
            offset: (TO + .75 * HO) / SO
          }), this.at(TO, (() => {
            NO("wobble", DO, MO)
          }))
        })), IO.push({
          transform: "rotate(0deg)",
          offset: OO.chargeMs / SO
        }), IO.push({
          transform: "scale(1.12, 0.84)",
          offset: (OO.chargeMs + 40) / SO
        }), IO.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, IO, {
          duration: SO
        });
        const uO = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        TO.forEach(((OO, DO) => {
          const MO = (DO + 1) / (TO.length + .5);
          uO.push({
            opacity: MO,
            transform: `translate(-50%, -50%) scale(${.7+.5*MO})`,
            offset: (80 + (DO + 1) * HO) / SO
          })
        })), uO.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, uO, {
          duration: SO,
          easing: "linear"
        });
        const kO = this.parts.box.querySelector(".GiftBoxCracks");
        kO && this.animate(kO, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: SO,
          easing: "steps(3, end)"
        });
        const {
          x: aO,
          y: QO
        } = this.boxCentre();
        null === MO || void 0 === MO || MO.charge(aO, QO, OO.chargeMs), this.at(SO, (() => {
          this.burst(SO)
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
          timeline: DO,
          tier: MO,
          fx: TO
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const SO = DO => Math.max(0, DO - OO),
          HO = {
            duration: 620,
            easing: lO
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], HO);
        for (const aO of this.parts.lid.querySelectorAll(":scope > *")) this.animate(aO, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], HO);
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
            easing: lO
          }), DO.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: DO.flashAlpha,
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
            easing: lO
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
            easing: lO
          }), DO.kickPx > 0) {
          const OO = DO.kickPx;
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
        NO("pop", MO), NO("sparkle", MO, 2);
        const {
          x: IO,
          y: uO,
          floorY: kO
        } = this.boxCentre();
        null === TO || void 0 === TO || TO.burst(IO, uO, DO.burstParticles, kO), this.at(SO(DO.revealAt), (() => {
          this.reveal()
        })), this.at(SO(DO.cardAt), (() => {
          this.setPhase("card")
        })), this.at(SO(DO.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: OO,
          tier: DO,
          fx: MO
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
          easing: lO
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
        }), NO("sting", DO), null === MO || void 0 === MO || MO.linger(this.boxCentre().x, OO.buttonsAt - OO.revealAt + 1500, OO.rain)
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
    var qO = MO(5008);
    const hO = {
      2: 500,
      3: 1200
    };
    const rO = {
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

    function cO(OO) {
      const DO = rO[OO];
      return {
        ...DO,
        burstAt: DO.chargeMs + DO.hitStopMs
      }
    }
    const JO = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function BO(OO, DO, MO) {
      const TO = document.createElement("canvas"),
        SO = Math.ceil(OO * DO);
      TO.width = SO, TO.height = SO;
      const HO = TO.getContext("2d");
      return HO && MO(HO, SO), {
        image: TO
      }
    }

    function mO(OO, DO) {
      return BO(16, DO, ((DO, MO) => {
        DO.fillStyle = OO, DO.fillRect(.3 * MO, 0, .4 * MO, MO)
      }))
    }

    function FO(OO, DO, MO) {
      return BO(14, MO, ((MO, TO) => {
        MO.fillStyle = DO, MO.fillRect(0, 0, TO, TO), MO.fillStyle = OO, MO.fillRect(0, 0, TO, .35 * TO)
      }))
    }

    function tO(OO, DO) {
      return BO(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, DO, ((DO, MO) => {
        const TO = MO / 2;
        DO.fillStyle = OO, DO.beginPath();
        for (let OO = 0; OO < 10; OO++) {
          const MO = OO % 2 === 0 ? TO : .45 * TO,
            SO = -Math.PI / 2 + OO * Math.PI / 5;
          DO.lineTo(TO + Math.cos(SO) * MO, TO + Math.sin(SO) * MO)
        }
        DO.closePath(), DO.fill()
      }))
    }

    function oO(OO, DO) {
      return BO(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, DO, ((DO, MO) => {
        const TO = DO.createRadialGradient(MO / 2, MO / 2, 0, MO / 2, MO / 2, MO / 2);
        TO.addColorStop(0, "rgba(255,255,255,1)"), TO.addColorStop(.25, OO), TO.addColorStop(1, "rgba(0,0,0,0)"), DO.fillStyle = TO, DO.fillRect(0, 0, MO, MO)
      }))
    }
    const vO = {
      classic: OO => [mO("#e63946", OO), mO("#ffffff", OO), mO("#ffd166", OO), mO("#2a9d8f", OO), tO("#ffd166", OO, 14)],
      blocks: OO => [FO("#6abe30", "#8a5a33", OO), FO("#8a5a33", "#6d4426", OO), FO("#9da3a6", "#7b8083", OO), FO("#7ff3f0", "#3fb7c0", OO)],
      sweater: OO => [oO("#ffffff", OO, 18), oO("#dff3ff", OO, 12), tO("#ffffff", OO, 12)],
      festive: OO => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((DO => function(OO, DO) {
        return BO(26, DO, ((DO, MO) => {
          DO.font = `${Math.round(.8*MO)}px sans-serif`, DO.textAlign = "center", DO.textBaseline = "middle", DO.fillText(OO, MO / 2, MO / 2 + .05 * MO)
        }))
      }(DO, OO)))
    };
    const VO = {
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

    function bO(OO) {
      let [DO, MO] = OO;
      return DO + Math.random() * (MO - DO)
    }

    function GO(OO) {
      return OO[Math.floor(Math.random() * OO.length)]
    }
    class nO {
      constructor(OO, DO) {
        var MO, TO, SO;
        this.canvas = OO, this.options = DO, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.fL = OO => {
          const DO = Math.min(OO - this.lastAt, 50);
          this.lastAt = OO, this.spawnLingering(DO), this.step(DO), this.draw();
          const MO = OO < this.embersUntil || OO < this.rainUntil;
          this.frame = this.particles.length > 0 || MO ? requestAnimationFrame(this.fL) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = OO.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, DO.phone ? 1.5 : 2), this.sprites = (MO = DO.wrap, TO = JO[DO.tier], SO = this.scale, {
          burst: vO[MO](SO),
          spark: oO(TO, SO),
          rain: [tO("#ffc83d", SO, 16), mO("#ffc83d", SO), mO("#fff1b8", SO)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: OO,
          clientHeight: DO
        } = this.canvas;
        this.canvas.width = Math.round(OO * this.scale), this.canvas.height = Math.round(DO * this.scale)
      }
      count(OO) {
        return Math.round(this.options.phone ? OO / 2 : OO)
      }
      add(OO) {
        this.particles.push({
          motion: "fall",
          Gy: 0,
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
      charge(OO, DO, MO) {
        for (let TO = 0; TO < this.count(18 + 8 * this.options.tier); TO++) {
          const TO = Math.random() * Math.PI * 2,
            SO = bO([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: OO,
            y: DO,
            fromX: OO + Math.cos(TO) * SO,
            fromY: DO + Math.sin(TO) * SO,
            size: bO([.5, 1]),
            lifeMs: MO * bO([.55, 1]),
            additive: !0
          })
        }
      }
      burst(OO, DO, MO, TO) {
        const SO = VO[this.options.wrap];
        for (let HO = 0; HO < this.count(MO); HO++) {
          const MO = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            HO = bO(SO.speed);
          this.add({
            sprite: GO(this.sprites.burst),
            x: OO + 30 * (Math.random() - .5),
            y: DO,
            Gy: Math.cos(MO) * HO,
            vy: Math.sin(MO) * HO,
            gravity: SO.gravity,
            drag: SO.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: SO.flutter ? bO([8, 16]) : 0,
            size: bO([.7, 1.15]),
            lifeMs: bO(SO.lifeMs),
            floorY: SO.bounce ? TO : 1 / 0
          })
        }
        for (let HO = 0; HO < this.count(16 + 8 * this.options.tier); HO++) {
          const MO = Math.random() * Math.PI * 2,
            TO = bO([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: OO,
            y: DO,
            Gy: Math.cos(MO) * TO,
            vy: Math.sin(MO) * TO,
            gravity: 200,
            drag: .05,
            size: bO([.4, .9]),
            lifeMs: bO([350, 700]),
            additive: !0
          })
        }
      }
      linger(OO, DO, MO) {
        const TO = performance.now();
        this.embersX = OO, this.embersUntil = TO + DO, this.rainUntil = MO ? TO + Math.min(DO, 1800) : 0, this.wake()
      }
      spawnLingering(OO) {
        const {
          clientWidth: DO,
          clientHeight: MO
        } = this.canvas, TO = performance.now(), SO = (TO < this.embersUntil ? this.count(14) : 0) + (TO < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += SO * OO / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, TO < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: GO(this.sprites.rain),
          x: Math.random() * DO,
          y: -20,
          Gy: 60 * (Math.random() - .5),
          vy: bO([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: bO([6, 12]),
          size: bO([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(DO, 420),
          y: MO * bO([.55, .8]),
          Gy: 20 * (Math.random() - .5),
          vy: -bO([30, 70]),
          drag: .6,
          size: bO([.3, .6]),
          lifeMs: bO([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.fL), this.canvas.style.visibility = "visible")
      }
      step(OO) {
        const DO = OO / 1e3;
        let MO = 0;
        for (const TO of this.particles)
          if (TO.ageMs += OO, !(TO.ageMs >= TO.lifeMs)) {
            if ("converge" === TO.motion) {
              const OO = TO.ageMs / TO.lifeMs,
                DO = OO * OO * OO;
              TO.x = TO.fromX + (TO.toX - TO.fromX) * DO, TO.y = TO.fromY + (TO.toY - TO.fromY) * DO
            } else {
              const OO = Math.pow(1 - TO.drag, DO);
              TO.Gy *= OO, TO.vy = TO.vy * OO + TO.gravity * DO, TO.x += TO.Gy * DO, TO.y += TO.vy * DO, TO.y > TO.floorY && TO.vy > 0 && (TO.y = TO.floorY, TO.vy *= -.35, TO.Gy *= .6, TO.floorY = 1 / 0)
            }
            TO.rotation += TO.spin * DO, TO.flutter += TO.flutterSpeed * DO, this.particles[MO++] = TO
          } this.particles.length = MO
      }
      draw() {
        const OO = this.context;
        if (OO) {
          OO.setTransform(1, 0, 0, 1, 0, 0), OO.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const DO of this.particles) {
            const MO = DO.ageMs / DO.lifeMs,
              TO = "converge" === DO.motion ? .35 + .65 * MO : Math.min(1, 4 * (1 - MO)),
              SO = DO.size,
              HO = Math.cos(DO.rotation) * SO,
              IO = Math.sin(DO.rotation) * SO,
              uO = 0 === DO.flutterSpeed ? 1 : Math.cos(DO.flutter);
            OO.globalAlpha = TO, OO.globalCompositeOperation = DO.additive ? "lighter" : "source-over", OO.setTransform(HO * uO, IO * uO, -IO, HO, DO.x * this.scale, DO.y * this.scale);
            const {
              image: kO
            } = DO.sprite;
            OO.drawImage(kO, -kO.width / 2, -kO.height / 2)
          }
          OO.globalAlpha = 1, OO.globalCompositeOperation = "source-over"
        }
      }
    }
    var OD = MO(4141),
      DD = MO(2042),
      MD = MO(2048),
      TD = MO(3260);
    var SD = MO(4733);
    const HD = 5e3;

    function ID(OO) {
      let {
        request: DO
      } = OO;
      const {
        t: MO
      } = (0, IO.E)(), {
        userContext: SO
      } = (0, xO.d)(), {
        gift: wO,
        preview: KO
      } = DO, {
        isTouchScreen: UO
      } = (0, uO.n)(["isTouchScreen"]), sO = function(OO) {
        var DO;
        const MO = qO.g.find((DO => DO.id === OO));
        return null !== (DO = null === MO || void 0 === MO ? void 0 : MO.id) && void 0 !== DO ? DO : "classic"
      }(wO.wrap), AO = (iO = wO.gems) >= hO[3] ? 3 : iO >= hO[2] ? 2 : 1;
      var iO;
      const YO = `${sO}:t${AO}`,
        [WO] = (0, TO.useState)((() => function(OO, DO) {
          const [MO] = OO.cosmeticPacks;
          let TO = null;
          if ((0, OD.h)(OO) ? TO = "rank" : void 0 === MO && OO.premiumCurrency > 0 && (TO = "gems"), void 0 === MO) return {
            cosmetics: DO,
            badge: TO
          };
          const SO = (0, DD.e)(MO),
            HO = void 0 === SO ? void 0 : MD.e[SO];
          if (void 0 !== HO) return {
            cosmetics: HO.cosmetics,
            badge: TO
          };
          const IO = {
              ...DO
            },
            uO = new Set;
          for (const kO of (0, TD.h)(MO)) {
            const [OO, DO] = kO.split("|");
            uO.has(OO) || (uO.add(OO), IO[OO] = DO)
          }
          return {
            cosmetics: IO,
            badge: TO
          }
        }(wO.items, {
          ...SO.getPlayerCosmetics()
        }))),
        [NO, lO] = (0, TO.useState)("arrive"),
        [rO, BO] = (0, TO.useState)(0),
        [mO, FO] = (0, TO.useState)(!1),
        [tO, oO] = (0, TO.useState)(!1),
        [vO, VO] = (0, TO.useState)(!1),
        bO = (0, TO.useRef)(null),
        GO = (0, TO.useRef)(null),
        ID = {
          box: (0, TO.useRef)(null),
          body: (0, TO.useRef)(null),
          lid: (0, TO.useRef)(null),
          seam: (0, TO.useRef)(null),
          character: (0, TO.useRef)(null),
          ring: (0, TO.useRef)(null),
          beam: (0, TO.useRef)(null),
          flash: (0, TO.useRef)(null),
          shake: (0, TO.useRef)(null),
          canvas: (0, TO.useRef)(null)
        };
      (0, XO.c)("paused"), (0, TO.useEffect)((() => {
        const OO = setTimeout((() => {
          VO(!0)
        }), HD);
        return () => {
          clearTimeout(OO)
        }
      }), []), (0, TO.useEffect)((() => {
        const OO = (0, SD.c)(),
          MO = ID.canvas.current,
          TO = MO && !OO ? new nO(MO, {
            wrap: sO,
            tier: AO,
            phone: UO
          }) : null,
          SO = () => {
            null === TO || void 0 === TO || TO.resize()
          };
        window.addEventListener("resize", SO),
          function(OO) {
            for (const DO of ["wobble", "pop", "sparkle", "sting"]) yO.soundManager.preload(fO(DO, OO))
          }(AO), lO("arrive");
        const HO = new dO({
          box: ID.box.current,
          body: ID.body.current,
          lid: ID.lid.current,
          seam: ID.seam.current,
          character: ID.character.current,
          ring: ID.ring.current,
          beam: ID.beam.current,
          flash: ID.flash.current,
          shake: ID.shake.current
        }, {
          tier: AO,
          timeline: cO(AO),
          reducedMotion: OO,
          fx: TO,
          onPhase: lO,
          onOpened: () => {
            var OO;
            KO || ((0, kO.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: YO
            }), null === (OO = DO.onOpened) || void 0 === OO || OO.call(DO))
          }
        });
        return GO.current = HO, HO.arrive(), () => {
          window.removeEventListener("resize", SO), HO.dispose(), TO && (! function(OO) {
            if (OO.frameMs.length < 10) return;
            const DO = [...OO.frameMs].sort(((OO, DO) => OO - DO)),
              MO = {
                frames: DO.length,
                medianFps: Math.round(1e3 / Math.max(DO[Math.floor(DO.length / 2)], 1)),
                p95FrameMs: Math.round(DO[Math.floor(.95 * DO.length)])
              };
            window.giftOpeningFrames = MO, console.info("[gift-opening] frames", MO)
          }(TO), TO.stop())
        }
      }), [rO]);
      const uD = () => {
          (0, ZO.d)(DO)
        },
        kD = () => {
          var OO;
          KO || (0, kO.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${YO}:${NO}`
          }), null === (OO = GO.current) || void 0 === OO || OO.skip()
        },
        aD = mO || vO,
        QD = "arrive" === NO || "wait" === NO || "charge" === NO,
        LD = "charge" === NO || "reveal" === NO || "card" === NO || "wait" === NO && aD,
        gD = {
          "--gift-tier": JO[AO]
        };
      return (0, pO.jsx)(QO.b, {
        className: "GiftOpeningScreen",
        close: "done" === NO ? uD : LD ? kD : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, pO.jsxs)("div", {
          className: HO()("GiftOpening", `GiftOpeningTier${AO}`, `GiftOpeningPhase_${NO}`),
          style: gD,
          ref: ID.shake,
          children: [(0, pO.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, pO.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, pO.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, pO.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: ID.beam
            }), (0, pO.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: ID.character,
              children: [(0, pO.jsx)(EO.e, {
                ref: bO,
                framing: "store",
                owner: "other",
                turntableFromYaw: QD ? null : aO.e.store.yaw,
                onReady: () => {
                  var OO, DO;
                  null === (OO = bO.current) || void 0 === OO || OO.resetCamera(), null === (DO = bO.current) || void 0 === DO || DO.setAllCosmetics(WO.cosmetics)
                },
                onDrawn: () => {
                  FO(!0)
                },
                onSetupFailed: () => {
                  oO(!0)
                }
              }), !QD && tO && (0, pO.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, pO.jsx)(PO.e, {
                  cosmetics: WO.cosmetics
                })
              }), WO.badge && (0, pO.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === WO.badge ? (0, pO.jsx)(zO.k, {}) : (0, pO.jsx)(gO.b, {
                  name: "bolt"
                })
              })]
            }), (0, pO.jsx)(CO, {
              wrap: sO,
              className: HO()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === NO
              }),
              rootRef: ID.box,
              bodyRef: ID.body,
              lidRef: ID.lid,
              seamRef: ID.seam
            }), (0, pO.jsx)("div", {
              className: "GiftOpeningRing",
              ref: ID.ring
            })]
          }), (0, pO.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: ID.canvas
          }), (0, pO.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: ID.flash
          }), QD && (0, pO.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, pO.jsx)("div", {
              className: "SmallTextBold",
              children: MO("giftOpening:sentYou", {
                name: wO.senderName
              })
            }), (0, pO.jsx)(jO, {
              gift: wO
            })]
          }), "wait" === NO && aD && (0, pO.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: MO("giftOpening:tapToOpen")
          }), (0, pO.jsx)(RO, {
            gift: wO,
            shown: "card" === NO || "done" === NO
          }), "done" !== NO && (0, pO.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": MO("giftOpening:tapToOpen"),
            onClick: () => {
              var OO;
              ("wait" !== NO || aD) && (null === (OO = GO.current) || void 0 === OO || OO.tap())
            }
          }), LD && (0, pO.jsxs)(LO.i, {
            className: "GiftOpeningSkip",
            onClick: kD,
            children: [MO("giftOpening:skip"), " ", (0, pO.jsx)(gO.b, {
              name: "arrow-right"
            })]
          }), "done" === NO && (0, pO.jsx)(eO, {
            gift: wO,
            preview: KO,
            analyticsValue: YO,
            onReplay: () => {
              BO(rO + 1)
            },
            onClose: uD
          })]
        })
      })
    }
  },
  38531: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(3320);

    function SO(OO) {
      return OO === (0, TO.f)().pW ? (0, TO.f)().wW : OO
    }
  },
  38521: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      soundManager: () => jO,
      soundVolumes: () => sO
    });
    var TO = MO(13260),
      SO = MO(861),
      HO = MO(7799),
      IO = MO(13258),
      uO = MO(38528),
      kO = MO(38587),
      aO = MO(38531),
      QO = MO(398),
      LO = MO.n(QO),
      gO = MO(3320),
      zO = MO(38582),
      EO = MO(18),
      PO = MO(13),
      xO = MO(38538),
      XO = MO(38543),
      pO = MO(38551),
      wO = MO(38559),
      CO = MO(38565),
      ZO = MO(38572),
      KO = MO(38579);
    const UO = new Set(["note"]),
      sO = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const AO = {
      stop: () => AO,
      fade: () => AO,
      rate: () => AO,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => AO,
      setPannerAttr: () => AO,
      setPosition: () => AO,
      setMuffle: () => AO
    };
    class RO {
      constructor(OO, DO) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kO.f, this._volumeMultiplier.setMultiplierType("globalVolume", DO), this._howl = (0, uO.countDecodesAs)(new HO.Howl({
          src: [...(0, TO.x)(OO).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DO = this._howl.play(IO.e);
        OO && this._howl.loop(!0, DO);
        let MO = 1;
        (0, IO.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), DO);
        const TO = {
          stop: () => {
            var OO;
            return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(DO), TO
          },
          fade: (OO, MO, SO) => {
            var HO;
            return null === (HO = this.liveHowl()) || void 0 === HO || HO.fade(OO, MO, SO, DO), TO
          },
          rate: OO => {
            var MO;
            return null === (MO = this.liveHowl()) || void 0 === MO || MO.rate(OO, DO), TO
          },
          stopsAtOnce: () => this._howl.playing(DO) && !this._howl._playLock,
          isAlive: () => {
            const OO = this._howl._soundById(DO);
            return !this._loadFailed && !!OO && !OO._ended
          },
          getDurationMs: () => this._howl._soundById(DO) ? 1e3 * this._howl.duration(DO) / this._howl.rate(DO) : 0,
          getVolume: () => MO * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => MO,
          setRelativeVolume: OO => {
            if (OO > 1) throw new Error("Volume should be <= 1");
            MO = PO.e.get("soundOnFromAd") ? OO : 0;
            const SO = this.liveHowl();
            return SO && (0, IO.h)(SO, Math.min(1, MO * this._volumeMultiplier.getTotalMultipliedVal()), DO), TO
          },
          setPannerAttr: OO => {
            let {
              coneInnerAngle: MO,
              coneOuterAngle: SO = 360,
              coneOuterGain: HO,
              distanceModel: IO,
              maxDistance: uO,
              panningModel: kO,
              refDistance: aO,
              rolloffFactor: QO
            } = OO;
            return this._setPannerAttr({
              id: DO,
              coneInnerAngle: MO,
              coneOuterAngle: SO,
              coneOuterGain: HO,
              distanceModel: IO,
              maxDistance: uO,
              panningModel: kO,
              refDistance: aO,
              rolloffFactor: QO
            }), TO
          },
          setPosition: OO => {
            var MO;
            return null === (MO = this.liveHowl()) || void 0 === MO || MO.pos(OO[2], OO[1], OO[0], DO), TO
          },
          setMuffle: OO => {
            const MO = this.liveHowl();
            return MO && (0, KO.e)(MO, DO, OO), TO
          }
        };
        return TO
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, IO.k)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(OO) {
        this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
      }
      _setPannerAttr(OO) {
        let {
          id: DO,
          coneInnerAngle: MO = 360,
          coneOuterAngle: TO = 360,
          coneOuterGain: SO = 0,
          distanceModel: HO = "inverse",
          maxDistance: IO = 1e3,
          panningModel: uO = "HRTF",
          refDistance: kO = zO.h,
          rolloffFactor: aO = 1
        } = OO;
        const QO = this.liveHowl();
        if (null === QO) return;
        QO.pannerAttr({
          coneOuterAngle: TO
        }, DO);
        const LO = {
          coneInnerAngle: MO,
          coneOuterAngle: TO,
          coneOuterGain: SO,
          distanceModel: HO,
          maxDistance: IO,
          panningModel: uO,
          refDistance: kO,
          rolloffFactor: aO
        };
        QO.pannerAttr(LO, DO)
      }
    }
    const jO = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xO.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, EO.k.subscribe("appManagerUpdated|soundVolume", (OO => {
          const DO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const MO of DO) MO.setGlobalVolume(OO)
        }))
      }
      play(OO, DO) {
        var MO;
        let HO, IO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (MO = (0, gO.f)()) || void 0 === MO ? void 0 : MO.wW,
          uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO.e,
          kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zO.h,
          QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var EO;
        (0, gO.f)() ? HO = !!Array.isArray(IO) || (0, aO.e)(IO) !== (null === (EO = (0, gO.f)()) || void 0 === EO ? void 0 : EO.wW): HO = !1;
        const PO = (0, TO.o)(OO),
          XO = this.loadSound(HO ? this.spatialSounds : this.stereoSounds, OO);
        if (!HO) {
          const OO = XO.play(QO);
          return OO.setRelativeVolume(DO), OO
        }
        const pO = (0, gO.f)(),
          wO = Array.isArray(IO) ? IO : pO.pU.gC(IO),
          CO = pO.pU.gC(pO.wW);
        if (!wO || LO().sqrDist(wO, CO) > uO * uO) return AO;
        let KO;
        if (!QO) {
          if (!this.spatialVoices.admit({
              group: UO.has(PO) ? null : (0, xO.j)(OO),
              loudness: (0, xO.g)(DO, LO().KQ(wO, CO), kO),
              startMs: performance.now(),
              getDurationMs: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.getDurationMs()) && void 0 !== OO ? OO : 0
              },
              isAlive: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.isAlive()) && void 0 !== OO && OO
              },
              canStop: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.stopsAtOnce()) && void 0 !== OO && OO
              },
              stop: () => {
                var OO;
                null === (OO = KO) || void 0 === OO || OO.stop()
              }
            })) return AO
        }
        return KO = XO.play(QO), KO.setRelativeVolume(DO), KO.setPannerAttr({
          refDistance: kO
        }), KO.setPosition([wO[0], wO[1] + SO.g.mg * SO.g.playerEyeToHeightRatio, wO[2]]), !QO && (0, ZO.j)() && (0, ZO.f)(PO, OO, wO[0] - CO[0], wO[2] - CO[2]), KO
      }
      preload(OO) {
        const DO = (0, TO.u)(OO) ? [OO] : (0, TO.B)(OO);
        if (0 === DO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
        for (const MO of DO) this.loadSound(this.stereoSounds, MO)
      }
      preloadAtIdle(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO.b;
        const MO = OO.filter((OO => !this.idlePreloads.has(OO)));
        for (const SO of MO) this.idlePreloads.add(SO);
        const TO = this.idlePreloadGeneration;
        (0, pO.e)(MO, {
          ...DO,
          WO: () => TO !== this.idlePreloadGeneration,
          fetchFile: OO => {
            this.idlePreloads.delete(OO);
            try {
              return this.preload(OO), Promise.resolve()
            } catch (DO) {
              return Promise.reject(DO)
            }
          }
        })
      }
      loadSound(OO, DO) {
        const MO = OO[DO];
        if (MO) return MO;
        const SO = this.makeSound(OO, DO);
        for (const IO of null !== (HO = (0, TO.v)(DO)) && void 0 !== HO ? HO : []) {
          var HO;
          OO[IO] || this.makeSound(OO, IO)
        }
        return SO
      }
      makeSound(OO, DO) {
        (0, wO.e)(DO);
        const MO = new RO(DO, PO.e.get("soundVolume"));
        return OO[DO] = MO, MO
      }
      freeSoundsAfterGame() {
        (0, CO.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const OO of [this.stereoSounds, this.spatialSounds])
          for (const [DO, MO] of Object.entries(OO)) !XO.c.has((0, TO.o)(DO)) && MO.loaded() && (MO.unloadOnceIdle(), delete OO[DO])
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);