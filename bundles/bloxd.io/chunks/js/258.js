export const id = 258;
export const ids = [258];
export const modules = {
  40083: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      GiftOpening: () => ZW
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(1329),
      dr = or(20),
      Rr = or(1776),
      gr = or(37486),
      Xr = or(6268),
      nr = or(1733),
      Sr = or(1644),
      Er = or(3894),
      Br = or(4475),
      Nr = or(3880),
      Ur = or(1267),
      zr = or(5468),
      Dr = or(1425);
    const pr = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function Kr(rr) {
      let {
        wrap: Wr,
        className: or,
        rootRef: mr,
        bodyRef: xr,
        lidRef: Zr,
        seamRef: dr
      } = rr;
      const Rr = pr[Wr];
      return (0, Dr.jsxs)("div", {
        className: Vr()("GiftBox", `GiftBoxWrap_${Wr}`, or),
        ref: mr,
        children: [(0, Dr.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, Dr.jsxs)("div", {
          className: "GiftBoxBody",
          ref: xr,
          children: [(0, Dr.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, Dr.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Rr && (0, Dr.jsx)("span", {
                className: "GiftBoxPrint",
                children: Rr
              }), "blocks" === Wr && (0, Dr.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, Dr.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, Dr.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, Dr.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, Dr.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, Dr.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Zr,
              children: [(0, Dr.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, Dr.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, Dr.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, Dr.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, Dr.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, Dr.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, Dr.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, Dr.jsx)("div", {
            className: "GiftBoxSeam",
            ref: dr
          })]
        })]
      })
    }
    var Lr = or(6109),
      lr = or(4636),
      Qr = or(3746);

    function Fr(rr, Wr) {
      const [or] = Wr.cosmeticPacks;
      return void 0 !== or ? (0, Qr.j)(or) : Wr.superDays > 0 ? rr("paymentHistory:superRankDays", {
        count: Wr.superDays
      }) : Wr.hyperDays > 0 ? rr("paymentHistory:hyperRankDays", {
        count: Wr.hyperDays
      }) : void 0 !== Wr.seasonPassLevel ? rr("paymentHistory:seasonPassLevel", {
        level: Wr.seasonPassLevel
      }) : rr("paymentHistory:premiumCurrency", {
        count: Wr.premiumCurrency
      })
    }

    function ar(rr) {
      var Wr, or;
      const {
        t: mr
      } = (0, Zr.v)(), xr = (0, lr.e)(null !== (Wr = rr.message) && void 0 !== Wr ? Wr : "");
      return null === xr ? null : mr(xr.key, {
        name: rr.recipientName,
        tier: null !== (or = rr.tierLabel) && void 0 !== or ? or : ""
      })
    }

    function Cr(rr) {
      let {
        gift: Wr,
        shown: or
      } = rr;
      const {
        t: mr
      } = (0, Zr.v)(), xr = ar(Wr);
      return (0, Dr.jsxs)("div", {
        className: Vr()("GiftOpeningCard", {
          GiftOpeningCardShown: or
        }),
        children: [(0, Dr.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Fr(mr, Wr.items)
        }), null !== xr && (0, Dr.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: xr
        }), (0, Dr.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: Wr.senderName
        })]
      })
    }

    function Ar(rr) {
      let {
        gift: Wr
      } = rr;
      const or = ar(Wr);
      return null === or ? null : (0, Dr.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${or}"`
      })
    }

    function fr(rr) {
      let {
        gift: Wr,
        preview: or,
        analyticsValue: mr,
        onReplay: xr,
        onClose: Vr
      } = rr;
      const {
        t: gr
      } = (0, Zr.v)(), {
        gameState: Xr
      } = (0, dr.s)(["gameState"]), Er = !or && Wr.items.cosmeticPacks.length > 0 && !(0, dr.h)(Xr);
      return (0, Dr.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [or && (0, Dr.jsxs)(nr.e, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: xr,
          children: [(0, Dr.jsx)(Sr.e, {
            name: "rotate-right"
          }), " ", gr("giftOpening:replay")]
        }), Er && (0, Dr.jsx)(nr.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Rr.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: mr
            }), (0, Qr.l)(), Vr()
          },
          children: gr("general:customize")
        }), (0, Dr.jsx)(nr.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Er,
          touchPressOn: "pointerup",
          onClick: Vr,
          children: gr(or ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var wr = or(40089);
    const Or = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      kr = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      hr = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function cr(rr, Wr) {
      return "sting" === rr ? Or[Wr] : kr[rr]
    }

    function br(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        wr.e.play(cr(rr, Wr), hr[rr]).rate(Math.pow(2, 2 * or / 12))
      } catch (mr) {
        console.warn("[gift-opening] a sound failed to play", mr)
      }
    }
    const Gr = "cubic-bezier(0.22, 1, 0.36, 1)";
    class tr {
      constructor(rr, Wr) {
        this.parts = rr, this.options = Wr, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(rr) {
        this.phase = rr, this.options.onPhase(rr)
      }
      at(rr, Wr) {
        this.timers.push(setTimeout(Wr, rr))
      }
      animate(rr, Wr, or) {
        this.animations.push(rr.animate(Wr, {
          fill: "forwards",
          ...or
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: rr,
          reducedMotion: Wr
        } = this.options, or = Wr ? [{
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
        this.animate(this.parts.body, or, {
          duration: Wr ? 200 : rr.arriveMs,
          fill: "none"
        }), this.at(Wr ? 200 : rr.arriveMs, (() => {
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
        }), br("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: rr,
          tier: Wr,
          fx: or
        } = this.options;
        this.setPhase("charge");
        const mr = rr.wobbles,
          xr = rr.burstAt,
          Vr = (rr.chargeMs - 80) / mr.length,
          Zr = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / xr
          }];
        mr.forEach(((rr, or) => {
          const mr = 80 + or * Vr;
          Zr.push({
            transform: `rotate(${rr}deg) translateX(${.3*rr}px)`,
            offset: (mr + .3 * Vr) / xr
          }), Zr.push({
            transform: `rotate(${-rr}deg) translateX(${.3*-rr}px)`,
            offset: (mr + .75 * Vr) / xr
          }), this.at(mr, (() => {
            br("wobble", Wr, or)
          }))
        })), Zr.push({
          transform: "rotate(0deg)",
          offset: rr.chargeMs / xr
        }), Zr.push({
          transform: "scale(1.12, 0.84)",
          offset: (rr.chargeMs + 40) / xr
        }), Zr.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Zr, {
          duration: xr
        });
        const dr = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        mr.forEach(((rr, Wr) => {
          const or = (Wr + 1) / (mr.length + .5);
          dr.push({
            opacity: or,
            transform: `translate(-50%, -50%) scale(${.7+.5*or})`,
            offset: (80 + (Wr + 1) * Vr) / xr
          })
        })), dr.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, dr, {
          duration: xr,
          easing: "linear"
        });
        const Rr = this.parts.box.querySelector(".GiftBoxCracks");
        Rr && this.animate(Rr, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: xr,
          easing: "steps(3, end)"
        });
        const {
          x: gr,
          y: Xr
        } = this.boxCentre();
        null === or || void 0 === or || or.charge(gr, Xr, rr.chargeMs), this.at(xr, (() => {
          this.burst(xr)
        }))
      }
      boxCentre() {
        const rr = this.parts.box.getBoundingClientRect();
        return {
          x: rr.left + rr.width / 2,
          y: rr.top + .45 * rr.height,
          floorY: rr.bottom
        }
      }
      burst(rr) {
        const {
          timeline: Wr,
          tier: or,
          fx: mr
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const xr = Wr => Math.max(0, Wr - rr),
          Vr = {
            duration: 620,
            easing: Gr
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Vr);
        for (const gr of this.parts.lid.querySelectorAll(":scope > *")) this.animate(gr, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Vr);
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
            easing: Gr
          }), Wr.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Wr.flashAlpha,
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
            easing: Gr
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
            easing: Gr
          }), Wr.kickPx > 0) {
          const rr = Wr.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${rr}px, ${-rr}px)`
          }, {
            transform: `translate(${.7*-rr}px, ${.5*rr}px)`
          }, {
            transform: `translate(${.4*rr}px, ${.3*rr}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        br("pop", or), br("sparkle", or, 2);
        const {
          x: Zr,
          y: dr,
          floorY: Rr
        } = this.boxCentre();
        null === mr || void 0 === mr || mr.burst(Zr, dr, Wr.burstParticles, Rr), this.at(xr(Wr.revealAt), (() => {
          this.reveal()
        })), this.at(xr(Wr.cardAt), (() => {
          this.setPhase("card")
        })), this.at(xr(Wr.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: rr,
          tier: Wr,
          fx: or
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
          easing: Gr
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
        }), br("sting", Wr), null === or || void 0 === or || or.linger(this.boxCentre().x, rr.buttonsAt - rr.revealAt + 1500, rr.rain)
      }
      skip() {
        var rr;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (rr = this.options.fx) || void 0 === rr || rr.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const rr of this.animations) rr.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const rr of this.timers) clearTimeout(rr);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var er = or(4638);
    const Ir = {
      2: 500,
      3: 1200
    };
    const vr = {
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

    function Mr(rr) {
      const Wr = vr[rr];
      return {
        ...Wr,
        burstAt: Wr.chargeMs + Wr.hitStopMs
      }
    }
    const Jr = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function qr(rr, Wr, or) {
      const mr = document.createElement("canvas"),
        xr = Math.ceil(rr * Wr);
      mr.width = xr, mr.height = xr;
      const Vr = mr.getContext("2d");
      return Vr && or(Vr, xr), {
        image: mr
      }
    }

    function Hr(rr, Wr) {
      return qr(16, Wr, ((Wr, or) => {
        Wr.fillStyle = rr, Wr.fillRect(.3 * or, 0, .4 * or, or)
      }))
    }

    function ur(rr, Wr, or) {
      return qr(14, or, ((or, mr) => {
        or.fillStyle = Wr, or.fillRect(0, 0, mr, mr), or.fillStyle = rr, or.fillRect(0, 0, mr, .35 * mr)
      }))
    }

    function Tr(rr, Wr) {
      return qr(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Wr, ((Wr, or) => {
        const mr = or / 2;
        Wr.fillStyle = rr, Wr.beginPath();
        for (let rr = 0; rr < 10; rr++) {
          const or = rr % 2 === 0 ? mr : .45 * mr,
            xr = -Math.PI / 2 + rr * Math.PI / 5;
          Wr.lineTo(mr + Math.cos(xr) * or, mr + Math.sin(xr) * or)
        }
        Wr.closePath(), Wr.fill()
      }))
    }

    function Yr(rr, Wr) {
      return qr(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Wr, ((Wr, or) => {
        const mr = Wr.createRadialGradient(or / 2, or / 2, 0, or / 2, or / 2, or / 2);
        mr.addColorStop(0, "rgba(255,255,255,1)"), mr.addColorStop(.25, rr), mr.addColorStop(1, "rgba(0,0,0,0)"), Wr.fillStyle = mr, Wr.fillRect(0, 0, or, or)
      }))
    }
    const sr = {
      classic: rr => [Hr("#e63946", rr), Hr("#ffffff", rr), Hr("#ffd166", rr), Hr("#2a9d8f", rr), Tr("#ffd166", rr, 14)],
      blocks: rr => [ur("#6abe30", "#8a5a33", rr), ur("#8a5a33", "#6d4426", rr), ur("#9da3a6", "#7b8083", rr), ur("#7ff3f0", "#3fb7c0", rr)],
      sweater: rr => [Yr("#ffffff", rr, 18), Yr("#dff3ff", rr, 12), Tr("#ffffff", rr, 12)],
      festive: rr => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Wr => function(rr, Wr) {
        return qr(26, Wr, ((Wr, or) => {
          Wr.font = `${Math.round(.8*or)}px sans-serif`, Wr.textAlign = "center", Wr.textBaseline = "middle", Wr.fillText(rr, or / 2, or / 2 + .05 * or)
        }))
      }(Wr, rr)))
    };
    const yr = {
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

    function ir(rr) {
      let [Wr, or] = rr;
      return Wr + Math.random() * (or - Wr)
    }

    function Pr(rr) {
      return rr[Math.floor(Math.random() * rr.length)]
    }
    class jr {
      constructor(rr, Wr) {
        var or, mr, xr;
        this.canvas = rr, this.options = Wr, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.yn = rr => {
          const Wr = Math.min(rr - this.lastAt, 50);
          this.lastAt = rr, this.spawnLingering(Wr), this.step(Wr), this.draw();
          const or = rr < this.embersUntil || rr < this.rainUntil;
          this.frame = this.particles.length > 0 || or ? requestAnimationFrame(this.yn) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = rr.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Wr.phone ? 1.5 : 2), this.sprites = (or = Wr.wrap, mr = Jr[Wr.tier], xr = this.scale, {
          burst: sr[or](xr),
          spark: Yr(mr, xr),
          rain: [Tr("#ffc83d", xr, 16), Hr("#ffc83d", xr), Hr("#fff1b8", xr)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: rr,
          clientHeight: Wr
        } = this.canvas;
        this.canvas.width = Math.round(rr * this.scale), this.canvas.height = Math.round(Wr * this.scale)
      }
      count(rr) {
        return Math.round(this.options.phone ? rr / 2 : rr)
      }
      add(rr) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          iG: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: rr.x,
          fromY: rr.y,
          toX: rr.x,
          toY: rr.y,
          floorY: 1 / 0,
          additive: !1,
          ...rr,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(rr, Wr, or) {
        for (let mr = 0; mr < this.count(18 + 8 * this.options.tier); mr++) {
          const mr = Math.random() * Math.PI * 2,
            xr = ir([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: rr,
            y: Wr,
            fromX: rr + Math.cos(mr) * xr,
            fromY: Wr + Math.sin(mr) * xr,
            size: ir([.5, 1]),
            lifeMs: or * ir([.55, 1]),
            additive: !0
          })
        }
      }
      burst(rr, Wr, or, mr) {
        const xr = yr[this.options.wrap];
        for (let Vr = 0; Vr < this.count(or); Vr++) {
          const or = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Vr = ir(xr.speed);
          this.add({
            sprite: Pr(this.sprites.burst),
            x: rr + 30 * (Math.random() - .5),
            y: Wr,
            vx: Math.cos(or) * Vr,
            iG: Math.sin(or) * Vr,
            gravity: xr.gravity,
            drag: xr.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: xr.flutter ? ir([8, 16]) : 0,
            size: ir([.7, 1.15]),
            lifeMs: ir(xr.lifeMs),
            floorY: xr.bounce ? mr : 1 / 0
          })
        }
        for (let Vr = 0; Vr < this.count(16 + 8 * this.options.tier); Vr++) {
          const or = Math.random() * Math.PI * 2,
            mr = ir([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: rr,
            y: Wr,
            vx: Math.cos(or) * mr,
            iG: Math.sin(or) * mr,
            gravity: 200,
            drag: .05,
            size: ir([.4, .9]),
            lifeMs: ir([350, 700]),
            additive: !0
          })
        }
      }
      linger(rr, Wr, or) {
        const mr = performance.now();
        this.embersX = rr, this.embersUntil = mr + Wr, this.rainUntil = or ? mr + Math.min(Wr, 1800) : 0, this.wake()
      }
      spawnLingering(rr) {
        const {
          clientWidth: Wr,
          clientHeight: or
        } = this.canvas, mr = performance.now(), xr = (mr < this.embersUntil ? this.count(14) : 0) + (mr < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += xr * rr / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, mr < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Pr(this.sprites.rain),
          x: Math.random() * Wr,
          y: -20,
          vx: 60 * (Math.random() - .5),
          iG: ir([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: ir([6, 12]),
          size: ir([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Wr, 420),
          y: or * ir([.55, .8]),
          vx: 20 * (Math.random() - .5),
          iG: -ir([30, 70]),
          drag: .6,
          size: ir([.3, .6]),
          lifeMs: ir([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var rr;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (rr = this.context) || void 0 === rr || rr.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.yn), this.canvas.style.visibility = "visible")
      }
      step(rr) {
        const Wr = rr / 1e3;
        let or = 0;
        for (const mr of this.particles)
          if (mr.ageMs += rr, !(mr.ageMs >= mr.lifeMs)) {
            if ("converge" === mr.motion) {
              const rr = mr.ageMs / mr.lifeMs,
                Wr = rr * rr * rr;
              mr.x = mr.fromX + (mr.toX - mr.fromX) * Wr, mr.y = mr.fromY + (mr.toY - mr.fromY) * Wr
            } else {
              const rr = Math.pow(1 - mr.drag, Wr);
              mr.vx *= rr, mr.iG = mr.iG * rr + mr.gravity * Wr, mr.x += mr.vx * Wr, mr.y += mr.iG * Wr, mr.y > mr.floorY && mr.iG > 0 && (mr.y = mr.floorY, mr.iG *= -.35, mr.vx *= .6, mr.floorY = 1 / 0)
            }
            mr.rotation += mr.spin * Wr, mr.flutter += mr.flutterSpeed * Wr, this.particles[or++] = mr
          } this.particles.length = or
      }
      draw() {
        const rr = this.context;
        if (rr) {
          rr.setTransform(1, 0, 0, 1, 0, 0), rr.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Wr of this.particles) {
            const or = Wr.ageMs / Wr.lifeMs,
              mr = "converge" === Wr.motion ? .35 + .65 * or : Math.min(1, 4 * (1 - or)),
              xr = Wr.size,
              Vr = Math.cos(Wr.rotation) * xr,
              Zr = Math.sin(Wr.rotation) * xr,
              dr = 0 === Wr.flutterSpeed ? 1 : Math.cos(Wr.flutter);
            rr.globalAlpha = mr, rr.globalCompositeOperation = Wr.additive ? "lighter" : "source-over", rr.setTransform(Vr * dr, Zr * dr, -Zr, Vr, Wr.x * this.scale, Wr.y * this.scale);
            const {
              image: Rr
            } = Wr.sprite;
            rr.drawImage(Rr, -Rr.width / 2, -Rr.height / 2)
          }
          rr.globalAlpha = 1, rr.globalCompositeOperation = "source-over"
        }
      }
    }
    var rW = or(3868),
      WW = or(1854),
      oW = or(1856),
      mW = or(2944);
    var xW = or(4575);
    const VW = 5e3;

    function ZW(rr) {
      let {
        request: Wr
      } = rr;
      const {
        t: or
      } = (0, Zr.v)(), {
        userContext: xr
      } = (0, Ur.d)(), {
        gift: pr,
        preview: lr
      } = Wr, {
        isTouchScreen: Qr
      } = (0, dr.s)(["isTouchScreen"]), Fr = function(rr) {
        var Wr;
        const or = er.k.find((Wr => Wr.id === rr));
        return null !== (Wr = null === or || void 0 === or ? void 0 : or.id) && void 0 !== Wr ? Wr : "classic"
      }(pr.wrap), ar = (Or = pr.gems) >= Ir[3] ? 3 : Or >= Ir[2] ? 2 : 1;
      var Or;
      const kr = `${Fr}:t${ar}`,
        [hr] = (0, mr.useState)((() => function(rr, Wr) {
          const [or] = rr.cosmeticPacks;
          let mr = null;
          if ((0, rW.e)(rr) ? mr = "rank" : void 0 === or && rr.premiumCurrency > 0 && (mr = "gems"), void 0 === or) return {
            cosmetics: Wr,
            badge: mr
          };
          const xr = (0, WW.h)(or),
            Vr = void 0 === xr ? void 0 : oW.b[xr];
          if (void 0 !== Vr) return {
            cosmetics: Vr.cosmetics,
            badge: mr
          };
          const Zr = {
              ...Wr
            },
            dr = new Set;
          for (const Rr of (0, mW.h)(or)) {
            const [rr, Wr] = Rr.split("|");
            dr.has(rr) || (dr.add(rr), Zr[rr] = Wr)
          }
          return {
            cosmetics: Zr,
            badge: mr
          }
        }(pr.items, {
          ...xr.getPlayerCosmetics()
        }))),
        [br, Gr] = (0, mr.useState)("arrive"),
        [vr, qr] = (0, mr.useState)(0),
        [Hr, ur] = (0, mr.useState)(!1),
        [Tr, Yr] = (0, mr.useState)(!1),
        sr = (0, mr.useRef)(null),
        yr = (0, mr.useRef)(null),
        ir = {
          box: (0, mr.useRef)(null),
          body: (0, mr.useRef)(null),
          lid: (0, mr.useRef)(null),
          seam: (0, mr.useRef)(null),
          character: (0, mr.useRef)(null),
          ring: (0, mr.useRef)(null),
          beam: (0, mr.useRef)(null),
          flash: (0, mr.useRef)(null),
          shake: (0, mr.useRef)(null),
          canvas: (0, mr.useRef)(null)
        };
      (0, zr.f)("paused"), (0, mr.useEffect)((() => {
        const rr = setTimeout((() => {
          Yr(!0)
        }), VW);
        return () => {
          clearTimeout(rr)
        }
      }), []), (0, mr.useEffect)((() => {
        const rr = (0, xW.e)(),
          or = ir.canvas.current,
          mr = or && !rr ? new jr(or, {
            wrap: Fr,
            tier: ar,
            phone: Qr
          }) : null,
          xr = () => {
            null === mr || void 0 === mr || mr.resize()
          };
        window.addEventListener("resize", xr),
          function(rr) {
            for (const Wr of ["wobble", "pop", "sparkle", "sting"]) wr.e.preload(cr(Wr, rr))
          }(ar), Gr("arrive");
        const Vr = new tr({
          box: ir.box.current,
          body: ir.body.current,
          lid: ir.lid.current,
          seam: ir.seam.current,
          character: ir.character.current,
          ring: ir.ring.current,
          beam: ir.beam.current,
          flash: ir.flash.current,
          shake: ir.shake.current
        }, {
          tier: ar,
          timeline: Mr(ar),
          reducedMotion: rr,
          fx: mr,
          onPhase: Gr,
          onOpened: () => {
            var rr;
            lr || ((0, Rr.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: kr
            }), null === (rr = Wr.onOpened) || void 0 === rr || rr.call(Wr))
          }
        });
        return yr.current = Vr, Vr.arrive(), () => {
          window.removeEventListener("resize", xr), Vr.dispose(), mr && (! function(rr) {
            if (rr.frameMs.length < 10) return;
            const Wr = [...rr.frameMs].sort(((rr, Wr) => rr - Wr)),
              or = {
                frames: Wr.length,
                medianFps: Math.round(1e3 / Math.max(Wr[Math.floor(Wr.length / 2)], 1)),
                p95FrameMs: Math.round(Wr[Math.floor(.95 * Wr.length)])
              };
            window.giftOpeningFrames = or, console.info("[gift-opening] frames", or)
          }(mr), mr.stop())
        }
      }), [vr]);
      const Pr = () => {
          (0, Lr.c)(Wr)
        },
        ZW = () => {
          var rr;
          lr || (0, Rr.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${kr}:${br}`
          }), null === (rr = yr.current) || void 0 === rr || rr.skip()
        },
        dW = Hr || Tr,
        RW = "arrive" === br || "wait" === br || "charge" === br,
        gW = "charge" === br || "reveal" === br || "card" === br || "wait" === br && dW,
        XW = {
          "--gift-tier": Jr[ar]
        };
      return (0, Dr.jsx)(Xr.c, {
        className: "GiftOpeningScreen",
        close: "done" === br ? Pr : gW ? ZW : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, Dr.jsxs)("div", {
          className: Vr()("GiftOpening", `GiftOpeningTier${ar}`, `GiftOpeningPhase_${br}`, {
            GiftOpeningDrawn: Hr
          }),
          style: XW,
          ref: ir.shake,
          children: [(0, Dr.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, Dr.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, Dr.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, Dr.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: ir.beam
            }), (0, Dr.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: ir.character,
              children: [(0, Dr.jsx)(mr.Suspense, {
                fallback: null,
                children: (0, Dr.jsx)(Br.b, {
                  ref: sr,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: RW ? null : gr.c.store.yaw,
                  onReady: () => {
                    var rr, Wr;
                    null === (rr = sr.current) || void 0 === rr || rr.resetCamera(), null === (Wr = sr.current) || void 0 === Wr || Wr.setAllCosmetics(hr.cosmetics)
                  },
                  onDrawn: () => {
                    ur(!0)
                  }
                })
              }), !RW && !Hr && (0, Dr.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, Dr.jsx)(Nr.e, {
                  cosmetics: hr.cosmetics
                })
              }), hr.badge && (0, Dr.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === hr.badge ? (0, Dr.jsx)(Er.f, {}) : (0, Dr.jsx)(Sr.e, {
                  name: "bolt"
                })
              })]
            }), (0, Dr.jsx)(Kr, {
              wrap: Fr,
              className: Vr()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === br
              }),
              rootRef: ir.box,
              bodyRef: ir.body,
              lidRef: ir.lid,
              seamRef: ir.seam
            }), (0, Dr.jsx)("div", {
              className: "GiftOpeningRing",
              ref: ir.ring
            })]
          }), (0, Dr.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: ir.canvas
          }), (0, Dr.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: ir.flash
          }), RW && (0, Dr.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, Dr.jsx)("div", {
              className: "SmallTextBold",
              children: or("giftOpening:sentYou", {
                name: pr.senderName
              })
            }), (0, Dr.jsx)(Ar, {
              gift: pr
            })]
          }), "wait" === br && dW && (0, Dr.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: or("giftOpening:tapToOpen")
          }), (0, Dr.jsx)(Cr, {
            gift: pr,
            shown: "card" === br || "done" === br
          }), "done" !== br && (0, Dr.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": or("giftOpening:tapToOpen"),
            onClick: () => {
              var rr;
              ("wait" !== br || dW) && (null === (rr = yr.current) || void 0 === rr || rr.tap())
            }
          }), gW && (0, Dr.jsxs)(nr.g, {
            className: "GiftOpeningSkip",
            onClick: ZW,
            children: [or("giftOpening:skip"), " ", (0, Dr.jsx)(Sr.e, {
              name: "arrow-right"
            })]
          }), "done" === br && (0, Dr.jsx)(fr, {
            gift: pr,
            preview: lr,
            analyticsValue: kr,
            onReplay: () => {
              qr(vr + 1)
            },
            onClose: Pr
          })]
        })
      })
    }
  },
  37486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr
    });
    const mr = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      xr = {
        ...mr,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Vr = {
        player: mr,
        store: xr,
        showcase: {
          ...xr,
          target: [0, 1.9, 0]
        }
      }
  },
  40112: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr
    });
    var mr = or(3030);

    function xr(rr) {
      return rr === (0, mr.f)().WH ? (0, mr.f)().ZH : rr
    }
  },
  40089: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Cr
    });
    var mr = or(40094),
      xr = or(860),
      Vr = or(7071),
      Zr = or(40100),
      dr = or(40105),
      Rr = or(40157),
      gr = or(40112),
      Xr = or(440),
      nr = or.n(Xr),
      Sr = or(3030),
      Er = or(40151),
      Br = or(25),
      Nr = or(20),
      Ur = or(40118),
      zr = or(40123),
      Dr = or(40129),
      pr = or(40132),
      Kr = or(40139),
      Lr = or(40141),
      lr = or(40149);
    const Qr = new Set(["note"]);
    const Fr = {
      stop: () => Fr,
      fade: () => Fr,
      rate: () => Fr,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Fr,
      setPannerAttr: () => Fr,
      setPosition: () => Fr,
      setMuffle: () => Fr
    };
    class ar {
      constructor(rr) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Rr.f, this._howl = (0, dr.countDecodesAs)(new Vr.Howl({
          src: [...(0, mr.u)(rr).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Wr = this._howl.play(Zr.e);
        rr && this._howl.loop(!0, Wr);
        let or = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Wr);
        const mr = {
          stop: () => {
            var rr;
            return null === (rr = this.liveHowl()) || void 0 === rr || rr.stop(Wr), mr
          },
          fade: (rr, or, xr) => {
            var Vr;
            return null === (Vr = this.liveHowl()) || void 0 === Vr || Vr.fade(rr, or, xr, Wr), mr
          },
          rate: rr => {
            var or;
            return null === (or = this.liveHowl()) || void 0 === or || or.rate(rr, Wr), mr
          },
          stopsAtOnce: () => this._howl.playing(Wr) && !this._howl._playLock,
          isAlive: () => {
            const rr = this._howl._soundById(Wr);
            return !this._loadFailed && !!rr && !rr._ended
          },
          getDurationMs: () => this._howl._soundById(Wr) ? 1e3 * this._howl.duration(Wr) / this._howl.rate(Wr) : 0,
          getVolume: () => or * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => or,
          setRelativeVolume: rr => {
            var xr;
            if (rr > 1) throw new Error("Volume should be <= 1");
            return or = Nr.d.get("soundOnFromAd") ? rr : 0, null === (xr = this.liveHowl()) || void 0 === xr || xr.volume(Math.min(1, or * this._volumeMultiplier.getTotalMultipliedVal()), Wr), mr
          },
          setPannerAttr: rr => {
            let {
              coneInnerAngle: or,
              coneOuterAngle: xr = 360,
              coneOuterGain: Vr,
              distanceModel: Zr,
              maxDistance: dr,
              panningModel: Rr,
              refDistance: gr,
              rolloffFactor: Xr
            } = rr;
            return this._setPannerAttr({
              id: Wr,
              coneInnerAngle: or,
              coneOuterAngle: xr,
              coneOuterGain: Vr,
              distanceModel: Zr,
              maxDistance: dr,
              panningModel: Rr,
              refDistance: gr,
              rolloffFactor: Xr
            }), mr
          },
          setPosition: rr => {
            var or;
            return null === (or = this.liveHowl()) || void 0 === or || or.pos(rr[2], rr[1], rr[0], Wr), mr
          },
          setMuffle: rr => {
            const or = this.liveHowl();
            return or && (0, lr.c)(or, Wr, rr), mr
          }
        };
        return mr
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Zr.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(rr) {
        this._volumeMultiplier.setMultiplierType("globalVolume", rr), this._howl.volume(rr)
      }
      _setPannerAttr(rr) {
        let {
          id: Wr,
          coneInnerAngle: or = 360,
          coneOuterAngle: mr = 360,
          coneOuterGain: xr = 0,
          distanceModel: Vr = "inverse",
          maxDistance: Zr = 1e3,
          panningModel: dr = "HRTF",
          refDistance: Rr = Er.i,
          rolloffFactor: gr = 1
        } = rr;
        const Xr = this.liveHowl();
        if (null === Xr) return;
        Xr.pannerAttr({
          coneOuterAngle: mr
        }, Wr);
        const nr = {
          coneInnerAngle: or,
          coneOuterAngle: mr,
          coneOuterGain: xr,
          distanceModel: Vr,
          maxDistance: Zr,
          panningModel: dr,
          refDistance: Rr,
          rolloffFactor: gr
        };
        Xr.pannerAttr(nr, Wr)
      }
    }
    const Cr = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ur.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Br.l.subscribe("appManagerUpdated|soundVolume", (rr => {
          const Wr = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const or of Wr) or.setGlobalVolume(rr)
        }))
      }
      play(rr, Wr) {
        var or;
        let Vr, Zr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (or = (0, Sr.f)()) || void 0 === or ? void 0 : or.ZH,
          dr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Er.e,
          Rr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Er.i,
          Xr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Br;
        (0, Sr.f)() ? Vr = !!Array.isArray(Zr) || (0, gr.d)(Zr) !== (null === (Br = (0, Sr.f)()) || void 0 === Br ? void 0 : Br.ZH): Vr = !1;
        const Nr = (0, mr.l)(rr),
          zr = this.loadSound(Vr ? this.spatialSounds : this.stereoSounds, rr);
        if (!Vr) {
          const rr = zr.play(Xr);
          return rr.setRelativeVolume(Wr), rr
        }
        const Dr = (0, Sr.f)(),
          pr = Array.isArray(Zr) ? Zr : Dr.Vk.GK(Zr),
          Kr = Dr.Vk.GK(Dr.ZH);
        if (!pr || nr().sqrDist(pr, Kr) > dr * dr) return Fr;
        let lr;
        if (!Xr) {
          if (!this.spatialVoices.admit({
              group: Qr.has(Nr) ? null : (0, Ur.h)(rr),
              loudness: (0, Ur.g)(Wr, nr().Cg(pr, Kr), Rr),
              startMs: performance.now(),
              getDurationMs: () => {
                var rr, Wr;
                return null !== (rr = null === (Wr = lr) || void 0 === Wr ? void 0 : Wr.getDurationMs()) && void 0 !== rr ? rr : 0
              },
              isAlive: () => {
                var rr, Wr;
                return null !== (rr = null === (Wr = lr) || void 0 === Wr ? void 0 : Wr.isAlive()) && void 0 !== rr && rr
              },
              canStop: () => {
                var rr, Wr;
                return null !== (rr = null === (Wr = lr) || void 0 === Wr ? void 0 : Wr.stopsAtOnce()) && void 0 !== rr && rr
              },
              stop: () => {
                var rr;
                null === (rr = lr) || void 0 === rr || rr.stop()
              }
            })) return Fr
        }
        return lr = zr.play(Xr), lr.setRelativeVolume(Wr), lr.setPannerAttr({
          refDistance: Rr
        }), lr.setPosition([pr[0], pr[1] + xr.c.QE * xr.c.playerEyeToHeightRatio, pr[2]]), !Xr && (0, Lr.k)() && (0, Lr.i)(Nr, rr, pr[0] - Kr[0], pr[2] - Kr[2]), lr
      }
      preload(rr) {
        const Wr = (0, mr.q)(rr) ? [rr] : (0, mr.v)(rr);
        if (0 === Wr.length) throw new Error(`Invalid sound name ${rr} (no sound has it or starts with it)`);
        for (const or of Wr) this.loadSound(this.stereoSounds, or)
      }
      preloadAtIdle(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.b;
        const or = rr.filter((rr => !this.idlePreloads.has(rr)));
        for (const xr of or) this.idlePreloads.add(xr);
        const mr = this.idlePreloadGeneration;
        (0, Dr.c)(or, {
          ...Wr,
          uW: () => mr !== this.idlePreloadGeneration,
          fetchFile: rr => {
            this.idlePreloads.delete(rr);
            try {
              return this.preload(rr), Promise.resolve()
            } catch (Wr) {
              return Promise.reject(Wr)
            }
          }
        })
      }
      loadSound(rr, Wr) {
        const or = rr[Wr];
        if (or) return or;
        const xr = this.makeSound(rr, Wr);
        for (const Zr of null !== (Vr = (0, mr.t)(Wr)) && void 0 !== Vr ? Vr : []) {
          var Vr;
          rr[Zr] || this.makeSound(rr, Zr)
        }
        return xr
      }
      makeSound(rr, Wr) {
        (0, pr.e)(Wr);
        const or = new ar(Wr);
        return or.setGlobalVolume(Nr.d.get("soundVolume")), rr[Wr] = or, or
      }
      freeSoundsAfterGame() {
        (0, Kr.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const rr of [this.stereoSounds, this.spatialSounds])
          for (const [Wr, or] of Object.entries(rr)) !zr.c.has((0, mr.l)(Wr)) && or.loaded() && (or.unloadOnceIdle(), delete rr[Wr])
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);