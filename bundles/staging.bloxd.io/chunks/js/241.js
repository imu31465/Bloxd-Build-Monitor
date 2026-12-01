export const id = 241;
export const ids = [241];
export const modules = {
  38558: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      GiftOpening: () => CL
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(1317),
      br = tr(26),
      kr = tr(1703),
      Sr = tr(36010),
      Rr = tr(5671),
      Nr = tr(1678),
      yr = tr(1554),
      qr = tr(3592),
      Br = tr(3955),
      ar = tr(3534),
      er = tr(1239),
      Zr = tr(4693),
      vr = tr(1423);
    const wr = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function xr(rr) {
      let {
        wrap: Lr,
        className: tr,
        rootRef: pr,
        bodyRef: sr,
        lidRef: Cr,
        seamRef: br
      } = rr;
      const kr = wr[Lr];
      return (0, vr.jsxs)("div", {
        className: Kr()("GiftBox", `GiftBoxWrap_${Lr}`, tr),
        ref: pr,
        children: [(0, vr.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, vr.jsxs)("div", {
          className: "GiftBoxBody",
          ref: sr,
          children: [(0, vr.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, vr.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [kr && (0, vr.jsx)("span", {
                className: "GiftBoxPrint",
                children: kr
              }), "blocks" === Lr && (0, vr.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, vr.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, vr.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, vr.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, vr.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, vr.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Cr,
              children: [(0, vr.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, vr.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, vr.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, vr.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, vr.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, vr.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, vr.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, vr.jsx)("div", {
            className: "GiftBoxSeam",
            ref: br
          })]
        })]
      })
    }
    var jr = tr(5397),
      gr = tr(4572),
      cr = tr(3367);

    function lr(rr, Lr) {
      const [tr] = Lr.cosmeticPacks;
      return void 0 !== tr ? (0, cr.g)(tr) : Lr.superDays > 0 ? rr("paymentHistory:superRankDays", {
        count: Lr.superDays
      }) : Lr.hyperDays > 0 ? rr("paymentHistory:hyperRankDays", {
        count: Lr.hyperDays
      }) : rr("paymentHistory:premiumCurrency", {
        count: Lr.premiumCurrency
      })
    }

    function fr(rr) {
      var Lr, tr;
      const {
        t: pr
      } = (0, Cr.z)(), sr = gr.k.find((Lr => Lr.id === rr.message));
      return {
        message: void 0 === sr ? null : pr(sr.key, {
          name: rr.recipientName,
          level: null !== (Lr = rr.senderLevel) && void 0 !== Lr ? Lr : 1,
          tier: null !== (tr = rr.tierLabel) && void 0 !== tr ? tr : ""
        }),
        level: null === rr.senderLevel || "levelFlex" === (null === sr || void 0 === sr ? void 0 : sr.kind) ? null : pr("giftOpening:gifterLevel", {
          level: rr.senderLevel
        })
      }
    }

    function ur(rr) {
      let {
        gift: Lr,
        shown: tr
      } = rr;
      const {
        t: pr
      } = (0, Cr.z)(), {
        message: sr,
        level: br
      } = fr(Lr);
      return (0, vr.jsxs)("div", {
        className: Kr()("GiftOpeningCard", {
          GiftOpeningCardShown: tr
        }),
        children: [(0, vr.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: lr(pr, Lr.items)
        }), null !== sr && (0, vr.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: sr
        }), (0, vr.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [Lr.senderName, null !== br && ` \xb7 ${br}`]
        })]
      })
    }

    function Hr(rr) {
      let {
        gift: Lr
      } = rr;
      const {
        message: tr,
        level: pr
      } = fr(Lr);
      return (0, vr.jsxs)(vr.Fragment, {
        children: [null !== tr && (0, vr.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${tr}"`
        }), null !== pr && (0, vr.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: pr
        })]
      })
    }

    function Er(rr) {
      let {
        gift: Lr,
        preview: tr,
        analyticsValue: pr,
        onReplay: sr,
        onClose: Kr
      } = rr;
      const {
        t: Sr
      } = (0, Cr.z)(), {
        gameState: Rr
      } = (0, br.q)(["gameState"]), qr = !tr && Lr.items.cosmeticPacks.length > 0 && !(0, br.g)(Rr);
      return (0, vr.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [tr && (0, vr.jsxs)(Nr.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: sr,
          children: [(0, vr.jsx)(yr.d, {
            name: "rotate-right"
          }), " ", Sr("giftOpening:replay")]
        }), qr && (0, vr.jsx)(Nr.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, kr.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: pr
            }), (0, cr.m)(), Kr()
          },
          children: Sr("general:customize")
        }), (0, vr.jsx)(Nr.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !qr,
          touchPressOn: "pointerup",
          onClick: Kr,
          children: Sr(tr ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Yr = tr(38562);
    const Fr = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      ir = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      nr = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Dr(rr, Lr) {
      return "sting" === rr ? Fr[Lr] : ir[rr]
    }

    function Tr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Yr.c.play(Dr(rr, Lr), nr[rr]).rate(Math.pow(2, 2 * tr / 12))
      } catch (pr) {
        console.warn("[gift-opening] a sound failed to play", pr)
      }
    }
    const Jr = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Wr {
      constructor(rr, Lr) {
        this.parts = rr, this.options = Lr, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(rr) {
        this.phase = rr, this.options.onPhase(rr)
      }
      at(rr, Lr) {
        this.timers.push(setTimeout(Lr, rr))
      }
      animate(rr, Lr, tr) {
        this.animations.push(rr.animate(Lr, {
          fill: "forwards",
          ...tr
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: rr,
          reducedMotion: Lr
        } = this.options, tr = Lr ? [{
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
        this.animate(this.parts.body, tr, {
          duration: Lr ? 200 : rr.arriveMs,
          fill: "none"
        }), this.at(Lr ? 200 : rr.arriveMs, (() => {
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
        }), Tr("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: rr,
          tier: Lr,
          fx: tr
        } = this.options;
        this.setPhase("charge");
        const pr = rr.wobbles,
          sr = rr.burstAt,
          Kr = (rr.chargeMs - 80) / pr.length,
          Cr = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / sr
          }];
        pr.forEach(((rr, tr) => {
          const pr = 80 + tr * Kr;
          Cr.push({
            transform: `rotate(${rr}deg) translateX(${.3*rr}px)`,
            offset: (pr + .3 * Kr) / sr
          }), Cr.push({
            transform: `rotate(${-rr}deg) translateX(${.3*-rr}px)`,
            offset: (pr + .75 * Kr) / sr
          }), this.at(pr, (() => {
            Tr("wobble", Lr, tr)
          }))
        })), Cr.push({
          transform: "rotate(0deg)",
          offset: rr.chargeMs / sr
        }), Cr.push({
          transform: "scale(1.12, 0.84)",
          offset: (rr.chargeMs + 40) / sr
        }), Cr.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Cr, {
          duration: sr
        });
        const br = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        pr.forEach(((rr, Lr) => {
          const tr = (Lr + 1) / (pr.length + .5);
          br.push({
            opacity: tr,
            transform: `translate(-50%, -50%) scale(${.7+.5*tr})`,
            offset: (80 + (Lr + 1) * Kr) / sr
          })
        })), br.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, br, {
          duration: sr,
          easing: "linear"
        });
        const kr = this.parts.box.querySelector(".GiftBoxCracks");
        kr && this.animate(kr, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: sr,
          easing: "steps(3, end)"
        });
        const {
          x: Sr,
          y: Rr
        } = this.boxCentre();
        null === tr || void 0 === tr || tr.charge(Sr, Rr, rr.chargeMs), this.at(sr, (() => {
          this.burst(sr)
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
          timeline: Lr,
          tier: tr,
          fx: pr
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const sr = Lr => Math.max(0, Lr - rr),
          Kr = {
            duration: 620,
            easing: Jr
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Kr);
        for (const Sr of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Sr, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Kr);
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
            easing: Jr
          }), Lr.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Lr.flashAlpha,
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
            easing: Jr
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
            easing: Jr
          }), Lr.kickPx > 0) {
          const rr = Lr.kickPx;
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
        Tr("pop", tr), Tr("sparkle", tr, 2);
        const {
          x: Cr,
          y: br,
          floorY: kr
        } = this.boxCentre();
        null === pr || void 0 === pr || pr.burst(Cr, br, Lr.burstParticles, kr), this.at(sr(Lr.revealAt), (() => {
          this.reveal()
        })), this.at(sr(Lr.cardAt), (() => {
          this.setPhase("card")
        })), this.at(sr(Lr.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: rr,
          tier: Lr,
          fx: tr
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
          easing: Jr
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
        }), Tr("sting", Lr), null === tr || void 0 === tr || tr.linger(this.boxCentre().x, rr.buttonsAt - rr.revealAt + 1500, rr.rain)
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
    const Pr = {
      2: 500,
      3: 1200
    };
    const or = {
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

    function Or(rr) {
      const Lr = or[rr];
      return {
        ...Lr,
        burstAt: Lr.chargeMs + Lr.hitStopMs
      }
    }
    const Ar = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function dr(rr, Lr, tr) {
      const pr = document.createElement("canvas"),
        sr = Math.ceil(rr * Lr);
      pr.width = sr, pr.height = sr;
      const Kr = pr.getContext("2d");
      return Kr && tr(Kr, sr), {
        image: pr
      }
    }

    function Ir(rr, Lr) {
      return dr(16, Lr, ((Lr, tr) => {
        Lr.fillStyle = rr, Lr.fillRect(.3 * tr, 0, .4 * tr, tr)
      }))
    }

    function Xr(rr, Lr, tr) {
      return dr(14, tr, ((tr, pr) => {
        tr.fillStyle = Lr, tr.fillRect(0, 0, pr, pr), tr.fillStyle = rr, tr.fillRect(0, 0, pr, .35 * pr)
      }))
    }

    function Mr(rr, Lr) {
      return dr(18, Lr, ((Lr, tr) => {
        Lr.fillStyle = rr, Lr.beginPath(), Lr.moveTo(tr / 2, 0), Lr.lineTo(.85 * tr, .55 * tr), Lr.lineTo(tr / 2, tr), Lr.lineTo(.2 * tr, .45 * tr), Lr.closePath(), Lr.fill(), Lr.fillStyle = "rgba(255,255,255,0.55)", Lr.beginPath(), Lr.moveTo(tr / 2, 0), Lr.lineTo(.6 * tr, .5 * tr), Lr.lineTo(.2 * tr, .45 * tr), Lr.closePath(), Lr.fill()
      }))
    }

    function hr(rr, Lr) {
      return dr(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Lr, ((Lr, tr) => {
        const pr = tr / 2;
        Lr.fillStyle = rr, Lr.beginPath();
        for (let rr = 0; rr < 10; rr++) {
          const tr = rr % 2 === 0 ? pr : .45 * pr,
            sr = -Math.PI / 2 + rr * Math.PI / 5;
          Lr.lineTo(pr + Math.cos(sr) * tr, pr + Math.sin(sr) * tr)
        }
        Lr.closePath(), Lr.fill()
      }))
    }

    function mr(rr, Lr) {
      return dr(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Lr, ((Lr, tr) => {
        const pr = Lr.createRadialGradient(tr / 2, tr / 2, 0, tr / 2, tr / 2, tr / 2);
        pr.addColorStop(0, "rgba(255,255,255,1)"), pr.addColorStop(.25, rr), pr.addColorStop(1, "rgba(0,0,0,0)"), Lr.fillStyle = pr, Lr.fillRect(0, 0, tr, tr)
      }))
    }
    const Gr = {
      classic: rr => [Ir("#e63946", rr), Ir("#ffffff", rr), Ir("#ffd166", rr), Ir("#2a9d8f", rr), hr("#ffd166", rr, 14)],
      blocks: rr => [Xr("#6abe30", "#8a5a33", rr), Xr("#8a5a33", "#6d4426", rr), Xr("#9da3a6", "#7b8083", rr), Xr("#7ff3f0", "#3fb7c0", rr)],
      gems: rr => [Mr("#b673ff", rr), Mr("#ff7ad9", rr), Mr("#6fe0ff", rr), Mr("#ffffff", rr)],
      stars: rr => [hr("#fff6b0", rr), hr("#ffffff", rr, 14), hr("#9fd0ff", rr, 12), mr("#9fd0ff", rr, 16)],
      legend: rr => [Ir("#ffc83d", rr), Ir("#ff5d8f", rr), Ir("#5ab8ff", rr), Ir("#7cf29a", rr), hr("#ffc83d", rr), hr("#fff4c2", rr, 14)],
      sweater: rr => [mr("#ffffff", rr, 18), mr("#dff3ff", rr, 12), hr("#ffffff", rr, 12)],
      festive: rr => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Lr => function(rr, Lr) {
        return dr(26, Lr, ((Lr, tr) => {
          Lr.font = `${Math.round(.8*tr)}px sans-serif`, Lr.textAlign = "center", Lr.textBaseline = "middle", Lr.fillText(rr, tr / 2, tr / 2 + .05 * tr)
        }))
      }(Lr, rr)))
    };
    const Qr = {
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

    function Vr(rr) {
      let [Lr, tr] = rr;
      return Lr + Math.random() * (tr - Lr)
    }

    function zr(rr) {
      return rr[Math.floor(Math.random() * rr.length)]
    }
    class Ur {
      constructor(rr, Lr) {
        var tr, pr, sr;
        this.canvas = rr, this.options = Lr, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.ON = rr => {
          const Lr = Math.min(rr - this.lastAt, 50);
          this.lastAt = rr, this.spawnLingering(Lr), this.step(Lr), this.draw();
          const tr = rr < this.embersUntil || rr < this.rainUntil;
          this.frame = this.particles.length > 0 || tr ? requestAnimationFrame(this.ON) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = rr.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Lr.phone ? 1.5 : 2), this.sprites = (tr = Lr.wrap, pr = Ar[Lr.tier], sr = this.scale, {
          burst: Gr[tr](sr),
          spark: mr(pr, sr),
          rain: [hr("#ffc83d", sr, 16), Ir("#ffc83d", sr), Ir("#fff1b8", sr)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: rr,
          clientHeight: Lr
        } = this.canvas;
        this.canvas.width = Math.round(rr * this.scale), this.canvas.height = Math.round(Lr * this.scale)
      }
      count(rr) {
        return Math.round(this.options.phone ? rr / 2 : rr)
      }
      add(rr) {
        this.particles.push({
          motion: "fall",
          cW: 0,
          vy: 0,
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
      charge(rr, Lr, tr) {
        for (let pr = 0; pr < this.count(18 + 8 * this.options.tier); pr++) {
          const pr = Math.random() * Math.PI * 2,
            sr = Vr([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: rr,
            y: Lr,
            fromX: rr + Math.cos(pr) * sr,
            fromY: Lr + Math.sin(pr) * sr,
            size: Vr([.5, 1]),
            lifeMs: tr * Vr([.55, 1]),
            additive: !0
          })
        }
      }
      burst(rr, Lr, tr, pr) {
        const sr = Qr[this.options.wrap];
        for (let Kr = 0; Kr < this.count(tr); Kr++) {
          const tr = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Kr = Vr(sr.speed);
          this.add({
            sprite: zr(this.sprites.burst),
            x: rr + 30 * (Math.random() - .5),
            y: Lr,
            cW: Math.cos(tr) * Kr,
            vy: Math.sin(tr) * Kr,
            gravity: sr.gravity,
            drag: sr.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: sr.flutter ? Vr([8, 16]) : 0,
            size: Vr([.7, 1.15]),
            lifeMs: Vr(sr.lifeMs),
            floorY: sr.bounce ? pr : 1 / 0
          })
        }
        for (let Kr = 0; Kr < this.count(16 + 8 * this.options.tier); Kr++) {
          const tr = Math.random() * Math.PI * 2,
            pr = Vr([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: rr,
            y: Lr,
            cW: Math.cos(tr) * pr,
            vy: Math.sin(tr) * pr,
            gravity: 200,
            drag: .05,
            size: Vr([.4, .9]),
            lifeMs: Vr([350, 700]),
            additive: !0
          })
        }
      }
      linger(rr, Lr, tr) {
        const pr = performance.now();
        this.embersX = rr, this.embersUntil = pr + Lr, this.rainUntil = tr ? pr + Math.min(Lr, 1800) : 0, this.wake()
      }
      spawnLingering(rr) {
        const {
          clientWidth: Lr,
          clientHeight: tr
        } = this.canvas, pr = performance.now(), sr = (pr < this.embersUntil ? this.count(14) : 0) + (pr < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += sr * rr / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, pr < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: zr(this.sprites.rain),
          x: Math.random() * Lr,
          y: -20,
          cW: 60 * (Math.random() - .5),
          vy: Vr([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Vr([6, 12]),
          size: Vr([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Lr, 420),
          y: tr * Vr([.55, .8]),
          cW: 20 * (Math.random() - .5),
          vy: -Vr([30, 70]),
          drag: .6,
          size: Vr([.3, .6]),
          lifeMs: Vr([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.ON), this.canvas.style.visibility = "visible")
      }
      step(rr) {
        const Lr = rr / 1e3;
        let tr = 0;
        for (const pr of this.particles)
          if (pr.ageMs += rr, !(pr.ageMs >= pr.lifeMs)) {
            if ("converge" === pr.motion) {
              const rr = pr.ageMs / pr.lifeMs,
                Lr = rr * rr * rr;
              pr.x = pr.fromX + (pr.toX - pr.fromX) * Lr, pr.y = pr.fromY + (pr.toY - pr.fromY) * Lr
            } else {
              const rr = Math.pow(1 - pr.drag, Lr);
              pr.cW *= rr, pr.vy = pr.vy * rr + pr.gravity * Lr, pr.x += pr.cW * Lr, pr.y += pr.vy * Lr, pr.y > pr.floorY && pr.vy > 0 && (pr.y = pr.floorY, pr.vy *= -.35, pr.cW *= .6, pr.floorY = 1 / 0)
            }
            pr.rotation += pr.spin * Lr, pr.flutter += pr.flutterSpeed * Lr, this.particles[tr++] = pr
          } this.particles.length = tr
      }
      draw() {
        const rr = this.context;
        if (rr) {
          rr.setTransform(1, 0, 0, 1, 0, 0), rr.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Lr of this.particles) {
            const tr = Lr.ageMs / Lr.lifeMs,
              pr = "converge" === Lr.motion ? .35 + .65 * tr : Math.min(1, 4 * (1 - tr)),
              sr = Lr.size,
              Kr = Math.cos(Lr.rotation) * sr,
              Cr = Math.sin(Lr.rotation) * sr,
              br = 0 === Lr.flutterSpeed ? 1 : Math.cos(Lr.flutter);
            rr.globalAlpha = pr, rr.globalCompositeOperation = Lr.additive ? "lighter" : "source-over", rr.setTransform(Kr * br, Cr * br, -Cr, Kr, Lr.x * this.scale, Lr.y * this.scale);
            const {
              image: kr
            } = Lr.sprite;
            rr.drawImage(kr, -kr.width / 2, -kr.height / 2)
          }
          rr.globalAlpha = 1, rr.globalCompositeOperation = "source-over"
        }
      }
    }
    var rL = tr(3499),
      LL = tr(1773),
      tL = tr(1781),
      pL = tr(3293);
    var sL = tr(4648);
    const KL = 5e3;

    function CL(rr) {
      let {
        request: Lr
      } = rr;
      const {
        t: tr
      } = (0, Cr.z)(), {
        userContext: sr
      } = (0, er.b)(), {
        gift: wr,
        preview: cr
      } = Lr, {
        isTouchScreen: lr
      } = (0, br.q)(["isTouchScreen"]), fr = function(rr) {
        var Lr;
        const tr = gr.l.find((Lr => Lr.id === rr));
        return null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.id) && void 0 !== Lr ? Lr : "classic"
      }(wr.wrap), Fr = (ir = wr.gems) >= Pr[3] ? 3 : ir >= Pr[2] ? 2 : 1;
      var ir;
      const nr = `${fr}:t${Fr}`,
        [Tr] = (0, pr.useState)((() => function(rr, Lr) {
          const [tr] = rr.cosmeticPacks;
          let pr = null;
          if ((0, rL.f)(rr) ? pr = "rank" : void 0 === tr && rr.premiumCurrency > 0 && (pr = "gems"), void 0 === tr) return {
            cosmetics: Lr,
            badge: pr
          };
          const sr = (0, LL.c)(tr),
            Kr = void 0 === sr ? void 0 : tL.b[sr];
          if (void 0 !== Kr) return {
            cosmetics: Kr.cosmetics,
            badge: pr
          };
          const Cr = {
              ...Lr
            },
            br = new Set;
          for (const kr of (0, pL.k)(tr)) {
            const [rr, Lr] = kr.split("|");
            br.has(rr) || (br.add(rr), Cr[rr] = Lr)
          }
          return {
            cosmetics: Cr,
            badge: pr
          }
        }(wr.items, {
          ...sr.getPlayerCosmetics()
        }))),
        [Jr, or] = (0, pr.useState)("arrive"),
        [dr, Ir] = (0, pr.useState)(0),
        [Xr, Mr] = (0, pr.useState)(!1),
        [hr, mr] = (0, pr.useState)(!1),
        [Gr, Qr] = (0, pr.useState)(!1),
        Vr = (0, pr.useRef)(null),
        zr = (0, pr.useRef)(null),
        CL = {
          box: (0, pr.useRef)(null),
          body: (0, pr.useRef)(null),
          lid: (0, pr.useRef)(null),
          seam: (0, pr.useRef)(null),
          character: (0, pr.useRef)(null),
          ring: (0, pr.useRef)(null),
          beam: (0, pr.useRef)(null),
          flash: (0, pr.useRef)(null),
          shake: (0, pr.useRef)(null),
          canvas: (0, pr.useRef)(null)
        };
      (0, Zr.h)("paused"), (0, pr.useEffect)((() => {
        const rr = setTimeout((() => {
          Qr(!0)
        }), KL);
        return () => {
          clearTimeout(rr)
        }
      }), []), (0, pr.useEffect)((() => {
        const rr = (0, sL.e)(),
          tr = CL.canvas.current,
          pr = tr && !rr ? new Ur(tr, {
            wrap: fr,
            tier: Fr,
            phone: lr
          }) : null,
          sr = () => {
            null === pr || void 0 === pr || pr.resize()
          };
        window.addEventListener("resize", sr),
          function(rr) {
            for (const Lr of ["wobble", "pop", "sparkle", "sting"]) Yr.c.preload(Dr(Lr, rr))
          }(Fr), or("arrive");
        const Kr = new Wr({
          box: CL.box.current,
          body: CL.body.current,
          lid: CL.lid.current,
          seam: CL.seam.current,
          character: CL.character.current,
          ring: CL.ring.current,
          beam: CL.beam.current,
          flash: CL.flash.current,
          shake: CL.shake.current
        }, {
          tier: Fr,
          timeline: Or(Fr),
          reducedMotion: rr,
          fx: pr,
          onPhase: or,
          onOpened: () => {
            var rr;
            cr || ((0, kr.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: nr
            }), null === (rr = Lr.onOpened) || void 0 === rr || rr.call(Lr))
          }
        });
        return zr.current = Kr, Kr.arrive(), () => {
          window.removeEventListener("resize", sr), Kr.dispose(), pr && (! function(rr) {
            if (rr.frameMs.length < 10) return;
            const Lr = [...rr.frameMs].sort(((rr, Lr) => rr - Lr)),
              tr = {
                frames: Lr.length,
                medianFps: Math.round(1e3 / Math.max(Lr[Math.floor(Lr.length / 2)], 1)),
                p95FrameMs: Math.round(Lr[Math.floor(.95 * Lr.length)])
              };
            window.giftOpeningFrames = tr, console.info("[gift-opening] frames", tr)
          }(pr), pr.stop())
        }
      }), [dr]);
      const bL = () => {
          (0, jr.c)(Lr)
        },
        kL = () => {
          var rr;
          cr || (0, kr.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${nr}:${Jr}`
          }), null === (rr = zr.current) || void 0 === rr || rr.skip()
        },
        SL = Xr || hr || Gr,
        RL = "arrive" === Jr || "wait" === Jr || "charge" === Jr,
        NL = "charge" === Jr || "reveal" === Jr || "card" === Jr || "wait" === Jr && SL,
        yL = {
          "--gift-tier": Ar[Fr]
        };
      return (0, vr.jsx)(Rr.d, {
        className: "GiftOpeningScreen",
        close: "done" === Jr ? bL : NL ? kL : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, vr.jsxs)("div", {
          className: Kr()("GiftOpening", `GiftOpeningTier${Fr}`, `GiftOpeningPhase_${Jr}`, {
            GiftOpeningDrawn: Xr
          }),
          style: yL,
          ref: CL.shake,
          children: [(0, vr.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, vr.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, vr.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, vr.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: CL.beam
            }), (0, vr.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: CL.character,
              children: [(0, vr.jsx)(pr.Suspense, {
                fallback: null,
                children: (0, vr.jsx)(Br.b, {
                  ref: Vr,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: RL ? null : Sr.e.store.yaw,
                  onNoWebGl: () => {
                    mr(!0)
                  },
                  onReady: () => {
                    var rr, Lr;
                    null === (rr = Vr.current) || void 0 === rr || rr.resetCamera(), null === (Lr = Vr.current) || void 0 === Lr || Lr.setAllCosmetics(Tr.cosmetics)
                  },
                  onDrawn: () => {
                    Mr(!0)
                  }
                })
              }), (hr || !RL && !Xr) && (0, vr.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, vr.jsx)(ar.d, {
                  cosmetics: Tr.cosmetics
                })
              }), Tr.badge && (0, vr.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Tr.badge ? (0, vr.jsx)(qr.e, {}) : (0, vr.jsx)(yr.d, {
                  name: "bolt"
                })
              })]
            }), (0, vr.jsx)(xr, {
              wrap: fr,
              className: Kr()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Jr
              }),
              rootRef: CL.box,
              bodyRef: CL.body,
              lidRef: CL.lid,
              seamRef: CL.seam
            }), (0, vr.jsx)("div", {
              className: "GiftOpeningRing",
              ref: CL.ring
            })]
          }), (0, vr.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: CL.canvas
          }), (0, vr.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: CL.flash
          }), RL && (0, vr.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, vr.jsx)("div", {
              className: "SmallTextBold",
              children: tr("giftOpening:sentYou", {
                name: wr.senderName
              })
            }), (0, vr.jsx)(Hr, {
              gift: wr
            })]
          }), "wait" === Jr && SL && (0, vr.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: tr("giftOpening:tapToOpen")
          }), (0, vr.jsx)(ur, {
            gift: wr,
            shown: "card" === Jr || "done" === Jr
          }), "done" !== Jr && (0, vr.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": tr("giftOpening:tapToOpen"),
            onClick: () => {
              var rr;
              ("wait" !== Jr || SL) && (null === (rr = zr.current) || void 0 === rr || rr.tap())
            }
          }), NL && (0, vr.jsxs)(Nr.e, {
            className: "GiftOpeningSkip",
            onClick: kL,
            children: [tr("giftOpening:skip"), " ", (0, vr.jsx)(yr.d, {
              name: "arrow-right"
            })]
          }), "done" === Jr && (0, vr.jsx)(Er, {
            gift: wr,
            preview: cr,
            analyticsValue: nr,
            onReplay: () => {
              Ir(dr + 1)
            },
            onClose: bL
          })]
        })
      })
    }
  },
  36017: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      g: () => sr,
      k: () => Nr
    });
    var pr = tr(1781);

    function sr(rr) {
      var Lr;
      return {
        ...br.store,
        yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
      }
    }
    const Kr = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Cr = {
        ...Kr,
        radius: 33,
        target: [0, 3.9, 0]
      },
      br = {
        player: Kr,
        store: Cr,
        showcase: {
          ...Cr,
          target: [0, 1.9, 0]
        }
      };

    function kr(rr, Lr) {
      rr instanceof Promise ? rr.then(Lr).catch((rr => {
        console.error("Couldn't open the preview", rr)
      })) : Lr(rr)
    }
    class Sr {
      constructor(rr) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, kr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
        }))
      }
      show(rr) {
        var Lr;
        this.view = rr, null === (Lr = this.opened) || void 0 === Lr || Lr.show(rr)
      }
      resize(rr, Lr) {
        var tr;
        this.size = {
          width: rr,
          height: Lr
        }, null === (tr = this.opened) || void 0 === tr || tr.resize(rr, Lr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    class Rr {
      constructor(rr) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), kr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.isReady()) && void 0 !== rr && rr
      }
      setCosmetic(rr, Lr) {
        var tr;
        null === (tr = this.opened) || void 0 === tr || tr.setCosmetic(rr, Lr)
      }
      setNametag(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.setNametag(rr)
      }
      playEmote(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.playEmote(rr)
      }
      setOrbit(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.setOrbit(rr)
      }
      resetCamera() {
        var rr;
        null === (rr = this.opened) || void 0 === rr || rr.resetCamera()
      }
      async untilDrawn(rr) {
        var Lr;
        await this.ready, await (null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.untilDrawn(rr))
      }
      resize() {
        for (var rr, Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        this.size = tr, null === (rr = this.opened) || void 0 === rr || rr.resize(...tr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    const Nr = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(rr) {
        this.host = rr
      }
      setDefaultHost(rr) {
        this.makeDefault = rr
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(rr) {
        return new Sr(this.current().openMob(rr))
      }
      openPet(rr) {
        return new Sr(this.current().openPet(rr))
      }
      openMobLineup(rr) {
        return new Sr(this.current().openMobLineup(rr))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(rr, Lr) {
        return new Rr(this.current().openCharacter(rr, Lr))
      }
    }
  },
  36010: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr.e,
      g: () => pr.g,
      i: () => pr.k
    });
    var pr = tr(36017);
    class sr {
      constructor(rr) {
        this.load = rr, this.loaded = null, this.loading = null
      }
      run(rr) {
        return null !== this.loaded ? rr(this.loaded) : (this.loading ??= this.load().then((rr => (this.loaded = rr, rr)), (rr => {
          throw this.loading = null, rr
        })), this.loading.then(rr))
      }
    }
    class Kr {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(275), tr.e(291), tr.e(306), tr.e(309), tr.e(95), tr.e(268), tr.e(118), tr.e(281), tr.e(219), tr.e(272), tr.e(136), tr.e(94), tr.e(186)]).then((() => tr(43676))))), this.characterScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(177), tr.e(275), tr.e(291), tr.e(306), tr.e(309), tr.e(95), tr.e(236), tr.e(268), tr.e(118), tr.e(281), tr.e(219), tr.e(272), tr.e(136), tr.e(94), tr.e(292), tr.e(185)]).then((() => tr(43782)))))
      }
      openMob(rr) {
        return this.mobScene.run((Lr => Lr.openMobPreview(rr)))
      }
      openPet(rr) {
        return this.mobScene.run((Lr => Lr.openPetPreview(rr)))
      }
      openMobLineup(rr) {
        return this.mobScene.run((Lr => Lr.openMobLineupPreview(rr)))
      }
      openCharacter(rr, Lr) {
        return this.characterScene.run((tr => tr.openCharacterPreview(rr, Lr)))
      }
    }
    pr.k.setDefaultHost((() => new Kr))
  },
  38581: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      e: () => Sr,
      f: () => Cr,
      i: () => br
    });
    var pr = tr(674),
      sr = tr(2600);

    function Kr(rr) {
      return rr === (0, sr.g)().BX ? (0, sr.g)().EX : rr
    }

    function Cr(rr, Lr) {
      const tr = Kr(Lr);
      return String(tr) === String(rr.EX) ? rr.EX : tr
    }

    function br(rr) {
      return !(0, pr.R)(rr) && Kr(rr) === (0, sr.g)().EX
    }
    const kr = "gravity";

    function Sr() {
      return (0, sr.g)().physics[kr][1]
    }
  },
  38562: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => fr
    });
    var pr = tr(38565),
      sr = tr(192),
      Kr = tr(6136),
      Cr = tr(38573),
      br = tr(38575),
      kr = tr(38640),
      Sr = tr(38581),
      Rr = tr(397),
      Nr = tr.n(Rr),
      yr = tr(2600),
      qr = tr(38635),
      Br = tr(33),
      ar = tr(26),
      er = tr(38589),
      Zr = tr(38596),
      vr = tr(38603),
      wr = tr(38612),
      xr = tr(38625),
      jr = tr(38629);
    const gr = new Set(["note"]);
    const cr = {
      stop: () => cr,
      fade: () => cr,
      rate: () => cr,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cr,
      setPannerAttr: () => cr,
      setPosition: () => cr
    };
    class lr {
      constructor(rr) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kr.k, this._howl = (0, br.countDecodesAs)(new Kr.Howl({
          src: [...(0, pr.x)(rr).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = this._howl.play(Cr.c);
        rr && this._howl.loop(!0, Lr);
        let tr = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Lr);
        const pr = {
          stop: () => {
            var rr;
            return null === (rr = this.liveHowl()) || void 0 === rr || rr.stop(Lr), pr
          },
          fade: (rr, tr, sr) => {
            var Kr;
            return null === (Kr = this.liveHowl()) || void 0 === Kr || Kr.fade(rr, tr, sr, Lr), pr
          },
          rate: rr => {
            var tr;
            return null === (tr = this.liveHowl()) || void 0 === tr || tr.rate(rr, Lr), pr
          },
          stopsAtOnce: () => this._howl.playing(Lr) && !this._howl._playLock,
          isAlive: () => {
            const rr = this._howl._soundById(Lr);
            return !this._loadFailed && !!rr && !rr._ended
          },
          getDurationMs: () => this._howl._soundById(Lr) ? 1e3 * this._howl.duration(Lr) / this._howl.rate(Lr) : 0,
          getVolume: () => tr * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => tr,
          setRelativeVolume: rr => {
            var sr;
            if (rr > 1) throw new Error("Volume should be <= 1");
            return tr = ar.d.get("soundOnFromAd") ? rr : 0, null === (sr = this.liveHowl()) || void 0 === sr || sr.volume(Math.min(1, tr * this._volumeMultiplier.getTotalMultipliedVal()), Lr), pr
          },
          setPannerAttr: rr => {
            let {
              coneInnerAngle: tr,
              coneOuterAngle: sr = 360,
              coneOuterGain: Kr,
              distanceModel: Cr,
              maxDistance: br,
              panningModel: kr,
              refDistance: Sr,
              rolloffFactor: Rr
            } = rr;
            return this._setPannerAttr({
              id: Lr,
              coneInnerAngle: tr,
              coneOuterAngle: sr,
              coneOuterGain: Kr,
              distanceModel: Cr,
              maxDistance: br,
              panningModel: kr,
              refDistance: Sr,
              rolloffFactor: Rr
            }), pr
          },
          setPosition: rr => {
            var tr;
            return null === (tr = this.liveHowl()) || void 0 === tr || tr.pos(rr[2], rr[1], rr[0], Lr), pr
          }
        };
        return pr
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Cr.d)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(rr) {
        this._volumeMultiplier.setMultiplierType("globalVolume", rr), this._howl.volume(rr)
      }
      _setPannerAttr(rr) {
        let {
          id: Lr,
          coneInnerAngle: tr = 360,
          coneOuterAngle: pr = 360,
          coneOuterGain: sr = 0,
          distanceModel: Kr = "inverse",
          maxDistance: Cr = 1e3,
          panningModel: br = "HRTF",
          refDistance: kr = qr.g,
          rolloffFactor: Sr = 1
        } = rr;
        const Rr = this.liveHowl();
        if (null === Rr) return;
        Rr.pannerAttr({
          coneOuterAngle: pr
        }, Lr);
        const Nr = {
          coneInnerAngle: tr,
          coneOuterAngle: pr,
          coneOuterGain: sr,
          distanceModel: Kr,
          maxDistance: Cr,
          panningModel: br,
          refDistance: kr,
          rolloffFactor: Sr
        };
        Rr.pannerAttr(Nr, Lr)
      }
    }
    const fr = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new er.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Br.l.subscribe("appManagerUpdated|soundVolume", (rr => {
          const Lr = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const tr of Lr) tr.setGlobalVolume(rr)
        }))
      }
      play(rr, Lr) {
        var tr;
        let Kr, Cr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (tr = (0, yr.g)()) || void 0 === tr ? void 0 : tr.EX,
          br = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qr.f,
          kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qr.g,
          Rr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Br;
        (0, yr.g)() ? Kr = !!Array.isArray(Cr) || (0, Sr.d)(Cr) !== (null === (Br = (0, yr.g)()) || void 0 === Br ? void 0 : Br.EX): Kr = !1;
        const ar = (0, pr.l)(rr),
          Zr = this.loadSound(Kr ? this.spatialSounds : this.stereoSounds, rr);
        if (!Kr) {
          const rr = Zr.play(Rr);
          return rr.setRelativeVolume(Lr), rr
        }
        const vr = (0, yr.g)(),
          wr = Array.isArray(Cr) ? Cr : vr.vY.ZH(Cr),
          xr = vr.vY.ZH(vr.EX);
        if (!wr || Nr().sqrDist(wr, xr) > br * br) return cr;
        let lr;
        if (!Rr) {
          if (!this.spatialVoices.admit({
              group: gr.has(ar) ? null : (0, er.d)(rr),
              loudness: (0, er.c)(Lr, Nr().gb(wr, xr), kr),
              startMs: performance.now(),
              getDurationMs: () => {
                var rr, Lr;
                return null !== (rr = null === (Lr = lr) || void 0 === Lr ? void 0 : Lr.getDurationMs()) && void 0 !== rr ? rr : 0
              },
              isAlive: () => {
                var rr, Lr;
                return null !== (rr = null === (Lr = lr) || void 0 === Lr ? void 0 : Lr.isAlive()) && void 0 !== rr && rr
              },
              canStop: () => {
                var rr, Lr;
                return null !== (rr = null === (Lr = lr) || void 0 === Lr ? void 0 : Lr.stopsAtOnce()) && void 0 !== rr && rr
              },
              stop: () => {
                var rr;
                null === (rr = lr) || void 0 === rr || rr.stop()
              }
            })) return cr
        }
        return lr = Zr.play(Rr), lr.setRelativeVolume(Lr), lr.setPannerAttr({
          refDistance: kr
        }), lr.setPosition([wr[0], wr[1] + sr.i.xZ * sr.i.playerEyeToHeightRatio, wr[2]]), !Rr && (0, jr.g)() && (0, jr.f)(ar, rr, wr[0] - xr[0], wr[2] - xr[2]), lr
      }
      preload(rr) {
        const Lr = (0, pr.s)(rr) ? [rr] : (0, pr.y)(rr);
        if (0 === Lr.length) throw new Error(`Invalid sound name ${rr} (no sound has it or starts with it)`);
        for (const tr of Lr) this.loadSound(this.stereoSounds, tr)
      }
      preloadAtIdle(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wr.d;
        const tr = rr.filter((rr => !this.idlePreloads.has(rr)));
        for (const sr of tr) this.idlePreloads.add(sr);
        const pr = this.idlePreloadGeneration;
        (0, vr.b)(tr, {
          ...Lr,
          Dr: () => pr !== this.idlePreloadGeneration,
          fetchFile: rr => {
            this.idlePreloads.delete(rr);
            try {
              return this.preload(rr), Promise.resolve()
            } catch (Lr) {
              return Promise.reject(Lr)
            }
          }
        })
      }
      loadSound(rr, Lr) {
        const tr = rr[Lr];
        if (tr) return tr;
        const sr = this.makeSound(rr, Lr);
        for (const Cr of null !== (Kr = (0, pr.u)(Lr)) && void 0 !== Kr ? Kr : []) {
          var Kr;
          rr[Cr] || this.makeSound(rr, Cr)
        }
        return sr
      }
      makeSound(rr, Lr) {
        (0, wr.e)(Lr);
        const tr = new lr(Lr);
        return tr.setGlobalVolume(ar.d.get("soundVolume")), rr[Lr] = tr, tr
      }
      freeSoundsAfterGame() {
        (0, xr.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const rr of [this.stereoSounds, this.spatialSounds])
          for (const [Lr, tr] of Object.entries(rr)) !Zr.e.has((0, pr.l)(Lr)) && tr.loaded() && (tr.unloadOnceIdle(), delete rr[Lr])
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);