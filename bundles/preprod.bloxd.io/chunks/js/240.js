export const id = 240;
export const ids = [240];
export const modules = {
  39206: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      GiftOpening: () => IX
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1338),
      SV = PV(24),
      gV = PV(1763),
      jV = PV(36497),
      ZV = PV(5843),
      cV = PV(1736),
      bV = PV(1596),
      kV = PV(3688),
      LV = PV(4057),
      TV = PV(3633),
      wV = PV(1270),
      nV = PV(4954),
      eV = PV(1452);
    const sV = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function YV(VV) {
      let {
        wrap: XV,
        className: PV,
        rootRef: tV,
        bodyRef: pV,
        lidRef: IV,
        seamRef: SV
      } = VV;
      const gV = sV[XV];
      return (0, eV.jsxs)("div", {
        className: fV()("GiftBox", `GiftBoxWrap_${XV}`, PV),
        ref: tV,
        children: [(0, eV.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, eV.jsxs)("div", {
          className: "GiftBoxBody",
          ref: pV,
          children: [(0, eV.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, eV.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [gV && (0, eV.jsx)("span", {
                className: "GiftBoxPrint",
                children: gV
              }), "blocks" === XV && (0, eV.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, eV.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, eV.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, eV.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, eV.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, eV.jsxs)("div", {
              className: "GiftBoxLid",
              ref: IV,
              children: [(0, eV.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, eV.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, eV.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, eV.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, eV.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, eV.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, eV.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, eV.jsx)("div", {
            className: "GiftBoxSeam",
            ref: SV
          })]
        })]
      })
    }
    var UV = PV(5573),
      CV = PV(4817),
      lV = PV(3475);

    function EV(VV, XV) {
      const [PV] = XV.cosmeticPacks;
      return void 0 !== PV ? (0, lV.i)(PV) : XV.superDays > 0 ? VV("paymentHistory:superRankDays", {
        count: XV.superDays
      }) : XV.hyperDays > 0 ? VV("paymentHistory:hyperRankDays", {
        count: XV.hyperDays
      }) : VV("paymentHistory:premiumCurrency", {
        count: XV.premiumCurrency
      })
    }

    function OV(VV) {
      var XV, PV;
      const {
        t: tV
      } = (0, IV.F)(), pV = CV.k.find((XV => XV.id === VV.message));
      return {
        message: void 0 === pV ? null : tV(pV.key, {
          name: VV.recipientName,
          level: null !== (XV = VV.senderLevel) && void 0 !== XV ? XV : 1,
          tier: null !== (PV = VV.tierLabel) && void 0 !== PV ? PV : ""
        }),
        level: null === VV.senderLevel || "levelFlex" === (null === pV || void 0 === pV ? void 0 : pV.kind) ? null : tV("giftOpening:gifterLevel", {
          level: VV.senderLevel
        })
      }
    }

    function FV(VV) {
      let {
        gift: XV,
        shown: PV
      } = VV;
      const {
        t: tV
      } = (0, IV.F)(), {
        message: pV,
        level: SV
      } = OV(XV);
      return (0, eV.jsxs)("div", {
        className: fV()("GiftOpeningCard", {
          GiftOpeningCardShown: PV
        }),
        children: [(0, eV.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: EV(tV, XV.items)
        }), null !== pV && (0, eV.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: pV
        }), (0, eV.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [XV.senderName, null !== SV && ` \xb7 ${SV}`]
        })]
      })
    }

    function KV(VV) {
      let {
        gift: XV
      } = VV;
      const {
        message: PV,
        level: tV
      } = OV(XV);
      return (0, eV.jsxs)(eV.Fragment, {
        children: [null !== PV && (0, eV.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${PV}"`
        }), null !== tV && (0, eV.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: tV
        })]
      })
    }

    function rV(VV) {
      let {
        gift: XV,
        preview: PV,
        analyticsValue: tV,
        onReplay: pV,
        onClose: fV
      } = VV;
      const {
        t: jV
      } = (0, IV.F)(), {
        gameState: ZV
      } = (0, SV.k)(["gameState"]), kV = !PV && XV.items.cosmeticPacks.length > 0 && !(0, SV.e)(ZV);
      return (0, eV.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [PV && (0, eV.jsxs)(cV.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: pV,
          children: [(0, eV.jsx)(bV.e, {
            name: "rotate-right"
          }), " ", jV("giftOpening:replay")]
        }), kV && (0, eV.jsx)(cV.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, gV.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: tV
            }), (0, lV.m)(), fV()
          },
          children: jV("general:customize")
        }), (0, eV.jsx)(cV.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !kV,
          touchPressOn: "pointerup",
          onClick: fV,
          children: jV(PV ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var WV = PV(39210);
    const dV = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      aV = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      iV = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function zV(VV, XV) {
      return "sting" === VV ? dV[XV] : aV[VV]
    }

    function uV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        WV.c.play(zV(VV, XV), iV[VV]).rate(Math.pow(2, 2 * PV / 12))
      } catch (tV) {
        console.warn("[gift-opening] a sound failed to play", tV)
      }
    }
    const vV = "cubic-bezier(0.22, 1, 0.36, 1)";
    class DV {
      constructor(VV, XV) {
        this.parts = VV, this.options = XV, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(VV) {
        this.phase = VV, this.options.onPhase(VV)
      }
      at(VV, XV) {
        this.timers.push(setTimeout(XV, VV))
      }
      animate(VV, XV, PV) {
        this.animations.push(VV.animate(XV, {
          fill: "forwards",
          ...PV
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: VV,
          reducedMotion: XV
        } = this.options, PV = XV ? [{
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
        this.animate(this.parts.body, PV, {
          duration: XV ? 200 : VV.arriveMs,
          fill: "none"
        }), this.at(XV ? 200 : VV.arriveMs, (() => {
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
        }), uV("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: VV,
          tier: XV,
          fx: PV
        } = this.options;
        this.setPhase("charge");
        const tV = VV.wobbles,
          pV = VV.burstAt,
          fV = (VV.chargeMs - 80) / tV.length,
          IV = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / pV
          }];
        tV.forEach(((VV, PV) => {
          const tV = 80 + PV * fV;
          IV.push({
            transform: `rotate(${VV}deg) translateX(${.3*VV}px)`,
            offset: (tV + .3 * fV) / pV
          }), IV.push({
            transform: `rotate(${-VV}deg) translateX(${.3*-VV}px)`,
            offset: (tV + .75 * fV) / pV
          }), this.at(tV, (() => {
            uV("wobble", XV, PV)
          }))
        })), IV.push({
          transform: "rotate(0deg)",
          offset: VV.chargeMs / pV
        }), IV.push({
          transform: "scale(1.12, 0.84)",
          offset: (VV.chargeMs + 40) / pV
        }), IV.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, IV, {
          duration: pV
        });
        const SV = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        tV.forEach(((VV, XV) => {
          const PV = (XV + 1) / (tV.length + .5);
          SV.push({
            opacity: PV,
            transform: `translate(-50%, -50%) scale(${.7+.5*PV})`,
            offset: (80 + (XV + 1) * fV) / pV
          })
        })), SV.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, SV, {
          duration: pV,
          easing: "linear"
        });
        const gV = this.parts.box.querySelector(".GiftBoxCracks");
        gV && this.animate(gV, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: pV,
          easing: "steps(3, end)"
        });
        const {
          x: jV,
          y: ZV
        } = this.boxCentre();
        null === PV || void 0 === PV || PV.charge(jV, ZV, VV.chargeMs), this.at(pV, (() => {
          this.burst(pV)
        }))
      }
      boxCentre() {
        const VV = this.parts.box.getBoundingClientRect();
        return {
          x: VV.left + VV.width / 2,
          y: VV.top + .45 * VV.height,
          floorY: VV.bottom
        }
      }
      burst(VV) {
        const {
          timeline: XV,
          tier: PV,
          fx: tV
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const pV = XV => Math.max(0, XV - VV),
          fV = {
            duration: 620,
            easing: vV
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], fV);
        for (const jV of this.parts.lid.querySelectorAll(":scope > *")) this.animate(jV, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], fV);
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
            easing: vV
          }), XV.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: XV.flashAlpha,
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
            easing: vV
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
            easing: vV
          }), XV.kickPx > 0) {
          const VV = XV.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${VV}px, ${-VV}px)`
          }, {
            transform: `translate(${.7*-VV}px, ${.5*VV}px)`
          }, {
            transform: `translate(${.4*VV}px, ${.3*VV}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        uV("pop", PV), uV("sparkle", PV, 2);
        const {
          x: IV,
          y: SV,
          floorY: gV
        } = this.boxCentre();
        null === tV || void 0 === tV || tV.burst(IV, SV, XV.burstParticles, gV), this.at(pV(XV.revealAt), (() => {
          this.reveal()
        })), this.at(pV(XV.cardAt), (() => {
          this.setPhase("card")
        })), this.at(pV(XV.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: VV,
          tier: XV,
          fx: PV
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
          easing: vV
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
        }), uV("sting", XV), null === PV || void 0 === PV || PV.linger(this.boxCentre().x, VV.buttonsAt - VV.revealAt + 1500, VV.rain)
      }
      skip() {
        var VV;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (VV = this.options.fx) || void 0 === VV || VV.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const VV of this.animations) VV.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const VV of this.timers) clearTimeout(VV);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const BV = {
      2: 500,
      3: 1200
    };
    const QV = {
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

    function oV(VV) {
      const XV = QV[VV];
      return {
        ...XV,
        burstAt: XV.chargeMs + XV.hitStopMs
      }
    }
    const hV = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function qV(VV, XV, PV) {
      const tV = document.createElement("canvas"),
        pV = Math.ceil(VV * XV);
      tV.width = pV, tV.height = pV;
      const fV = tV.getContext("2d");
      return fV && PV(fV, pV), {
        image: tV
      }
    }

    function GV(VV, XV) {
      return qV(16, XV, ((XV, PV) => {
        XV.fillStyle = VV, XV.fillRect(.3 * PV, 0, .4 * PV, PV)
      }))
    }

    function JV(VV, XV, PV) {
      return qV(14, PV, ((PV, tV) => {
        PV.fillStyle = XV, PV.fillRect(0, 0, tV, tV), PV.fillStyle = VV, PV.fillRect(0, 0, tV, .35 * tV)
      }))
    }

    function NV(VV, XV) {
      return qV(18, XV, ((XV, PV) => {
        XV.fillStyle = VV, XV.beginPath(), XV.moveTo(PV / 2, 0), XV.lineTo(.85 * PV, .55 * PV), XV.lineTo(PV / 2, PV), XV.lineTo(.2 * PV, .45 * PV), XV.closePath(), XV.fill(), XV.fillStyle = "rgba(255,255,255,0.55)", XV.beginPath(), XV.moveTo(PV / 2, 0), XV.lineTo(.6 * PV, .5 * PV), XV.lineTo(.2 * PV, .45 * PV), XV.closePath(), XV.fill()
      }))
    }

    function RV(VV, XV) {
      return qV(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, XV, ((XV, PV) => {
        const tV = PV / 2;
        XV.fillStyle = VV, XV.beginPath();
        for (let VV = 0; VV < 10; VV++) {
          const PV = VV % 2 === 0 ? tV : .45 * tV,
            pV = -Math.PI / 2 + VV * Math.PI / 5;
          XV.lineTo(tV + Math.cos(pV) * PV, tV + Math.sin(pV) * PV)
        }
        XV.closePath(), XV.fill()
      }))
    }

    function MV(VV, XV) {
      return qV(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, XV, ((XV, PV) => {
        const tV = XV.createRadialGradient(PV / 2, PV / 2, 0, PV / 2, PV / 2, PV / 2);
        tV.addColorStop(0, "rgba(255,255,255,1)"), tV.addColorStop(.25, VV), tV.addColorStop(1, "rgba(0,0,0,0)"), XV.fillStyle = tV, XV.fillRect(0, 0, PV, PV)
      }))
    }
    const AV = {
      classic: VV => [GV("#e63946", VV), GV("#ffffff", VV), GV("#ffd166", VV), GV("#2a9d8f", VV), RV("#ffd166", VV, 14)],
      blocks: VV => [JV("#6abe30", "#8a5a33", VV), JV("#8a5a33", "#6d4426", VV), JV("#9da3a6", "#7b8083", VV), JV("#7ff3f0", "#3fb7c0", VV)],
      gems: VV => [NV("#b673ff", VV), NV("#ff7ad9", VV), NV("#6fe0ff", VV), NV("#ffffff", VV)],
      stars: VV => [RV("#fff6b0", VV), RV("#ffffff", VV, 14), RV("#9fd0ff", VV, 12), MV("#9fd0ff", VV, 16)],
      legend: VV => [GV("#ffc83d", VV), GV("#ff5d8f", VV), GV("#5ab8ff", VV), GV("#7cf29a", VV), RV("#ffc83d", VV), RV("#fff4c2", VV, 14)],
      sweater: VV => [MV("#ffffff", VV, 18), MV("#dff3ff", VV, 12), RV("#ffffff", VV, 12)],
      festive: VV => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((XV => function(VV, XV) {
        return qV(26, XV, ((XV, PV) => {
          XV.font = `${Math.round(.8*PV)}px sans-serif`, XV.textAlign = "center", XV.textBaseline = "middle", XV.fillText(VV, PV / 2, PV / 2 + .05 * PV)
        }))
      }(XV, VV)))
    };
    const yV = {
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

    function xV(VV) {
      let [XV, PV] = VV;
      return XV + Math.random() * (PV - XV)
    }

    function HV(VV) {
      return VV[Math.floor(Math.random() * VV.length)]
    }
    class mV {
      constructor(VV, XV) {
        var PV, tV, pV;
        this.canvas = VV, this.options = XV, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.rc = VV => {
          const XV = Math.min(VV - this.lastAt, 50);
          this.lastAt = VV, this.spawnLingering(XV), this.step(XV), this.draw();
          const PV = VV < this.embersUntil || VV < this.rainUntil;
          this.frame = this.particles.length > 0 || PV ? requestAnimationFrame(this.rc) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = VV.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, XV.phone ? 1.5 : 2), this.sprites = (PV = XV.wrap, tV = hV[XV.tier], pV = this.scale, {
          burst: AV[PV](pV),
          spark: MV(tV, pV),
          rain: [RV("#ffc83d", pV, 16), GV("#ffc83d", pV), GV("#fff1b8", pV)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: VV,
          clientHeight: XV
        } = this.canvas;
        this.canvas.width = Math.round(VV * this.scale), this.canvas.height = Math.round(XV * this.scale)
      }
      count(VV) {
        return Math.round(this.options.phone ? VV / 2 : VV)
      }
      add(VV) {
        this.particles.push({
          motion: "fall",
          YG: 0,
          nG: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: VV.x,
          fromY: VV.y,
          toX: VV.x,
          toY: VV.y,
          floorY: 1 / 0,
          additive: !1,
          ...VV,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(VV, XV, PV) {
        for (let tV = 0; tV < this.count(18 + 8 * this.options.tier); tV++) {
          const tV = Math.random() * Math.PI * 2,
            pV = xV([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: VV,
            y: XV,
            fromX: VV + Math.cos(tV) * pV,
            fromY: XV + Math.sin(tV) * pV,
            size: xV([.5, 1]),
            lifeMs: PV * xV([.55, 1]),
            additive: !0
          })
        }
      }
      burst(VV, XV, PV, tV) {
        const pV = yV[this.options.wrap];
        for (let fV = 0; fV < this.count(PV); fV++) {
          const PV = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            fV = xV(pV.speed);
          this.add({
            sprite: HV(this.sprites.burst),
            x: VV + 30 * (Math.random() - .5),
            y: XV,
            YG: Math.cos(PV) * fV,
            nG: Math.sin(PV) * fV,
            gravity: pV.gravity,
            drag: pV.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: pV.flutter ? xV([8, 16]) : 0,
            size: xV([.7, 1.15]),
            lifeMs: xV(pV.lifeMs),
            floorY: pV.bounce ? tV : 1 / 0
          })
        }
        for (let fV = 0; fV < this.count(16 + 8 * this.options.tier); fV++) {
          const PV = Math.random() * Math.PI * 2,
            tV = xV([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: VV,
            y: XV,
            YG: Math.cos(PV) * tV,
            nG: Math.sin(PV) * tV,
            gravity: 200,
            drag: .05,
            size: xV([.4, .9]),
            lifeMs: xV([350, 700]),
            additive: !0
          })
        }
      }
      linger(VV, XV, PV) {
        const tV = performance.now();
        this.embersX = VV, this.embersUntil = tV + XV, this.rainUntil = PV ? tV + Math.min(XV, 1800) : 0, this.wake()
      }
      spawnLingering(VV) {
        const {
          clientWidth: XV,
          clientHeight: PV
        } = this.canvas, tV = performance.now(), pV = (tV < this.embersUntil ? this.count(14) : 0) + (tV < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += pV * VV / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, tV < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: HV(this.sprites.rain),
          x: Math.random() * XV,
          y: -20,
          YG: 60 * (Math.random() - .5),
          nG: xV([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: xV([6, 12]),
          size: xV([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(XV, 420),
          y: PV * xV([.55, .8]),
          YG: 20 * (Math.random() - .5),
          nG: -xV([30, 70]),
          drag: .6,
          size: xV([.3, .6]),
          lifeMs: xV([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var VV;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (VV = this.context) || void 0 === VV || VV.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.rc), this.canvas.style.visibility = "visible")
      }
      step(VV) {
        const XV = VV / 1e3;
        let PV = 0;
        for (const tV of this.particles)
          if (tV.ageMs += VV, !(tV.ageMs >= tV.lifeMs)) {
            if ("converge" === tV.motion) {
              const VV = tV.ageMs / tV.lifeMs,
                XV = VV * VV * VV;
              tV.x = tV.fromX + (tV.toX - tV.fromX) * XV, tV.y = tV.fromY + (tV.toY - tV.fromY) * XV
            } else {
              const VV = Math.pow(1 - tV.drag, XV);
              tV.YG *= VV, tV.nG = tV.nG * VV + tV.gravity * XV, tV.x += tV.YG * XV, tV.y += tV.nG * XV, tV.y > tV.floorY && tV.nG > 0 && (tV.y = tV.floorY, tV.nG *= -.35, tV.YG *= .6, tV.floorY = 1 / 0)
            }
            tV.rotation += tV.spin * XV, tV.flutter += tV.flutterSpeed * XV, this.particles[PV++] = tV
          } this.particles.length = PV
      }
      draw() {
        const VV = this.context;
        if (VV) {
          VV.setTransform(1, 0, 0, 1, 0, 0), VV.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const XV of this.particles) {
            const PV = XV.ageMs / XV.lifeMs,
              tV = "converge" === XV.motion ? .35 + .65 * PV : Math.min(1, 4 * (1 - PV)),
              pV = XV.size,
              fV = Math.cos(XV.rotation) * pV,
              IV = Math.sin(XV.rotation) * pV,
              SV = 0 === XV.flutterSpeed ? 1 : Math.cos(XV.flutter);
            VV.globalAlpha = tV, VV.globalCompositeOperation = XV.additive ? "lighter" : "source-over", VV.setTransform(fV * SV, IV * SV, -IV, fV, XV.x * this.scale, XV.y * this.scale);
            const {
              image: gV
            } = XV.sprite;
            VV.drawImage(gV, -gV.width / 2, -gV.height / 2)
          }
          VV.globalAlpha = 1, VV.globalCompositeOperation = "source-over"
        }
      }
    }
    var VX = PV(3608),
      XX = PV(1845),
      PX = PV(1850),
      tX = PV(3407);
    var pX = PV(4910);
    const fX = 5e3;

    function IX(VV) {
      let {
        request: XV
      } = VV;
      const {
        t: PV
      } = (0, IV.F)(), {
        userContext: pV
      } = (0, wV.d)(), {
        gift: sV,
        preview: lV
      } = XV, {
        isTouchScreen: EV
      } = (0, SV.k)(["isTouchScreen"]), OV = function(VV) {
        var XV;
        const PV = CV.l.find((XV => XV.id === VV));
        return null !== (XV = null === PV || void 0 === PV ? void 0 : PV.id) && void 0 !== XV ? XV : "classic"
      }(sV.wrap), dV = (aV = sV.gems) >= BV[3] ? 3 : aV >= BV[2] ? 2 : 1;
      var aV;
      const iV = `${OV}:t${dV}`,
        [uV] = (0, tV.useState)((() => function(VV, XV) {
          const [PV] = VV.cosmeticPacks;
          let tV = null;
          if ((0, VX.f)(VV) ? tV = "rank" : void 0 === PV && VV.premiumCurrency > 0 && (tV = "gems"), void 0 === PV) return {
            cosmetics: XV,
            badge: tV
          };
          const pV = (0, XX.h)(PV),
            fV = void 0 === pV ? void 0 : PX.c[pV];
          if (void 0 !== fV) return {
            cosmetics: fV.cosmetics,
            badge: tV
          };
          const IV = {
              ...XV
            },
            SV = new Set;
          for (const gV of (0, tX.i)(PV)) {
            const [VV, XV] = gV.split("|");
            SV.has(VV) || (SV.add(VV), IV[VV] = XV)
          }
          return {
            cosmetics: IV,
            badge: tV
          }
        }(sV.items, {
          ...pV.getPlayerCosmetics()
        }))),
        [vV, QV] = (0, tV.useState)("arrive"),
        [qV, GV] = (0, tV.useState)(0),
        [JV, NV] = (0, tV.useState)(!1),
        [RV, MV] = (0, tV.useState)(!1),
        [AV, yV] = (0, tV.useState)(!1),
        xV = (0, tV.useRef)(null),
        HV = (0, tV.useRef)(null),
        IX = {
          box: (0, tV.useRef)(null),
          body: (0, tV.useRef)(null),
          lid: (0, tV.useRef)(null),
          seam: (0, tV.useRef)(null),
          character: (0, tV.useRef)(null),
          ring: (0, tV.useRef)(null),
          beam: (0, tV.useRef)(null),
          flash: (0, tV.useRef)(null),
          shake: (0, tV.useRef)(null),
          canvas: (0, tV.useRef)(null)
        };
      (0, nV.d)("paused"), (0, tV.useEffect)((() => {
        const VV = setTimeout((() => {
          yV(!0)
        }), fX);
        return () => {
          clearTimeout(VV)
        }
      }), []), (0, tV.useEffect)((() => {
        const VV = (0, pX.b)(),
          PV = IX.canvas.current,
          tV = PV && !VV ? new mV(PV, {
            wrap: OV,
            tier: dV,
            phone: EV
          }) : null,
          pV = () => {
            null === tV || void 0 === tV || tV.resize()
          };
        window.addEventListener("resize", pV),
          function(VV) {
            for (const XV of ["wobble", "pop", "sparkle", "sting"]) WV.c.preload(zV(XV, VV))
          }(dV), QV("arrive");
        const fV = new DV({
          box: IX.box.current,
          body: IX.body.current,
          lid: IX.lid.current,
          seam: IX.seam.current,
          character: IX.character.current,
          ring: IX.ring.current,
          beam: IX.beam.current,
          flash: IX.flash.current,
          shake: IX.shake.current
        }, {
          tier: dV,
          timeline: oV(dV),
          reducedMotion: VV,
          fx: tV,
          onPhase: QV,
          onOpened: () => {
            var VV;
            lV || ((0, gV.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: iV
            }), null === (VV = XV.onOpened) || void 0 === VV || VV.call(XV))
          }
        });
        return HV.current = fV, fV.arrive(), () => {
          window.removeEventListener("resize", pV), fV.dispose(), tV && (! function(VV) {
            if (VV.frameMs.length < 10) return;
            const XV = [...VV.frameMs].sort(((VV, XV) => VV - XV)),
              PV = {
                frames: XV.length,
                medianFps: Math.round(1e3 / Math.max(XV[Math.floor(XV.length / 2)], 1)),
                p95FrameMs: Math.round(XV[Math.floor(.95 * XV.length)])
              };
            window.giftOpeningFrames = PV, console.info("[gift-opening] frames", PV)
          }(tV), tV.stop())
        }
      }), [qV]);
      const SX = () => {
          (0, UV.c)(XV)
        },
        gX = () => {
          var VV;
          lV || (0, gV.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${iV}:${vV}`
          }), null === (VV = HV.current) || void 0 === VV || VV.skip()
        },
        jX = JV || RV || AV,
        ZX = "arrive" === vV || "wait" === vV || "charge" === vV,
        cX = "charge" === vV || "reveal" === vV || "card" === vV || "wait" === vV && jX,
        bX = {
          "--gift-tier": hV[dV]
        };
      return (0, eV.jsx)(ZV.c, {
        className: "GiftOpeningScreen",
        close: "done" === vV ? SX : cX ? gX : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, eV.jsxs)("div", {
          className: fV()("GiftOpening", `GiftOpeningTier${dV}`, `GiftOpeningPhase_${vV}`, {
            GiftOpeningDrawn: JV
          }),
          style: bX,
          ref: IX.shake,
          children: [(0, eV.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, eV.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, eV.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, eV.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: IX.beam
            }), (0, eV.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: IX.character,
              children: [(0, eV.jsx)(tV.Suspense, {
                fallback: null,
                children: (0, eV.jsx)(LV.c, {
                  ref: xV,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: ZX ? null : jV.b.store.yaw,
                  onNoWebGl: () => {
                    MV(!0)
                  },
                  onReady: () => {
                    var VV, XV;
                    null === (VV = xV.current) || void 0 === VV || VV.resetCamera(), null === (XV = xV.current) || void 0 === XV || XV.setAllCosmetics(uV.cosmetics)
                  },
                  onDrawn: () => {
                    NV(!0)
                  }
                })
              }), (RV || !ZX && !JV) && (0, eV.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, eV.jsx)(TV.b, {
                  cosmetics: uV.cosmetics
                })
              }), uV.badge && (0, eV.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === uV.badge ? (0, eV.jsx)(kV.g, {}) : (0, eV.jsx)(bV.e, {
                  name: "bolt"
                })
              })]
            }), (0, eV.jsx)(YV, {
              wrap: OV,
              className: fV()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === vV
              }),
              rootRef: IX.box,
              bodyRef: IX.body,
              lidRef: IX.lid,
              seamRef: IX.seam
            }), (0, eV.jsx)("div", {
              className: "GiftOpeningRing",
              ref: IX.ring
            })]
          }), (0, eV.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: IX.canvas
          }), (0, eV.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: IX.flash
          }), ZX && (0, eV.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, eV.jsx)("div", {
              className: "SmallTextBold",
              children: PV("giftOpening:sentYou", {
                name: sV.senderName
              })
            }), (0, eV.jsx)(KV, {
              gift: sV
            })]
          }), "wait" === vV && jX && (0, eV.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: PV("giftOpening:tapToOpen")
          }), (0, eV.jsx)(FV, {
            gift: sV,
            shown: "card" === vV || "done" === vV
          }), "done" !== vV && (0, eV.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": PV("giftOpening:tapToOpen"),
            onClick: () => {
              var VV;
              ("wait" !== vV || jX) && (null === (VV = HV.current) || void 0 === VV || VV.tap())
            }
          }), cX && (0, eV.jsxs)(cV.e, {
            className: "GiftOpeningSkip",
            onClick: gX,
            children: [PV("giftOpening:skip"), " ", (0, eV.jsx)(bV.e, {
              name: "arrow-right"
            })]
          }), "done" === vV && (0, eV.jsx)(rV, {
            gift: sV,
            preview: lV,
            analyticsValue: iV,
            onReplay: () => {
              GV(qV + 1)
            },
            onClose: SX
          })]
        })
      })
    }
  },
  36499: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      g: () => pV,
      j: () => cV
    });
    var tV = PV(1850);

    function pV(VV) {
      var XV;
      return {
        ...SV.store,
        yaw: SV.store.yaw + (null !== (XV = tV.c[VV].previewYaw) && void 0 !== XV ? XV : 0)
      }
    }
    const fV = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      IV = {
        ...fV,
        radius: 33,
        target: [0, 3.9, 0]
      },
      SV = {
        player: fV,
        store: IV,
        showcase: {
          ...IV,
          target: [0, 1.9, 0]
        }
      };

    function gV(VV, XV) {
      VV instanceof Promise ? VV.then(XV).catch((VV => {
        console.error("Couldn't open the preview", VV)
      })) : XV(VV)
    }
    class jV {
      constructor(VV) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
        }))
      }
      show(VV) {
        var XV;
        this.view = VV, null === (XV = this.opened) || void 0 === XV || XV.show(VV)
      }
      resize(VV, XV) {
        var PV;
        this.size = {
          width: VV,
          height: XV
        }, null === (PV = this.opened) || void 0 === PV || PV.resize(VV, XV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    class ZV {
      constructor(VV) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), gV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var VV, XV;
        return null !== (VV = null === (XV = this.opened) || void 0 === XV ? void 0 : XV.isReady()) && void 0 !== VV && VV
      }
      setCosmetic(VV, XV) {
        var PV;
        null === (PV = this.opened) || void 0 === PV || PV.setCosmetic(VV, XV)
      }
      setNametag(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.setNametag(VV)
      }
      playEmote(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.playEmote(VV)
      }
      setOrbit(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.setOrbit(VV)
      }
      resetCamera() {
        var VV;
        null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
      }
      async untilDrawn(VV) {
        var XV;
        await this.ready, await (null === (XV = this.opened) || void 0 === XV ? void 0 : XV.untilDrawn(VV))
      }
      resize() {
        for (var VV, XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        this.size = PV, null === (VV = this.opened) || void 0 === VV || VV.resize(...PV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    const cV = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(VV) {
        this.host = VV
      }
      setDefaultHost(VV) {
        this.makeDefault = VV
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(VV) {
        return new jV(this.current().openMob(VV))
      }
      openPet(VV) {
        return new jV(this.current().openPet(VV))
      }
      openMobLineup(VV) {
        return new jV(this.current().openMobLineup(VV))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(VV, XV) {
        return new ZV(this.current().openCharacter(VV, XV))
      }
    }
  },
  36497: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV.e,
      f: () => tV.g,
      h: () => tV.j
    });
    var tV = PV(36499);
    class pV {
      constructor(VV) {
        this.load = VV, this.loaded = null, this.loading = null
      }
      run(VV) {
        return null !== this.loaded ? VV(this.loaded) : (this.loading ??= this.load().then((VV => (this.loaded = VV, VV)), (VV => {
          throw this.loading = null, VV
        })), this.loading.then(VV))
      }
    }
    class fV {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new pV((() => Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(305), PV.e(119), PV.e(306), PV.e(93), PV.e(90), PV.e(303), PV.e(91), PV.e(92), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(325), PV.e(275), PV.e(292), PV.e(308), PV.e(311), PV.e(95), PV.e(268), PV.e(118), PV.e(281), PV.e(219), PV.e(272), PV.e(136), PV.e(94), PV.e(182)]).then((() => PV(44177))))), this.characterScene = new pV((() => Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(305), PV.e(119), PV.e(306), PV.e(93), PV.e(90), PV.e(303), PV.e(91), PV.e(92), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(325), PV.e(174), PV.e(275), PV.e(292), PV.e(308), PV.e(311), PV.e(95), PV.e(236), PV.e(268), PV.e(118), PV.e(281), PV.e(219), PV.e(272), PV.e(136), PV.e(259), PV.e(94), PV.e(293), PV.e(181)]).then((() => PV(44277)))))
      }
      openMob(VV) {
        return this.mobScene.run((XV => XV.openMobPreview(VV)))
      }
      openPet(VV) {
        return this.mobScene.run((XV => XV.openPetPreview(VV)))
      }
      openMobLineup(VV) {
        return this.mobScene.run((XV => XV.openMobLineupPreview(VV)))
      }
      openCharacter(VV, XV) {
        return this.characterScene.run((PV => PV.openCharacterPreview(VV, XV)))
      }
    }
    tV.j.setDefaultHost((() => new fV))
  },
  39230: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      f: () => jV,
      i: () => IV,
      j: () => SV
    });
    var tV = PV(674),
      pV = PV(2718);

    function fV(VV) {
      return VV === (0, pV.f)().QJ ? (0, pV.f)().GJ : VV
    }

    function IV(VV, XV) {
      const PV = fV(XV);
      return String(PV) === String(VV.GJ) ? VV.GJ : PV
    }

    function SV(VV) {
      return !(0, tV.K)(VV) && fV(VV) === (0, pV.f)().GJ
    }
    const gV = "gravity";

    function jV() {
      return (0, pV.f)().physics[gV][1]
    }
  },
  39210: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => OV
    });
    var tV = PV(39215),
      pV = PV(219),
      fV = PV(6303),
      IV = PV(39218),
      SV = PV(39224),
      gV = PV(39278),
      jV = PV(39230),
      ZV = PV(420),
      cV = PV.n(ZV),
      bV = PV(2718),
      kV = PV(39269),
      LV = PV(32),
      TV = PV(24),
      wV = PV(39232),
      nV = PV(39238),
      eV = PV(39244),
      sV = PV(39248),
      YV = PV(39254),
      UV = PV(39261);
    const CV = new Set(["note"]);
    const lV = {
      stop: () => lV,
      fade: () => lV,
      rate: () => lV,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => lV,
      setPannerAttr: () => lV,
      setPosition: () => lV
    };
    class EV {
      constructor(VV) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new gV.f, this._howl = (0, SV.countDecodesAs)(new fV.Howl({
          src: [...(0, tV.y)(VV).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = this._howl.play(IV.e);
        VV && this._howl.loop(!0, XV);
        let PV = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), XV);
        const tV = {
          stop: () => {
            var VV;
            return null === (VV = this.liveHowl()) || void 0 === VV || VV.stop(XV), tV
          },
          fade: (VV, PV, pV) => {
            var fV;
            return null === (fV = this.liveHowl()) || void 0 === fV || fV.fade(VV, PV, pV, XV), tV
          },
          rate: VV => {
            var PV;
            return null === (PV = this.liveHowl()) || void 0 === PV || PV.rate(VV, XV), tV
          },
          stopsAtOnce: () => this._howl.playing(XV) && !this._howl._playLock,
          isAlive: () => {
            const VV = this._howl._soundById(XV);
            return !this._loadFailed && !!VV && !VV._ended
          },
          getDurationMs: () => this._howl._soundById(XV) ? 1e3 * this._howl.duration(XV) / this._howl.rate(XV) : 0,
          getVolume: () => PV * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => PV,
          setRelativeVolume: VV => {
            var pV;
            if (VV > 1) throw new Error("Volume should be <= 1");
            return PV = TV.b.get("soundOnFromAd") ? VV : 0, null === (pV = this.liveHowl()) || void 0 === pV || pV.volume(Math.min(1, PV * this._volumeMultiplier.getTotalMultipliedVal()), XV), tV
          },
          setPannerAttr: VV => {
            let {
              coneInnerAngle: PV,
              coneOuterAngle: pV = 360,
              coneOuterGain: fV,
              distanceModel: IV,
              maxDistance: SV,
              panningModel: gV,
              refDistance: jV,
              rolloffFactor: ZV
            } = VV;
            return this._setPannerAttr({
              id: XV,
              coneInnerAngle: PV,
              coneOuterAngle: pV,
              coneOuterGain: fV,
              distanceModel: IV,
              maxDistance: SV,
              panningModel: gV,
              refDistance: jV,
              rolloffFactor: ZV
            }), tV
          },
          setPosition: VV => {
            var PV;
            return null === (PV = this.liveHowl()) || void 0 === PV || PV.pos(VV[2], VV[1], VV[0], XV), tV
          }
        };
        return tV
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, IV.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(VV) {
        this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
      }
      _setPannerAttr(VV) {
        let {
          id: XV,
          coneInnerAngle: PV = 360,
          coneOuterAngle: tV = 360,
          coneOuterGain: pV = 0,
          distanceModel: fV = "inverse",
          maxDistance: IV = 1e3,
          panningModel: SV = "HRTF",
          refDistance: gV = kV.i,
          rolloffFactor: jV = 1
        } = VV;
        const ZV = this.liveHowl();
        if (null === ZV) return;
        ZV.pannerAttr({
          coneOuterAngle: tV
        }, XV);
        const cV = {
          coneInnerAngle: PV,
          coneOuterAngle: tV,
          coneOuterGain: pV,
          distanceModel: fV,
          maxDistance: IV,
          panningModel: SV,
          refDistance: gV,
          rolloffFactor: jV
        };
        ZV.pannerAttr(cV, XV)
      }
    }
    const OV = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new wV.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, LV.j.subscribe("appManagerUpdated|soundVolume", (VV => {
          const XV = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const PV of XV) PV.setGlobalVolume(VV)
        }))
      }
      play(VV, XV) {
        var PV;
        let fV, IV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (PV = (0, bV.f)()) || void 0 === PV ? void 0 : PV.GJ,
          SV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kV.h,
          gV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kV.i,
          ZV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var LV;
        (0, bV.f)() ? fV = !!Array.isArray(IV) || (0, jV.e)(IV) !== (null === (LV = (0, bV.f)()) || void 0 === LV ? void 0 : LV.GJ): fV = !1;
        const TV = (0, tV.o)(VV),
          nV = this.loadSound(fV ? this.spatialSounds : this.stereoSounds, VV);
        if (!fV) {
          const VV = nV.play(ZV);
          return VV.setRelativeVolume(XV), VV
        }
        const eV = (0, bV.f)(),
          sV = Array.isArray(IV) ? IV : eV.QE.jU(IV),
          YV = eV.QE.jU(eV.GJ);
        if (!sV || cV().sqrDist(sV, YV) > SV * SV) return lV;
        let EV;
        if (!ZV) {
          if (!this.spatialVoices.admit({
              group: CV.has(TV) ? null : (0, wV.i)(VV),
              loudness: (0, wV.g)(XV, cV().FI(sV, YV), gV),
              startMs: performance.now(),
              getDurationMs: () => {
                var VV, XV;
                return null !== (VV = null === (XV = EV) || void 0 === XV ? void 0 : XV.getDurationMs()) && void 0 !== VV ? VV : 0
              },
              isAlive: () => {
                var VV, XV;
                return null !== (VV = null === (XV = EV) || void 0 === XV ? void 0 : XV.isAlive()) && void 0 !== VV && VV
              },
              canStop: () => {
                var VV, XV;
                return null !== (VV = null === (XV = EV) || void 0 === XV ? void 0 : XV.stopsAtOnce()) && void 0 !== VV && VV
              },
              stop: () => {
                var VV;
                null === (VV = EV) || void 0 === VV || VV.stop()
              }
            })) return lV
        }
        return EV = nV.play(ZV), EV.setRelativeVolume(XV), EV.setPannerAttr({
          refDistance: gV
        }), EV.setPosition([sV[0], sV[1] + pV.e.Ln * pV.e.playerEyeToHeightRatio, sV[2]]), !ZV && (0, UV.g)() && (0, UV.d)(TV, VV, sV[0] - YV[0], sV[2] - YV[2]), EV
      }
      preload(VV) {
        const XV = (0, tV.t)(VV) ? [VV] : (0, tV.C)(VV);
        if (0 === XV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
        for (const PV of XV) this.loadSound(this.stereoSounds, PV)
      }
      preloadAtIdle(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sV.d;
        const PV = VV.filter((VV => !this.idlePreloads.has(VV)));
        for (const pV of PV) this.idlePreloads.add(pV);
        const tV = this.idlePreloadGeneration;
        (0, eV.e)(PV, {
          ...XV,
          iV: () => tV !== this.idlePreloadGeneration,
          fetchFile: VV => {
            this.idlePreloads.delete(VV);
            try {
              return this.preload(VV), Promise.resolve()
            } catch (XV) {
              return Promise.reject(XV)
            }
          }
        })
      }
      loadSound(VV, XV) {
        const PV = VV[XV];
        if (PV) return PV;
        const pV = this.makeSound(VV, XV);
        for (const IV of null !== (fV = (0, tV.x)(XV)) && void 0 !== fV ? fV : []) {
          var fV;
          VV[IV] || this.makeSound(VV, IV)
        }
        return pV
      }
      makeSound(VV, XV) {
        (0, sV.e)(XV);
        const PV = new EV(XV);
        return PV.setGlobalVolume(TV.b.get("soundVolume")), VV[XV] = PV, PV
      }
      freeSoundsAfterGame() {
        (0, YV.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const VV of [this.stereoSounds, this.spatialSounds])
          for (const [XV, PV] of Object.entries(VV)) !nV.c.has((0, tV.o)(XV)) && PV.loaded() && (PV.unloadOnceIdle(), delete VV[XV])
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);