export const id = 31;
export const ids = [31];
export const modules = {
  5709: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => gJ,
      e: () => pJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(45),
      WJ = cJ(1201),
      PJ = cJ(5711),
      xJ = cJ(2046),
      FJ = cJ(3482),
      iJ = cJ(5717),
      hJ = cJ(1317);
    const SJ = new WeakMap;
    let RJ = 0;

    function CJ(JJ) {
      let ZJ = SJ.get(JJ);
      return void 0 === ZJ && (ZJ = RJ++, SJ.set(JJ, ZJ)), ZJ
    }

    function tJ(JJ) {
      let {
        piece: ZJ
      } = JJ;
      return "space" === ZJ.kind ? (0, hJ.jsx)(hJ.Fragment, {
        children: ZJ.text
      }) : (0, hJ.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${ZJ.delayMs}ms`
        },
        children: (0, hJ.jsx)(PJ.c, {
          text: "icon" === ZJ.kind ? `[[${ZJ.icon}]]` : ZJ.text
        })
      })
    }

    function gJ(JJ) {
      let {
        display: ZJ
      } = JJ;
      const {
        selectedLanguage: cJ
      } = (0, WJ.y)(), eJ = (0, nJ.useMemo)((() => (0, iJ.c)((0, iJ.e)(ZJ).plan.pieces)), [ZJ, cJ.code]);
      return (0, hJ.jsxs)("div", {
        className: sJ()("Dialogue", {
          DialogueAnimateIn: !1 !== ZJ.animateIn
        }),
        children: [ZJ.speakerName && (0, hJ.jsx)(xJ.b, {
          text: ZJ.speakerName,
          className: "DialogueSpeaker"
        }), (0, hJ.jsx)("p", {
          className: "DialogueLine",
          children: eJ.map(((JJ, ZJ) => 1 === JJ.length && "space" === JJ[0].kind ? JJ[0].text : (0, hJ.jsx)("span", {
            className: "DialogueGlue",
            children: JJ.map(((JJ, ZJ) => (0, hJ.jsx)(tJ, {
              piece: JJ
            }, ZJ)))
          }, ZJ)))
        })]
      })
    }
    const pJ = (0, nJ.memo)((function() {
      const JJ = (0, FJ.h)("dialogue");
      return (0, hJ.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: JJ && (0, hJ.jsx)(gJ, {
          display: JJ
        }, CJ(JJ))
      })
    }))
  },
  5711: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ
    });
    var eJ = cJ(45),
      sJ = cJ(365),
      nJ = cJ(2072),
      WJ = cJ(1317);

    function PJ(JJ) {
      let {
        text: ZJ
      } = JJ;
      const cJ = [];
      let PJ = "";
      return (0, sJ.ic)(ZJ).forEach(((JJ, ZJ) => {
        if ("string" === typeof JJ || !(0, nJ.f)(JJ.icon)) return void(PJ += "string" === typeof JJ ? JJ : JJ.icon);
        const sJ = Math.max(0, PJ.trimEnd().search(/\S{1,12}$/));
        cJ.push((0, WJ.jsxs)(eJ.Fragment, {
          children: [PJ.slice(0, sJ), (0, WJ.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [PJ.slice(sJ), (0, WJ.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": JJ.icon,
              children: (0, WJ.jsx)(nJ.b, {
                itemName: JJ.icon,
                amount: 0
              })
            })]
          })]
        }, ZJ)), PJ = ""
      })), cJ.push(PJ), (0, WJ.jsx)(WJ.Fragment, {
        children: cJ
      })
    }
  },
  5717: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => kJ,
      e: () => GJ
    });
    var eJ = cJ(5719),
      sJ = cJ(365);
    const nJ = 120,
      WJ = 260,
      PJ = 1.15,
      xJ = 1.2,
      FJ = 2,
      iJ = 1.08,
      hJ = .8,
      SJ = .95,
      RJ = 8,
      CJ = "[\"')\\]\u300d\u300f\uff09]*",
      tJ = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${CJ}$`),
      gJ = new RegExp(`[?\uff1f]${CJ}$`),
      pJ = new RegExp(`[!\uff01]${CJ}$`),
      qJ = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      jJ = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      IJ = new RegExp(`[${jJ}]`),
      wJ = new RegExp(`[${jJ}]|[^${jJ}]+`, "g"),
      LJ = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function AJ(JJ) {
      let ZJ = 2166136261;
      for (let cJ = 0; cJ < JJ.length; cJ++) ZJ ^= JJ.charCodeAt(cJ), ZJ = Math.imul(ZJ, 16777619);
      return (ZJ >>> 0) / 4294967295 * 2 - 1
    }

    function bJ(JJ) {
      var ZJ;
      if (IJ.test(JJ)) return 1;
      const cJ = JJ.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        eJ = cJ.replace(/[^0-9]/g, "");
      if (eJ.length > 0 && !/\p{L}/u.test(cJ)) return Math.min(eJ.length, 4);
      const sJ = null !== (ZJ = cJ.match(LJ)) && void 0 !== ZJ ? ZJ : [];
      if (0 === sJ.length) {
        var nJ, WJ;
        const JJ = null !== (nJ = null === (WJ = cJ.match(/\p{L}/gu)) || void 0 === WJ ? void 0 : WJ.length) && void 0 !== nJ ? nJ : 0;
        return 0 === JJ ? 0 : Math.min(Math.max(1, Math.round(JJ / 2.5)), RJ)
      }
      const PJ = cJ.replace(/[^\p{L}]/gu, ""),
        xJ = sJ.length > 1 && "e" === sJ.at(-1) && PJ.endsWith("e") && !PJ.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(JJ.replace(/[^\p{L}]/gu, ""));
      return Math.min(sJ.length - (xJ ? 1 : 0), RJ)
    }

    function EJ(JJ) {
      return JJ.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function HJ(JJ) {
      const ZJ = JJ.replace(/[^\p{L}]/gu, "");
      return ZJ.length >= 2 && ZJ === ZJ.toUpperCase() && ZJ !== ZJ.toLowerCase()
    }

    function aJ(JJ, ZJ) {
      var cJ;
      const RJ = ZJ && (0, eJ.k)(ZJ),
        CJ = null !== (cJ = null === RJ || void 0 === RJ ? void 0 : RJ.syllableMs) && void 0 !== cJ ? cJ : eJ.c,
        jJ = function(JJ) {
          const ZJ = [];
          for (const eJ of (0, sJ.ic)(JJ))
            if ("string" === typeof eJ)
              for (const JJ of eJ.split(/(\s+)/)) {
                if ("" === JJ) continue;
                if (/^\s+$/.test(JJ)) {
                  ZJ.push({
                    kind: "space",
                    text: JJ
                  });
                  continue
                }
                if (!IJ.test(JJ)) {
                  ZJ.push({
                    kind: "word",
                    text: JJ,
                    delayMs: 0
                  });
                  continue
                }
                let eJ = !0;
                for (const sJ of null !== (cJ = JJ.match(wJ)) && void 0 !== cJ ? cJ : []) {
                  var cJ;
                  const JJ = ZJ.at(-1);
                  eJ || "word" !== (null === JJ || void 0 === JJ ? void 0 : JJ.kind) || IJ.test(sJ) || /[\p{L}\p{N}]/u.test(sJ) ? (eJ || ZJ.push({
                    kind: "space",
                    text: "\u200b"
                  }), ZJ.push({
                    kind: "word",
                    text: sJ,
                    delayMs: 0
                  }), eJ = !1) : JJ.text += sJ
                }
              } else ZJ.push({
                kind: "icon",
                text: eJ.icon,
                delayMs: 0
              });
          return ZJ
        }(JJ),
        LJ = [];
      let aJ = [];
      for (const eJ of jJ) "space" !== eJ.kind && (aJ.push(eJ), tJ.test(eJ.text) && (LJ.push(aJ), aJ = []));
      LJ.push(aJ);
      const vJ = [];
      let zJ = 0;
      for (const eJ of LJ) {
        var QJ, VJ;
        const JJ = null !== (QJ = null === (VJ = eJ.at(-1)) || void 0 === VJ ? void 0 : VJ.text) && void 0 !== QJ ? QJ : "",
          ZJ = gJ.test(JJ),
          cJ = pJ.test(JJ),
          sJ = eJ.map((JJ => "word" === JJ.kind ? bJ(JJ.text) : 1)),
          jJ = sJ.findLastIndex((JJ => JJ > 0));
        for (const [gJ, pJ] of eJ.entries()) {
          const JJ = "word" === pJ.kind,
            eJ = sJ[gJ];
          pJ.delayMs = zJ;
          for (let sJ = 0; RJ && sJ < eJ; sJ++) {
            const {
              intonation: nJ
            } = RJ;
            let WJ = jJ > 0 ? -nJ.declineSemitones * (gJ / jJ) : 0;
            WJ += AJ(`${EJ(pJ.text)}|${sJ}`) * nJ.variationSemitones;
            const tJ = Math.min(1, nJ.variationSemitones);
            let qJ = RJ.glideSemitones,
              IJ = 1;
            cJ && (WJ += nJ.exclaimLiftSemitones, IJ *= PJ), ZJ && gJ === jJ && (WJ += nJ.questionRiseSemitones * (eJ > 1 ? .5 + .5 * sJ / (eJ - 1) : 1), sJ === eJ - 1 && (qJ = Math.abs(qJ) + nJ.questionRiseSemitones / 2)), JJ && HJ(pJ.text) && (WJ += FJ * tJ, IJ *= xJ), eJ > 1 && 0 === sJ && (WJ += hJ * tJ, IJ *= iJ), vJ.push({
              atMs: zJ + sJ * CJ,
              semitones: WJ,
              glideSemitones: qJ,
              durationMs: sJ < eJ - 1 ? Math.min(RJ.durationMs, CJ * SJ) : RJ.durationMs,
              level: IJ
            })
          }
          zJ += eJ * CJ + (tJ.test(pJ.text) ? WJ : qJ.test(pJ.text) ? nJ : 0)
        }
      }
      return {
        pieces: jJ.map((JJ => "space" === JJ.kind ? JJ : "icon" === JJ.kind ? {
          kind: "icon",
          icon: JJ.text,
          delayMs: JJ.delayMs
        } : {
          kind: "word",
          text: JJ.text,
          delayMs: JJ.delayMs
        })),
        blips: vJ
      }
    }
    var vJ = cJ(1201),
      zJ = cJ(1278),
      QJ = cJ(2092);

    function VJ(JJ) {
      if ("string" === typeof JJ) return JJ;
      const ZJ = zJ.d.get().getCurrentLanguageCode();
      return (0, vJ.q)(ZJ, JJ.translationKey, (0, vJ.p)(JJ.params, QJ.d.shown))
    }

    function GJ(JJ) {
      const ZJ = void 0 === JJ.voice ? null : (0, eJ.o)(JJ.voice),
        cJ = ZJ && (0, eJ.k)(ZJ);
      return {
        plan: aJ(VJ(JJ.line), cJ),
        synth: cJ
      }
    }

    function kJ(JJ) {
      const ZJ = [];
      let cJ = [];
      for (const [sJ, nJ] of JJ.entries()) {
        var eJ;
        "space" === nJ.kind && (" " !== nJ.text || "icon" !== (null === (eJ = JJ[sJ + 1]) || void 0 === eJ ? void 0 : eJ.kind)) ? (cJ.length > 0 && ZJ.push(cJ), ZJ.push([nJ]), cJ = []) : cJ.push(nJ)
      }
      return cJ.length > 0 && ZJ.push(cJ), ZJ
    }
  },
  40017: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ) {
      const eJ = new Set,
        sJ = new ResizeObserver(cJ),
        nJ = () => {
          const ZJ = new Set(document.querySelectorAll(JJ));
          let nJ = !1;
          for (const JJ of eJ) ZJ.has(JJ) || (sJ.unobserve(JJ), eJ.delete(JJ), nJ = !0);
          for (const JJ of ZJ) eJ.has(JJ) || (sJ.observe(JJ), WJ.observe(JJ, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), eJ.add(JJ));
          nJ && cJ()
        },
        WJ = new MutationObserver((ZJ => {
          ZJ.some((JJ => "attributes" === JJ.type)) && cJ(), ZJ.some((ZJ => function(JJ, ZJ, cJ) {
            if ("childList" !== JJ.type) return !1;
            for (const eJ of JJ.addedNodes)
              if (eJ instanceof Element && (eJ.matches(ZJ) || eJ.querySelector(ZJ))) return !0;
            for (const eJ of JJ.removedNodes)
              if (eJ instanceof Element)
                for (const JJ of cJ)
                  if (eJ.contains(JJ)) return !0;
            return !1
          }(ZJ, JJ, eJ))) && nJ()
        }));
      WJ.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const PJ of ZJ) sJ.observe(PJ);
      return window.addEventListener("resize", cJ), nJ(), cJ(), () => {
        sJ.disconnect(), WJ.disconnect(), window.removeEventListener("resize", cJ)
      }
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
  },
  10185: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      f: () => xJ
    });
    var eJ = cJ(16),
      sJ = cJ(1385),
      nJ = cJ(80);
    const WJ = {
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

    function PJ() {
      return (0, nJ.isMobile)() && "function" === typeof navigator.vibrate
    }
    const xJ = new class {
      constructor(JJ) {
        this.deps = JJ, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(JJ, ZJ) {
        var cJ;
        if (!this.deps.enabled()) return;
        const eJ = WJ[JJ],
          sJ = null !== ZJ && void 0 !== ZJ ? ZJ : eJ.pattern;
        if (null === sJ) return void console.warn("No vibration pattern for", JJ);
        const nJ = this.deps.now();
        nJ - this.lastAnyAt < 40 && eJ.priority < this.playingPriority || nJ - (null !== (cJ = this.lastAt.get(JJ)) && void 0 !== cJ ? cJ : -1 / 0) < eJ.minGapMs || nJ < this.playingUntil && eJ.priority < this.playingPriority || (this.lastAt.set(JJ, nJ), this.lastAnyAt = nJ, this.playingUntil = nJ + sJ.reduce(((JJ, ZJ) => JJ + ZJ), 0), this.playingPriority = eJ.priority, this.deps.vibrate(sJ))
      }
    }({
      vibrate: JJ => {
        navigator.vibrate([...JJ])
      },
      now: () => performance.now(),
      enabled: () => PJ() && eJ.d.get("isTouchScreen") && eJ.d.get("clientEscMenuOptions").vibration && !(0, sJ.d)()
    })
  },
  5719: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      e: () => eJ,
      g: () => nJ,
      k: () => xJ,
      o: () => WJ
    });
    const eJ = ["sine", "triangle", "square", "sawtooth"],
      sJ = 55,
      nJ = {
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

    function WJ(JJ) {
      return "string" !== typeof JJ ? JJ : Object.hasOwn(nJ, JJ) ? nJ[JJ] : null
    }

    function PJ(JJ, ZJ, cJ) {
      return Math.min(cJ, Math.max(ZJ, JJ))
    }

    function xJ(JJ) {
      const ZJ = PJ(JJ.durationMs, 10, 500),
        cJ = PJ(JJ.attackMs, 0, ZJ),
        {
          intonation: sJ
        } = JJ;
      return {
        waveform: eJ.includes(JJ.waveform) ? JJ.waveform : "sine",
        pitchHz: PJ(JJ.pitchHz, 20, 4e3),
        glideSemitones: PJ(JJ.glideSemitones, -24, 24),
        durationMs: ZJ,
        attackMs: cJ,
        releaseMs: PJ(JJ.releaseMs, 0, ZJ - cJ),
        lowpassHz: null === JJ.lowpassHz ? null : PJ(JJ.lowpassHz, 20, 2e4),
        volume: PJ(JJ.volume, 0, 2),
        intonation: {
          variationSemitones: PJ(sJ.variationSemitones, 0, 6),
          declineSemitones: PJ(sJ.declineSemitones, 0, 12),
          questionRiseSemitones: PJ(sJ.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: PJ(sJ.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: PJ(JJ.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);