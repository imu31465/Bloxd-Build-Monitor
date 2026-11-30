export const id = 231;
export const ids = [231];
export const modules = {
  38420: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      GiftOpening: () => lQ
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(1260),
      ls = fs(20),
      Fs = fs(1636),
      vs = fs(35793),
      Us = fs(5582),
      Hs = fs(1602),
      as = fs(1500),
      Bs = fs(3458),
      Os = fs(3830),
      As = fs(3405),
      Ms = fs(1183),
      ys = fs(4573),
      es = fs(1357);
    const ns = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function Ns(ss) {
      let {
        wrap: Qs,
        className: fs,
        rootRef: Ts,
        bodyRef: ws,
        lidRef: Ks,
        seamRef: ls
      } = ss;
      const Fs = ns[Qs];
      return (0, es.jsxs)("div", {
        className: Ds()("GiftBox", `GiftBoxWrap_${Qs}`, fs),
        ref: Ts,
        children: [(0, es.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, es.jsxs)("div", {
          className: "GiftBoxBody",
          ref: ws,
          children: [(0, es.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, es.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Fs && (0, es.jsx)("span", {
                className: "GiftBoxPrint",
                children: Fs
              }), "blocks" === Qs && (0, es.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, es.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, es.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, es.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, es.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, es.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Ks,
              children: [(0, es.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, es.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, es.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, es.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, es.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, es.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, es.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, es.jsx)("div", {
            className: "GiftBoxSeam",
            ref: ls
          })]
        })]
      })
    }
    var cs = fs(5341),
      Gs = fs(4446),
      Cs = fs(3276);

    function ks(ss, Qs) {
      const [fs] = Qs.cosmeticPacks;
      return void 0 !== fs ? (0, Cs.h)(fs) : Qs.superDays > 0 ? ss("paymentHistory:superRankDays", {
        count: Qs.superDays
      }) : Qs.hyperDays > 0 ? ss("paymentHistory:hyperRankDays", {
        count: Qs.hyperDays
      }) : ss("paymentHistory:premiumCurrency", {
        count: Qs.premiumCurrency
      })
    }

    function hs(ss) {
      var Qs, fs;
      const {
        t: Ts
      } = (0, Ks.D)(), ws = Gs.k.find((Qs => Qs.id === ss.message));
      return {
        message: void 0 === ws ? null : Ts(ws.key, {
          name: ss.recipientName,
          level: null !== (Qs = ss.senderLevel) && void 0 !== Qs ? Qs : 1,
          tier: null !== (fs = ss.tierLabel) && void 0 !== fs ? fs : ""
        }),
        level: null === ss.senderLevel || "levelFlex" === (null === ws || void 0 === ws ? void 0 : ws.kind) ? null : Ts("giftOpening:gifterLevel", {
          level: ss.senderLevel
        })
      }
    }

    function Zs(ss) {
      let {
        gift: Qs,
        shown: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)(), {
        message: ws,
        level: ls
      } = hs(Qs);
      return (0, es.jsxs)("div", {
        className: Ds()("GiftOpeningCard", {
          GiftOpeningCardShown: fs
        }),
        children: [(0, es.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: ks(Ts, Qs.items)
        }), null !== ws && (0, es.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: ws
        }), (0, es.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [Qs.senderName, null !== ls && ` \xb7 ${ls}`]
        })]
      })
    }

    function Ls(ss) {
      let {
        gift: Qs
      } = ss;
      const {
        message: fs,
        level: Ts
      } = hs(Qs);
      return (0, es.jsxs)(es.Fragment, {
        children: [null !== fs && (0, es.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${fs}"`
        }), null !== Ts && (0, es.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: Ts
        })]
      })
    }

    function ds(ss) {
      let {
        gift: Qs,
        preview: fs,
        analyticsValue: Ts,
        onReplay: ws,
        onClose: Ds
      } = ss;
      const {
        t: vs
      } = (0, Ks.D)(), {
        gameState: Us
      } = (0, ls.o)(["gameState"]), Bs = !fs && Qs.items.cosmeticPacks.length > 0 && !(0, ls.f)(Us);
      return (0, es.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [fs && (0, es.jsxs)(Hs.h, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: ws,
          children: [(0, es.jsx)(as.e, {
            name: "rotate-right"
          }), " ", vs("giftOpening:replay")]
        }), Bs && (0, es.jsx)(Hs.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Fs.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Ts
            }), (0, Cs.n)(), Ds()
          },
          children: vs("general:customize")
        }), (0, es.jsx)(Hs.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Bs,
          touchPressOn: "pointerup",
          onClick: Ds,
          children: vs(fs ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var ts = fs(38428);
    const rs = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      us = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      Is = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function ps(ss, Qs) {
      return "sting" === ss ? rs[Qs] : us[ss]
    }

    function xs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        ts.d.play(ps(ss, Qs), Is[ss]).rate(Math.pow(2, 2 * fs / 12))
      } catch (Ts) {
        console.warn("[gift-opening] a sound failed to play", Ts)
      }
    }
    const qs = "cubic-bezier(0.22, 1, 0.36, 1)";
    class ms {
      constructor(ss, Qs) {
        this.parts = ss, this.options = Qs, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ss) {
        this.phase = ss, this.options.onPhase(ss)
      }
      at(ss, Qs) {
        this.timers.push(setTimeout(Qs, ss))
      }
      animate(ss, Qs, fs) {
        this.animations.push(ss.animate(Qs, {
          fill: "forwards",
          ...fs
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ss,
          reducedMotion: Qs
        } = this.options, fs = Qs ? [{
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
        this.animate(this.parts.body, fs, {
          duration: Qs ? 200 : ss.arriveMs,
          fill: "none"
        }), this.at(Qs ? 200 : ss.arriveMs, (() => {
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
        }), xs("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ss,
          tier: Qs,
          fx: fs
        } = this.options;
        this.setPhase("charge");
        const Ts = ss.wobbles,
          ws = ss.burstAt,
          Ds = (ss.chargeMs - 80) / Ts.length,
          Ks = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / ws
          }];
        Ts.forEach(((ss, fs) => {
          const Ts = 80 + fs * Ds;
          Ks.push({
            transform: `rotate(${ss}deg) translateX(${.3*ss}px)`,
            offset: (Ts + .3 * Ds) / ws
          }), Ks.push({
            transform: `rotate(${-ss}deg) translateX(${.3*-ss}px)`,
            offset: (Ts + .75 * Ds) / ws
          }), this.at(Ts, (() => {
            xs("wobble", Qs, fs)
          }))
        })), Ks.push({
          transform: "rotate(0deg)",
          offset: ss.chargeMs / ws
        }), Ks.push({
          transform: "scale(1.12, 0.84)",
          offset: (ss.chargeMs + 40) / ws
        }), Ks.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Ks, {
          duration: ws
        });
        const ls = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Ts.forEach(((ss, Qs) => {
          const fs = (Qs + 1) / (Ts.length + .5);
          ls.push({
            opacity: fs,
            transform: `translate(-50%, -50%) scale(${.7+.5*fs})`,
            offset: (80 + (Qs + 1) * Ds) / ws
          })
        })), ls.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, ls, {
          duration: ws,
          easing: "linear"
        });
        const Fs = this.parts.box.querySelector(".GiftBoxCracks");
        Fs && this.animate(Fs, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: ws,
          easing: "steps(3, end)"
        });
        const {
          x: vs,
          y: Us
        } = this.boxCentre();
        null === fs || void 0 === fs || fs.charge(vs, Us, ss.chargeMs), this.at(ws, (() => {
          this.burst(ws)
        }))
      }
      boxCentre() {
        const ss = this.parts.box.getBoundingClientRect();
        return {
          x: ss.left + ss.width / 2,
          y: ss.top + .45 * ss.height,
          floorY: ss.bottom
        }
      }
      burst(ss) {
        const {
          timeline: Qs,
          tier: fs,
          fx: Ts
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const ws = Qs => Math.max(0, Qs - ss),
          Ds = {
            duration: 620,
            easing: qs
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Ds);
        for (const vs of this.parts.lid.querySelectorAll(":scope > *")) this.animate(vs, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Ds);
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
            easing: qs
          }), Qs.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Qs.flashAlpha,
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
            easing: qs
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
            easing: qs
          }), Qs.kickPx > 0) {
          const ss = Qs.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${ss}px, ${-ss}px)`
          }, {
            transform: `translate(${.7*-ss}px, ${.5*ss}px)`
          }, {
            transform: `translate(${.4*ss}px, ${.3*ss}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        xs("pop", fs), xs("sparkle", fs, 2);
        const {
          x: Ks,
          y: ls,
          floorY: Fs
        } = this.boxCentre();
        null === Ts || void 0 === Ts || Ts.burst(Ks, ls, Qs.burstParticles, Fs), this.at(ws(Qs.revealAt), (() => {
          this.reveal()
        })), this.at(ws(Qs.cardAt), (() => {
          this.setPhase("card")
        })), this.at(ws(Qs.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ss,
          tier: Qs,
          fx: fs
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
          easing: qs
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
        }), xs("sting", Qs), null === fs || void 0 === fs || fs.linger(this.boxCentre().x, ss.buttonsAt - ss.revealAt + 1500, ss.rain)
      }
      skip() {
        var ss;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (ss = this.options.fx) || void 0 === ss || ss.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const ss of this.animations) ss.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const ss of this.timers) clearTimeout(ss);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const is = {
      2: 500,
      3: 1200
    };
    const Vs = {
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

    function Es(ss) {
      const Qs = Vs[ss];
      return {
        ...Qs,
        burstAt: Qs.chargeMs + Qs.hitStopMs
      }
    }
    const zs = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function Ys(ss, Qs, fs) {
      const Ts = document.createElement("canvas"),
        ws = Math.ceil(ss * Qs);
      Ts.width = ws, Ts.height = ws;
      const Ds = Ts.getContext("2d");
      return Ds && fs(Ds, ws), {
        image: Ts
      }
    }

    function gs(ss, Qs) {
      return Ys(16, Qs, ((Qs, fs) => {
        Qs.fillStyle = ss, Qs.fillRect(.3 * fs, 0, .4 * fs, fs)
      }))
    }

    function bs(ss, Qs, fs) {
      return Ys(14, fs, ((fs, Ts) => {
        fs.fillStyle = Qs, fs.fillRect(0, 0, Ts, Ts), fs.fillStyle = ss, fs.fillRect(0, 0, Ts, .35 * Ts)
      }))
    }

    function Ws(ss, Qs) {
      return Ys(18, Qs, ((Qs, fs) => {
        Qs.fillStyle = ss, Qs.beginPath(), Qs.moveTo(fs / 2, 0), Qs.lineTo(.85 * fs, .55 * fs), Qs.lineTo(fs / 2, fs), Qs.lineTo(.2 * fs, .45 * fs), Qs.closePath(), Qs.fill(), Qs.fillStyle = "rgba(255,255,255,0.55)", Qs.beginPath(), Qs.moveTo(fs / 2, 0), Qs.lineTo(.6 * fs, .5 * fs), Qs.lineTo(.2 * fs, .45 * fs), Qs.closePath(), Qs.fill()
      }))
    }

    function Xs(ss, Qs) {
      return Ys(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Qs, ((Qs, fs) => {
        const Ts = fs / 2;
        Qs.fillStyle = ss, Qs.beginPath();
        for (let ss = 0; ss < 10; ss++) {
          const fs = ss % 2 === 0 ? Ts : .45 * Ts,
            ws = -Math.PI / 2 + ss * Math.PI / 5;
          Qs.lineTo(Ts + Math.cos(ws) * fs, Ts + Math.sin(ws) * fs)
        }
        Qs.closePath(), Qs.fill()
      }))
    }

    function Rs(ss, Qs) {
      return Ys(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Qs, ((Qs, fs) => {
        const Ts = Qs.createRadialGradient(fs / 2, fs / 2, 0, fs / 2, fs / 2, fs / 2);
        Ts.addColorStop(0, "rgba(255,255,255,1)"), Ts.addColorStop(.25, ss), Ts.addColorStop(1, "rgba(0,0,0,0)"), Qs.fillStyle = Ts, Qs.fillRect(0, 0, fs, fs)
      }))
    }
    const Ps = {
      classic: ss => [gs("#e63946", ss), gs("#ffffff", ss), gs("#ffd166", ss), gs("#2a9d8f", ss), Xs("#ffd166", ss, 14)],
      blocks: ss => [bs("#6abe30", "#8a5a33", ss), bs("#8a5a33", "#6d4426", ss), bs("#9da3a6", "#7b8083", ss), bs("#7ff3f0", "#3fb7c0", ss)],
      gems: ss => [Ws("#b673ff", ss), Ws("#ff7ad9", ss), Ws("#6fe0ff", ss), Ws("#ffffff", ss)],
      stars: ss => [Xs("#fff6b0", ss), Xs("#ffffff", ss, 14), Xs("#9fd0ff", ss, 12), Rs("#9fd0ff", ss, 16)],
      legend: ss => [gs("#ffc83d", ss), gs("#ff5d8f", ss), gs("#5ab8ff", ss), gs("#7cf29a", ss), Xs("#ffc83d", ss), Xs("#fff4c2", ss, 14)],
      sweater: ss => [Rs("#ffffff", ss, 18), Rs("#dff3ff", ss, 12), Xs("#ffffff", ss, 12)],
      festive: ss => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Qs => function(ss, Qs) {
        return Ys(26, Qs, ((Qs, fs) => {
          Qs.font = `${Math.round(.8*fs)}px sans-serif`, Qs.textAlign = "center", Qs.textBaseline = "middle", Qs.fillText(ss, fs / 2, fs / 2 + .05 * fs)
        }))
      }(Qs, ss)))
    };
    const os = {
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

    function Ss(ss) {
      let [Qs, fs] = ss;
      return Qs + Math.random() * (fs - Qs)
    }

    function sQ(ss) {
      return ss[Math.floor(Math.random() * ss.length)]
    }
    class QQ {
      constructor(ss, Qs) {
        var fs, Ts, ws;
        this.canvas = ss, this.options = Qs, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.kH = ss => {
          const Qs = Math.min(ss - this.lastAt, 50);
          this.lastAt = ss, this.spawnLingering(Qs), this.step(Qs), this.draw();
          const fs = ss < this.embersUntil || ss < this.rainUntil;
          this.frame = this.particles.length > 0 || fs ? requestAnimationFrame(this.kH) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ss.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Qs.phone ? 1.5 : 2), this.sprites = (fs = Qs.wrap, Ts = zs[Qs.tier], ws = this.scale, {
          burst: Ps[fs](ws),
          spark: Rs(Ts, ws),
          rain: [Xs("#ffc83d", ws, 16), gs("#ffc83d", ws), gs("#fff1b8", ws)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ss,
          clientHeight: Qs
        } = this.canvas;
        this.canvas.width = Math.round(ss * this.scale), this.canvas.height = Math.round(Qs * this.scale)
      }
      count(ss) {
        return Math.round(this.options.phone ? ss / 2 : ss)
      }
      add(ss) {
        this.particles.push({
          motion: "fall",
          Uy: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: ss.x,
          fromY: ss.y,
          toX: ss.x,
          toY: ss.y,
          floorY: 1 / 0,
          additive: !1,
          ...ss,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(ss, Qs, fs) {
        for (let Ts = 0; Ts < this.count(18 + 8 * this.options.tier); Ts++) {
          const Ts = Math.random() * Math.PI * 2,
            ws = Ss([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ss,
            y: Qs,
            fromX: ss + Math.cos(Ts) * ws,
            fromY: Qs + Math.sin(Ts) * ws,
            size: Ss([.5, 1]),
            lifeMs: fs * Ss([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ss, Qs, fs, Ts) {
        const ws = os[this.options.wrap];
        for (let Ds = 0; Ds < this.count(fs); Ds++) {
          const fs = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Ds = Ss(ws.speed);
          this.add({
            sprite: sQ(this.sprites.burst),
            x: ss + 30 * (Math.random() - .5),
            y: Qs,
            Uy: Math.cos(fs) * Ds,
            vy: Math.sin(fs) * Ds,
            gravity: ws.gravity,
            drag: ws.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: ws.flutter ? Ss([8, 16]) : 0,
            size: Ss([.7, 1.15]),
            lifeMs: Ss(ws.lifeMs),
            floorY: ws.bounce ? Ts : 1 / 0
          })
        }
        for (let Ds = 0; Ds < this.count(16 + 8 * this.options.tier); Ds++) {
          const fs = Math.random() * Math.PI * 2,
            Ts = Ss([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ss,
            y: Qs,
            Uy: Math.cos(fs) * Ts,
            vy: Math.sin(fs) * Ts,
            gravity: 200,
            drag: .05,
            size: Ss([.4, .9]),
            lifeMs: Ss([350, 700]),
            additive: !0
          })
        }
      }
      linger(ss, Qs, fs) {
        const Ts = performance.now();
        this.embersX = ss, this.embersUntil = Ts + Qs, this.rainUntil = fs ? Ts + Math.min(Qs, 1800) : 0, this.wake()
      }
      spawnLingering(ss) {
        const {
          clientWidth: Qs,
          clientHeight: fs
        } = this.canvas, Ts = performance.now(), ws = (Ts < this.embersUntil ? this.count(14) : 0) + (Ts < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += ws * ss / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Ts < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: sQ(this.sprites.rain),
          x: Math.random() * Qs,
          y: -20,
          Uy: 60 * (Math.random() - .5),
          vy: Ss([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Ss([6, 12]),
          size: Ss([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Qs, 420),
          y: fs * Ss([.55, .8]),
          Uy: 20 * (Math.random() - .5),
          vy: -Ss([30, 70]),
          drag: .6,
          size: Ss([.3, .6]),
          lifeMs: Ss([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var ss;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (ss = this.context) || void 0 === ss || ss.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.kH), this.canvas.style.visibility = "visible")
      }
      step(ss) {
        const Qs = ss / 1e3;
        let fs = 0;
        for (const Ts of this.particles)
          if (Ts.ageMs += ss, !(Ts.ageMs >= Ts.lifeMs)) {
            if ("converge" === Ts.motion) {
              const ss = Ts.ageMs / Ts.lifeMs,
                Qs = ss * ss * ss;
              Ts.x = Ts.fromX + (Ts.toX - Ts.fromX) * Qs, Ts.y = Ts.fromY + (Ts.toY - Ts.fromY) * Qs
            } else {
              const ss = Math.pow(1 - Ts.drag, Qs);
              Ts.Uy *= ss, Ts.vy = Ts.vy * ss + Ts.gravity * Qs, Ts.x += Ts.Uy * Qs, Ts.y += Ts.vy * Qs, Ts.y > Ts.floorY && Ts.vy > 0 && (Ts.y = Ts.floorY, Ts.vy *= -.35, Ts.Uy *= .6, Ts.floorY = 1 / 0)
            }
            Ts.rotation += Ts.spin * Qs, Ts.flutter += Ts.flutterSpeed * Qs, this.particles[fs++] = Ts
          } this.particles.length = fs
      }
      draw() {
        const ss = this.context;
        if (ss) {
          ss.setTransform(1, 0, 0, 1, 0, 0), ss.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Qs of this.particles) {
            const fs = Qs.ageMs / Qs.lifeMs,
              Ts = "converge" === Qs.motion ? .35 + .65 * fs : Math.min(1, 4 * (1 - fs)),
              ws = Qs.size,
              Ds = Math.cos(Qs.rotation) * ws,
              Ks = Math.sin(Qs.rotation) * ws,
              ls = 0 === Qs.flutterSpeed ? 1 : Math.cos(Qs.flutter);
            ss.globalAlpha = Ts, ss.globalCompositeOperation = Qs.additive ? "lighter" : "source-over", ss.setTransform(Ds * ls, Ks * ls, -Ks, Ds, Qs.x * this.scale, Qs.y * this.scale);
            const {
              image: Fs
            } = Qs.sprite;
            ss.drawImage(Fs, -Fs.width / 2, -Fs.height / 2)
          }
          ss.globalAlpha = 1, ss.globalCompositeOperation = "source-over"
        }
      }
    }
    var fQ = fs(3198),
      TQ = fs(1713),
      wQ = fs(1721),
      DQ = fs(3165);
    const KQ = 5e3;

    function lQ(ss) {
      let {
        request: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ks.D)(), {
        userContext: ws
      } = (0, Ms.e)(), {
        gift: ns,
        preview: Cs
      } = Qs, {
        isTouchScreen: ks
      } = (0, ls.o)(["isTouchScreen"]), hs = function(ss) {
        var Qs;
        const fs = Gs.o.find((Qs => Qs.id === ss));
        return null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.id) && void 0 !== Qs ? Qs : "classic"
      }(ns.wrap), rs = (us = ns.gems) >= is[3] ? 3 : us >= is[2] ? 2 : 1;
      var us;
      const Is = `${hs}:t${rs}`,
        [xs] = (0, Ts.useState)((() => function(ss, Qs) {
          const [fs] = ss.cosmeticPacks;
          let Ts = null;
          if ((0, fQ.c)(ss) ? Ts = "rank" : void 0 === fs && ss.premiumCurrency > 0 && (Ts = "gems"), void 0 === fs) return {
            cosmetics: Qs,
            badge: Ts
          };
          const ws = (0, TQ.f)(fs),
            Ds = void 0 === ws ? void 0 : wQ.e[ws];
          if (void 0 !== Ds) return {
            cosmetics: Ds.cosmetics,
            badge: Ts
          };
          const Ks = {
              ...Qs
            },
            ls = new Set;
          for (const Fs of (0, DQ.g)(fs)) {
            const [ss, Qs] = Fs.split("|");
            ls.has(ss) || (ls.add(ss), Ks[ss] = Qs)
          }
          return {
            cosmetics: Ks,
            badge: Ts
          }
        }(ns.items, {
          ...ws.getPlayerCosmetics()
        }))),
        [qs, Vs] = (0, Ts.useState)("arrive"),
        [Ys, gs] = (0, Ts.useState)(0),
        [bs, Ws] = (0, Ts.useState)(!1),
        [Xs, Rs] = (0, Ts.useState)(!1),
        [Ps, os] = (0, Ts.useState)(!1),
        Ss = (0, Ts.useRef)(null),
        sQ = (0, Ts.useRef)(null),
        lQ = {
          box: (0, Ts.useRef)(null),
          body: (0, Ts.useRef)(null),
          lid: (0, Ts.useRef)(null),
          seam: (0, Ts.useRef)(null),
          character: (0, Ts.useRef)(null),
          ring: (0, Ts.useRef)(null),
          beam: (0, Ts.useRef)(null),
          flash: (0, Ts.useRef)(null),
          shake: (0, Ts.useRef)(null),
          canvas: (0, Ts.useRef)(null)
        };
      (0, ys.g)("paused"), (0, Ts.useEffect)((() => {
        const ss = setTimeout((() => {
          os(!0)
        }), KQ);
        return () => {
          clearTimeout(ss)
        }
      }), []), (0, Ts.useEffect)((() => {
        const ss = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          fs = lQ.canvas.current,
          Ts = fs && !ss ? new QQ(fs, {
            wrap: hs,
            tier: rs,
            phone: ks
          }) : null,
          ws = () => {
            null === Ts || void 0 === Ts || Ts.resize()
          };
        window.addEventListener("resize", ws),
          function(ss) {
            for (const Qs of ["wobble", "pop", "sparkle", "sting"]) ts.d.preload(ps(Qs, ss))
          }(rs), Vs("arrive");
        const Ds = new ms({
          box: lQ.box.current,
          body: lQ.body.current,
          lid: lQ.lid.current,
          seam: lQ.seam.current,
          character: lQ.character.current,
          ring: lQ.ring.current,
          beam: lQ.beam.current,
          flash: lQ.flash.current,
          shake: lQ.shake.current
        }, {
          tier: rs,
          timeline: Es(rs),
          reducedMotion: ss,
          fx: Ts,
          onPhase: Vs,
          onOpened: () => {
            var ss;
            Cs || ((0, Fs.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Is
            }), null === (ss = Qs.onOpened) || void 0 === ss || ss.call(Qs))
          }
        });
        return sQ.current = Ds, Ds.arrive(), () => {
          window.removeEventListener("resize", ws), Ds.dispose(), Ts && (! function(ss) {
            if (ss.frameMs.length < 10) return;
            const Qs = [...ss.frameMs].sort(((ss, Qs) => ss - Qs)),
              fs = {
                frames: Qs.length,
                medianFps: Math.round(1e3 / Math.max(Qs[Math.floor(Qs.length / 2)], 1)),
                p95FrameMs: Math.round(Qs[Math.floor(.95 * Qs.length)])
              };
            window.giftOpeningFrames = fs, console.info("[gift-opening] frames", fs)
          }(Ts), Ts.stop())
        }
      }), [Ys]);
      const FQ = () => {
          (0, cs.e)(Qs)
        },
        vQ = () => {
          var ss;
          Cs || (0, Fs.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Is}:${qs}`
          }), null === (ss = sQ.current) || void 0 === ss || ss.skip()
        },
        UQ = bs || Xs || Ps,
        HQ = "arrive" === qs || "wait" === qs || "charge" === qs,
        aQ = "charge" === qs || "reveal" === qs || "card" === qs || "wait" === qs && UQ,
        BQ = {
          "--gift-tier": zs[rs]
        };
      return (0, es.jsx)(Us.d, {
        className: "GiftOpeningScreen",
        close: "done" === qs ? FQ : aQ ? vQ : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, es.jsxs)("div", {
          className: Ds()("GiftOpening", `GiftOpeningTier${rs}`, `GiftOpeningPhase_${qs}`, {
            GiftOpeningDrawn: bs
          }),
          style: BQ,
          ref: lQ.shake,
          children: [(0, es.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, es.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, es.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, es.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: lQ.beam
            }), (0, es.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: lQ.character,
              children: [(0, es.jsx)(Ts.Suspense, {
                fallback: null,
                children: (0, es.jsx)(Os.b, {
                  ref: Ss,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: HQ ? null : vs.b.store.yaw,
                  onNoWebGl: () => {
                    Rs(!0)
                  },
                  onReady: () => {
                    var ss, Qs;
                    null === (ss = Ss.current) || void 0 === ss || ss.resetCamera(), null === (Qs = Ss.current) || void 0 === Qs || Qs.setAllCosmetics(xs.cosmetics)
                  },
                  onDrawn: () => {
                    Ws(!0)
                  }
                })
              }), (Xs || !HQ && !bs) && (0, es.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, es.jsx)(As.c, {
                  cosmetics: xs.cosmetics
                })
              }), xs.badge && (0, es.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === xs.badge ? (0, es.jsx)(Bs.f, {}) : (0, es.jsx)(as.e, {
                  name: "bolt"
                })
              })]
            }), (0, es.jsx)(Ns, {
              wrap: hs,
              className: Ds()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === qs
              }),
              rootRef: lQ.box,
              bodyRef: lQ.body,
              lidRef: lQ.lid,
              seamRef: lQ.seam
            }), (0, es.jsx)("div", {
              className: "GiftOpeningRing",
              ref: lQ.ring
            })]
          }), (0, es.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: lQ.canvas
          }), (0, es.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: lQ.flash
          }), HQ && (0, es.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, es.jsx)("div", {
              className: "SmallTextBold",
              children: fs("giftOpening:sentYou", {
                name: ns.senderName
              })
            }), (0, es.jsx)(Ls, {
              gift: ns
            })]
          }), "wait" === qs && UQ && (0, es.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: fs("giftOpening:tapToOpen")
          }), (0, es.jsx)(Zs, {
            gift: ns,
            shown: "card" === qs || "done" === qs
          }), "done" !== qs && (0, es.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": fs("giftOpening:tapToOpen"),
            onClick: () => {
              var ss;
              ("wait" !== qs || UQ) && (null === (ss = sQ.current) || void 0 === ss || ss.tap())
            }
          }), aQ && (0, es.jsxs)(Hs.k, {
            className: "GiftOpeningSkip",
            onClick: vQ,
            children: [fs("giftOpening:skip"), " ", (0, es.jsx)(as.e, {
              name: "arrow-right"
            })]
          }), "done" === qs && (0, es.jsx)(ds, {
            gift: ns,
            preview: Cs,
            analyticsValue: Is,
            onReplay: () => {
              gs(Ys + 1)
            },
            onClose: FQ
          })]
        })
      })
    }
  },
  35797: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      h: () => ws,
      i: () => Hs
    });
    var Ts = fs(1721);

    function ws(ss) {
      var Qs;
      return {
        ...ls.store,
        yaw: ls.store.yaw + (null !== (Qs = Ts.e[ss].previewYaw) && void 0 !== Qs ? Qs : 0)
      }
    }
    const Ds = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Ks = {
        ...Ds,
        radius: 33,
        target: [0, 3.9, 0]
      },
      ls = {
        player: Ds,
        store: Ks,
        showcase: {
          ...Ks,
          target: [0, 1.9, 0]
        }
      };

    function Fs(ss, Qs) {
      ss instanceof Promise ? ss.then(Qs).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Qs(ss)
    }
    class vs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Fs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Qs;
        this.view = ss, null === (Qs = this.opened) || void 0 === Qs || Qs.show(ss)
      }
      resize(ss, Qs) {
        var fs;
        this.size = {
          width: ss,
          height: Qs
        }, null === (fs = this.opened) || void 0 === fs || fs.resize(ss, Qs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class Us {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Fs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.opened) || void 0 === Qs ? void 0 : Qs.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Qs) {
        var fs;
        null === (fs = this.opened) || void 0 === fs || fs.setCosmetic(ss, Qs)
      }
      setNametag(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.setNametag(ss)
      }
      playEmote(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.playEmote(ss)
      }
      setOrbit(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Qs;
        await this.ready, await (null === (Qs = this.opened) || void 0 === Qs ? void 0 : Qs.untilDrawn(ss))
      }
      resize() {
        for (var ss, Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        this.size = fs, null === (ss = this.opened) || void 0 === ss || ss.resize(...fs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Hs = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ss) {
        this.host = ss
      }
      setDefaultHost(ss) {
        this.makeDefault = ss
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ss) {
        return new vs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new vs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new vs(this.current().openMobLineup(ss))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Qs) {
        return new Us(this.current().openCharacter(ss, Qs))
      }
    }
  },
  35793: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts.e,
      e: () => Ts.h,
      f: () => Ts.i
    });
    var Ts = fs(35797);
    class ws {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Ds {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new ws((() => Promise.all([fs.e(86), fs.e(272), fs.e(271), fs.e(296), fs.e(114), fs.e(297), fs.e(90), fs.e(87), fs.e(294), fs.e(88), fs.e(89), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(316), fs.e(268), fs.e(285), fs.e(299), fs.e(302), fs.e(92), fs.e(261), fs.e(113), fs.e(274), fs.e(213), fs.e(265), fs.e(137), fs.e(91), fs.e(181)]).then((() => fs(43307))))), this.characterScene = new ws((() => Promise.all([fs.e(86), fs.e(272), fs.e(271), fs.e(296), fs.e(114), fs.e(297), fs.e(90), fs.e(87), fs.e(294), fs.e(88), fs.e(89), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(316), fs.e(173), fs.e(268), fs.e(285), fs.e(299), fs.e(302), fs.e(92), fs.e(227), fs.e(261), fs.e(113), fs.e(274), fs.e(213), fs.e(265), fs.e(137), fs.e(91), fs.e(286), fs.e(180)]).then((() => fs(43391)))))
      }
      openMob(ss) {
        return this.mobScene.run((Qs => Qs.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Qs => Qs.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Qs => Qs.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Qs) {
        return this.characterScene.run((fs => fs.openCharacterPreview(ss, Qs)))
      }
    }
    Ts.i.setDefaultHost((() => new Ds))
  },
  38455: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      d: () => vs,
      e: () => Ks,
      g: () => ls
    });
    var Ts = fs(641),
      ws = fs(2438);

    function Ds(ss) {
      return ss === (0, ws.h)().Jm ? (0, ws.h)().qm : ss
    }

    function Ks(ss, Qs) {
      const fs = Ds(Qs);
      return String(fs) === String(ss.qm) ? ss.qm : fs
    }

    function ls(ss) {
      return !(0, Ts.O)(ss) && Ds(ss) === (0, ws.h)().qm
    }
    const Fs = "gravity";

    function vs() {
      return (0, ws.h)().physics[Fs][1]
    }
  },
  38428: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => hs
    });
    var Ts = fs(38435),
      ws = fs(192),
      Ds = fs(5988),
      Ks = fs(38442),
      ls = fs(38450),
      Fs = fs(38494),
      vs = fs(38455),
      Us = fs(363),
      Hs = fs.n(Us),
      as = fs(2438),
      Bs = fs(38489),
      Os = fs(28),
      As = fs(20),
      Ms = fs(38458),
      ys = fs(38461),
      es = fs(38470),
      ns = fs(38472),
      Ns = fs(38480),
      cs = fs(38487);
    const Gs = new Set(["note"]);
    const Cs = {
      stop: () => Cs,
      fade: () => Cs,
      rate: () => Cs,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Cs,
      setPannerAttr: () => Cs,
      setPosition: () => Cs
    };
    class ks {
      constructor(ss) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Fs.j, this._howl = (0, ls.countDecodesAs)(new Ds.Howl({
          src: [...(0, Ts.x)(ss).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = this._howl.play(Ks.c);
        ss && this._howl.loop(!0, Qs);
        let fs = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Qs);
        const Ts = {
          stop: () => {
            var ss;
            return null === (ss = this.liveHowl()) || void 0 === ss || ss.stop(Qs), Ts
          },
          fade: (ss, fs, ws) => {
            var Ds;
            return null === (Ds = this.liveHowl()) || void 0 === Ds || Ds.fade(ss, fs, ws, Qs), Ts
          },
          rate: ss => {
            var fs;
            return null === (fs = this.liveHowl()) || void 0 === fs || fs.rate(ss, Qs), Ts
          },
          stopsAtOnce: () => this._howl.playing(Qs) && !this._howl._playLock,
          isAlive: () => {
            const ss = this._howl._soundById(Qs);
            return !this._loadFailed && !!ss && !ss._ended
          },
          getDurationMs: () => this._howl._soundById(Qs) ? 1e3 * this._howl.duration(Qs) / this._howl.rate(Qs) : 0,
          getVolume: () => fs * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => fs,
          setRelativeVolume: ss => {
            var ws;
            if (ss > 1) throw new Error("Volume should be <= 1");
            return fs = As.d.get("soundOnFromAd") ? ss : 0, null === (ws = this.liveHowl()) || void 0 === ws || ws.volume(Math.min(1, fs * this._volumeMultiplier.getTotalMultipliedVal()), Qs), Ts
          },
          setPannerAttr: ss => {
            let {
              coneInnerAngle: fs,
              coneOuterAngle: ws = 360,
              coneOuterGain: Ds,
              distanceModel: Ks,
              maxDistance: ls,
              panningModel: Fs,
              refDistance: vs,
              rolloffFactor: Us
            } = ss;
            return this._setPannerAttr({
              id: Qs,
              coneInnerAngle: fs,
              coneOuterAngle: ws,
              coneOuterGain: Ds,
              distanceModel: Ks,
              maxDistance: ls,
              panningModel: Fs,
              refDistance: vs,
              rolloffFactor: Us
            }), Ts
          },
          setPosition: ss => {
            var fs;
            return null === (fs = this.liveHowl()) || void 0 === fs || fs.pos(ss[2], ss[1], ss[0], Qs), Ts
          }
        };
        return Ts
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ks.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ss) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ss), this._howl.volume(ss)
      }
      _setPannerAttr(ss) {
        let {
          id: Qs,
          coneInnerAngle: fs = 360,
          coneOuterAngle: Ts = 360,
          coneOuterGain: ws = 0,
          distanceModel: Ds = "inverse",
          maxDistance: Ks = 1e3,
          panningModel: ls = "HRTF",
          refDistance: Fs = Bs.e,
          rolloffFactor: vs = 1
        } = ss;
        const Us = this.liveHowl();
        if (null === Us) return;
        Us.pannerAttr({
          coneOuterAngle: Ts
        }, Qs);
        const Hs = {
          coneInnerAngle: fs,
          coneOuterAngle: Ts,
          coneOuterGain: ws,
          distanceModel: Ds,
          maxDistance: Ks,
          panningModel: ls,
          refDistance: Fs,
          rolloffFactor: vs
        };
        Us.pannerAttr(Hs, Qs)
      }
    }
    const hs = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ms.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Os.k.subscribe("appManagerUpdated|soundVolume", (ss => {
          const Qs = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const fs of Qs) fs.setGlobalVolume(ss)
        }))
      }
      play(ss, Qs) {
        var fs;
        let Ds, Ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (fs = (0, as.h)()) || void 0 === fs ? void 0 : fs.qm,
          ls = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bs.d,
          Fs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Bs.e,
          Us = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Os;
        (0, as.h)() ? Ds = !!Array.isArray(Ks) || (0, vs.c)(Ks) !== (null === (Os = (0, as.h)()) || void 0 === Os ? void 0 : Os.qm): Ds = !1;
        const As = (0, Ts.k)(ss),
          ys = this.loadSound(Ds ? this.spatialSounds : this.stereoSounds, ss);
        if (!Ds) {
          const ss = ys.play(Us);
          return ss.setRelativeVolume(Qs), ss
        }
        const es = (0, as.h)(),
          ns = Array.isArray(Ks) ? Ks : es.YC.oN(Ks),
          Ns = es.YC.oN(es.qm);
        if (!ns || Hs().sqrDist(ns, Ns) > ls * ls) return Cs;
        let ks;
        if (!Us) {
          if (!this.spatialVoices.admit({
              group: Gs.has(As) ? null : (0, Ms.f)(ss),
              loudness: (0, Ms.c)(Qs, Hs().NF(ns, Ns), Fs),
              startMs: performance.now(),
              getDurationMs: () => {
                var ss, Qs;
                return null !== (ss = null === (Qs = ks) || void 0 === Qs ? void 0 : Qs.getDurationMs()) && void 0 !== ss ? ss : 0
              },
              isAlive: () => {
                var ss, Qs;
                return null !== (ss = null === (Qs = ks) || void 0 === Qs ? void 0 : Qs.isAlive()) && void 0 !== ss && ss
              },
              canStop: () => {
                var ss, Qs;
                return null !== (ss = null === (Qs = ks) || void 0 === Qs ? void 0 : Qs.stopsAtOnce()) && void 0 !== ss && ss
              },
              stop: () => {
                var ss;
                null === (ss = ks) || void 0 === ss || ss.stop()
              }
            })) return Cs
        }
        return ks = ys.play(Us), ks.setRelativeVolume(Qs), ks.setPannerAttr({
          refDistance: Fs
        }), ks.setPosition([ns[0], ns[1] + ws.i.Dy * ws.i.playerEyeToHeightRatio, ns[2]]), !Us && (0, cs.k)() && (0, cs.g)(As, ss, ns[0] - Ns[0], ns[2] - Ns[2]), ks
      }
      preload(ss) {
        const Qs = (0, Ts.q)(ss) ? [ss] : (0, Ts.B)(ss);
        if (0 === Qs.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
        for (const fs of Qs) this.loadSound(this.stereoSounds, fs)
      }
      preloadAtIdle(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns.e;
        const fs = ss.filter((ss => !this.idlePreloads.has(ss)));
        for (const ws of fs) this.idlePreloads.add(ws);
        const Ts = this.idlePreloadGeneration;
        (0, es.d)(fs, {
          ...Qs,
          wQ: () => Ts !== this.idlePreloadGeneration,
          fetchFile: ss => {
            this.idlePreloads.delete(ss);
            try {
              return this.preload(ss), Promise.resolve()
            } catch (Qs) {
              return Promise.reject(Qs)
            }
          }
        })
      }
      loadSound(ss, Qs) {
        const fs = ss[Qs];
        if (fs) return fs;
        const ws = this.makeSound(ss, Qs);
        for (const Ks of null !== (Ds = (0, Ts.u)(Qs)) && void 0 !== Ds ? Ds : []) {
          var Ds;
          ss[Ks] || this.makeSound(ss, Ks)
        }
        return ws
      }
      makeSound(ss, Qs) {
        (0, ns.g)(Qs);
        const fs = new ks(Qs);
        return fs.setGlobalVolume(As.d.get("soundVolume")), ss[Qs] = fs, fs
      }
      freeSoundsAfterGame() {
        (0, Ns.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ss of [this.stereoSounds, this.spatialSounds])
          for (const [Qs, fs] of Object.entries(ss)) !ys.e.has((0, Ts.k)(Qs)) && fs.loaded() && (fs.unloadOnceIdle(), delete ss[Qs])
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);