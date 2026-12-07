export const id = 33;
export const ids = [33];
export const modules = {
  6869: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ix,
      f: () => cx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(74),
      bx = gx(1429),
      Fx = gx(6872),
      fx = gx(2357),
      zx = gx(3876),
      kx = gx(6878),
      sx = gx(1526);
    const ax = new WeakMap;
    let wx = 0;

    function Nx(xx) {
      let px = ax.get(xx);
      return void 0 === px && (px = wx++, ax.set(xx, px)), px
    }

    function lx(xx) {
      let {
        piece: px
      } = xx;
      return "space" === px.kind ? (0, sx.jsx)(sx.Fragment, {
        children: px.text
      }) : (0, sx.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${px.delayMs}ms`
        },
        children: (0, sx.jsx)(Fx.e, {
          text: "icon" === px.kind ? `[[${px.icon}]]` : px.text
        })
      })
    }

    function Ix(xx) {
      let {
        display: px
      } = xx;
      const {
        selectedLanguage: gx
      } = (0, bx.D)(), Zx = (0, Ux.useMemo)((() => (0, kx.c)((0, kx.e)(px).plan.pieces)), [px, gx.code]);
      return (0, sx.jsxs)("div", {
        className: Px()("Dialogue", {
          DialogueAnimateIn: !1 !== px.animateIn
        }),
        children: [px.speakerName && (0, sx.jsx)(fx.e, {
          text: px.speakerName,
          className: "DialogueSpeaker"
        }), (0, sx.jsx)("p", {
          className: "DialogueLine",
          children: Zx.map(((xx, px) => 1 === xx.length && "space" === xx[0].kind ? xx[0].text : (0, sx.jsx)("span", {
            className: "DialogueGlue",
            children: xx.map(((xx, px) => (0, sx.jsx)(lx, {
              piece: xx
            }, px)))
          }, px)))
        })]
      })
    }
    const cx = (0, Ux.memo)((function() {
      const xx = (0, zx.p)("dialogue");
      return (0, sx.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: xx && (0, sx.jsx)(Ix, {
          display: xx
        }, Nx(xx))
      })
    }))
  },
  6872: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx
    });
    var Zx = gx(74),
      Px = gx(475),
      Ux = gx(2556),
      bx = gx(1526);

    function Fx(xx) {
      let {
        text: px
      } = xx;
      const gx = [];
      let Fx = "";
      return (0, Px.bc)(px).forEach(((xx, px) => {
        if ("string" === typeof xx || !(0, Ux.g)(xx.icon)) return void(Fx += "string" === typeof xx ? xx : xx.icon);
        const Px = Math.max(0, Fx.trimEnd().search(/\S{1,12}$/));
        gx.push((0, bx.jsxs)(Zx.Fragment, {
          children: [Fx.slice(0, Px), (0, bx.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Fx.slice(Px), (0, bx.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": xx.icon,
              children: (0, bx.jsx)(Ux.d, {
                itemName: xx.icon,
                amount: 0
              })
            })]
          })]
        }, px)), Fx = ""
      })), gx.push(Fx), (0, bx.jsx)(bx.Fragment, {
        children: gx
      })
    }
  },
  36926: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(6098),
      Px = gx(6105);

    function Ux(xx) {
      let {
        children: px,
        showing: gx,
        globallyUniqueKey: Ux,
        alwaysMountChildren: bx = !1,
        doGameplayStartStopOnShow: Fx = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, Px.b)(!0, gx, Ux, fx), (0, Zx.c)(Fx, gx), gx || bx ? px : null
    }
  },
  6878: (xx, px, gx) => {
    gx.d(px, {
      c: () => Dx,
      e: () => yx
    });
    var Zx = gx(6886),
      Px = gx(475);
    const Ux = 120,
      bx = 260,
      Fx = 1.15,
      fx = 1.2,
      zx = 2,
      kx = 1.08,
      sx = .8,
      ax = .95,
      wx = 8,
      Nx = "[\"')\\]\u300d\u300f\uff09]*",
      lx = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Nx}$`),
      Ix = new RegExp(`[?\uff1f]${Nx}$`),
      cx = new RegExp(`[!\uff01]${Nx}$`),
      vx = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      dx = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Yx = new RegExp(`[${dx}]`),
      qx = new RegExp(`[${dx}]|[^${dx}]+`, "g"),
      hx = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function nx(xx) {
      let px = 2166136261;
      for (let gx = 0; gx < xx.length; gx++) px ^= xx.charCodeAt(gx), px = Math.imul(px, 16777619);
      return (px >>> 0) / 4294967295 * 2 - 1
    }

    function ox(xx) {
      var px;
      if (Yx.test(xx)) return 1;
      const gx = xx.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Zx = gx.replace(/[^0-9]/g, "");
      if (Zx.length > 0 && !/\p{L}/u.test(gx)) return Math.min(Zx.length, 4);
      const Px = null !== (px = gx.match(hx)) && void 0 !== px ? px : [];
      if (0 === Px.length) {
        var Ux, bx;
        const xx = null !== (Ux = null === (bx = gx.match(/\p{L}/gu)) || void 0 === bx ? void 0 : bx.length) && void 0 !== Ux ? Ux : 0;
        return 0 === xx ? 0 : Math.min(Math.max(1, Math.round(xx / 2.5)), wx)
      }
      const Fx = gx.replace(/[^\p{L}]/gu, ""),
        fx = Px.length > 1 && "e" === Px.at(-1) && Fx.endsWith("e") && !Fx.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(xx.replace(/[^\p{L}]/gu, ""));
      return Math.min(Px.length - (fx ? 1 : 0), wx)
    }

    function Lx(xx) {
      return xx.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Tx(xx) {
      const px = xx.replace(/[^\p{L}]/gu, "");
      return px.length >= 2 && px === px.toUpperCase() && px !== px.toLowerCase()
    }

    function Cx(xx, px) {
      var gx;
      const wx = px && (0, Zx.h)(px),
        Nx = null !== (gx = null === wx || void 0 === wx ? void 0 : wx.syllableMs) && void 0 !== gx ? gx : Zx.b,
        dx = function(xx) {
          const px = [];
          for (const Zx of (0, Px.bc)(xx))
            if ("string" === typeof Zx)
              for (const xx of Zx.split(/(\s+)/)) {
                if ("" === xx) continue;
                if (/^\s+$/.test(xx)) {
                  px.push({
                    kind: "space",
                    text: xx
                  });
                  continue
                }
                if (!Yx.test(xx)) {
                  px.push({
                    kind: "word",
                    text: xx,
                    delayMs: 0
                  });
                  continue
                }
                let Zx = !0;
                for (const Px of null !== (gx = xx.match(qx)) && void 0 !== gx ? gx : []) {
                  var gx;
                  const xx = px.at(-1);
                  Zx || "word" !== (null === xx || void 0 === xx ? void 0 : xx.kind) || Yx.test(Px) || /[\p{L}\p{N}]/u.test(Px) ? (Zx || px.push({
                    kind: "space",
                    text: "\u200b"
                  }), px.push({
                    kind: "word",
                    text: Px,
                    delayMs: 0
                  }), Zx = !1) : xx.text += Px
                }
              } else px.push({
                kind: "icon",
                text: Zx.icon,
                delayMs: 0
              });
          return px
        }(xx),
        hx = [];
      let Cx = [];
      for (const Zx of dx) "space" !== Zx.kind && (Cx.push(Zx), lx.test(Zx.text) && (hx.push(Cx), Cx = []));
      hx.push(Cx);
      const Hx = [];
      let Bx = 0;
      for (const Zx of hx) {
        var ex, Xx;
        const xx = null !== (ex = null === (Xx = Zx.at(-1)) || void 0 === Xx ? void 0 : Xx.text) && void 0 !== ex ? ex : "",
          px = Ix.test(xx),
          gx = cx.test(xx),
          Px = Zx.map((xx => "word" === xx.kind ? ox(xx.text) : 1)),
          dx = Px.findLastIndex((xx => xx > 0));
        for (const [Ix, cx] of Zx.entries()) {
          const xx = "word" === cx.kind,
            Zx = Px[Ix];
          cx.delayMs = Bx;
          for (let Px = 0; wx && Px < Zx; Px++) {
            const {
              intonation: Ux
            } = wx;
            let bx = dx > 0 ? -Ux.declineSemitones * (Ix / dx) : 0;
            bx += nx(`${Lx(cx.text)}|${Px}`) * Ux.variationSemitones;
            const lx = Math.min(1, Ux.variationSemitones);
            let vx = wx.glideSemitones,
              Yx = 1;
            gx && (bx += Ux.exclaimLiftSemitones, Yx *= Fx), px && Ix === dx && (bx += Ux.questionRiseSemitones * (Zx > 1 ? .5 + .5 * Px / (Zx - 1) : 1), Px === Zx - 1 && (vx = Math.abs(vx) + Ux.questionRiseSemitones / 2)), xx && Tx(cx.text) && (bx += zx * lx, Yx *= fx), Zx > 1 && 0 === Px && (bx += sx * lx, Yx *= kx), Hx.push({
              atMs: Bx + Px * Nx,
              semitones: bx,
              glideSemitones: vx,
              durationMs: Px < Zx - 1 ? Math.min(wx.durationMs, Nx * ax) : wx.durationMs,
              level: Yx
            })
          }
          Bx += Zx * Nx + (lx.test(cx.text) ? bx : vx.test(cx.text) ? Ux : 0)
        }
      }
      return {
        pieces: dx.map((xx => "space" === xx.kind ? xx : "icon" === xx.kind ? {
          kind: "icon",
          icon: xx.text,
          delayMs: xx.delayMs
        } : {
          kind: "word",
          text: xx.text,
          delayMs: xx.delayMs
        })),
        blips: Hx
      }
    }
    var Hx = gx(1429),
      Bx = gx(1480),
      ex = gx(2411);

    function Xx(xx) {
      if ("string" === typeof xx) return xx;
      const px = Bx.g.get().getCurrentLanguageCode();
      return (0, Hx.w)(px, xx.translationKey, (0, Hx.s)(xx.params, ex.b.shown))
    }

    function yx(xx) {
      const px = void 0 === xx.voice ? null : (0, Zx.j)(xx.voice),
        gx = px && (0, Zx.h)(px);
      return {
        plan: Cx(Xx(xx.line), gx),
        synth: gx
      }
    }

    function Dx(xx) {
      const px = [];
      let gx = [];
      for (const [Px, Ux] of xx.entries()) {
        var Zx;
        "space" === Ux.kind && (" " !== Ux.text || "icon" !== (null === (Zx = xx[Px + 1]) || void 0 === Zx ? void 0 : Zx.kind)) ? (gx.length > 0 && px.push(gx), px.push([Ux]), gx = []) : gx.push(Ux)
      }
      return gx.length > 0 && px.push(gx), px
    }
  },
  42171: (xx, px, gx) => {
    function Zx(xx, px, gx) {
      const Zx = new Set,
        Px = new ResizeObserver(gx),
        Ux = () => {
          const px = new Set(document.querySelectorAll(xx));
          let Ux = !1;
          for (const xx of Zx) px.has(xx) || (Px.unobserve(xx), Zx.delete(xx), Ux = !0);
          for (const xx of px) Zx.has(xx) || (Px.observe(xx), bx.observe(xx, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Zx.add(xx));
          Ux && gx()
        },
        bx = new MutationObserver((px => {
          px.some((xx => "attributes" === xx.type)) && gx(), px.some((px => function(xx, px, gx) {
            if ("childList" !== xx.type) return !1;
            for (const Zx of xx.addedNodes)
              if (Zx instanceof Element && (Zx.matches(px) || Zx.querySelector(px))) return !0;
            for (const Zx of xx.removedNodes)
              if (Zx instanceof Element)
                for (const xx of gx)
                  if (Zx.contains(xx)) return !0;
            return !1
          }(px, xx, Zx))) && Ux()
        }));
      bx.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Fx of px) Px.observe(Fx);
      return window.addEventListener("resize", gx), Ux(), gx(), () => {
        Px.disconnect(), bx.disconnect(), window.removeEventListener("resize", gx)
      }
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  11229: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      e: () => fx
    });
    var Zx = gx(24),
      Px = gx(1626),
      Ux = gx(110);
    const bx = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function Fx() {
      return (0, Ux.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fx = new class {
      constructor(xx) {
        this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(xx, px) {
        var gx;
        if (!this.deps.enabled()) return;
        const Zx = bx[xx],
          Px = null !== px && void 0 !== px ? px : Zx.pattern;
        if (null === Px) return void console.warn("No vibration pattern for", xx);
        const Ux = this.deps.now();
        Ux - this.lastAnyAt < 40 && Zx.priority < this.playingPriority || Ux - (null !== (gx = this.lastAt.get(xx)) && void 0 !== gx ? gx : -1 / 0) < Zx.minGapMs || Ux < this.playingUntil && Zx.priority < this.playingPriority || (this.lastAt.set(xx, Ux), this.lastAnyAt = Ux, this.playingUntil = Ux + Px.reduce(((xx, px) => xx + px), 0), this.playingPriority = Zx.priority, this.deps.vibrate(Px))
      }
    }({
      vibrate: xx => {
        navigator.vibrate([...xx])
      },
      now: () => performance.now(),
      enabled: () => Fx() && Zx.e.get("isTouchScreen") && Zx.e.get("clientEscMenuOptions").vibration && !(0, Px.d)()
    })
  },
  42111: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      g: () => Nx
    });
    var Zx = gx(909),
      Px = gx(41266);
    const Ux = 1.2,
      bx = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        Qb: .5,
        oPx: !1
      },
      Fx = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        Qb: .5,
        oPx: !1
      },
      fx = {
        physicsBodyDimensions: {
          width: Zx.f.qc,
          height: Zx.f.hc
        },
        hitBoxDimensions: {
          width: Zx.f.qc + .4,
          height: Zx.f.hc + .6
        },
        eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
        rideHeight: Zx.f.hc - .3,
        Qb: .5,
        oPx: !1
      },
      zx = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        Qb: .5,
        oPx: !1
      },
      kx = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        Qb: .5,
        oPx: !1
      },
      sx = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        Qb: .5,
        oPx: !1
      },
      ax = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        Qb: .5,
        oPx: !1
      },
      wx = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Zx.f.qc,
            height: Zx.f.hc
          },
          hitBoxDimensions: {
            width: Zx.f.qc + .4,
            height: Zx.f.hc + .6
          },
          eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
          rideHeight: Zx.f.hc - .1,
          Qb: Px.f.Qb,
          oPx: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          Qb: .5,
          oPx: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          Qb: .5,
          oPx: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          Qb: .5,
          oPx: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          Qb: .5,
          oPx: !1
        },
        Camel: {
          modelScale: Ux,
          physicsBodyDimensions: {
            width: .5 * Ux,
            height: 2.1 * Ux
          },
          hitBoxDimensions: {
            width: 1.6 * Ux,
            height: 2.3 * Ux
          },
          eyeHeight: 2.1 * Ux,
          rideHeight: 1.5 * Ux,
          Qb: .5,
          oPx: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          Qb: .5,
          oPx: !1
        },
        "Cave Golem": bx,
        "Draugr Zombie": {
          ...fx,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": fx,
        "Frost Golem": bx,
        "Frost Zombie": {
          ...fx,
          defaultPose: "zombie"
        },
        "Frost Skeleton": fx,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Zx.f.qc,
            height: Zx.f.hc
          },
          hitBoxDimensions: {
            width: Zx.f.qc + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Qb: .5,
          oPx: !1
        },
        Wolf: zx,
        Bear: kx,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          Qb: .5,
          oPx: !1
        },
        Stag: sx,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          Qb: .5,
          oPx: !1
        },
        Gorilla: ax,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          Qb: .5,
          oPx: !1
        },
        "Draugr Huntress": fx,
        "Magma Golem": bx,
        "Spirit Golem": bx,
        "Spirit Wolf": zx,
        "Spirit Bear": kx,
        "Spirit Stag": sx,
        "Spirit Gorilla": ax,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          Qb: .5,
          oPx: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          Qb: .5,
          oPx: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          Qb: .5,
          oPx: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Zx.f.qc,
            height: Zx.f.hc
          },
          hitBoxDimensions: {
            width: Zx.f.qc + .4,
            height: Zx.f.hc + .6
          },
          eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
          rideHeight: Zx.f.hc - .1,
          Qb: .5,
          oPx: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          Qb: .5,
          oPx: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Zx.f.qc,
            height: Zx.f.hc
          },
          hitBoxDimensions: {
            width: Zx.f.qc + .4,
            height: Zx.f.hc + .6
          },
          eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
          rideHeight: Zx.f.hc - .1,
          Qb: .5,
          oPx: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          Qb: .5,
          oPx: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          Qb: .5,
          oPx: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          Qb: .5,
          oPx: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          Qb: .5,
          oPx: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          Qb: .5,
          oPx: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          Qb: .5,
          oPx: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          Qb: .5,
          oPx: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          Qb: .5,
          oPx: !1
        },
        Zombie: {
          ...fx,
          defaultPose: "zombie"
        },
        Skeleton: fx,
        Mummy: {
          ...fx,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          Qb: .5,
          oPx: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          Qb: .5,
          oPx: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          Qb: .5,
          oPx: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          Qb: .5,
          oPx: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          Qb: .5,
          oPx: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          Qb: .5,
          oPx: !1
        },
        "Iron Guardian": Fx,
        "Gold Guardian": Fx,
        "Diamond Guardian": Fx,
        "Moonstone Guardian": Fx,
        "Iron Goofy Golem": Fx,
        "Gold Goofy Golem": Fx,
        "Diamond Goofy Golem": Fx,
        "Moonstone Goofy Golem": Fx,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          Qb: .5,
          oPx: !1
        }
      };

    function Nx(xx) {
      return wx[xx]
    }
  },
  40633: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  41396: (xx, px, gx) => {
    gx.d(px, {
      D: () => ax,
      e: () => Ix,
      i: () => lx,
      l: () => dx,
      p: () => wx,
      r: () => sx,
      u: () => Fx,
      x: () => cx,
      z: () => fx
    });
    var Zx = gx(11744),
      Px = gx(11659);
    const Ux = Zx.m.map((xx => {
        const px = (0, Zx.h)(xx.source, xx.reach).map((xx => Px.i[xx].id)),
          gx = "water" === xx.family;
        return Object.freeze({
          name: xx.kind,
          family: xx.family,
          reach: xx.reach,
          stepTicks: gx ? 5 : 10,
          slopeDistance: gx ? 4 : 2,
          sourceId: Px.i[xx.source].id,
          fallingId: Px.i[(0, Zx.g)(xx.source)].id,
          flowingIds: Object.freeze(px),
          makesSources: gx,
          stillId: Px.i[xx.still].id
        })
      })),
      bx = new Map;
    for (const Yx of Ux) bx.set(Yx.sourceId, Object.freeze({
      kind: Yx,
      state: "source",
      distance: 0
    })), bx.set(Yx.fallingId, Object.freeze({
      kind: Yx,
      state: "falling",
      distance: 0
    })), Yx.flowingIds.forEach(((xx, px) => {
      bx.set(xx, Object.freeze({
        kind: Yx,
        state: "flowing",
        distance: px + 1
      }))
    }));

    function Fx(xx) {
      return Ux.find((px => px.name === xx))
    }

    function fx(xx) {
      return null === xx ? void 0 : bx.get(xx)
    }
    const zx = new Uint8Array(65536);
    for (const [Yx, qx] of bx) zx[Yx] = "source" === qx.state ? 1 : 2;
    const kx = new Map;
    for (const Yx of Ux) kx.set(Yx.stillId, Yx.family);

    function sx(xx) {
      var px, gx;
      return null !== (px = null === (gx = fx(xx)) || void 0 === gx ? void 0 : gx.kind.family) && void 0 !== px ? px : ax(xx)
    }

    function ax(xx) {
      var px;
      return null === xx ? null : null !== (px = kx.get(xx)) && void 0 !== px ? px : null
    }
    Px.i.Obsidian.id, Px.i["Messy Stone"].id;

    function wx(xx) {
      return Ux.filter((px => px.family === xx)).flatMap((xx => [xx.stillId, xx.sourceId, xx.fallingId, ...xx.flowingIds]))
    }
    const Nx = 64,
      lx = 48,
      Ix = 15;

    function cx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let xx = 0;
        for (const px of Ux) xx = Math.max(xx, px.stillId, px.sourceId, px.fallingId, ...px.flowingIds);
        return xx
      }() + 1;
      const px = new Uint8Array(xx);
      for (const Zx of Ux) {
        const Px = ("water" === Zx.family ? 1 : 2) << 4;
        for (const gx of [Zx.stillId, Zx.sourceId]) gx < xx && (px[gx] = Px);
        for (const Ux of [Zx.fallingId, ...Zx.flowingIds]) Ux < xx && (px[Ux] = Px | Nx | ("flowing" !== (gx = bx.get(Ux)).state ? 0 : 2 + Math.round(12 * gx.distance / gx.kind.reach)))
      }
      var gx;
      return px
    }
    let vx = null;

    function dx() {
      return vx ??= cx(), vx
    }
  },
  6886: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      d: () => Zx,
      g: () => Ux,
      h: () => fx,
      j: () => bx
    });
    const Zx = ["sine", "triangle", "square", "sawtooth"],
      Px = 55,
      Ux = {
        soft: {
          waveform: "sine",
          pitchHz: 300,
          glideSemitones: -.5,
          durationMs: 80,
          attackMs: 6,
          releaseMs: 18,
          lowpassHz: null,
          volume: .6,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 1.5,
            questionRiseSemitones: 3.5,
            exclaimLiftSemitones: 1.5
          },
          syllableMs: 60
        },
        regular: {
          waveform: "triangle",
          pitchHz: 195,
          glideSemitones: -.6,
          durationMs: 70,
          attackMs: 2,
          releaseMs: 12,
          lowpassHz: null,
          volume: 1,
          intonation: {
            variationSemitones: 1.5,
            declineSemitones: 2,
            questionRiseSemitones: 4,
            exclaimLiftSemitones: 2
          },
          syllableMs: 52
        },
        dark: {
          waveform: "sawtooth",
          pitchHz: 80,
          glideSemitones: -.6,
          durationMs: 85,
          attackMs: 6,
          releaseMs: 16,
          lowpassHz: 420,
          volume: 1.05,
          intonation: {
            variationSemitones: 1,
            declineSemitones: 3.5,
            questionRiseSemitones: 2.5,
            exclaimLiftSemitones: 1
          },
          syllableMs: 64
        },
        "high-pitched": {
          waveform: "triangle",
          pitchHz: 300,
          glideSemitones: -.8,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: null,
          volume: .8,
          intonation: {
            variationSemitones: 2.2,
            declineSemitones: 2,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3
          },
          syllableMs: 44
        },
        gruff: {
          waveform: "sawtooth",
          pitchHz: 105,
          glideSemitones: -.8,
          durationMs: 75,
          attackMs: 4,
          releaseMs: 14,
          lowpassHz: 900,
          volume: .85,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 3,
            questionRiseSemitones: 3,
            exclaimLiftSemitones: 2
          },
          syllableMs: 58
        },
        lively: {
          waveform: "square",
          pitchHz: 230,
          glideSemitones: .6,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: 2400,
          volume: .5,
          intonation: {
            variationSemitones: 2.6,
            declineSemitones: 1.5,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3.5
          },
          syllableMs: 44
        },
        posh: {
          waveform: "triangle",
          pitchHz: 175,
          glideSemitones: 1.2,
          durationMs: 90,
          attackMs: 6,
          releaseMs: 20,
          lowpassHz: 2e3,
          volume: 1,
          intonation: {
            variationSemitones: 2,
            declineSemitones: 4,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 2.5
          },
          syllableMs: 60
        },
        mechanical: {
          waveform: "square",
          pitchHz: 140,
          glideSemitones: 0,
          durationMs: 60,
          attackMs: 0,
          releaseMs: 4,
          lowpassHz: 1400,
          volume: .55,
          intonation: {
            variationSemitones: 0,
            declineSemitones: 0,
            questionRiseSemitones: 0,
            exclaimLiftSemitones: 0
          },
          syllableMs: 62
        }
      };

    function bx(xx) {
      return "string" !== typeof xx ? xx : Object.hasOwn(Ux, xx) ? Ux[xx] : null
    }

    function Fx(xx, px, gx) {
      return Math.min(gx, Math.max(px, xx))
    }

    function fx(xx) {
      const px = Fx(xx.durationMs, 10, 500),
        gx = Fx(xx.attackMs, 0, px),
        {
          intonation: Px
        } = xx;
      return {
        waveform: Zx.includes(xx.waveform) ? xx.waveform : "sine",
        pitchHz: Fx(xx.pitchHz, 20, 4e3),
        glideSemitones: Fx(xx.glideSemitones, -24, 24),
        durationMs: px,
        attackMs: gx,
        releaseMs: Fx(xx.releaseMs, 0, px - gx),
        lowpassHz: null === xx.lowpassHz ? null : Fx(xx.lowpassHz, 20, 2e4),
        volume: Fx(xx.volume, 0, 2),
        intonation: {
          variationSemitones: Fx(Px.variationSemitones, 0, 6),
          declineSemitones: Fx(Px.declineSemitones, 0, 12),
          questionRiseSemitones: Fx(Px.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Fx(Px.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Fx(xx.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);