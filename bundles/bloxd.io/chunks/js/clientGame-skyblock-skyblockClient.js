export const id = 31;
export const ids = [31];
export const modules = {
  5997: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Nx,
      h: () => Ax
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(64),
      cx = Ox(1360),
      Jx = Ox(6003),
      tx = Ox(2290),
      Sx = Ox(3633),
      Dx = Ox(6011),
      ox = Ox(1484);
    const ix = new WeakMap;
    let Xx = 0;

    function Ix(xx) {
      let Hx = ix.get(xx);
      return void 0 === Hx && (Hx = Xx++, ix.set(xx, Hx)), Hx
    }

    function jx(xx) {
      let {
        piece: Hx
      } = xx;
      return "space" === Hx.kind ? (0, ox.jsx)(ox.Fragment, {
        children: Hx.text
      }) : (0, ox.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Hx.delayMs}ms`
        },
        children: (0, ox.jsx)(Jx.d, {
          text: "icon" === Hx.kind ? `[[${Hx.icon}]]` : Hx.text
        })
      })
    }

    function Nx(xx) {
      let {
        display: Hx
      } = xx;
      const {
        selectedLanguage: Ox
      } = (0, cx.D)(), rx = (0, hx.useMemo)((() => (0, Dx.c)((0, Dx.e)(Hx).plan.pieces)), [Hx, Ox.code]);
      return (0, ox.jsxs)("div", {
        className: Kx()("Dialogue", {
          DialogueAnimateIn: !1 !== Hx.animateIn
        }),
        children: [Hx.speakerName && (0, ox.jsx)(tx.e, {
          text: Hx.speakerName,
          className: "DialogueSpeaker"
        }), (0, ox.jsx)("p", {
          className: "DialogueLine",
          children: rx.map(((xx, Hx) => 1 === xx.length && "space" === xx[0].kind ? xx[0].text : (0, ox.jsx)("span", {
            className: "DialogueGlue",
            children: xx.map(((xx, Hx) => (0, ox.jsx)(jx, {
              piece: xx
            }, Hx)))
          }, Hx)))
        })]
      })
    }
    const Ax = (0, hx.memo)((function() {
      const xx = (0, Sx.k)("dialogue");
      return (0, ox.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: xx && (0, ox.jsx)(Nx, {
          display: xx
        }, Ix(xx))
      })
    }))
  },
  6003: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx
    });
    var rx = Ox(64),
      Kx = Ox(390),
      hx = Ox(2302),
      cx = Ox(1484);

    function Jx(xx) {
      let {
        text: Hx
      } = xx;
      const Ox = [];
      let Jx = "";
      return (0, Kx._b)(Hx).forEach(((xx, Hx) => {
        if ("string" === typeof xx || !(0, hx.e)(xx.icon)) return void(Jx += "string" === typeof xx ? xx : xx.icon);
        const Kx = Math.max(0, Jx.trimEnd().search(/\S{1,12}$/));
        Ox.push((0, cx.jsxs)(rx.Fragment, {
          children: [Jx.slice(0, Kx), (0, cx.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Jx.slice(Kx), (0, cx.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": xx.icon,
              children: (0, cx.jsx)(hx.b, {
                itemName: xx.icon,
                amount: 0
              })
            })]
          })]
        }, Hx)), Jx = ""
      })), Ox.push(Jx), (0, cx.jsx)(cx.Fragment, {
        children: Ox
      })
    }
  },
  35970: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(5638),
      Kx = Ox(5646);

    function hx(xx) {
      let {
        children: Hx,
        showing: Ox,
        globallyUniqueKey: hx,
        alwaysMountChildren: cx = !1,
        doGameplayStartStopOnShow: Jx = !0,
        keepsMovement: tx = !1
      } = xx;
      return (0, Kx.b)(!0, Ox, hx, tx), (0, rx.c)(Jx, Ox), Ox || cx ? Hx : null
    }
  },
  6011: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => sx,
      e: () => mx
    });
    var rx = Ox(6013),
      Kx = Ox(390);
    const hx = 120,
      cx = 260,
      Jx = 1.15,
      tx = 1.2,
      Sx = 2,
      Dx = 1.08,
      ox = .8,
      ix = .95,
      Xx = 8,
      Ix = "[\"')\\]\u300d\u300f\uff09]*",
      jx = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Ix}$`),
      Nx = new RegExp(`[?\uff1f]${Ix}$`),
      Ax = new RegExp(`[!\uff01]${Ix}$`),
      fx = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Tx = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      ax = new RegExp(`[${Tx}]`),
      Px = new RegExp(`[${Tx}]|[^${Tx}]+`, "g"),
      zx = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Wx(xx) {
      let Hx = 2166136261;
      for (let Ox = 0; Ox < xx.length; Ox++) Hx ^= xx.charCodeAt(Ox), Hx = Math.imul(Hx, 16777619);
      return (Hx >>> 0) / 4294967295 * 2 - 1
    }

    function Yx(xx) {
      var Hx;
      if (ax.test(xx)) return 1;
      const Ox = xx.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        rx = Ox.replace(/[^0-9]/g, "");
      if (rx.length > 0 && !/\p{L}/u.test(Ox)) return Math.min(rx.length, 4);
      const Kx = null !== (Hx = Ox.match(zx)) && void 0 !== Hx ? Hx : [];
      if (0 === Kx.length) {
        var hx, cx;
        const xx = null !== (hx = null === (cx = Ox.match(/\p{L}/gu)) || void 0 === cx ? void 0 : cx.length) && void 0 !== hx ? hx : 0;
        return 0 === xx ? 0 : Math.min(Math.max(1, Math.round(xx / 2.5)), Xx)
      }
      const Jx = Ox.replace(/[^\p{L}]/gu, ""),
        tx = Kx.length > 1 && "e" === Kx.at(-1) && Jx.endsWith("e") && !Jx.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(xx.replace(/[^\p{L}]/gu, ""));
      return Math.min(Kx.length - (tx ? 1 : 0), Xx)
    }

    function Fx(xx) {
      return xx.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ux(xx) {
      const Hx = xx.replace(/[^\p{L}]/gu, "");
      return Hx.length >= 2 && Hx === Hx.toUpperCase() && Hx !== Hx.toLowerCase()
    }

    function dx(xx, Hx) {
      var Ox;
      const Xx = Hx && (0, rx.l)(Hx),
        Ix = null !== (Ox = null === Xx || void 0 === Xx ? void 0 : Xx.syllableMs) && void 0 !== Ox ? Ox : rx.e,
        Tx = function(xx) {
          const Hx = [];
          for (const rx of (0, Kx._b)(xx))
            if ("string" === typeof rx)
              for (const xx of rx.split(/(\s+)/)) {
                if ("" === xx) continue;
                if (/^\s+$/.test(xx)) {
                  Hx.push({
                    kind: "space",
                    text: xx
                  });
                  continue
                }
                if (!ax.test(xx)) {
                  Hx.push({
                    kind: "word",
                    text: xx,
                    delayMs: 0
                  });
                  continue
                }
                let rx = !0;
                for (const Kx of null !== (Ox = xx.match(Px)) && void 0 !== Ox ? Ox : []) {
                  var Ox;
                  const xx = Hx.at(-1);
                  rx || "word" !== (null === xx || void 0 === xx ? void 0 : xx.kind) || ax.test(Kx) || /[\p{L}\p{N}]/u.test(Kx) ? (rx || Hx.push({
                    kind: "space",
                    text: "\u200b"
                  }), Hx.push({
                    kind: "word",
                    text: Kx,
                    delayMs: 0
                  }), rx = !1) : xx.text += Kx
                }
              } else Hx.push({
                kind: "icon",
                text: rx.icon,
                delayMs: 0
              });
          return Hx
        }(xx),
        zx = [];
      let dx = [];
      for (const rx of Tx) "space" !== rx.kind && (dx.push(rx), jx.test(rx.text) && (zx.push(dx), dx = []));
      zx.push(dx);
      const Gx = [];
      let bx = 0;
      for (const rx of zx) {
        var Mx, Qx;
        const xx = null !== (Mx = null === (Qx = rx.at(-1)) || void 0 === Qx ? void 0 : Qx.text) && void 0 !== Mx ? Mx : "",
          Hx = Nx.test(xx),
          Ox = Ax.test(xx),
          Kx = rx.map((xx => "word" === xx.kind ? Yx(xx.text) : 1)),
          Tx = Kx.findLastIndex((xx => xx > 0));
        for (const [Nx, Ax] of rx.entries()) {
          const xx = "word" === Ax.kind,
            rx = Kx[Nx];
          Ax.delayMs = bx;
          for (let Kx = 0; Xx && Kx < rx; Kx++) {
            const {
              intonation: hx
            } = Xx;
            let cx = Tx > 0 ? -hx.declineSemitones * (Nx / Tx) : 0;
            cx += Wx(`${Fx(Ax.text)}|${Kx}`) * hx.variationSemitones;
            const jx = Math.min(1, hx.variationSemitones);
            let fx = Xx.glideSemitones,
              ax = 1;
            Ox && (cx += hx.exclaimLiftSemitones, ax *= Jx), Hx && Nx === Tx && (cx += hx.questionRiseSemitones * (rx > 1 ? .5 + .5 * Kx / (rx - 1) : 1), Kx === rx - 1 && (fx = Math.abs(fx) + hx.questionRiseSemitones / 2)), xx && ux(Ax.text) && (cx += Sx * jx, ax *= tx), rx > 1 && 0 === Kx && (cx += ox * jx, ax *= Dx), Gx.push({
              atMs: bx + Kx * Ix,
              semitones: cx,
              glideSemitones: fx,
              durationMs: Kx < rx - 1 ? Math.min(Xx.durationMs, Ix * ix) : Xx.durationMs,
              level: ax
            })
          }
          bx += rx * Ix + (jx.test(Ax.text) ? cx : fx.test(Ax.text) ? hx : 0)
        }
      }
      return {
        pieces: Tx.map((xx => "space" === xx.kind ? xx : "icon" === xx.kind ? {
          kind: "icon",
          icon: xx.text,
          delayMs: xx.delayMs
        } : {
          kind: "word",
          text: xx.text,
          delayMs: xx.delayMs
        })),
        blips: Gx
      }
    }
    var Gx = Ox(1360),
      bx = Ox(1430),
      Mx = Ox(2320);

    function Qx(xx) {
      if ("string" === typeof xx) return xx;
      const Hx = bx.f.get().getCurrentLanguageCode();
      return (0, Gx.v)(Hx, xx.translationKey, (0, Gx.s)(xx.params, Mx.d.shown))
    }

    function mx(xx) {
      const Hx = void 0 === xx.voice ? null : (0, rx.m)(xx.voice),
        Ox = Hx && (0, rx.l)(Hx);
      return {
        plan: dx(Qx(xx.line), Ox),
        synth: Ox
      }
    }

    function sx(xx) {
      const Hx = [];
      let Ox = [];
      for (const [Kx, hx] of xx.entries()) {
        var rx;
        "space" === hx.kind && (" " !== hx.text || "icon" !== (null === (rx = xx[Kx + 1]) || void 0 === rx ? void 0 : rx.kind)) ? (Ox.length > 0 && Hx.push(Ox), Hx.push([hx]), Ox = []) : Ox.push(hx)
      }
      return Ox.length > 0 && Hx.push(Ox), Hx
    }
  },
  40866: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox) {
      const rx = new Set,
        Kx = new ResizeObserver(Ox),
        hx = () => {
          const Hx = new Set(document.querySelectorAll(xx));
          let hx = !1;
          for (const xx of rx) Hx.has(xx) || (Kx.unobserve(xx), rx.delete(xx), hx = !0);
          for (const xx of Hx) rx.has(xx) || (Kx.observe(xx), cx.observe(xx, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), rx.add(xx));
          hx && Ox()
        },
        cx = new MutationObserver((Hx => {
          Hx.some((xx => "attributes" === xx.type)) && Ox(), Hx.some((Hx => function(xx, Hx, Ox) {
            if ("childList" !== xx.type) return !1;
            for (const rx of xx.addedNodes)
              if (rx instanceof Element && (rx.matches(Hx) || rx.querySelector(Hx))) return !0;
            for (const rx of xx.removedNodes)
              if (rx instanceof Element)
                for (const xx of Ox)
                  if (rx.contains(xx)) return !0;
            return !1
          }(Hx, xx, rx))) && hx()
        }));
      cx.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Jx of Hx) Kx.observe(Jx);
      return window.addEventListener("resize", Ox), hx(), Ox(), () => {
        Kx.disconnect(), cx.disconnect(), window.removeEventListener("resize", Ox)
      }
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  10360: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx,
      h: () => tx
    });
    var rx = Ox(17),
      Kx = Ox(1602),
      hx = Ox(99);
    const cx = {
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
      }
    };

    function Jx() {
      return (0, hx.isMobile)() && "function" === typeof navigator.vibrate
    }
    const tx = new class {
      constructor(xx) {
        this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(xx, Hx) {
        var Ox;
        if (!this.deps.enabled()) return;
        const rx = cx[xx],
          Kx = null !== Hx && void 0 !== Hx ? Hx : rx.pattern;
        if (null === Kx) return void console.warn("No vibration pattern for", xx);
        const hx = this.deps.now();
        hx - this.lastAnyAt < 40 && rx.priority < this.playingPriority || hx - (null !== (Ox = this.lastAt.get(xx)) && void 0 !== Ox ? Ox : -1 / 0) < rx.minGapMs || hx < this.playingUntil && rx.priority < this.playingPriority || (this.lastAt.set(xx, hx), this.lastAnyAt = hx, this.playingUntil = hx + Kx.reduce(((xx, Hx) => xx + Hx), 0), this.playingPriority = rx.priority, this.deps.vibrate(Kx))
      }
    }({
      vibrate: xx => {
        navigator.vibrate([...xx])
      },
      now: () => performance.now(),
      enabled: () => Jx() && rx.b.get("isTouchScreen") && rx.b.get("clientEscMenuOptions").vibration && !(0, Kx.f)()
    })
  },
  6013: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      f: () => rx,
      j: () => hx,
      l: () => tx,
      m: () => cx
    });
    const rx = ["sine", "triangle", "square", "sawtooth"],
      Kx = 55,
      hx = {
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

    function cx(xx) {
      return "string" !== typeof xx ? xx : Object.hasOwn(hx, xx) ? hx[xx] : null
    }

    function Jx(xx, Hx, Ox) {
      return Math.min(Ox, Math.max(Hx, xx))
    }

    function tx(xx) {
      const Hx = Jx(xx.durationMs, 10, 500),
        Ox = Jx(xx.attackMs, 0, Hx),
        {
          intonation: Kx
        } = xx;
      return {
        waveform: rx.includes(xx.waveform) ? xx.waveform : "sine",
        pitchHz: Jx(xx.pitchHz, 20, 4e3),
        glideSemitones: Jx(xx.glideSemitones, -24, 24),
        durationMs: Hx,
        attackMs: Ox,
        releaseMs: Jx(xx.releaseMs, 0, Hx - Ox),
        lowpassHz: null === xx.lowpassHz ? null : Jx(xx.lowpassHz, 20, 2e4),
        volume: Jx(xx.volume, 0, 2),
        intonation: {
          variationSemitones: Jx(Kx.variationSemitones, 0, 6),
          declineSemitones: Jx(Kx.declineSemitones, 0, 12),
          questionRiseSemitones: Jx(Kx.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Jx(Kx.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Jx(xx.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);