export const id = 275;
export const ids = [274, 275];
export const modules = {
  41657: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      GiftOpening: () => pP
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1527),
      pw = Uw(18),
      ow = Uw(1972),
      Lw = Uw(4905),
      Kw = Uw(6985),
      tw = Uw(1943),
      ew = Uw(1853),
      Qw = Uw(4297),
      hw = Uw(4891),
      Ew = Uw(4290),
      Zw = Uw(1455),
      gw = Uw(6024),
      Ww = Uw(1428);
    const nw = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function sw(ww) {
      let {
        wrap: Pw,
        className: Uw,
        rootRef: Fw,
        bodyRef: Dw,
        lidRef: jw,
        seamRef: pw
      } = ww;
      const ow = nw[Pw];
      return (0, Ww.jsxs)("div", {
        className: uw()("GiftBox", `GiftBoxWrap_${Pw}`, Uw),
        ref: Fw,
        children: [(0, Ww.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, Ww.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Dw,
          children: [(0, Ww.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, Ww.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [ow && (0, Ww.jsx)("span", {
                className: "GiftBoxPrint",
                children: ow
              }), "blocks" === Pw && (0, Ww.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, Ww.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, Ww.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, Ww.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, Ww.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, Ww.jsxs)("div", {
              className: "GiftBoxLid",
              ref: jw,
              children: [(0, Ww.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, Ww.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, Ww.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, Ww.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, Ww.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, Ww.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, Ww.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, Ww.jsx)("div", {
            className: "GiftBoxSeam",
            ref: pw
          })]
        })]
      })
    }
    var aw = Uw(6748),
      Aw = Uw(5086),
      lw = Uw(4109);

    function dw(ww, Pw) {
      const [Uw] = Pw.cosmeticPacks;
      return void 0 !== Uw ? (0, lw.l)(Uw) : Pw.superDays > 0 ? ww("paymentHistory:superRankDays", {
        count: Pw.superDays
      }) : Pw.hyperDays > 0 ? ww("paymentHistory:hyperRankDays", {
        count: Pw.hyperDays
      }) : void 0 !== Pw.seasonPassLevel ? ww("paymentHistory:seasonPassLevel", {
        level: Pw.seasonPassLevel
      }) : ww("paymentHistory:premiumCurrency", {
        count: Pw.premiumCurrency
      })
    }

    function Hw(ww) {
      var Pw, Uw;
      const {
        t: Fw
      } = (0, jw.F)(), Dw = (0, Aw.e)(null !== (Pw = ww.message) && void 0 !== Pw ? Pw : "");
      return null === Dw ? null : Fw(Dw.key, {
        name: ww.recipientName,
        tier: null !== (Uw = ww.tierLabel) && void 0 !== Uw ? Uw : ""
      })
    }

    function qw(ww) {
      let {
        gift: Pw,
        shown: Uw
      } = ww;
      const {
        t: Fw
      } = (0, jw.F)(), Dw = Hw(Pw);
      return (0, Ww.jsxs)("div", {
        className: uw()("GiftOpeningCard", {
          GiftOpeningCardShown: Uw
        }),
        children: [(0, Ww.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: dw(Fw, Pw.items)
        }), null !== Dw && (0, Ww.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Dw
        }), (0, Ww.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: Pw.senderName
        })]
      })
    }

    function Mw(ww) {
      let {
        gift: Pw
      } = ww;
      const Uw = Hw(Pw);
      return null === Uw ? null : (0, Ww.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Uw}"`
      })
    }

    function mw(ww) {
      let {
        gift: Pw,
        preview: Uw,
        analyticsValue: Fw,
        onReplay: Dw,
        onClose: uw
      } = ww;
      const {
        t: Lw
      } = (0, jw.F)(), {
        gameState: Kw
      } = (0, pw.p)(["gameState"]), Qw = !Uw && Pw.items.cosmeticPacks.length > 0 && !(0, pw.g)(Kw);
      return (0, Ww.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Uw && (0, Ww.jsxs)(tw.g, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Dw,
          children: [(0, Ww.jsx)(ew.b, {
            name: "rotate-right"
          }), " ", Lw("giftOpening:replay")]
        }), Qw && (0, Ww.jsx)(tw.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, ow.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Fw
            }), (0, lw.n)(), uw()
          },
          children: Lw("general:customize")
        }), (0, Ww.jsx)(tw.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Qw,
          touchPressOn: "pointerup",
          onClick: uw,
          children: Lw(Uw ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var fw = Uw(38072);
    const Bw = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      zw = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      Yw = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Sw(ww, Pw) {
      return "sting" === ww ? Bw[Pw] : zw[ww]
    }

    function iw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        fw.soundManager.play(Sw(ww, Pw), Yw[ww]).rate(Math.pow(2, 2 * Uw / 12))
      } catch (Fw) {
        console.warn("[gift-opening] a sound failed to play", Fw)
      }
    }
    const kw = "cubic-bezier(0.22, 1, 0.36, 1)";
    class xw {
      constructor(ww, Pw) {
        this.parts = ww, this.options = Pw, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ww) {
        this.phase = ww, this.options.onPhase(ww)
      }
      at(ww, Pw) {
        this.timers.push(setTimeout(Pw, ww))
      }
      animate(ww, Pw, Uw) {
        this.animations.push(ww.animate(Pw, {
          fill: "forwards",
          ...Uw
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ww,
          reducedMotion: Pw
        } = this.options, Uw = Pw ? [{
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
        this.animate(this.parts.body, Uw, {
          duration: Pw ? 200 : ww.arriveMs,
          fill: "none"
        }), this.at(Pw ? 200 : ww.arriveMs, (() => {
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
        }), iw("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ww,
          tier: Pw,
          fx: Uw
        } = this.options;
        this.setPhase("charge");
        const Fw = ww.wobbles,
          Dw = ww.burstAt,
          uw = (ww.chargeMs - 80) / Fw.length,
          jw = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Dw
          }];
        Fw.forEach(((ww, Uw) => {
          const Fw = 80 + Uw * uw;
          jw.push({
            transform: `rotate(${ww}deg) translateX(${.3*ww}px)`,
            offset: (Fw + .3 * uw) / Dw
          }), jw.push({
            transform: `rotate(${-ww}deg) translateX(${.3*-ww}px)`,
            offset: (Fw + .75 * uw) / Dw
          }), this.at(Fw, (() => {
            iw("wobble", Pw, Uw)
          }))
        })), jw.push({
          transform: "rotate(0deg)",
          offset: ww.chargeMs / Dw
        }), jw.push({
          transform: "scale(1.12, 0.84)",
          offset: (ww.chargeMs + 40) / Dw
        }), jw.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, jw, {
          duration: Dw
        });
        const pw = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Fw.forEach(((ww, Pw) => {
          const Uw = (Pw + 1) / (Fw.length + .5);
          pw.push({
            opacity: Uw,
            transform: `translate(-50%, -50%) scale(${.7+.5*Uw})`,
            offset: (80 + (Pw + 1) * uw) / Dw
          })
        })), pw.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, pw, {
          duration: Dw,
          easing: "linear"
        });
        const ow = this.parts.box.querySelector(".GiftBoxCracks");
        ow && this.animate(ow, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Dw,
          easing: "steps(3, end)"
        });
        const {
          x: Lw,
          y: Kw
        } = this.boxCentre();
        null === Uw || void 0 === Uw || Uw.charge(Lw, Kw, ww.chargeMs), this.at(Dw, (() => {
          this.burst(Dw)
        }))
      }
      boxCentre() {
        const ww = this.parts.box.getBoundingClientRect();
        return {
          x: ww.left + ww.width / 2,
          y: ww.top + .45 * ww.height,
          floorY: ww.bottom
        }
      }
      burst(ww) {
        const {
          timeline: Pw,
          tier: Uw,
          fx: Fw
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Dw = Pw => Math.max(0, Pw - ww),
          uw = {
            duration: 620,
            easing: kw
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], uw);
        for (const Lw of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Lw, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], uw);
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
            easing: kw
          }), Pw.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Pw.flashAlpha,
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
            easing: kw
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
            easing: kw
          }), Pw.kickPx > 0) {
          const ww = Pw.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${ww}px, ${-ww}px)`
          }, {
            transform: `translate(${.7*-ww}px, ${.5*ww}px)`
          }, {
            transform: `translate(${.4*ww}px, ${.3*ww}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        iw("pop", Uw), iw("sparkle", Uw, 2);
        const {
          x: jw,
          y: pw,
          floorY: ow
        } = this.boxCentre();
        null === Fw || void 0 === Fw || Fw.burst(jw, pw, Pw.burstParticles, ow), this.at(Dw(Pw.revealAt), (() => {
          this.reveal()
        })), this.at(Dw(Pw.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Dw(Pw.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ww,
          tier: Pw,
          fx: Uw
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
          easing: kw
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
        }), iw("sting", Pw), null === Uw || void 0 === Uw || Uw.linger(this.boxCentre().x, ww.buttonsAt - ww.revealAt + 1500, ww.rain)
      }
      skip() {
        var ww;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (ww = this.options.fx) || void 0 === ww || ww.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const ww of this.animations) ww.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const ww of this.timers) clearTimeout(ww);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var Gw = Uw(5094);
    const vw = {
      2: 500,
      3: 1200
    };
    const Cw = {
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

    function yw(ww) {
      const Pw = Cw[ww];
      return {
        ...Pw,
        burstAt: Pw.chargeMs + Pw.hitStopMs
      }
    }
    const Rw = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function Ow(ww, Pw, Uw) {
      const Fw = document.createElement("canvas"),
        Dw = Math.ceil(ww * Pw);
      Fw.width = Dw, Fw.height = Dw;
      const uw = Fw.getContext("2d");
      return uw && Uw(uw, Dw), {
        image: Fw
      }
    }

    function Tw(ww, Pw) {
      return Ow(16, Pw, ((Pw, Uw) => {
        Pw.fillStyle = ww, Pw.fillRect(.3 * Uw, 0, .4 * Uw, Uw)
      }))
    }

    function Jw(ww, Pw, Uw) {
      return Ow(14, Uw, ((Uw, Fw) => {
        Uw.fillStyle = Pw, Uw.fillRect(0, 0, Fw, Fw), Uw.fillStyle = ww, Uw.fillRect(0, 0, Fw, .35 * Fw)
      }))
    }

    function Vw(ww, Pw) {
      return Ow(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Pw, ((Pw, Uw) => {
        const Fw = Uw / 2;
        Pw.fillStyle = ww, Pw.beginPath();
        for (let ww = 0; ww < 10; ww++) {
          const Uw = ww % 2 === 0 ? Fw : .45 * Fw,
            Dw = -Math.PI / 2 + ww * Math.PI / 5;
          Pw.lineTo(Fw + Math.cos(Dw) * Uw, Fw + Math.sin(Dw) * Uw)
        }
        Pw.closePath(), Pw.fill()
      }))
    }

    function rw(ww, Pw) {
      return Ow(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Pw, ((Pw, Uw) => {
        const Fw = Pw.createRadialGradient(Uw / 2, Uw / 2, 0, Uw / 2, Uw / 2, Uw / 2);
        Fw.addColorStop(0, "rgba(255,255,255,1)"), Fw.addColorStop(.25, ww), Fw.addColorStop(1, "rgba(0,0,0,0)"), Pw.fillStyle = Fw, Pw.fillRect(0, 0, Uw, Uw)
      }))
    }
    const Iw = {
      classic: ww => [Tw("#e63946", ww), Tw("#ffffff", ww), Tw("#ffd166", ww), Tw("#2a9d8f", ww), Vw("#ffd166", ww, 14)],
      blocks: ww => [Jw("#6abe30", "#8a5a33", ww), Jw("#8a5a33", "#6d4426", ww), Jw("#9da3a6", "#7b8083", ww), Jw("#7ff3f0", "#3fb7c0", ww)],
      sweater: ww => [rw("#ffffff", ww, 18), rw("#dff3ff", ww, 12), Vw("#ffffff", ww, 12)],
      festive: ww => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Pw => function(ww, Pw) {
        return Ow(26, Pw, ((Pw, Uw) => {
          Pw.font = `${Math.round(.8*Uw)}px sans-serif`, Pw.textAlign = "center", Pw.textBaseline = "middle", Pw.fillText(ww, Uw / 2, Uw / 2 + .05 * Uw)
        }))
      }(Pw, ww)))
    };
    const Xw = {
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

    function Nw(ww) {
      let [Pw, Uw] = ww;
      return Pw + Math.random() * (Uw - Pw)
    }

    function bw(ww) {
      return ww[Math.floor(Math.random() * ww.length)]
    }
    class wP {
      constructor(ww, Pw) {
        var Uw, Fw, Dw;
        this.canvas = ww, this.options = Pw, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.yt = ww => {
          const Pw = Math.min(ww - this.lastAt, 50);
          this.lastAt = ww, this.spawnLingering(Pw), this.step(Pw), this.draw();
          const Uw = ww < this.embersUntil || ww < this.rainUntil;
          this.frame = this.particles.length > 0 || Uw ? requestAnimationFrame(this.yt) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ww.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Pw.phone ? 1.5 : 2), this.sprites = (Uw = Pw.wrap, Fw = Rw[Pw.tier], Dw = this.scale, {
          burst: Iw[Uw](Dw),
          spark: rw(Fw, Dw),
          rain: [Vw("#ffc83d", Dw, 16), Tw("#ffc83d", Dw), Tw("#fff1b8", Dw)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ww,
          clientHeight: Pw
        } = this.canvas;
        this.canvas.width = Math.round(ww * this.scale), this.canvas.height = Math.round(Pw * this.scale)
      }
      count(ww) {
        return Math.round(this.options.phone ? ww / 2 : ww)
      }
      add(ww) {
        this.particles.push({
          motion: "fall",
          QG: 0,
          pG: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: ww.x,
          fromY: ww.y,
          toX: ww.x,
          toY: ww.y,
          floorY: 1 / 0,
          additive: !1,
          ...ww,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(ww, Pw, Uw) {
        for (let Fw = 0; Fw < this.count(18 + 8 * this.options.tier); Fw++) {
          const Fw = Math.random() * Math.PI * 2,
            Dw = Nw([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ww,
            y: Pw,
            fromX: ww + Math.cos(Fw) * Dw,
            fromY: Pw + Math.sin(Fw) * Dw,
            size: Nw([.5, 1]),
            lifeMs: Uw * Nw([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ww, Pw, Uw, Fw) {
        const Dw = Xw[this.options.wrap];
        for (let uw = 0; uw < this.count(Uw); uw++) {
          const Uw = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            uw = Nw(Dw.speed);
          this.add({
            sprite: bw(this.sprites.burst),
            x: ww + 30 * (Math.random() - .5),
            y: Pw,
            QG: Math.cos(Uw) * uw,
            pG: Math.sin(Uw) * uw,
            gravity: Dw.gravity,
            drag: Dw.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Dw.flutter ? Nw([8, 16]) : 0,
            size: Nw([.7, 1.15]),
            lifeMs: Nw(Dw.lifeMs),
            floorY: Dw.bounce ? Fw : 1 / 0
          })
        }
        for (let uw = 0; uw < this.count(16 + 8 * this.options.tier); uw++) {
          const Uw = Math.random() * Math.PI * 2,
            Fw = Nw([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ww,
            y: Pw,
            QG: Math.cos(Uw) * Fw,
            pG: Math.sin(Uw) * Fw,
            gravity: 200,
            drag: .05,
            size: Nw([.4, .9]),
            lifeMs: Nw([350, 700]),
            additive: !0
          })
        }
      }
      linger(ww, Pw, Uw) {
        const Fw = performance.now();
        this.embersX = ww, this.embersUntil = Fw + Pw, this.rainUntil = Uw ? Fw + Math.min(Pw, 1800) : 0, this.wake()
      }
      spawnLingering(ww) {
        const {
          clientWidth: Pw,
          clientHeight: Uw
        } = this.canvas, Fw = performance.now(), Dw = (Fw < this.embersUntil ? this.count(14) : 0) + (Fw < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Dw * ww / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Fw < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: bw(this.sprites.rain),
          x: Math.random() * Pw,
          y: -20,
          QG: 60 * (Math.random() - .5),
          pG: Nw([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Nw([6, 12]),
          size: Nw([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Pw, 420),
          y: Uw * Nw([.55, .8]),
          QG: 20 * (Math.random() - .5),
          pG: -Nw([30, 70]),
          drag: .6,
          size: Nw([.3, .6]),
          lifeMs: Nw([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var ww;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (ww = this.context) || void 0 === ww || ww.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.yt), this.canvas.style.visibility = "visible")
      }
      step(ww) {
        const Pw = ww / 1e3;
        let Uw = 0;
        for (const Fw of this.particles)
          if (Fw.ageMs += ww, !(Fw.ageMs >= Fw.lifeMs)) {
            if ("converge" === Fw.motion) {
              const ww = Fw.ageMs / Fw.lifeMs,
                Pw = ww * ww * ww;
              Fw.x = Fw.fromX + (Fw.toX - Fw.fromX) * Pw, Fw.y = Fw.fromY + (Fw.toY - Fw.fromY) * Pw
            } else {
              const ww = Math.pow(1 - Fw.drag, Pw);
              Fw.QG *= ww, Fw.pG = Fw.pG * ww + Fw.gravity * Pw, Fw.x += Fw.QG * Pw, Fw.y += Fw.pG * Pw, Fw.y > Fw.floorY && Fw.pG > 0 && (Fw.y = Fw.floorY, Fw.pG *= -.35, Fw.QG *= .6, Fw.floorY = 1 / 0)
            }
            Fw.rotation += Fw.spin * Pw, Fw.flutter += Fw.flutterSpeed * Pw, this.particles[Uw++] = Fw
          } this.particles.length = Uw
      }
      draw() {
        const ww = this.context;
        if (ww) {
          ww.setTransform(1, 0, 0, 1, 0, 0), ww.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Pw of this.particles) {
            const Uw = Pw.ageMs / Pw.lifeMs,
              Fw = "converge" === Pw.motion ? .35 + .65 * Uw : Math.min(1, 4 * (1 - Uw)),
              Dw = Pw.size,
              uw = Math.cos(Pw.rotation) * Dw,
              jw = Math.sin(Pw.rotation) * Dw,
              pw = 0 === Pw.flutterSpeed ? 1 : Math.cos(Pw.flutter);
            ww.globalAlpha = Fw, ww.globalCompositeOperation = Pw.additive ? "lighter" : "source-over", ww.setTransform(uw * pw, jw * pw, -jw, uw, Pw.x * this.scale, Pw.y * this.scale);
            const {
              image: ow
            } = Pw.sprite;
            ww.drawImage(ow, -ow.width / 2, -ow.height / 2)
          }
          ww.globalAlpha = 1, ww.globalCompositeOperation = "source-over"
        }
      }
    }
    var PP = Uw(4238),
      UP = Uw(2067),
      FP = Uw(2069),
      DP = Uw(3304);
    var uP = Uw(4822);
    const jP = 5e3;

    function pP(ww) {
      let {
        request: Pw
      } = ww;
      const {
        t: Uw
      } = (0, jw.F)(), {
        userContext: Dw
      } = (0, Zw.b)(), {
        gift: nw,
        preview: Aw
      } = Pw, {
        isTouchScreen: lw
      } = (0, pw.p)(["isTouchScreen"]), dw = function(ww) {
        var Pw;
        const Uw = Gw.h.find((Pw => Pw.id === ww));
        return null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.id) && void 0 !== Pw ? Pw : "classic"
      }(nw.wrap), Hw = (Bw = nw.gems) >= vw[3] ? 3 : Bw >= vw[2] ? 2 : 1;
      var Bw;
      const zw = `${dw}:t${Hw}`,
        [Yw] = (0, Fw.useState)((() => function(ww, Pw) {
          const [Uw] = ww.cosmeticPacks;
          let Fw = null;
          if ((0, PP.f)(ww) ? Fw = "rank" : void 0 === Uw && ww.premiumCurrency > 0 && (Fw = "gems"), void 0 === Uw) return {
            cosmetics: Pw,
            badge: Fw
          };
          const Dw = (0, UP.g)(Uw),
            uw = void 0 === Dw ? void 0 : FP.c[Dw];
          if (void 0 !== uw) return {
            cosmetics: uw.cosmetics,
            badge: Fw
          };
          const jw = {
              ...Pw
            },
            pw = new Set;
          for (const ow of (0, DP.j)(Uw)) {
            const [ww, Pw] = ow.split("|");
            pw.has(ww) || (pw.add(ww), jw[ww] = Pw)
          }
          return {
            cosmetics: jw,
            badge: Fw
          }
        }(nw.items, {
          ...Dw.getPlayerCosmetics()
        }))),
        [iw, kw] = (0, Fw.useState)("arrive"),
        [Cw, Ow] = (0, Fw.useState)(0),
        [Tw, Jw] = (0, Fw.useState)(!1),
        [Vw, rw] = (0, Fw.useState)(!1),
        [Iw, Xw] = (0, Fw.useState)(!1),
        Nw = (0, Fw.useRef)(null),
        bw = (0, Fw.useRef)(null),
        pP = {
          box: (0, Fw.useRef)(null),
          body: (0, Fw.useRef)(null),
          lid: (0, Fw.useRef)(null),
          seam: (0, Fw.useRef)(null),
          character: (0, Fw.useRef)(null),
          ring: (0, Fw.useRef)(null),
          beam: (0, Fw.useRef)(null),
          flash: (0, Fw.useRef)(null),
          shake: (0, Fw.useRef)(null),
          canvas: (0, Fw.useRef)(null)
        };
      (0, gw.c)("paused"), (0, Fw.useEffect)((() => {
        const ww = setTimeout((() => {
          Xw(!0)
        }), jP);
        return () => {
          clearTimeout(ww)
        }
      }), []), (0, Fw.useEffect)((() => {
        const ww = (0, uP.d)(),
          Uw = pP.canvas.current,
          Fw = Uw && !ww ? new wP(Uw, {
            wrap: dw,
            tier: Hw,
            phone: lw
          }) : null,
          Dw = () => {
            null === Fw || void 0 === Fw || Fw.resize()
          };
        window.addEventListener("resize", Dw),
          function(ww) {
            for (const Pw of ["wobble", "pop", "sparkle", "sting"]) fw.soundManager.preload(Sw(Pw, ww))
          }(Hw), kw("arrive");
        const uw = new xw({
          box: pP.box.current,
          body: pP.body.current,
          lid: pP.lid.current,
          seam: pP.seam.current,
          character: pP.character.current,
          ring: pP.ring.current,
          beam: pP.beam.current,
          flash: pP.flash.current,
          shake: pP.shake.current
        }, {
          tier: Hw,
          timeline: yw(Hw),
          reducedMotion: ww,
          fx: Fw,
          onPhase: kw,
          onOpened: () => {
            var ww;
            Aw || ((0, ow.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: zw
            }), null === (ww = Pw.onOpened) || void 0 === ww || ww.call(Pw))
          }
        });
        return bw.current = uw, uw.arrive(), () => {
          window.removeEventListener("resize", Dw), uw.dispose(), Fw && (! function(ww) {
            if (ww.frameMs.length < 10) return;
            const Pw = [...ww.frameMs].sort(((ww, Pw) => ww - Pw)),
              Uw = {
                frames: Pw.length,
                medianFps: Math.round(1e3 / Math.max(Pw[Math.floor(Pw.length / 2)], 1)),
                p95FrameMs: Math.round(Pw[Math.floor(.95 * Pw.length)])
              };
            window.giftOpeningFrames = Uw, console.info("[gift-opening] frames", Uw)
          }(Fw), Fw.stop())
        }
      }), [Cw]);
      const oP = () => {
          (0, aw.e)(Pw)
        },
        LP = () => {
          var ww;
          Aw || (0, ow.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${zw}:${iw}`
          }), null === (ww = bw.current) || void 0 === ww || ww.skip()
        },
        KP = Tw || Iw,
        tP = "arrive" === iw || "wait" === iw || "charge" === iw,
        eP = "charge" === iw || "reveal" === iw || "card" === iw || "wait" === iw && KP,
        QP = {
          "--gift-tier": Rw[Hw]
        };
      return (0, Ww.jsx)(Kw.e, {
        className: "GiftOpeningScreen",
        close: "done" === iw ? oP : eP ? LP : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, Ww.jsxs)("div", {
          className: uw()("GiftOpening", `GiftOpeningTier${Hw}`, `GiftOpeningPhase_${iw}`),
          style: QP,
          ref: pP.shake,
          children: [(0, Ww.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, Ww.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, Ww.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, Ww.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: pP.beam
            }), (0, Ww.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: pP.character,
              children: [(0, Ww.jsx)(hw.c, {
                ref: Nw,
                framing: "store",
                owner: "other",
                turntableFromYaw: tP ? null : Lw.c.store.yaw,
                onReady: () => {
                  var ww, Pw;
                  null === (ww = Nw.current) || void 0 === ww || ww.resetCamera(), null === (Pw = Nw.current) || void 0 === Pw || Pw.setAllCosmetics(Yw.cosmetics)
                },
                onDrawn: () => {
                  Jw(!0)
                },
                onSetupFailed: () => {
                  rw(!0)
                }
              }), !tP && Vw && (0, Ww.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, Ww.jsx)(Ew.d, {
                  cosmetics: Yw.cosmetics
                })
              }), Yw.badge && (0, Ww.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Yw.badge ? (0, Ww.jsx)(Qw.i, {}) : (0, Ww.jsx)(ew.b, {
                  name: "bolt"
                })
              })]
            }), (0, Ww.jsx)(sw, {
              wrap: dw,
              className: uw()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === iw
              }),
              rootRef: pP.box,
              bodyRef: pP.body,
              lidRef: pP.lid,
              seamRef: pP.seam
            }), (0, Ww.jsx)("div", {
              className: "GiftOpeningRing",
              ref: pP.ring
            })]
          }), (0, Ww.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: pP.canvas
          }), (0, Ww.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: pP.flash
          }), tP && (0, Ww.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, Ww.jsx)("div", {
              className: "SmallTextBold",
              children: Uw("giftOpening:sentYou", {
                name: nw.senderName
              })
            }), (0, Ww.jsx)(Mw, {
              gift: nw
            })]
          }), "wait" === iw && KP && (0, Ww.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Uw("giftOpening:tapToOpen")
          }), (0, Ww.jsx)(qw, {
            gift: nw,
            shown: "card" === iw || "done" === iw
          }), "done" !== iw && (0, Ww.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": Uw("giftOpening:tapToOpen"),
            onClick: () => {
              var ww;
              ("wait" !== iw || KP) && (null === (ww = bw.current) || void 0 === ww || ww.tap())
            }
          }), eP && (0, Ww.jsxs)(tw.k, {
            className: "GiftOpeningSkip",
            onClick: LP,
            children: [Uw("giftOpening:skip"), " ", (0, Ww.jsx)(ew.b, {
              name: "arrow-right"
            })]
          }), "done" === iw && (0, Ww.jsx)(mw, {
            gift: nw,
            preview: Aw,
            analyticsValue: zw,
            onReplay: () => {
              Ow(Cw + 1)
            },
            onClose: oP
          })]
        })
      })
    }
  },
  38082: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw
    });
    var Fw = Uw(3381);

    function Dw(ww) {
      return ww === (0, Fw.f)().gC ? (0, Fw.f)().nC : ww
    }
  },
  38072: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      soundManager: () => Mw,
      soundVolumes: () => dw
    });
    var Fw = Uw(12782),
      Dw = Uw(958),
      uw = Uw(7858),
      jw = Uw(12773),
      pw = Uw(38075),
      ow = Uw(38136),
      Lw = Uw(38082),
      Kw = Uw(478),
      tw = Uw.n(Kw),
      ew = Uw(3381),
      Qw = Uw(38132),
      hw = Uw(25),
      Ew = Uw(18),
      Zw = Uw(38086),
      gw = Uw(38091),
      Ww = Uw(38096),
      nw = Uw(38098),
      sw = Uw(38113),
      aw = Uw(38115),
      Aw = Uw(38123);
    const lw = new Set(["note"]),
      dw = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const Hw = {
      stop: () => Hw,
      fade: () => Hw,
      rate: () => Hw,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Hw,
      setPannerAttr: () => Hw,
      setPosition: () => Hw,
      setMuffle: () => Hw
    };
    class qw {
      constructor(ww, Pw) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ow.i, this._volumeMultiplier.setMultiplierType("globalVolume", Pw), this._howl = (0, pw.countDecodesAs)(new uw.Howl({
          src: [...(0, Fw.r)(ww).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pw = this._howl.play(jw.c);
        ww && this._howl.loop(!0, Pw);
        let Uw = 1;
        (0, jw.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pw);
        const Fw = {
          stop: () => {
            var ww;
            return null === (ww = this.liveHowl()) || void 0 === ww || ww.stop(Pw), Fw
          },
          fade: (ww, Uw, Dw) => {
            var uw;
            return null === (uw = this.liveHowl()) || void 0 === uw || uw.fade(ww, Uw, Dw, Pw), Fw
          },
          rate: ww => {
            var Uw;
            return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.rate(ww, Pw), Fw
          },
          stopsAtOnce: () => this._howl.playing(Pw) && !this._howl._playLock,
          isAlive: () => {
            const ww = this._howl._soundById(Pw);
            return !this._loadFailed && !!ww && !ww._ended
          },
          getDurationMs: () => this._howl._soundById(Pw) ? 1e3 * this._howl.duration(Pw) / this._howl.rate(Pw) : 0,
          getVolume: () => Uw * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Uw,
          setRelativeVolume: ww => {
            if (ww > 1) throw new Error("Volume should be <= 1");
            Uw = Ew.d.get("soundOnFromAd") ? ww : 0;
            const Dw = this.liveHowl();
            return Dw && (0, jw.g)(Dw, Math.min(1, Uw * this._volumeMultiplier.getTotalMultipliedVal()), Pw), Fw
          },
          setPannerAttr: ww => {
            let {
              coneInnerAngle: Uw,
              coneOuterAngle: Dw = 360,
              coneOuterGain: uw,
              distanceModel: jw,
              maxDistance: pw,
              panningModel: ow,
              refDistance: Lw,
              rolloffFactor: Kw
            } = ww;
            return this._setPannerAttr({
              id: Pw,
              coneInnerAngle: Uw,
              coneOuterAngle: Dw,
              coneOuterGain: uw,
              distanceModel: jw,
              maxDistance: pw,
              panningModel: ow,
              refDistance: Lw,
              rolloffFactor: Kw
            }), Fw
          },
          setPosition: ww => {
            var Uw;
            return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.pos(ww[2], ww[1], ww[0], Pw), Fw
          },
          setMuffle: ww => {
            const Uw = this.liveHowl();
            return Uw && (0, Aw.b)(Uw, Pw, ww), Fw
          }
        };
        return Fw
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, jw.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ww) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ww), this._howl.volume(ww)
      }
      _setPannerAttr(ww) {
        let {
          id: Pw,
          coneInnerAngle: Uw = 360,
          coneOuterAngle: Fw = 360,
          coneOuterGain: Dw = 0,
          distanceModel: uw = "inverse",
          maxDistance: jw = 1e3,
          panningModel: pw = "HRTF",
          refDistance: ow = Qw.f,
          rolloffFactor: Lw = 1
        } = ww;
        const Kw = this.liveHowl();
        if (null === Kw) return;
        Kw.pannerAttr({
          coneOuterAngle: Fw
        }, Pw);
        const tw = {
          coneInnerAngle: Uw,
          coneOuterAngle: Fw,
          coneOuterGain: Dw,
          distanceModel: uw,
          maxDistance: jw,
          panningModel: pw,
          refDistance: ow,
          rolloffFactor: Lw
        };
        Kw.pannerAttr(tw, Pw)
      }
    }
    const Mw = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Zw.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, hw.l.subscribe("appManagerUpdated|soundVolume", (ww => {
          const Pw = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Uw of Pw) Uw.setGlobalVolume(ww)
        }))
      }
      play(ww, Pw) {
        var Uw;
        let uw, jw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Uw = (0, ew.f)()) || void 0 === Uw ? void 0 : Uw.nC,
          pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qw.b,
          ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qw.f,
          Kw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var hw;
        (0, ew.f)() ? uw = !!Array.isArray(jw) || (0, Lw.b)(jw) !== (null === (hw = (0, ew.f)()) || void 0 === hw ? void 0 : hw.nC): uw = !1;
        const Ew = (0, Fw.i)(ww),
          gw = this.loadSound(uw ? this.spatialSounds : this.stereoSounds, ww);
        if (!uw) {
          const ww = gw.play(Kw);
          return ww.setRelativeVolume(Pw), ww
        }
        const Ww = (0, ew.f)(),
          nw = Array.isArray(jw) ? jw : Ww.vY.pH(jw),
          sw = Ww.vY.pH(Ww.nC);
        if (!nw || tw().sqrDist(nw, sw) > pw * pw) return Hw;
        let Aw;
        if (!Kw) {
          if (!this.spatialVoices.admit({
              group: lw.has(Ew) ? null : (0, Zw.j)(ww),
              loudness: (0, Zw.g)(Pw, tw().rK(nw, sw), ow),
              startMs: performance.now(),
              getDurationMs: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.getDurationMs()) && void 0 !== ww ? ww : 0
              },
              isAlive: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.isAlive()) && void 0 !== ww && ww
              },
              canStop: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.stopsAtOnce()) && void 0 !== ww && ww
              },
              stop: () => {
                var ww;
                null === (ww = Aw) || void 0 === ww || ww.stop()
              }
            })) return Hw
        }
        return Aw = gw.play(Kw), Aw.setRelativeVolume(Pw), Aw.setPannerAttr({
          refDistance: ow
        }), Aw.setPosition([nw[0], nw[1] + Dw.h.FQ * Dw.h.playerEyeToHeightRatio, nw[2]]), !Kw && (0, aw.h)() && (0, aw.f)(Ew, ww, nw[0] - sw[0], nw[2] - sw[2]), Aw
      }
      preload(ww) {
        const Pw = (0, Fw.l)(ww) ? [ww] : (0, Fw.v)(ww);
        if (0 === Pw.length) throw new Error(`Invalid sound name ${ww} (no sound has it or starts with it)`);
        for (const Uw of Pw) this.loadSound(this.stereoSounds, Uw)
      }
      preloadAtIdle(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nw.e;
        const Uw = ww.filter((ww => !this.idlePreloads.has(ww)));
        for (const Dw of Uw) this.idlePreloads.add(Dw);
        const Fw = this.idlePreloadGeneration;
        (0, Ww.d)(Uw, {
          ...Pw,
          bP: () => Fw !== this.idlePreloadGeneration,
          fetchFile: ww => {
            this.idlePreloads.delete(ww);
            try {
              return this.preload(ww), Promise.resolve()
            } catch (Pw) {
              return Promise.reject(Pw)
            }
          }
        })
      }
      loadSound(ww, Pw) {
        const Uw = ww[Pw];
        if (Uw) return Uw;
        const Dw = this.makeSound(ww, Pw);
        for (const jw of null !== (uw = (0, Fw.o)(Pw)) && void 0 !== uw ? uw : []) {
          var uw;
          ww[jw] || this.makeSound(ww, jw)
        }
        return Dw
      }
      makeSound(ww, Pw) {
        (0, nw.g)(Pw);
        const Uw = new qw(Pw, Ew.d.get("soundVolume"));
        return ww[Pw] = Uw, Uw
      }
      freeSoundsAfterGame() {
        (0, sw.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ww of [this.stereoSounds, this.spatialSounds])
          for (const [Pw, Uw] of Object.entries(ww)) !gw.b.has((0, Fw.i)(Pw)) && Uw.loaded() && (Uw.unloadOnceIdle(), delete ww[Pw])
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);