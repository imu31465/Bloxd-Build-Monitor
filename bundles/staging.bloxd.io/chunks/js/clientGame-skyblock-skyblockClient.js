export const id = 31;
export const ids = [31];
export const modules = {
  5624: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => ot,
      g: () => rt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(44),
      Wt = bt(1204),
      Dt = bt(5626),
      Qt = bt(2037),
      Ct = bt(3364),
      Jt = bt(5629),
      Vt = bt(1317);
    const pt = new WeakMap;
    let It = 0;

    function Tt(tt) {
      let jt = pt.get(tt);
      return void 0 === jt && (jt = It++, pt.set(tt, jt)), jt
    }

    function nt(tt) {
      let {
        piece: jt
      } = tt;
      return "space" === jt.kind ? (0, Vt.jsx)(Vt.Fragment, {
        children: jt.text
      }) : (0, Vt.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${jt.delayMs}ms`
        },
        children: (0, Vt.jsx)(Dt.e, {
          text: "icon" === jt.kind ? `[[${jt.icon}]]` : jt.text
        })
      })
    }

    function ot(tt) {
      let {
        display: jt
      } = tt;
      const {
        selectedLanguage: bt
      } = (0, Wt.J)(), dt = (0, Kt.useMemo)((() => (0, Jt.b)((0, Jt.f)(jt).plan.pieces)), [jt, bt.code]);
      return (0, Vt.jsxs)("div", {
        className: qt()("Dialogue", {
          DialogueAnimateIn: !1 !== jt.animateIn
        }),
        children: [jt.speakerName && (0, Vt.jsx)(Qt.b, {
          text: jt.speakerName,
          className: "DialogueSpeaker"
        }), (0, Vt.jsx)("p", {
          className: "DialogueLine",
          children: dt.map(((tt, jt) => 1 === tt.length && "space" === tt[0].kind ? tt[0].text : (0, Vt.jsx)("span", {
            className: "DialogueGlue",
            children: tt.map(((tt, jt) => (0, Vt.jsx)(nt, {
              piece: tt
            }, jt)))
          }, jt)))
        })]
      })
    }
    const rt = (0, Kt.memo)((function() {
      const tt = (0, Ct.h)("dialogue");
      return (0, Vt.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: tt && (0, Vt.jsx)(ot, {
          display: tt
        }, Tt(tt))
      })
    }))
  },
  5626: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt
    });
    var dt = bt(44),
      qt = bt(331),
      Kt = bt(2051),
      Wt = bt(1317);

    function Dt(tt) {
      let {
        text: jt
      } = tt;
      const bt = [];
      let Dt = "";
      return (0, qt.kc)(jt).forEach(((tt, jt) => {
        if ("string" === typeof tt || !(0, Kt.e)(tt.icon)) return void(Dt += "string" === typeof tt ? tt : tt.icon);
        const qt = Math.max(0, Dt.trimEnd().search(/\S{1,12}$/));
        bt.push((0, Wt.jsxs)(dt.Fragment, {
          children: [Dt.slice(0, qt), (0, Wt.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Dt.slice(qt), (0, Wt.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": tt.icon,
              children: (0, Wt.jsx)(Kt.d, {
                itemName: tt.icon,
                amount: 0
              })
            })]
          })]
        }, jt)), Dt = ""
      })), bt.push(Dt), (0, Wt.jsx)(Wt.Fragment, {
        children: bt
      })
    }
  },
  5629: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => et,
      f: () => mt
    });
    var dt = bt(5634),
      qt = bt(331);
    const Kt = 120,
      Wt = 260,
      Dt = 1.15,
      Qt = 1.2,
      Ct = 2,
      Jt = 1.08,
      Vt = .8,
      pt = .95,
      It = 8,
      Tt = "[\"')\\]\u300d\u300f\uff09]*",
      nt = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Tt}$`),
      ot = new RegExp(`[?\uff1f]${Tt}$`),
      rt = new RegExp(`[!\uff01]${Tt}$`),
      it = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Rt = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      zt = new RegExp(`[${Rt}]`),
      lt = new RegExp(`[${Rt}]|[^${Rt}]+`, "g"),
      Bt = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Yt(tt) {
      let jt = 2166136261;
      for (let bt = 0; bt < tt.length; bt++) jt ^= tt.charCodeAt(bt), jt = Math.imul(jt, 16777619);
      return (jt >>> 0) / 4294967295 * 2 - 1
    }

    function Nt(tt) {
      var jt;
      if (zt.test(tt)) return 1;
      const bt = tt.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        dt = bt.replace(/[^0-9]/g, "");
      if (dt.length > 0 && !/\p{L}/u.test(bt)) return Math.min(dt.length, 4);
      const qt = null !== (jt = bt.match(Bt)) && void 0 !== jt ? jt : [];
      if (0 === qt.length) {
        var Kt, Wt;
        const tt = null !== (Kt = null === (Wt = bt.match(/\p{L}/gu)) || void 0 === Wt ? void 0 : Wt.length) && void 0 !== Kt ? Kt : 0;
        return 0 === tt ? 0 : Math.min(Math.max(1, Math.round(tt / 2.5)), It)
      }
      const Dt = bt.replace(/[^\p{L}]/gu, ""),
        Qt = qt.length > 1 && "e" === qt.at(-1) && Dt.endsWith("e") && !Dt.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(tt.replace(/[^\p{L}]/gu, ""));
      return Math.min(qt.length - (Qt ? 1 : 0), It)
    }

    function vt(tt) {
      return tt.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Ot(tt) {
      const jt = tt.replace(/[^\p{L}]/gu, "");
      return jt.length >= 2 && jt === jt.toUpperCase() && jt !== jt.toLowerCase()
    }

    function St(tt, jt) {
      var bt;
      const It = jt && (0, dt.n)(jt),
        Tt = null !== (bt = null === It || void 0 === It ? void 0 : It.syllableMs) && void 0 !== bt ? bt : dt.d,
        Rt = function(tt) {
          const jt = [];
          for (const dt of (0, qt.kc)(tt))
            if ("string" === typeof dt)
              for (const tt of dt.split(/(\s+)/)) {
                if ("" === tt) continue;
                if (/^\s+$/.test(tt)) {
                  jt.push({
                    kind: "space",
                    text: tt
                  });
                  continue
                }
                if (!zt.test(tt)) {
                  jt.push({
                    kind: "word",
                    text: tt,
                    delayMs: 0
                  });
                  continue
                }
                let dt = !0;
                for (const qt of null !== (bt = tt.match(lt)) && void 0 !== bt ? bt : []) {
                  var bt;
                  const tt = jt.at(-1);
                  dt || "word" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || zt.test(qt) || /[\p{L}\p{N}]/u.test(qt) ? (dt || jt.push({
                    kind: "space",
                    text: "\u200b"
                  }), jt.push({
                    kind: "word",
                    text: qt,
                    delayMs: 0
                  }), dt = !1) : tt.text += qt
                }
              } else jt.push({
                kind: "icon",
                text: dt.icon,
                delayMs: 0
              });
          return jt
        }(tt),
        Bt = [];
      let St = [];
      for (const dt of Rt) "space" !== dt.kind && (St.push(dt), nt.test(dt.text) && (Bt.push(St), St = []));
      Bt.push(St);
      const Mt = [];
      let Ht = 0;
      for (const dt of Bt) {
        var ct, st;
        const tt = null !== (ct = null === (st = dt.at(-1)) || void 0 === st ? void 0 : st.text) && void 0 !== ct ? ct : "",
          jt = ot.test(tt),
          bt = rt.test(tt),
          qt = dt.map((tt => "word" === tt.kind ? Nt(tt.text) : 1)),
          Rt = qt.findLastIndex((tt => tt > 0));
        for (const [ot, rt] of dt.entries()) {
          const tt = "word" === rt.kind,
            dt = qt[ot];
          rt.delayMs = Ht;
          for (let qt = 0; It && qt < dt; qt++) {
            const {
              intonation: Kt
            } = It;
            let Wt = Rt > 0 ? -Kt.declineSemitones * (ot / Rt) : 0;
            Wt += Yt(`${vt(rt.text)}|${qt}`) * Kt.variationSemitones;
            const nt = Math.min(1, Kt.variationSemitones);
            let it = It.glideSemitones,
              zt = 1;
            bt && (Wt += Kt.exclaimLiftSemitones, zt *= Dt), jt && ot === Rt && (Wt += Kt.questionRiseSemitones * (dt > 1 ? .5 + .5 * qt / (dt - 1) : 1), qt === dt - 1 && (it = Math.abs(it) + Kt.questionRiseSemitones / 2)), tt && Ot(rt.text) && (Wt += Ct * nt, zt *= Qt), dt > 1 && 0 === qt && (Wt += Vt * nt, zt *= Jt), Mt.push({
              atMs: Ht + qt * Tt,
              semitones: Wt,
              glideSemitones: it,
              durationMs: qt < dt - 1 ? Math.min(It.durationMs, Tt * pt) : It.durationMs,
              level: zt
            })
          }
          Ht += dt * Tt + (nt.test(rt.text) ? Wt : it.test(rt.text) ? Kt : 0)
        }
      }
      return {
        pieces: Rt.map((tt => "space" === tt.kind ? tt : "icon" === tt.kind ? {
          kind: "icon",
          icon: tt.text,
          delayMs: tt.delayMs
        } : {
          kind: "word",
          text: tt.text,
          delayMs: tt.delayMs
        })),
        blips: Mt
      }
    }
    var Mt = bt(1204),
      Ht = bt(1274),
      ct = bt(2065);

    function st(tt) {
      if ("string" === typeof tt) return tt;
      const jt = Ht.g.get().getCurrentLanguageCode();
      return (0, Mt.w)(jt, tt.translationKey, (0, Mt.u)(tt.params, ct.d.shown))
    }

    function mt(tt) {
      const jt = void 0 === tt.voice ? null : (0, dt.r)(tt.voice),
        bt = jt && (0, dt.n)(jt);
      return {
        plan: St(st(tt.line), bt),
        synth: bt
      }
    }

    function et(tt) {
      const jt = [];
      let bt = [];
      for (const [qt, Kt] of tt.entries()) {
        var dt;
        "space" === Kt.kind && (" " !== Kt.text || "icon" !== (null === (dt = tt[qt + 1]) || void 0 === dt ? void 0 : dt.kind)) ? (bt.length > 0 && jt.push(bt), jt.push([Kt]), bt = []) : bt.push(Kt)
      }
      return bt.length > 0 && jt.push(bt), jt
    }
  },
  39983: (tt, jt, bt) => {
    function dt(tt, jt, bt) {
      const dt = new Set,
        qt = new ResizeObserver(bt),
        Kt = () => {
          const jt = new Set(document.querySelectorAll(tt));
          let Kt = !1;
          for (const tt of dt) jt.has(tt) || (qt.unobserve(tt), dt.delete(tt), Kt = !0);
          for (const tt of jt) dt.has(tt) || (qt.observe(tt), Wt.observe(tt, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), dt.add(tt));
          Kt && bt()
        },
        Wt = new MutationObserver((jt => {
          jt.some((tt => "attributes" === tt.type)) && bt(), jt.some((jt => function(tt, jt, bt) {
            if ("childList" !== tt.type) return !1;
            for (const dt of tt.addedNodes)
              if (dt instanceof Element && (dt.matches(jt) || dt.querySelector(jt))) return !0;
            for (const dt of tt.removedNodes)
              if (dt instanceof Element)
                for (const tt of bt)
                  if (dt.contains(tt)) return !0;
            return !1
          }(jt, tt, dt))) && Kt()
        }));
      Wt.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Dt of jt) qt.observe(Dt);
      return window.addEventListener("resize", bt), Kt(), bt(), () => {
        qt.disconnect(), Wt.disconnect(), window.removeEventListener("resize", bt)
      }
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  10047: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      d: () => Qt
    });
    var dt = bt(16),
      qt = bt(1403),
      Kt = bt(75);
    const Wt = {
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

    function Dt() {
      return (0, Kt.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Qt = new class {
      constructor(tt) {
        this.deps = tt, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(tt, jt) {
        var bt;
        if (!this.deps.enabled()) return;
        const dt = Wt[tt],
          qt = null !== jt && void 0 !== jt ? jt : dt.pattern;
        if (null === qt) return void console.warn("No vibration pattern for", tt);
        const Kt = this.deps.now();
        Kt - this.lastAnyAt < 40 && dt.priority < this.playingPriority || Kt - (null !== (bt = this.lastAt.get(tt)) && void 0 !== bt ? bt : -1 / 0) < dt.minGapMs || Kt < this.playingUntil && dt.priority < this.playingPriority || (this.lastAt.set(tt, Kt), this.lastAnyAt = Kt, this.playingUntil = Kt + qt.reduce(((tt, jt) => tt + jt), 0), this.playingPriority = dt.priority, this.deps.vibrate(qt))
      }
    }({
      vibrate: tt => {
        navigator.vibrate([...tt])
      },
      now: () => performance.now(),
      enabled: () => Dt() && dt.e.get("isTouchScreen") && dt.e.get("clientEscMenuOptions").vibration && !(0, qt.h)()
    })
  },
  5634: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      g: () => dt,
      j: () => Kt,
      n: () => Qt,
      r: () => Wt
    });
    const dt = ["sine", "triangle", "square", "sawtooth"],
      qt = 55,
      Kt = {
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

    function Wt(tt) {
      return "string" !== typeof tt ? tt : Object.hasOwn(Kt, tt) ? Kt[tt] : null
    }

    function Dt(tt, jt, bt) {
      return Math.min(bt, Math.max(jt, tt))
    }

    function Qt(tt) {
      const jt = Dt(tt.durationMs, 10, 500),
        bt = Dt(tt.attackMs, 0, jt),
        {
          intonation: qt
        } = tt;
      return {
        waveform: dt.includes(tt.waveform) ? tt.waveform : "sine",
        pitchHz: Dt(tt.pitchHz, 20, 4e3),
        glideSemitones: Dt(tt.glideSemitones, -24, 24),
        durationMs: jt,
        attackMs: bt,
        releaseMs: Dt(tt.releaseMs, 0, jt - bt),
        lowpassHz: null === tt.lowpassHz ? null : Dt(tt.lowpassHz, 20, 2e4),
        volume: Dt(tt.volume, 0, 2),
        intonation: {
          variationSemitones: Dt(qt.variationSemitones, 0, 6),
          declineSemitones: Dt(qt.declineSemitones, 0, 12),
          questionRiseSemitones: Dt(qt.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Dt(qt.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Dt(tt.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);