export const id = 32;
export const ids = [32];
export const modules = {
  6104: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => ZF,
      f: () => yF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(51),
      WF = pF(1314),
      tF = pF(6110),
      KF = pF(2200),
      zF = pF(3549),
      CF = pF(6115),
      qF = pF(1429);
    const gF = new WeakMap;
    let iF = 0;

    function lF(FF) {
      let jF = gF.get(FF);
      return void 0 === jF && (jF = iF++, gF.set(FF, jF)), jF
    }

    function sF(FF) {
      let {
        piece: jF
      } = FF;
      return "space" === jF.kind ? (0, qF.jsx)(qF.Fragment, {
        children: jF.text
      }) : (0, qF.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${jF.delayMs}ms`
        },
        children: (0, qF.jsx)(tF.e, {
          text: "icon" === jF.kind ? `[[${jF.icon}]]` : jF.text
        })
      })
    }

    function ZF(FF) {
      let {
        display: jF
      } = FF;
      const {
        selectedLanguage: pF
      } = (0, WF.C)(), HF = (0, vF.useMemo)((() => (0, CF.e)((0, CF.h)(jF).plan.pieces)), [jF, pF.code]);
      return (0, qF.jsxs)("div", {
        className: oF()("Dialogue", {
          DialogueAnimateIn: !1 !== jF.animateIn
        }),
        children: [jF.speakerName && (0, qF.jsx)(KF.d, {
          text: jF.speakerName,
          className: "DialogueSpeaker"
        }), (0, qF.jsx)("p", {
          className: "DialogueLine",
          children: HF.map(((FF, jF) => 1 === FF.length && "space" === FF[0].kind ? FF[0].text : (0, qF.jsx)("span", {
            className: "DialogueGlue",
            children: FF.map(((FF, jF) => (0, qF.jsx)(sF, {
              piece: FF
            }, jF)))
          }, jF)))
        })]
      })
    }
    const yF = (0, vF.memo)((function() {
      const FF = (0, zF.h)("dialogue");
      return (0, qF.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: FF && (0, qF.jsx)(ZF, {
          display: FF
        }, lF(FF))
      })
    }))
  },
  6110: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF
    });
    var HF = pF(51),
      oF = pF(344),
      vF = pF(2211),
      WF = pF(1429);

    function tF(FF) {
      let {
        text: jF
      } = FF;
      const pF = [];
      let tF = "";
      return (0, oF.ec)(jF).forEach(((FF, jF) => {
        if ("string" === typeof FF || !(0, vF.e)(FF.icon)) return void(tF += "string" === typeof FF ? FF : FF.icon);
        const oF = Math.max(0, tF.trimEnd().search(/\S{1,12}$/));
        pF.push((0, WF.jsxs)(HF.Fragment, {
          children: [tF.slice(0, oF), (0, WF.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [tF.slice(oF), (0, WF.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": FF.icon,
              children: (0, WF.jsx)(vF.c, {
                itemName: FF.icon,
                amount: 0
              })
            })]
          })]
        }, jF)), tF = ""
      })), pF.push(tF), (0, WF.jsx)(WF.Fragment, {
        children: pF
      })
    }
  },
  36028: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(5696),
      oF = pF(5701);

    function vF(FF) {
      let {
        children: jF,
        showing: pF,
        globallyUniqueKey: vF,
        alwaysMountChildren: WF = !1,
        doGameplayStartStopOnShow: tF = !0,
        keepsMovement: KF = !1
      } = FF;
      return (0, oF.b)(!0, pF, vF, KF), (0, HF.d)(tF, pF), pF || WF ? jF : null
    }
  },
  6045: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(51);
    const oF = {
        open: 0,
        interrupting: 0
      },
      vF = new Set;

    function WF() {
      for (const FF of vF) FF()
    }

    function tF(FF) {
      let {
        interrupts: jF = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      (0, HF.useLayoutEffect)((() => {
        if (!FF) return;
        const pF = jF ? "interrupting" : "open";
        return oF[pF]++, WF(), () => {
          oF[pF]--, WF()
        }
      }), [FF, jF])
    }
  },
  6115: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => fF,
      h: () => xF
    });
    var HF = pF(6121),
      oF = pF(344);
    const vF = 120,
      WF = 260,
      tF = 1.15,
      KF = 1.2,
      zF = 2,
      CF = 1.08,
      qF = .8,
      gF = .95,
      iF = 8,
      lF = "[\"')\\]\u300d\u300f\uff09]*",
      sF = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${lF}$`),
      ZF = new RegExp(`[?\uff1f]${lF}$`),
      yF = new RegExp(`[!\uff01]${lF}$`),
      JF = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      RF = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      DF = new RegExp(`[${RF}]`),
      hF = new RegExp(`[${RF}]|[^${RF}]+`, "g"),
      bF = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function OF(FF) {
      let jF = 2166136261;
      for (let pF = 0; pF < FF.length; pF++) jF ^= FF.charCodeAt(pF), jF = Math.imul(jF, 16777619);
      return (jF >>> 0) / 4294967295 * 2 - 1
    }

    function YF(FF) {
      var jF;
      if (DF.test(FF)) return 1;
      const pF = FF.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        HF = pF.replace(/[^0-9]/g, "");
      if (HF.length > 0 && !/\p{L}/u.test(pF)) return Math.min(HF.length, 4);
      const oF = null !== (jF = pF.match(bF)) && void 0 !== jF ? jF : [];
      if (0 === oF.length) {
        var vF, WF;
        const FF = null !== (vF = null === (WF = pF.match(/\p{L}/gu)) || void 0 === WF ? void 0 : WF.length) && void 0 !== vF ? vF : 0;
        return 0 === FF ? 0 : Math.min(Math.max(1, Math.round(FF / 2.5)), iF)
      }
      const tF = pF.replace(/[^\p{L}]/gu, ""),
        KF = oF.length > 1 && "e" === oF.at(-1) && tF.endsWith("e") && !tF.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(FF.replace(/[^\p{L}]/gu, ""));
      return Math.min(oF.length - (KF ? 1 : 0), iF)
    }

    function XF(FF) {
      return FF.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function QF(FF) {
      const jF = FF.replace(/[^\p{L}]/gu, "");
      return jF.length >= 2 && jF === jF.toUpperCase() && jF !== jF.toLowerCase()
    }

    function mF(FF, jF) {
      var pF;
      const iF = jF && (0, HF.l)(jF),
        lF = null !== (pF = null === iF || void 0 === iF ? void 0 : iF.syllableMs) && void 0 !== pF ? pF : HF.d,
        RF = function(FF) {
          const jF = [];
          for (const HF of (0, oF.ec)(FF))
            if ("string" === typeof HF)
              for (const FF of HF.split(/(\s+)/)) {
                if ("" === FF) continue;
                if (/^\s+$/.test(FF)) {
                  jF.push({
                    kind: "space",
                    text: FF
                  });
                  continue
                }
                if (!DF.test(FF)) {
                  jF.push({
                    kind: "word",
                    text: FF,
                    delayMs: 0
                  });
                  continue
                }
                let HF = !0;
                for (const oF of null !== (pF = FF.match(hF)) && void 0 !== pF ? pF : []) {
                  var pF;
                  const FF = jF.at(-1);
                  HF || "word" !== (null === FF || void 0 === FF ? void 0 : FF.kind) || DF.test(oF) || /[\p{L}\p{N}]/u.test(oF) ? (HF || jF.push({
                    kind: "space",
                    text: "\u200b"
                  }), jF.push({
                    kind: "word",
                    text: oF,
                    delayMs: 0
                  }), HF = !1) : FF.text += oF
                }
              } else jF.push({
                kind: "icon",
                text: HF.icon,
                delayMs: 0
              });
          return jF
        }(FF),
        bF = [];
      let mF = [];
      for (const HF of RF) "space" !== HF.kind && (mF.push(HF), sF.test(HF.text) && (bF.push(mF), mF = []));
      bF.push(mF);
      const IF = [];
      let MF = 0;
      for (const HF of bF) {
        var TF, LF;
        const FF = null !== (TF = null === (LF = HF.at(-1)) || void 0 === LF ? void 0 : LF.text) && void 0 !== TF ? TF : "",
          jF = ZF.test(FF),
          pF = yF.test(FF),
          oF = HF.map((FF => "word" === FF.kind ? YF(FF.text) : 1)),
          RF = oF.findLastIndex((FF => FF > 0));
        for (const [ZF, yF] of HF.entries()) {
          const FF = "word" === yF.kind,
            HF = oF[ZF];
          yF.delayMs = MF;
          for (let oF = 0; iF && oF < HF; oF++) {
            const {
              intonation: vF
            } = iF;
            let WF = RF > 0 ? -vF.declineSemitones * (ZF / RF) : 0;
            WF += OF(`${XF(yF.text)}|${oF}`) * vF.variationSemitones;
            const sF = Math.min(1, vF.variationSemitones);
            let JF = iF.glideSemitones,
              DF = 1;
            pF && (WF += vF.exclaimLiftSemitones, DF *= tF), jF && ZF === RF && (WF += vF.questionRiseSemitones * (HF > 1 ? .5 + .5 * oF / (HF - 1) : 1), oF === HF - 1 && (JF = Math.abs(JF) + vF.questionRiseSemitones / 2)), FF && QF(yF.text) && (WF += zF * sF, DF *= KF), HF > 1 && 0 === oF && (WF += qF * sF, DF *= CF), IF.push({
              atMs: MF + oF * lF,
              semitones: WF,
              glideSemitones: JF,
              durationMs: oF < HF - 1 ? Math.min(iF.durationMs, lF * gF) : iF.durationMs,
              level: DF
            })
          }
          MF += HF * lF + (sF.test(yF.text) ? WF : JF.test(yF.text) ? vF : 0)
        }
      }
      return {
        pieces: RF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
          kind: "icon",
          icon: FF.text,
          delayMs: FF.delayMs
        } : {
          kind: "word",
          text: FF.text,
          delayMs: FF.delayMs
        })),
        blips: IF
      }
    }
    var IF = pF(1314),
      MF = pF(1389),
      TF = pF(2226);

    function LF(FF) {
      if ("string" === typeof FF) return FF;
      const jF = MF.h.get().getCurrentLanguageCode();
      return (0, IF.t)(jF, FF.translationKey, (0, IF.r)(FF.params, TF.e.shown))
    }

    function xF(FF) {
      const jF = void 0 === FF.voice ? null : (0, HF.o)(FF.voice),
        pF = jF && (0, HF.l)(jF);
      return {
        plan: mF(LF(FF.line), pF),
        synth: pF
      }
    }

    function fF(FF) {
      const jF = [];
      let pF = [];
      for (const [oF, vF] of FF.entries()) {
        var HF;
        "space" === vF.kind && (" " !== vF.text || "icon" !== (null === (HF = FF[oF + 1]) || void 0 === HF ? void 0 : HF.kind)) ? (pF.length > 0 && jF.push(pF), jF.push([vF]), pF = []) : pF.push(vF)
      }
      return pF.length > 0 && jF.push(pF), jF
    }
  },
  40844: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      const HF = new Set,
        oF = new ResizeObserver(pF),
        vF = () => {
          const jF = new Set(document.querySelectorAll(FF));
          let vF = !1;
          for (const FF of HF) jF.has(FF) || (oF.unobserve(FF), HF.delete(FF), vF = !0);
          for (const FF of jF) HF.has(FF) || (oF.observe(FF), WF.observe(FF, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), HF.add(FF));
          vF && pF()
        },
        WF = new MutationObserver((jF => {
          jF.some((FF => "attributes" === FF.type)) && pF(), jF.some((jF => function(FF, jF, pF) {
            if ("childList" !== FF.type) return !1;
            for (const HF of FF.addedNodes)
              if (HF instanceof Element && (HF.matches(jF) || HF.querySelector(jF))) return !0;
            for (const HF of FF.removedNodes)
              if (HF instanceof Element)
                for (const FF of pF)
                  if (HF.contains(FF)) return !0;
            return !1
          }(jF, FF, HF))) && vF()
        }));
      WF.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const tF of jF) oF.observe(tF);
      return window.addEventListener("resize", pF), vF(), pF(), () => {
        oF.disconnect(), WF.disconnect(), window.removeEventListener("resize", pF)
      }
    }
    pF.d(jF, {
      e: () => HF
    })
  },
  10432: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      e: () => KF
    });
    var HF = pF(20),
      oF = pF(1518),
      vF = pF(84);
    const WF = {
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

    function tF() {
      return (0, vF.isMobile)() && "function" === typeof navigator.vibrate
    }
    const KF = new class {
      constructor(FF) {
        this.deps = FF, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(FF, jF) {
        var pF;
        if (!this.deps.enabled()) return;
        const HF = WF[FF],
          oF = null !== jF && void 0 !== jF ? jF : HF.pattern;
        if (null === oF) return void console.warn("No vibration pattern for", FF);
        const vF = this.deps.now();
        vF - this.lastAnyAt < 40 && HF.priority < this.playingPriority || vF - (null !== (pF = this.lastAt.get(FF)) && void 0 !== pF ? pF : -1 / 0) < HF.minGapMs || vF < this.playingUntil && HF.priority < this.playingPriority || (this.lastAt.set(FF, vF), this.lastAnyAt = vF, this.playingUntil = vF + oF.reduce(((FF, jF) => FF + jF), 0), this.playingPriority = HF.priority, this.deps.vibrate(oF))
      }
    }({
      vibrate: FF => {
        navigator.vibrate([...FF])
      },
      now: () => performance.now(),
      enabled: () => tF() && HF.e.get("isTouchScreen") && HF.e.get("clientEscMenuOptions").vibration && !(0, oF.d)()
    })
  },
  6121: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      h: () => HF,
      i: () => vF,
      l: () => KF,
      o: () => WF
    });
    const HF = ["sine", "triangle", "square", "sawtooth"],
      oF = 55,
      vF = {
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

    function WF(FF) {
      return "string" !== typeof FF ? FF : Object.hasOwn(vF, FF) ? vF[FF] : null
    }

    function tF(FF, jF, pF) {
      return Math.min(pF, Math.max(jF, FF))
    }

    function KF(FF) {
      const jF = tF(FF.durationMs, 10, 500),
        pF = tF(FF.attackMs, 0, jF),
        {
          intonation: oF
        } = FF;
      return {
        waveform: HF.includes(FF.waveform) ? FF.waveform : "sine",
        pitchHz: tF(FF.pitchHz, 20, 4e3),
        glideSemitones: tF(FF.glideSemitones, -24, 24),
        durationMs: jF,
        attackMs: pF,
        releaseMs: tF(FF.releaseMs, 0, jF - pF),
        lowpassHz: null === FF.lowpassHz ? null : tF(FF.lowpassHz, 20, 2e4),
        volume: tF(FF.volume, 0, 2),
        intonation: {
          variationSemitones: tF(oF.variationSemitones, 0, 6),
          declineSemitones: tF(oF.declineSemitones, 0, 12),
          questionRiseSemitones: tF(oF.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: tF(oF.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: tF(FF.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);