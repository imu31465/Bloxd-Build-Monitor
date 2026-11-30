export const id = 31;
export const ids = [31];
export const modules = {
  5958: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ms,
      f: () => ys
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(53),
      Ks = fs(1260),
      ls = fs(5967),
      Fs = fs(2118),
      vs = fs(3519),
      Us = fs(5969),
      Hs = fs(1357);
    const as = new WeakMap;
    let Bs = 0;

    function Os(ss) {
      let Qs = as.get(ss);
      return void 0 === Qs && (Qs = Bs++, as.set(ss, Qs)), Qs
    }

    function As(ss) {
      let {
        piece: Qs
      } = ss;
      return "space" === Qs.kind ? (0, Hs.jsx)(Hs.Fragment, {
        children: Qs.text
      }) : (0, Hs.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Qs.delayMs}ms`
        },
        children: (0, Hs.jsx)(ls.d, {
          text: "icon" === Qs.kind ? `[[${Qs.icon}]]` : Qs.text
        })
      })
    }

    function Ms(ss) {
      let {
        display: Qs
      } = ss;
      const {
        selectedLanguage: fs
      } = (0, Ks.D)(), Ts = (0, Ds.useMemo)((() => (0, Us.e)((0, Us.g)(Qs).plan.pieces)), [Qs, fs.code]);
      return (0, Hs.jsxs)("div", {
        className: ws()("Dialogue", {
          DialogueAnimateIn: !1 !== Qs.animateIn
        }),
        children: [Qs.speakerName && (0, Hs.jsx)(Fs.e, {
          text: Qs.speakerName,
          className: "DialogueSpeaker"
        }), (0, Hs.jsx)("p", {
          className: "DialogueLine",
          children: Ts.map(((ss, Qs) => 1 === ss.length && "space" === ss[0].kind ? ss[0].text : (0, Hs.jsx)("span", {
            className: "DialogueGlue",
            children: ss.map(((ss, Qs) => (0, Hs.jsx)(As, {
              piece: ss
            }, Qs)))
          }, Qs)))
        })]
      })
    }
    const ys = (0, Ds.memo)((function() {
      const ss = (0, vs.i)("dialogue");
      return (0, Hs.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ss && (0, Hs.jsx)(Ms, {
          display: ss
        }, Os(ss))
      })
    }))
  },
  5967: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls
    });
    var Ts = fs(53),
      ws = fs(340),
      Ds = fs(2137),
      Ks = fs(1357);

    function ls(ss) {
      let {
        text: Qs
      } = ss;
      const fs = [];
      let ls = "";
      return (0, ws.sc)(Qs).forEach(((ss, Qs) => {
        if ("string" === typeof ss || !(0, Ds.f)(ss.icon)) return void(ls += "string" === typeof ss ? ss : ss.icon);
        const ws = Math.max(0, ls.trimEnd().search(/\S{1,12}$/));
        fs.push((0, Ks.jsxs)(Ts.Fragment, {
          children: [ls.slice(0, ws), (0, Ks.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [ls.slice(ws), (0, Ks.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ss.icon,
              children: (0, Ks.jsx)(Ds.e, {
                itemName: ss.icon,
                amount: 0
              })
            })]
          })]
        }, Qs)), ls = ""
      })), fs.push(ls), (0, Ks.jsx)(Ks.Fragment, {
        children: fs
      })
    }
  },
  35709: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(5587),
      ws = fs(5591);

    function Ds(ss) {
      let {
        children: Qs,
        showing: fs,
        globallyUniqueKey: Ds,
        alwaysMountChildren: Ks = !1,
        doGameplayStartStopOnShow: ls = !0,
        keepsMovement: Fs = !1
      } = ss;
      return (0, ws.b)(!0, fs, Ds, Fs), (0, Ts.b)(ls, fs), fs || Ks ? Qs : null
    }
  },
  5969: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ps,
      g: () => Is
    });
    var Ts = fs(5971),
      ws = fs(340);
    const Ds = 120,
      Ks = 260,
      ls = 1.15,
      Fs = 1.2,
      vs = 2,
      Us = 1.08,
      Hs = .8,
      as = .95,
      Bs = 8,
      Os = "[\"')\\]\u300d\u300f\uff09]*",
      As = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Os}$`),
      Ms = new RegExp(`[?\uff1f]${Os}$`),
      ys = new RegExp(`[!\uff01]${Os}$`),
      es = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      ns = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Ns = new RegExp(`[${ns}]`),
      cs = new RegExp(`[${ns}]|[^${ns}]+`, "g"),
      Gs = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Cs(ss) {
      let Qs = 2166136261;
      for (let fs = 0; fs < ss.length; fs++) Qs ^= ss.charCodeAt(fs), Qs = Math.imul(Qs, 16777619);
      return (Qs >>> 0) / 4294967295 * 2 - 1
    }

    function ks(ss) {
      var Qs;
      if (Ns.test(ss)) return 1;
      const fs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Ts = fs.replace(/[^0-9]/g, "");
      if (Ts.length > 0 && !/\p{L}/u.test(fs)) return Math.min(Ts.length, 4);
      const ws = null !== (Qs = fs.match(Gs)) && void 0 !== Qs ? Qs : [];
      if (0 === ws.length) {
        var Ds, Ks;
        const ss = null !== (Ds = null === (Ks = fs.match(/\p{L}/gu)) || void 0 === Ks ? void 0 : Ks.length) && void 0 !== Ds ? Ds : 0;
        return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), Bs)
      }
      const ls = fs.replace(/[^\p{L}]/gu, ""),
        Fs = ws.length > 1 && "e" === ws.at(-1) && ls.endsWith("e") && !ls.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
      return Math.min(ws.length - (Fs ? 1 : 0), Bs)
    }

    function hs(ss) {
      return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Zs(ss) {
      const Qs = ss.replace(/[^\p{L}]/gu, "");
      return Qs.length >= 2 && Qs === Qs.toUpperCase() && Qs !== Qs.toLowerCase()
    }

    function Ls(ss, Qs) {
      var fs;
      const Bs = Qs && (0, Ts.n)(Qs),
        Os = null !== (fs = null === Bs || void 0 === Bs ? void 0 : Bs.syllableMs) && void 0 !== fs ? fs : Ts.d,
        ns = function(ss) {
          const Qs = [];
          for (const Ts of (0, ws.sc)(ss))
            if ("string" === typeof Ts)
              for (const ss of Ts.split(/(\s+)/)) {
                if ("" === ss) continue;
                if (/^\s+$/.test(ss)) {
                  Qs.push({
                    kind: "space",
                    text: ss
                  });
                  continue
                }
                if (!Ns.test(ss)) {
                  Qs.push({
                    kind: "word",
                    text: ss,
                    delayMs: 0
                  });
                  continue
                }
                let Ts = !0;
                for (const ws of null !== (fs = ss.match(cs)) && void 0 !== fs ? fs : []) {
                  var fs;
                  const ss = Qs.at(-1);
                  Ts || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || Ns.test(ws) || /[\p{L}\p{N}]/u.test(ws) ? (Ts || Qs.push({
                    kind: "space",
                    text: "\u200b"
                  }), Qs.push({
                    kind: "word",
                    text: ws,
                    delayMs: 0
                  }), Ts = !1) : ss.text += ws
                }
              } else Qs.push({
                kind: "icon",
                text: Ts.icon,
                delayMs: 0
              });
          return Qs
        }(ss),
        Gs = [];
      let Ls = [];
      for (const Ts of ns) "space" !== Ts.kind && (Ls.push(Ts), As.test(Ts.text) && (Gs.push(Ls), Ls = []));
      Gs.push(Ls);
      const ds = [];
      let ts = 0;
      for (const Ts of Gs) {
        var rs, us;
        const ss = null !== (rs = null === (us = Ts.at(-1)) || void 0 === us ? void 0 : us.text) && void 0 !== rs ? rs : "",
          Qs = Ms.test(ss),
          fs = ys.test(ss),
          ws = Ts.map((ss => "word" === ss.kind ? ks(ss.text) : 1)),
          ns = ws.findLastIndex((ss => ss > 0));
        for (const [Ms, ys] of Ts.entries()) {
          const ss = "word" === ys.kind,
            Ts = ws[Ms];
          ys.delayMs = ts;
          for (let ws = 0; Bs && ws < Ts; ws++) {
            const {
              intonation: Ds
            } = Bs;
            let Ks = ns > 0 ? -Ds.declineSemitones * (Ms / ns) : 0;
            Ks += Cs(`${hs(ys.text)}|${ws}`) * Ds.variationSemitones;
            const As = Math.min(1, Ds.variationSemitones);
            let es = Bs.glideSemitones,
              Ns = 1;
            fs && (Ks += Ds.exclaimLiftSemitones, Ns *= ls), Qs && Ms === ns && (Ks += Ds.questionRiseSemitones * (Ts > 1 ? .5 + .5 * ws / (Ts - 1) : 1), ws === Ts - 1 && (es = Math.abs(es) + Ds.questionRiseSemitones / 2)), ss && Zs(ys.text) && (Ks += vs * As, Ns *= Fs), Ts > 1 && 0 === ws && (Ks += Hs * As, Ns *= Us), ds.push({
              atMs: ts + ws * Os,
              semitones: Ks,
              glideSemitones: es,
              durationMs: ws < Ts - 1 ? Math.min(Bs.durationMs, Os * as) : Bs.durationMs,
              level: Ns
            })
          }
          ts += Ts * Os + (As.test(ys.text) ? Ks : es.test(ys.text) ? Ds : 0)
        }
      }
      return {
        pieces: ns.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
          kind: "icon",
          icon: ss.text,
          delayMs: ss.delayMs
        } : {
          kind: "word",
          text: ss.text,
          delayMs: ss.delayMs
        })),
        blips: ds
      }
    }
    var ds = fs(1260),
      ts = fs(1326),
      rs = fs(2153);

    function us(ss) {
      if ("string" === typeof ss) return ss;
      const Qs = ts.e.get().getCurrentLanguageCode();
      return (0, ds.v)(Qs, ss.translationKey, (0, ds.u)(ss.params, rs.d.shown))
    }

    function Is(ss) {
      const Qs = void 0 === ss.voice ? null : (0, Ts.r)(ss.voice),
        fs = Qs && (0, Ts.n)(Qs);
      return {
        plan: Ls(us(ss.line), fs),
        synth: fs
      }
    }

    function ps(ss) {
      const Qs = [];
      let fs = [];
      for (const [ws, Ds] of ss.entries()) {
        var Ts;
        "space" === Ds.kind && (" " !== Ds.text || "icon" !== (null === (Ts = ss[ws + 1]) || void 0 === Ts ? void 0 : Ts.kind)) ? (fs.length > 0 && Qs.push(fs), Qs.push([Ds]), fs = []) : fs.push(Ds)
      }
      return fs.length > 0 && Qs.push(fs), Qs
    }
  },
  40528: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs) {
      const Ts = new Set,
        ws = new ResizeObserver(fs),
        Ds = () => {
          const Qs = new Set(document.querySelectorAll(ss));
          let Ds = !1;
          for (const ss of Ts) Qs.has(ss) || (ws.unobserve(ss), Ts.delete(ss), Ds = !0);
          for (const ss of Qs) Ts.has(ss) || (ws.observe(ss), Ks.observe(ss, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Ts.add(ss));
          Ds && fs()
        },
        Ks = new MutationObserver((Qs => {
          Qs.some((ss => "attributes" === ss.type)) && fs(), Qs.some((Qs => function(ss, Qs, fs) {
            if ("childList" !== ss.type) return !1;
            for (const Ts of ss.addedNodes)
              if (Ts instanceof Element && (Ts.matches(Qs) || Ts.querySelector(Qs))) return !0;
            for (const Ts of ss.removedNodes)
              if (Ts instanceof Element)
                for (const ss of fs)
                  if (Ts.contains(ss)) return !0;
            return !1
          }(Qs, ss, Ts))) && Ds()
        }));
      Ks.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const ls of Qs) ws.observe(ls);
      return window.addEventListener("resize", fs), Ds(), fs(), () => {
        ws.disconnect(), Ks.disconnect(), window.removeEventListener("resize", fs)
      }
    }
    fs.d(Qs, {
      e: () => Ts
    })
  },
  10270: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      g: () => Fs
    });
    var Ts = fs(20),
      ws = fs(1461),
      Ds = fs(101);
    const Ks = {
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

    function ls() {
      return (0, Ds.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Fs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, Qs) {
        var fs;
        if (!this.deps.enabled()) return;
        const Ts = Ks[ss],
          ws = null !== Qs && void 0 !== Qs ? Qs : Ts.pattern;
        if (null === ws) return void console.warn("No vibration pattern for", ss);
        const Ds = this.deps.now();
        Ds - this.lastAnyAt < 40 && Ts.priority < this.playingPriority || Ds - (null !== (fs = this.lastAt.get(ss)) && void 0 !== fs ? fs : -1 / 0) < Ts.minGapMs || Ds < this.playingUntil && Ts.priority < this.playingPriority || (this.lastAt.set(ss, Ds), this.lastAnyAt = Ds, this.playingUntil = Ds + ws.reduce(((ss, Qs) => ss + Qs), 0), this.playingPriority = Ts.priority, this.deps.vibrate(ws))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => ls() && Ts.d.get("isTouchScreen") && Ts.d.get("clientEscMenuOptions").vibration && !(0, ws.f)()
    })
  },
  5971: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      f: () => Ts,
      j: () => Ds,
      n: () => Fs,
      r: () => Ks
    });
    const Ts = ["sine", "triangle", "square", "sawtooth"],
      ws = 55,
      Ds = {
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

    function Ks(ss) {
      return "string" !== typeof ss ? ss : Object.hasOwn(Ds, ss) ? Ds[ss] : null
    }

    function ls(ss, Qs, fs) {
      return Math.min(fs, Math.max(Qs, ss))
    }

    function Fs(ss) {
      const Qs = ls(ss.durationMs, 10, 500),
        fs = ls(ss.attackMs, 0, Qs),
        {
          intonation: ws
        } = ss;
      return {
        waveform: Ts.includes(ss.waveform) ? ss.waveform : "sine",
        pitchHz: ls(ss.pitchHz, 20, 4e3),
        glideSemitones: ls(ss.glideSemitones, -24, 24),
        durationMs: Qs,
        attackMs: fs,
        releaseMs: ls(ss.releaseMs, 0, Qs - fs),
        lowpassHz: null === ss.lowpassHz ? null : ls(ss.lowpassHz, 20, 2e4),
        volume: ls(ss.volume, 0, 2),
        intonation: {
          variationSemitones: ls(ws.variationSemitones, 0, 6),
          declineSemitones: ls(ws.declineSemitones, 0, 12),
          questionRiseSemitones: ls(ws.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: ls(ws.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: ls(ss.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);