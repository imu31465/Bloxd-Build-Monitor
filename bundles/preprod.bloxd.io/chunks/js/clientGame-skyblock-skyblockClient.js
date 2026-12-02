export const id = 32;
export const ids = [32];
export const modules = {
  6279: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => wV,
      g: () => nV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(70),
      IV = PV(1338),
      SV = PV(6285),
      gV = PV(2271),
      jV = PV(3727),
      ZV = PV(6290),
      cV = PV(1452);
    const bV = new WeakMap;
    let kV = 0;

    function LV(VV) {
      let XV = bV.get(VV);
      return void 0 === XV && (XV = kV++, bV.set(VV, XV)), XV
    }

    function TV(VV) {
      let {
        piece: XV
      } = VV;
      return "space" === XV.kind ? (0, cV.jsx)(cV.Fragment, {
        children: XV.text
      }) : (0, cV.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${XV.delayMs}ms`
        },
        children: (0, cV.jsx)(SV.e, {
          text: "icon" === XV.kind ? `[[${XV.icon}]]` : XV.text
        })
      })
    }

    function wV(VV) {
      let {
        display: XV
      } = VV;
      const {
        selectedLanguage: PV
      } = (0, IV.F)(), tV = (0, fV.useMemo)((() => (0, ZV.e)((0, ZV.f)(XV).plan.pieces)), [XV, PV.code]);
      return (0, cV.jsxs)("div", {
        className: pV()("Dialogue", {
          DialogueAnimateIn: !1 !== XV.animateIn
        }),
        children: [XV.speakerName && (0, cV.jsx)(gV.b, {
          text: XV.speakerName,
          className: "DialogueSpeaker"
        }), (0, cV.jsx)("p", {
          className: "DialogueLine",
          children: tV.map(((VV, XV) => 1 === VV.length && "space" === VV[0].kind ? VV[0].text : (0, cV.jsx)("span", {
            className: "DialogueGlue",
            children: VV.map(((VV, XV) => (0, cV.jsx)(TV, {
              piece: VV
            }, XV)))
          }, XV)))
        })]
      })
    }
    const nV = (0, fV.memo)((function() {
      const VV = (0, jV.k)("dialogue");
      return (0, cV.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: VV && (0, cV.jsx)(wV, {
          display: VV
        }, LV(VV))
      })
    }))
  },
  6285: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV
    });
    var tV = PV(70),
      pV = PV(396),
      fV = PV(2288),
      IV = PV(1452);

    function SV(VV) {
      let {
        text: XV
      } = VV;
      const PV = [];
      let SV = "";
      return (0, pV.cc)(XV).forEach(((VV, XV) => {
        if ("string" === typeof VV || !(0, fV.i)(VV.icon)) return void(SV += "string" === typeof VV ? VV : VV.icon);
        const pV = Math.max(0, SV.trimEnd().search(/\S{1,12}$/));
        PV.push((0, IV.jsxs)(tV.Fragment, {
          children: [SV.slice(0, pV), (0, IV.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [SV.slice(pV), (0, IV.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": VV.icon,
              children: (0, IV.jsx)(fV.e, {
                itemName: VV.icon,
                amount: 0
              })
            })]
          })]
        }, XV)), SV = ""
      })), PV.push(SV), (0, IV.jsx)(IV.Fragment, {
        children: PV
      })
    }
  },
  36429: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(5852),
      pV = PV(5858);

    function fV(VV) {
      let {
        children: XV,
        showing: PV,
        globallyUniqueKey: fV,
        alwaysMountChildren: IV = !1,
        doGameplayStartStopOnShow: SV = !0,
        keepsMovement: gV = !1
      } = VV;
      return (0, pV.b)(!0, PV, fV, gV), (0, tV.c)(SV, PV), PV || IV ? XV : null
    }
  },
  6290: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => zV,
      f: () => iV
    });
    var tV = PV(6297),
      pV = PV(396);
    const fV = 120,
      IV = 260,
      SV = 1.15,
      gV = 1.2,
      jV = 2,
      ZV = 1.08,
      cV = .8,
      bV = .95,
      kV = 8,
      LV = "[\"')\\]\u300d\u300f\uff09]*",
      TV = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${LV}$`),
      wV = new RegExp(`[?\uff1f]${LV}$`),
      nV = new RegExp(`[!\uff01]${LV}$`),
      eV = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      sV = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      YV = new RegExp(`[${sV}]`),
      UV = new RegExp(`[${sV}]|[^${sV}]+`, "g"),
      CV = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function lV(VV) {
      let XV = 2166136261;
      for (let PV = 0; PV < VV.length; PV++) XV ^= VV.charCodeAt(PV), XV = Math.imul(XV, 16777619);
      return (XV >>> 0) / 4294967295 * 2 - 1
    }

    function EV(VV) {
      var XV;
      if (YV.test(VV)) return 1;
      const PV = VV.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        tV = PV.replace(/[^0-9]/g, "");
      if (tV.length > 0 && !/\p{L}/u.test(PV)) return Math.min(tV.length, 4);
      const pV = null !== (XV = PV.match(CV)) && void 0 !== XV ? XV : [];
      if (0 === pV.length) {
        var fV, IV;
        const VV = null !== (fV = null === (IV = PV.match(/\p{L}/gu)) || void 0 === IV ? void 0 : IV.length) && void 0 !== fV ? fV : 0;
        return 0 === VV ? 0 : Math.min(Math.max(1, Math.round(VV / 2.5)), kV)
      }
      const SV = PV.replace(/[^\p{L}]/gu, ""),
        gV = pV.length > 1 && "e" === pV.at(-1) && SV.endsWith("e") && !SV.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(VV.replace(/[^\p{L}]/gu, ""));
      return Math.min(pV.length - (gV ? 1 : 0), kV)
    }

    function OV(VV) {
      return VV.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function FV(VV) {
      const XV = VV.replace(/[^\p{L}]/gu, "");
      return XV.length >= 2 && XV === XV.toUpperCase() && XV !== XV.toLowerCase()
    }

    function KV(VV, XV) {
      var PV;
      const kV = XV && (0, tV.n)(XV),
        LV = null !== (PV = null === kV || void 0 === kV ? void 0 : kV.syllableMs) && void 0 !== PV ? PV : tV.c,
        sV = function(VV) {
          const XV = [];
          for (const tV of (0, pV.cc)(VV))
            if ("string" === typeof tV)
              for (const VV of tV.split(/(\s+)/)) {
                if ("" === VV) continue;
                if (/^\s+$/.test(VV)) {
                  XV.push({
                    kind: "space",
                    text: VV
                  });
                  continue
                }
                if (!YV.test(VV)) {
                  XV.push({
                    kind: "word",
                    text: VV,
                    delayMs: 0
                  });
                  continue
                }
                let tV = !0;
                for (const pV of null !== (PV = VV.match(UV)) && void 0 !== PV ? PV : []) {
                  var PV;
                  const VV = XV.at(-1);
                  tV || "word" !== (null === VV || void 0 === VV ? void 0 : VV.kind) || YV.test(pV) || /[\p{L}\p{N}]/u.test(pV) ? (tV || XV.push({
                    kind: "space",
                    text: "\u200b"
                  }), XV.push({
                    kind: "word",
                    text: pV,
                    delayMs: 0
                  }), tV = !1) : VV.text += pV
                }
              } else XV.push({
                kind: "icon",
                text: tV.icon,
                delayMs: 0
              });
          return XV
        }(VV),
        CV = [];
      let KV = [];
      for (const tV of sV) "space" !== tV.kind && (KV.push(tV), TV.test(tV.text) && (CV.push(KV), KV = []));
      CV.push(KV);
      const rV = [];
      let WV = 0;
      for (const tV of CV) {
        var dV, aV;
        const VV = null !== (dV = null === (aV = tV.at(-1)) || void 0 === aV ? void 0 : aV.text) && void 0 !== dV ? dV : "",
          XV = wV.test(VV),
          PV = nV.test(VV),
          pV = tV.map((VV => "word" === VV.kind ? EV(VV.text) : 1)),
          sV = pV.findLastIndex((VV => VV > 0));
        for (const [wV, nV] of tV.entries()) {
          const VV = "word" === nV.kind,
            tV = pV[wV];
          nV.delayMs = WV;
          for (let pV = 0; kV && pV < tV; pV++) {
            const {
              intonation: fV
            } = kV;
            let IV = sV > 0 ? -fV.declineSemitones * (wV / sV) : 0;
            IV += lV(`${OV(nV.text)}|${pV}`) * fV.variationSemitones;
            const TV = Math.min(1, fV.variationSemitones);
            let eV = kV.glideSemitones,
              YV = 1;
            PV && (IV += fV.exclaimLiftSemitones, YV *= SV), XV && wV === sV && (IV += fV.questionRiseSemitones * (tV > 1 ? .5 + .5 * pV / (tV - 1) : 1), pV === tV - 1 && (eV = Math.abs(eV) + fV.questionRiseSemitones / 2)), VV && FV(nV.text) && (IV += jV * TV, YV *= gV), tV > 1 && 0 === pV && (IV += cV * TV, YV *= ZV), rV.push({
              atMs: WV + pV * LV,
              semitones: IV,
              glideSemitones: eV,
              durationMs: pV < tV - 1 ? Math.min(kV.durationMs, LV * bV) : kV.durationMs,
              level: YV
            })
          }
          WV += tV * LV + (TV.test(nV.text) ? IV : eV.test(nV.text) ? fV : 0)
        }
      }
      return {
        pieces: sV.map((VV => "space" === VV.kind ? VV : "icon" === VV.kind ? {
          kind: "icon",
          icon: VV.text,
          delayMs: VV.delayMs
        } : {
          kind: "word",
          text: VV.text,
          delayMs: VV.delayMs
        })),
        blips: rV
      }
    }
    var rV = PV(1338),
      WV = PV(1406),
      dV = PV(2305);

    function aV(VV) {
      if ("string" === typeof VV) return VV;
      const XV = WV.h.get().getCurrentLanguageCode();
      return (0, rV.w)(XV, VV.translationKey, (0, rV.v)(VV.params, dV.d.shown))
    }

    function iV(VV) {
      const XV = void 0 === VV.voice ? null : (0, tV.q)(VV.voice),
        PV = XV && (0, tV.n)(XV);
      return {
        plan: KV(aV(VV.line), PV),
        synth: PV
      }
    }

    function zV(VV) {
      const XV = [];
      let PV = [];
      for (const [pV, fV] of VV.entries()) {
        var tV;
        "space" === fV.kind && (" " !== fV.text || "icon" !== (null === (tV = VV[pV + 1]) || void 0 === tV ? void 0 : tV.kind)) ? (PV.length > 0 && XV.push(PV), XV.push([fV]), PV = []) : PV.push(fV)
      }
      return PV.length > 0 && XV.push(PV), XV
    }
  },
  41459: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      const tV = new Set,
        pV = new ResizeObserver(PV),
        fV = () => {
          const XV = new Set(document.querySelectorAll(VV));
          let fV = !1;
          for (const VV of tV) XV.has(VV) || (pV.unobserve(VV), tV.delete(VV), fV = !0);
          for (const VV of XV) tV.has(VV) || (pV.observe(VV), IV.observe(VV, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), tV.add(VV));
          fV && PV()
        },
        IV = new MutationObserver((XV => {
          XV.some((VV => "attributes" === VV.type)) && PV(), XV.some((XV => function(VV, XV, PV) {
            if ("childList" !== VV.type) return !1;
            for (const tV of VV.addedNodes)
              if (tV instanceof Element && (tV.matches(XV) || tV.querySelector(XV))) return !0;
            for (const tV of VV.removedNodes)
              if (tV instanceof Element)
                for (const VV of PV)
                  if (tV.contains(VV)) return !0;
            return !1
          }(XV, VV, tV))) && fV()
        }));
      IV.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const SV of XV) pV.observe(SV);
      return window.addEventListener("resize", PV), fV(), PV(), () => {
        pV.disconnect(), IV.disconnect(), window.removeEventListener("resize", PV)
      }
    }
    PV.d(XV, {
      e: () => tV
    })
  },
  10632: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      g: () => gV
    });
    var tV = PV(24),
      pV = PV(1559),
      fV = PV(112);
    const IV = {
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

    function SV() {
      return (0, fV.isMobile)() && "function" === typeof navigator.vibrate
    }
    const gV = new class {
      constructor(VV) {
        this.deps = VV, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(VV, XV) {
        var PV;
        if (!this.deps.enabled()) return;
        const tV = IV[VV],
          pV = null !== XV && void 0 !== XV ? XV : tV.pattern;
        if (null === pV) return void console.warn("No vibration pattern for", VV);
        const fV = this.deps.now();
        fV - this.lastAnyAt < 40 && tV.priority < this.playingPriority || fV - (null !== (PV = this.lastAt.get(VV)) && void 0 !== PV ? PV : -1 / 0) < tV.minGapMs || fV < this.playingUntil && tV.priority < this.playingPriority || (this.lastAt.set(VV, fV), this.lastAnyAt = fV, this.playingUntil = fV + pV.reduce(((VV, XV) => VV + XV), 0), this.playingPriority = tV.priority, this.deps.vibrate(pV))
      }
    }({
      vibrate: VV => {
        navigator.vibrate([...VV])
      },
      now: () => performance.now(),
      enabled: () => SV() && tV.b.get("isTouchScreen") && tV.b.get("clientEscMenuOptions").vibration && !(0, pV.f)()
    })
  },
  6297: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      g: () => tV,
      k: () => fV,
      n: () => gV,
      q: () => IV
    });
    const tV = ["sine", "triangle", "square", "sawtooth"],
      pV = 55,
      fV = {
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

    function IV(VV) {
      return "string" !== typeof VV ? VV : Object.hasOwn(fV, VV) ? fV[VV] : null
    }

    function SV(VV, XV, PV) {
      return Math.min(PV, Math.max(XV, VV))
    }

    function gV(VV) {
      const XV = SV(VV.durationMs, 10, 500),
        PV = SV(VV.attackMs, 0, XV),
        {
          intonation: pV
        } = VV;
      return {
        waveform: tV.includes(VV.waveform) ? VV.waveform : "sine",
        pitchHz: SV(VV.pitchHz, 20, 4e3),
        glideSemitones: SV(VV.glideSemitones, -24, 24),
        durationMs: XV,
        attackMs: PV,
        releaseMs: SV(VV.releaseMs, 0, XV - PV),
        lowpassHz: null === VV.lowpassHz ? null : SV(VV.lowpassHz, 20, 2e4),
        volume: SV(VV.volume, 0, 2),
        intonation: {
          variationSemitones: SV(pV.variationSemitones, 0, 6),
          declineSemitones: SV(pV.declineSemitones, 0, 12),
          questionRiseSemitones: SV(pV.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: SV(pV.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: SV(VV.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);