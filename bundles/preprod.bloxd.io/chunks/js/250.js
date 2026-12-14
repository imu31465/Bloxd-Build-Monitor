export const id = 250;
export const ids = [249, 250];
export const modules = {
  40124: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      GiftOpening: () => xw
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1414),
      YT = NT(26),
      GT = NT(1860),
      oT = NT(37431),
      VT = NT(6490),
      hT = NT(1828),
      mT = NT(1763),
      WT = NT(4044),
      BT = NT(4619),
      FT = NT(4026),
      RT = NT(1337),
      ST = NT(5661),
      AT = NT(1513);
    const DT = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function MT(TT) {
      let {
        wrap: wT,
        className: NT,
        rootRef: dT,
        bodyRef: yT,
        lidRef: xT,
        seamRef: YT
      } = TT;
      const GT = DT[wT];
      return (0, AT.jsxs)("div", {
        className: rT()("GiftBox", `GiftBoxWrap_${wT}`, NT),
        ref: dT,
        children: [(0, AT.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, AT.jsxs)("div", {
          className: "GiftBoxBody",
          ref: yT,
          children: [(0, AT.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, AT.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [GT && (0, AT.jsx)("span", {
                className: "GiftBoxPrint",
                children: GT
              }), "blocks" === wT && (0, AT.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, AT.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, AT.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, AT.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, AT.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, AT.jsxs)("div", {
              className: "GiftBoxLid",
              ref: xT,
              children: [(0, AT.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, AT.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, AT.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, AT.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, AT.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, AT.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, AT.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, AT.jsx)("div", {
            className: "GiftBoxSeam",
            ref: YT
          })]
        })]
      })
    }
    var uT = NT(6293),
      fT = NT(4784),
      kT = NT(3867);

    function XT(TT, wT) {
      const [NT] = wT.cosmeticPacks;
      return void 0 !== NT ? (0, kT.e)(NT) : wT.superDays > 0 ? TT("paymentHistory:superRankDays", {
        count: wT.superDays
      }) : wT.hyperDays > 0 ? TT("paymentHistory:hyperRankDays", {
        count: wT.hyperDays
      }) : void 0 !== wT.seasonPassLevel ? TT("paymentHistory:seasonPassLevel", {
        level: wT.seasonPassLevel
      }) : TT("paymentHistory:premiumCurrency", {
        count: wT.premiumCurrency
      })
    }

    function UT(TT) {
      var wT, NT;
      const {
        t: dT
      } = (0, xT.G)(), yT = (0, fT.g)(null !== (wT = TT.message) && void 0 !== wT ? wT : "");
      return null === yT ? null : dT(yT.key, {
        name: TT.recipientName,
        tier: null !== (NT = TT.tierLabel) && void 0 !== NT ? NT : ""
      })
    }

    function lT(TT) {
      let {
        gift: wT,
        shown: NT
      } = TT;
      const {
        t: dT
      } = (0, xT.G)(), yT = UT(wT);
      return (0, AT.jsxs)("div", {
        className: rT()("GiftOpeningCard", {
          GiftOpeningCardShown: NT
        }),
        children: [(0, AT.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: XT(dT, wT.items)
        }), null !== yT && (0, AT.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: yT
        }), (0, AT.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: wT.senderName
        })]
      })
    }

    function bT(TT) {
      let {
        gift: wT
      } = TT;
      const NT = UT(wT);
      return null === NT ? null : (0, AT.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${NT}"`
      })
    }

    function gT(TT) {
      let {
        gift: wT,
        preview: NT,
        analyticsValue: dT,
        onReplay: yT,
        onClose: rT
      } = TT;
      const {
        t: oT
      } = (0, xT.G)(), {
        gameState: VT
      } = (0, YT.i)(["gameState"]), WT = !NT && wT.items.cosmeticPacks.length > 0 && !(0, YT.d)(VT);
      return (0, AT.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [NT && (0, AT.jsxs)(hT.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: yT,
          children: [(0, AT.jsx)(mT.d, {
            name: "rotate-right"
          }), " ", oT("giftOpening:replay")]
        }), WT && (0, AT.jsx)(hT.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, GT.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: dT
            }), (0, kT.l)(), rT()
          },
          children: oT("general:customize")
        }), (0, AT.jsx)(hT.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !WT,
          touchPressOn: "pointerup",
          onClick: rT,
          children: oT(NT ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var eT = NT(37034);
    const LT = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      ET = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      iT = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function cT(TT, wT) {
      return "sting" === TT ? LT[wT] : ET[TT]
    }

    function KT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        eT.soundManager.play(cT(TT, wT), iT[TT]).rate(Math.pow(2, 2 * NT / 12))
      } catch (dT) {
        console.warn("[gift-opening] a sound failed to play", dT)
      }
    }
    const jT = "cubic-bezier(0.22, 1, 0.36, 1)";
    class PT {
      constructor(TT, wT) {
        this.parts = TT, this.options = wT, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(TT) {
        this.phase = TT, this.options.onPhase(TT)
      }
      at(TT, wT) {
        this.timers.push(setTimeout(wT, TT))
      }
      animate(TT, wT, NT) {
        this.animations.push(TT.animate(wT, {
          fill: "forwards",
          ...NT
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: TT,
          reducedMotion: wT
        } = this.options, NT = wT ? [{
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
        this.animate(this.parts.body, NT, {
          duration: wT ? 200 : TT.arriveMs,
          fill: "none"
        }), this.at(wT ? 200 : TT.arriveMs, (() => {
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
        }), KT("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: TT,
          tier: wT,
          fx: NT
        } = this.options;
        this.setPhase("charge");
        const dT = TT.wobbles,
          yT = TT.burstAt,
          rT = (TT.chargeMs - 80) / dT.length,
          xT = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / yT
          }];
        dT.forEach(((TT, NT) => {
          const dT = 80 + NT * rT;
          xT.push({
            transform: `rotate(${TT}deg) translateX(${.3*TT}px)`,
            offset: (dT + .3 * rT) / yT
          }), xT.push({
            transform: `rotate(${-TT}deg) translateX(${.3*-TT}px)`,
            offset: (dT + .75 * rT) / yT
          }), this.at(dT, (() => {
            KT("wobble", wT, NT)
          }))
        })), xT.push({
          transform: "rotate(0deg)",
          offset: TT.chargeMs / yT
        }), xT.push({
          transform: "scale(1.12, 0.84)",
          offset: (TT.chargeMs + 40) / yT
        }), xT.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, xT, {
          duration: yT
        });
        const YT = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        dT.forEach(((TT, wT) => {
          const NT = (wT + 1) / (dT.length + .5);
          YT.push({
            opacity: NT,
            transform: `translate(-50%, -50%) scale(${.7+.5*NT})`,
            offset: (80 + (wT + 1) * rT) / yT
          })
        })), YT.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, YT, {
          duration: yT,
          easing: "linear"
        });
        const GT = this.parts.box.querySelector(".GiftBoxCracks");
        GT && this.animate(GT, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: yT,
          easing: "steps(3, end)"
        });
        const {
          x: oT,
          y: VT
        } = this.boxCentre();
        null === NT || void 0 === NT || NT.charge(oT, VT, TT.chargeMs), this.at(yT, (() => {
          this.burst(yT)
        }))
      }
      boxCentre() {
        const TT = this.parts.box.getBoundingClientRect();
        return {
          x: TT.left + TT.width / 2,
          y: TT.top + .45 * TT.height,
          floorY: TT.bottom
        }
      }
      burst(TT) {
        const {
          timeline: wT,
          tier: NT,
          fx: dT
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const yT = wT => Math.max(0, wT - TT),
          rT = {
            duration: 620,
            easing: jT
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], rT);
        for (const oT of this.parts.lid.querySelectorAll(":scope > *")) this.animate(oT, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], rT);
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
            easing: jT
          }), wT.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: wT.flashAlpha,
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
            easing: jT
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
            easing: jT
          }), wT.kickPx > 0) {
          const TT = wT.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${TT}px, ${-TT}px)`
          }, {
            transform: `translate(${.7*-TT}px, ${.5*TT}px)`
          }, {
            transform: `translate(${.4*TT}px, ${.3*TT}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        KT("pop", NT), KT("sparkle", NT, 2);
        const {
          x: xT,
          y: YT,
          floorY: GT
        } = this.boxCentre();
        null === dT || void 0 === dT || dT.burst(xT, YT, wT.burstParticles, GT), this.at(yT(wT.revealAt), (() => {
          this.reveal()
        })), this.at(yT(wT.cardAt), (() => {
          this.setPhase("card")
        })), this.at(yT(wT.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: TT,
          tier: wT,
          fx: NT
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
          easing: jT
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
        }), KT("sting", wT), null === NT || void 0 === NT || NT.linger(this.boxCentre().x, TT.buttonsAt - TT.revealAt + 1500, TT.rain)
      }
      skip() {
        var TT;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (TT = this.options.fx) || void 0 === TT || TT.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const TT of this.animations) TT.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const TT of this.timers) clearTimeout(TT);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var qT = NT(4787);
    const zT = {
      2: 500,
      3: 1200
    };
    const sT = {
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

    function aT(TT) {
      const wT = sT[TT];
      return {
        ...wT,
        burstAt: wT.chargeMs + wT.hitStopMs
      }
    }
    const pT = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function nT(TT, wT, NT) {
      const dT = document.createElement("canvas"),
        yT = Math.ceil(TT * wT);
      dT.width = yT, dT.height = yT;
      const rT = dT.getContext("2d");
      return rT && NT(rT, yT), {
        image: dT
      }
    }

    function vT(TT, wT) {
      return nT(16, wT, ((wT, NT) => {
        wT.fillStyle = TT, wT.fillRect(.3 * NT, 0, .4 * NT, NT)
      }))
    }

    function JT(TT, wT, NT) {
      return nT(14, NT, ((NT, dT) => {
        NT.fillStyle = wT, NT.fillRect(0, 0, dT, dT), NT.fillStyle = TT, NT.fillRect(0, 0, dT, .35 * dT)
      }))
    }

    function OT(TT, wT) {
      return nT(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, wT, ((wT, NT) => {
        const dT = NT / 2;
        wT.fillStyle = TT, wT.beginPath();
        for (let TT = 0; TT < 10; TT++) {
          const NT = TT % 2 === 0 ? dT : .45 * dT,
            yT = -Math.PI / 2 + TT * Math.PI / 5;
          wT.lineTo(dT + Math.cos(yT) * NT, dT + Math.sin(yT) * NT)
        }
        wT.closePath(), wT.fill()
      }))
    }

    function CT(TT, wT) {
      return nT(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, wT, ((wT, NT) => {
        const dT = wT.createRadialGradient(NT / 2, NT / 2, 0, NT / 2, NT / 2, NT / 2);
        dT.addColorStop(0, "rgba(255,255,255,1)"), dT.addColorStop(.25, TT), dT.addColorStop(1, "rgba(0,0,0,0)"), wT.fillStyle = dT, wT.fillRect(0, 0, NT, NT)
      }))
    }
    const ZT = {
      classic: TT => [vT("#e63946", TT), vT("#ffffff", TT), vT("#ffd166", TT), vT("#2a9d8f", TT), OT("#ffd166", TT, 14)],
      blocks: TT => [JT("#6abe30", "#8a5a33", TT), JT("#8a5a33", "#6d4426", TT), JT("#9da3a6", "#7b8083", TT), JT("#7ff3f0", "#3fb7c0", TT)],
      sweater: TT => [CT("#ffffff", TT, 18), CT("#dff3ff", TT, 12), OT("#ffffff", TT, 12)],
      festive: TT => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((wT => function(TT, wT) {
        return nT(26, wT, ((wT, NT) => {
          wT.font = `${Math.round(.8*NT)}px sans-serif`, wT.textAlign = "center", wT.textBaseline = "middle", wT.fillText(TT, NT / 2, NT / 2 + .05 * NT)
        }))
      }(wT, TT)))
    };
    const IT = {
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

    function tT(TT) {
      let [wT, NT] = TT;
      return wT + Math.random() * (NT - wT)
    }

    function QT(TT) {
      return TT[Math.floor(Math.random() * TT.length)]
    }
    class HT {
      constructor(TT, wT) {
        var NT, dT, yT;
        this.canvas = TT, this.options = wT, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.wm = TT => {
          const wT = Math.min(TT - this.lastAt, 50);
          this.lastAt = TT, this.spawnLingering(wT), this.step(wT), this.draw();
          const NT = TT < this.embersUntil || TT < this.rainUntil;
          this.frame = this.particles.length > 0 || NT ? requestAnimationFrame(this.wm) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = TT.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, wT.phone ? 1.5 : 2), this.sprites = (NT = wT.wrap, dT = pT[wT.tier], yT = this.scale, {
          burst: ZT[NT](yT),
          spark: CT(dT, yT),
          rain: [OT("#ffc83d", yT, 16), vT("#ffc83d", yT), vT("#fff1b8", yT)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: TT,
          clientHeight: wT
        } = this.canvas;
        this.canvas.width = Math.round(TT * this.scale), this.canvas.height = Math.round(wT * this.scale)
      }
      count(TT) {
        return Math.round(this.options.phone ? TT / 2 : TT)
      }
      add(TT) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: TT.x,
          fromY: TT.y,
          toX: TT.x,
          toY: TT.y,
          floorY: 1 / 0,
          additive: !1,
          ...TT,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(TT, wT, NT) {
        for (let dT = 0; dT < this.count(18 + 8 * this.options.tier); dT++) {
          const dT = Math.random() * Math.PI * 2,
            yT = tT([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: TT,
            y: wT,
            fromX: TT + Math.cos(dT) * yT,
            fromY: wT + Math.sin(dT) * yT,
            size: tT([.5, 1]),
            lifeMs: NT * tT([.55, 1]),
            additive: !0
          })
        }
      }
      burst(TT, wT, NT, dT) {
        const yT = IT[this.options.wrap];
        for (let rT = 0; rT < this.count(NT); rT++) {
          const NT = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            rT = tT(yT.speed);
          this.add({
            sprite: QT(this.sprites.burst),
            x: TT + 30 * (Math.random() - .5),
            y: wT,
            vx: Math.cos(NT) * rT,
            vy: Math.sin(NT) * rT,
            gravity: yT.gravity,
            drag: yT.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: yT.flutter ? tT([8, 16]) : 0,
            size: tT([.7, 1.15]),
            lifeMs: tT(yT.lifeMs),
            floorY: yT.bounce ? dT : 1 / 0
          })
        }
        for (let rT = 0; rT < this.count(16 + 8 * this.options.tier); rT++) {
          const NT = Math.random() * Math.PI * 2,
            dT = tT([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: TT,
            y: wT,
            vx: Math.cos(NT) * dT,
            vy: Math.sin(NT) * dT,
            gravity: 200,
            drag: .05,
            size: tT([.4, .9]),
            lifeMs: tT([350, 700]),
            additive: !0
          })
        }
      }
      linger(TT, wT, NT) {
        const dT = performance.now();
        this.embersX = TT, this.embersUntil = dT + wT, this.rainUntil = NT ? dT + Math.min(wT, 1800) : 0, this.wake()
      }
      spawnLingering(TT) {
        const {
          clientWidth: wT,
          clientHeight: NT
        } = this.canvas, dT = performance.now(), yT = (dT < this.embersUntil ? this.count(14) : 0) + (dT < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += yT * TT / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, dT < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: QT(this.sprites.rain),
          x: Math.random() * wT,
          y: -20,
          vx: 60 * (Math.random() - .5),
          vy: tT([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: tT([6, 12]),
          size: tT([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(wT, 420),
          y: NT * tT([.55, .8]),
          vx: 20 * (Math.random() - .5),
          vy: -tT([30, 70]),
          drag: .6,
          size: tT([.3, .6]),
          lifeMs: tT([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var TT;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (TT = this.context) || void 0 === TT || TT.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.wm), this.canvas.style.visibility = "visible")
      }
      step(TT) {
        const wT = TT / 1e3;
        let NT = 0;
        for (const dT of this.particles)
          if (dT.ageMs += TT, !(dT.ageMs >= dT.lifeMs)) {
            if ("converge" === dT.motion) {
              const TT = dT.ageMs / dT.lifeMs,
                wT = TT * TT * TT;
              dT.x = dT.fromX + (dT.toX - dT.fromX) * wT, dT.y = dT.fromY + (dT.toY - dT.fromY) * wT
            } else {
              const TT = Math.pow(1 - dT.drag, wT);
              dT.vx *= TT, dT.vy = dT.vy * TT + dT.gravity * wT, dT.x += dT.vx * wT, dT.y += dT.vy * wT, dT.y > dT.floorY && dT.vy > 0 && (dT.y = dT.floorY, dT.vy *= -.35, dT.vx *= .6, dT.floorY = 1 / 0)
            }
            dT.rotation += dT.spin * wT, dT.flutter += dT.flutterSpeed * wT, this.particles[NT++] = dT
          } this.particles.length = NT
      }
      draw() {
        const TT = this.context;
        if (TT) {
          TT.setTransform(1, 0, 0, 1, 0, 0), TT.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const wT of this.particles) {
            const NT = wT.ageMs / wT.lifeMs,
              dT = "converge" === wT.motion ? .35 + .65 * NT : Math.min(1, 4 * (1 - NT)),
              yT = wT.size,
              rT = Math.cos(wT.rotation) * yT,
              xT = Math.sin(wT.rotation) * yT,
              YT = 0 === wT.flutterSpeed ? 1 : Math.cos(wT.flutter);
            TT.globalAlpha = dT, TT.globalCompositeOperation = wT.additive ? "lighter" : "source-over", TT.setTransform(rT * YT, xT * YT, -xT, rT, wT.x * this.scale, wT.y * this.scale);
            const {
              image: GT
            } = wT.sprite;
            TT.drawImage(GT, -GT.width / 2, -GT.height / 2)
          }
          TT.globalAlpha = 1, TT.globalCompositeOperation = "source-over"
        }
      }
    }
    var Tw = NT(3998),
      ww = NT(1938),
      Nw = NT(1944),
      dw = NT(3122);
    var yw = NT(4536);
    const rw = 5e3;

    function xw(TT) {
      let {
        request: wT
      } = TT;
      const {
        t: NT
      } = (0, xT.G)(), {
        userContext: yT
      } = (0, RT.b)(), {
        gift: DT,
        preview: fT
      } = wT, {
        isTouchScreen: kT
      } = (0, YT.i)(["isTouchScreen"]), XT = function(TT) {
        var wT;
        const NT = qT.g.find((wT => wT.id === TT));
        return null !== (wT = null === NT || void 0 === NT ? void 0 : NT.id) && void 0 !== wT ? wT : "classic"
      }(DT.wrap), UT = (LT = DT.gems) >= zT[3] ? 3 : LT >= zT[2] ? 2 : 1;
      var LT;
      const ET = `${XT}:t${UT}`,
        [iT] = (0, dT.useState)((() => function(TT, wT) {
          const [NT] = TT.cosmeticPacks;
          let dT = null;
          if ((0, Tw.e)(TT) ? dT = "rank" : void 0 === NT && TT.premiumCurrency > 0 && (dT = "gems"), void 0 === NT) return {
            cosmetics: wT,
            badge: dT
          };
          const yT = (0, ww.c)(NT),
            rT = void 0 === yT ? void 0 : Nw.c[yT];
          if (void 0 !== rT) return {
            cosmetics: rT.cosmetics,
            badge: dT
          };
          const xT = {
              ...wT
            },
            YT = new Set;
          for (const GT of (0, dw.g)(NT)) {
            const [TT, wT] = GT.split("|");
            YT.has(TT) || (YT.add(TT), xT[TT] = wT)
          }
          return {
            cosmetics: xT,
            badge: dT
          }
        }(DT.items, {
          ...yT.getPlayerCosmetics()
        }))),
        [KT, jT] = (0, dT.useState)("arrive"),
        [sT, nT] = (0, dT.useState)(0),
        [vT, JT] = (0, dT.useState)(!1),
        [OT, CT] = (0, dT.useState)(!1),
        ZT = (0, dT.useRef)(null),
        IT = (0, dT.useRef)(null),
        tT = {
          box: (0, dT.useRef)(null),
          body: (0, dT.useRef)(null),
          lid: (0, dT.useRef)(null),
          seam: (0, dT.useRef)(null),
          character: (0, dT.useRef)(null),
          ring: (0, dT.useRef)(null),
          beam: (0, dT.useRef)(null),
          flash: (0, dT.useRef)(null),
          shake: (0, dT.useRef)(null),
          canvas: (0, dT.useRef)(null)
        };
      (0, ST.g)("paused"), (0, dT.useEffect)((() => {
        const TT = setTimeout((() => {
          CT(!0)
        }), rw);
        return () => {
          clearTimeout(TT)
        }
      }), []), (0, dT.useEffect)((() => {
        const TT = (0, yw.c)(),
          NT = tT.canvas.current,
          dT = NT && !TT ? new HT(NT, {
            wrap: XT,
            tier: UT,
            phone: kT
          }) : null,
          yT = () => {
            null === dT || void 0 === dT || dT.resize()
          };
        window.addEventListener("resize", yT),
          function(TT) {
            for (const wT of ["wobble", "pop", "sparkle", "sting"]) eT.soundManager.preload(cT(wT, TT))
          }(UT), jT("arrive");
        const rT = new PT({
          box: tT.box.current,
          body: tT.body.current,
          lid: tT.lid.current,
          seam: tT.seam.current,
          character: tT.character.current,
          ring: tT.ring.current,
          beam: tT.beam.current,
          flash: tT.flash.current,
          shake: tT.shake.current
        }, {
          tier: UT,
          timeline: aT(UT),
          reducedMotion: TT,
          fx: dT,
          onPhase: jT,
          onOpened: () => {
            var TT;
            fT || ((0, GT.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: ET
            }), null === (TT = wT.onOpened) || void 0 === TT || TT.call(wT))
          }
        });
        return IT.current = rT, rT.arrive(), () => {
          window.removeEventListener("resize", yT), rT.dispose(), dT && (! function(TT) {
            if (TT.frameMs.length < 10) return;
            const wT = [...TT.frameMs].sort(((TT, wT) => TT - wT)),
              NT = {
                frames: wT.length,
                medianFps: Math.round(1e3 / Math.max(wT[Math.floor(wT.length / 2)], 1)),
                p95FrameMs: Math.round(wT[Math.floor(.95 * wT.length)])
              };
            window.giftOpeningFrames = NT, console.info("[gift-opening] frames", NT)
          }(dT), dT.stop())
        }
      }), [sT]);
      const QT = () => {
          (0, uT.d)(wT)
        },
        xw = () => {
          var TT;
          fT || (0, GT.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${ET}:${KT}`
          }), null === (TT = IT.current) || void 0 === TT || TT.skip()
        },
        Yw = vT || OT,
        Gw = "arrive" === KT || "wait" === KT || "charge" === KT,
        ow = "charge" === KT || "reveal" === KT || "card" === KT || "wait" === KT && Yw,
        Vw = {
          "--gift-tier": pT[UT]
        };
      return (0, AT.jsx)(VT.e, {
        className: "GiftOpeningScreen",
        close: "done" === KT ? QT : ow ? xw : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, AT.jsxs)("div", {
          className: rT()("GiftOpening", `GiftOpeningTier${UT}`, `GiftOpeningPhase_${KT}`, {
            GiftOpeningDrawn: vT
          }),
          style: Vw,
          ref: tT.shake,
          children: [(0, AT.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, AT.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, AT.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, AT.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: tT.beam
            }), (0, AT.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: tT.character,
              children: [(0, AT.jsx)(dT.Suspense, {
                fallback: null,
                children: (0, AT.jsx)(BT.d, {
                  ref: ZT,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: Gw ? null : oT.c.store.yaw,
                  onReady: () => {
                    var TT, wT;
                    null === (TT = ZT.current) || void 0 === TT || TT.resetCamera(), null === (wT = ZT.current) || void 0 === wT || wT.setAllCosmetics(iT.cosmetics)
                  },
                  onDrawn: () => {
                    JT(!0)
                  }
                })
              }), !Gw && !vT && (0, AT.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, AT.jsx)(FT.d, {
                  cosmetics: iT.cosmetics
                })
              }), iT.badge && (0, AT.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === iT.badge ? (0, AT.jsx)(WT.e, {}) : (0, AT.jsx)(mT.d, {
                  name: "bolt"
                })
              })]
            }), (0, AT.jsx)(MT, {
              wrap: XT,
              className: rT()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === KT
              }),
              rootRef: tT.box,
              bodyRef: tT.body,
              lidRef: tT.lid,
              seamRef: tT.seam
            }), (0, AT.jsx)("div", {
              className: "GiftOpeningRing",
              ref: tT.ring
            })]
          }), (0, AT.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: tT.canvas
          }), (0, AT.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: tT.flash
          }), Gw && (0, AT.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, AT.jsx)("div", {
              className: "SmallTextBold",
              children: NT("giftOpening:sentYou", {
                name: DT.senderName
              })
            }), (0, AT.jsx)(bT, {
              gift: DT
            })]
          }), "wait" === KT && Yw && (0, AT.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: NT("giftOpening:tapToOpen")
          }), (0, AT.jsx)(lT, {
            gift: DT,
            shown: "card" === KT || "done" === KT
          }), "done" !== KT && (0, AT.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": NT("giftOpening:tapToOpen"),
            onClick: () => {
              var TT;
              ("wait" !== KT || Yw) && (null === (TT = IT.current) || void 0 === TT || TT.tap())
            }
          }), ow && (0, AT.jsxs)(hT.j, {
            className: "GiftOpeningSkip",
            onClick: xw,
            children: [NT("giftOpening:skip"), " ", (0, AT.jsx)(mT.d, {
              name: "arrow-right"
            })]
          }), "done" === KT && (0, AT.jsx)(gT, {
            gift: DT,
            preview: fT,
            analyticsValue: ET,
            onReplay: () => {
              nT(sT + 1)
            },
            onClose: QT
          })]
        })
      })
    }
  },
  37431: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT
    });
    const dT = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      yT = {
        ...dT,
        radius: 33,
        target: [0, 3.9, 0]
      },
      rT = {
        player: dT,
        store: yT,
        showcase: {
          ...yT,
          target: [0, 1.9, 0]
        }
      }
  },
  37048: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(3200);

    function yT(TT) {
      return TT === (0, dT.e)().ZC ? (0, dT.e)().wZ : TT
    }
  },
  37034: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      soundManager: () => bT,
      soundVolumes: () => XT
    });
    var dT = NT(12045),
      yT = NT(884),
      rT = NT(7311),
      xT = NT(12043),
      YT = NT(37039),
      GT = NT(37087),
      oT = NT(37048),
      VT = NT(443),
      hT = NT.n(VT),
      mT = NT(3200),
      WT = NT(37079),
      BT = NT(32),
      FT = NT(26),
      RT = NT(37052),
      ST = NT(37054),
      AT = NT(37056),
      DT = NT(37058),
      MT = NT(37073),
      uT = NT(37075),
      fT = NT(37077);
    const kT = new Set(["note"]),
      XT = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const UT = {
      stop: () => UT,
      fade: () => UT,
      rate: () => UT,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => UT,
      setPannerAttr: () => UT,
      setPosition: () => UT,
      setMuffle: () => UT
    };
    class lT {
      constructor(TT, wT) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new GT.h, this._volumeMultiplier.setMultiplierType("globalVolume", wT), this._howl = (0, YT.countDecodesAs)(new rT.Howl({
          src: [...(0, dT.q)(TT).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const wT = this._howl.play(xT.b);
        TT && this._howl.loop(!0, wT);
        let NT = 1;
        (0, xT.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), wT);
        const dT = {
          stop: () => {
            var TT;
            return null === (TT = this.liveHowl()) || void 0 === TT || TT.stop(wT), dT
          },
          fade: (TT, NT, yT) => {
            var rT;
            return null === (rT = this.liveHowl()) || void 0 === rT || rT.fade(TT, NT, yT, wT), dT
          },
          rate: TT => {
            var NT;
            return null === (NT = this.liveHowl()) || void 0 === NT || NT.rate(TT, wT), dT
          },
          stopsAtOnce: () => this._howl.playing(wT) && !this._howl._playLock,
          isAlive: () => {
            const TT = this._howl._soundById(wT);
            return !this._loadFailed && !!TT && !TT._ended
          },
          getDurationMs: () => this._howl._soundById(wT) ? 1e3 * this._howl.duration(wT) / this._howl.rate(wT) : 0,
          getVolume: () => NT * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => NT,
          setRelativeVolume: TT => {
            if (TT > 1) throw new Error("Volume should be <= 1");
            NT = FT.b.get("soundOnFromAd") ? TT : 0;
            const yT = this.liveHowl();
            return yT && (0, xT.f)(yT, Math.min(1, NT * this._volumeMultiplier.getTotalMultipliedVal()), wT), dT
          },
          setPannerAttr: TT => {
            let {
              coneInnerAngle: NT,
              coneOuterAngle: yT = 360,
              coneOuterGain: rT,
              distanceModel: xT,
              maxDistance: YT,
              panningModel: GT,
              refDistance: oT,
              rolloffFactor: VT
            } = TT;
            return this._setPannerAttr({
              id: wT,
              coneInnerAngle: NT,
              coneOuterAngle: yT,
              coneOuterGain: rT,
              distanceModel: xT,
              maxDistance: YT,
              panningModel: GT,
              refDistance: oT,
              rolloffFactor: VT
            }), dT
          },
          setPosition: TT => {
            var NT;
            return null === (NT = this.liveHowl()) || void 0 === NT || NT.pos(TT[2], TT[1], TT[0], wT), dT
          },
          setMuffle: TT => {
            const NT = this.liveHowl();
            return NT && (0, fT.d)(NT, wT, TT), dT
          }
        };
        return dT
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, xT.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(TT) {
        this._volumeMultiplier.setMultiplierType("globalVolume", TT), this._howl.volume(TT)
      }
      _setPannerAttr(TT) {
        let {
          id: wT,
          coneInnerAngle: NT = 360,
          coneOuterAngle: dT = 360,
          coneOuterGain: yT = 0,
          distanceModel: rT = "inverse",
          maxDistance: xT = 1e3,
          panningModel: YT = "HRTF",
          refDistance: GT = WT.d,
          rolloffFactor: oT = 1
        } = TT;
        const VT = this.liveHowl();
        if (null === VT) return;
        VT.pannerAttr({
          coneOuterAngle: dT
        }, wT);
        const hT = {
          coneInnerAngle: NT,
          coneOuterAngle: dT,
          coneOuterGain: yT,
          distanceModel: rT,
          maxDistance: xT,
          panningModel: YT,
          refDistance: GT,
          rolloffFactor: oT
        };
        VT.pannerAttr(hT, wT)
      }
    }
    const bT = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new RT.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, BT.h.subscribe("appManagerUpdated|soundVolume", (TT => {
          const wT = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const NT of wT) NT.setGlobalVolume(TT)
        }))
      }
      play(TT, wT) {
        var NT;
        let rT, xT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (NT = (0, mT.e)()) || void 0 === NT ? void 0 : NT.wZ,
          YT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WT.c,
          GT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : WT.d,
          VT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var BT;
        (0, mT.e)() ? rT = !!Array.isArray(xT) || (0, oT.b)(xT) !== (null === (BT = (0, mT.e)()) || void 0 === BT ? void 0 : BT.wZ): rT = !1;
        const FT = (0, dT.k)(TT),
          ST = this.loadSound(rT ? this.spatialSounds : this.stereoSounds, TT);
        if (!rT) {
          const TT = ST.play(VT);
          return TT.setRelativeVolume(wT), TT
        }
        const AT = (0, mT.e)(),
          DT = Array.isArray(xT) ? xT : AT.lK.XM(xT),
          MT = AT.lK.XM(AT.wZ);
        if (!DT || hT().sqrDist(DT, MT) > YT * YT) return UT;
        let fT;
        if (!VT) {
          if (!this.spatialVoices.admit({
              group: kT.has(FT) ? null : (0, RT.m)(TT),
              loudness: (0, RT.i)(wT, hT().gx(DT, MT), GT),
              startMs: performance.now(),
              getDurationMs: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.getDurationMs()) && void 0 !== TT ? TT : 0
              },
              isAlive: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.isAlive()) && void 0 !== TT && TT
              },
              canStop: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.stopsAtOnce()) && void 0 !== TT && TT
              },
              stop: () => {
                var TT;
                null === (TT = fT) || void 0 === TT || TT.stop()
              }
            })) return UT
        }
        return fT = ST.play(VT), fT.setRelativeVolume(wT), fT.setPannerAttr({
          refDistance: GT
        }), fT.setPosition([DT[0], DT[1] + yT.e.FW * yT.e.playerEyeToHeightRatio, DT[2]]), !VT && (0, uT.i)() && (0, uT.f)(FT, TT, DT[0] - MT[0], DT[2] - MT[2]), fT
      }
      preload(TT) {
        const wT = (0, dT.n)(TT) ? [TT] : (0, dT.r)(TT);
        if (0 === wT.length) throw new Error(`Invalid sound name ${TT} (no sound has it or starts with it)`);
        for (const NT of wT) this.loadSound(this.stereoSounds, NT)
      }
      preloadAtIdle(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT.c;
        const NT = TT.filter((TT => !this.idlePreloads.has(TT)));
        for (const yT of NT) this.idlePreloads.add(yT);
        const dT = this.idlePreloadGeneration;
        (0, AT.b)(NT, {
          ...wT,
          Vd: () => dT !== this.idlePreloadGeneration,
          fetchFile: TT => {
            this.idlePreloads.delete(TT);
            try {
              return this.preload(TT), Promise.resolve()
            } catch (wT) {
              return Promise.reject(wT)
            }
          }
        })
      }
      loadSound(TT, wT) {
        const NT = TT[wT];
        if (NT) return NT;
        const yT = this.makeSound(TT, wT);
        for (const xT of null !== (rT = (0, dT.o)(wT)) && void 0 !== rT ? rT : []) {
          var rT;
          TT[xT] || this.makeSound(TT, xT)
        }
        return yT
      }
      makeSound(TT, wT) {
        (0, DT.f)(wT);
        const NT = new lT(wT, FT.b.get("soundVolume"));
        return TT[wT] = NT, NT
      }
      freeSoundsAfterGame() {
        (0, MT.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const TT of [this.stereoSounds, this.spatialSounds])
          for (const [wT, NT] of Object.entries(TT)) !ST.b.has((0, dT.k)(wT)) && NT.loaded() && (NT.unloadOnceIdle(), delete TT[wT])
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);