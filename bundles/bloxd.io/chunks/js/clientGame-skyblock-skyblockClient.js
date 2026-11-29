export const id = 31;
export const ids = [31];
export const modules = {
  5571: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => eX,
      f: () => bX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(58),
      AX = CX(1275),
      oX = CX(5573),
      iX = CX(2113),
      LX = CX(3460),
      cX = CX(5577),
      dX = CX(1373);
    const hX = new WeakMap;
    let PX = 0;

    function GX(XX) {
      let RX = hX.get(XX);
      return void 0 === RX && (RX = PX++, hX.set(XX, RX)), RX
    }

    function NX(XX) {
      let {
        piece: RX
      } = XX;
      return "space" === RX.kind ? (0, dX.jsx)(dX.Fragment, {
        children: RX.text
      }) : (0, dX.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${RX.delayMs}ms`
        },
        children: (0, dX.jsx)(oX.c, {
          text: "icon" === RX.kind ? `[[${RX.icon}]]` : RX.text
        })
      })
    }

    function eX(XX) {
      let {
        display: RX
      } = XX;
      const {
        selectedLanguage: CX
      } = (0, AX.E)(), fX = (0, nX.useMemo)((() => (0, cX.c)((0, cX.g)(RX).plan.pieces)), [RX, CX.code]);
      return (0, dX.jsxs)("div", {
        className: aX()("Dialogue", {
          DialogueAnimateIn: !1 !== RX.animateIn
        }),
        children: [RX.speakerName && (0, dX.jsx)(iX.e, {
          text: RX.speakerName,
          className: "DialogueSpeaker"
        }), (0, dX.jsx)("p", {
          className: "DialogueLine",
          children: fX.map(((XX, RX) => 1 === XX.length && "space" === XX[0].kind ? XX[0].text : (0, dX.jsx)("span", {
            className: "DialogueGlue",
            children: XX.map(((XX, RX) => (0, dX.jsx)(NX, {
              piece: XX
            }, RX)))
          }, RX)))
        })]
      })
    }
    const bX = (0, nX.memo)((function() {
      const XX = (0, LX.k)("dialogue");
      return (0, dX.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: XX && (0, dX.jsx)(eX, {
          display: XX
        }, GX(XX))
      })
    }))
  },
  5573: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX
    });
    var fX = CX(58),
      aX = CX(381),
      nX = CX(2124),
      AX = CX(1373);

    function oX(XX) {
      let {
        text: RX
      } = XX;
      const CX = [];
      let oX = "";
      return (0, aX.pc)(RX).forEach(((XX, RX) => {
        if ("string" === typeof XX || !(0, nX.c)(XX.icon)) return void(oX += "string" === typeof XX ? XX : XX.icon);
        const aX = Math.max(0, oX.trimEnd().search(/\S{1,12}$/));
        CX.push((0, AX.jsxs)(fX.Fragment, {
          children: [oX.slice(0, aX), (0, AX.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [oX.slice(aX), (0, AX.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": XX.icon,
              children: (0, AX.jsx)(nX.b, {
                itemName: XX.icon,
                amount: 0
              })
            })]
          })]
        }, RX)), oX = ""
      })), CX.push(oX), (0, AX.jsx)(AX.Fragment, {
        children: CX
      })
    }
  },
  5577: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => xX,
      g: () => FX
    });
    var fX = CX(5581),
      aX = CX(381);
    const nX = 120,
      AX = 260,
      oX = 1.15,
      iX = 1.2,
      LX = 2,
      cX = 1.08,
      dX = .8,
      hX = .95,
      PX = 8,
      GX = "[\"')\\]\u300d\u300f\uff09]*",
      NX = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${GX}$`),
      eX = new RegExp(`[?\uff1f]${GX}$`),
      bX = new RegExp(`[!\uff01]${GX}$`),
      QX = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      TX = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      uX = new RegExp(`[${TX}]`),
      jX = new RegExp(`[${TX}]|[^${TX}]+`, "g"),
      SX = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function zX(XX) {
      let RX = 2166136261;
      for (let CX = 0; CX < XX.length; CX++) RX ^= XX.charCodeAt(CX), RX = Math.imul(RX, 16777619);
      return (RX >>> 0) / 4294967295 * 2 - 1
    }

    function WX(XX) {
      var RX;
      if (uX.test(XX)) return 1;
      const CX = XX.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        fX = CX.replace(/[^0-9]/g, "");
      if (fX.length > 0 && !/\p{L}/u.test(CX)) return Math.min(fX.length, 4);
      const aX = null !== (RX = CX.match(SX)) && void 0 !== RX ? RX : [];
      if (0 === aX.length) {
        var nX, AX;
        const XX = null !== (nX = null === (AX = CX.match(/\p{L}/gu)) || void 0 === AX ? void 0 : AX.length) && void 0 !== nX ? nX : 0;
        return 0 === XX ? 0 : Math.min(Math.max(1, Math.round(XX / 2.5)), PX)
      }
      const oX = CX.replace(/[^\p{L}]/gu, ""),
        iX = aX.length > 1 && "e" === aX.at(-1) && oX.endsWith("e") && !oX.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(XX.replace(/[^\p{L}]/gu, ""));
      return Math.min(aX.length - (iX ? 1 : 0), PX)
    }

    function ZX(XX) {
      return XX.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function JX(XX) {
      const RX = XX.replace(/[^\p{L}]/gu, "");
      return RX.length >= 2 && RX === RX.toUpperCase() && RX !== RX.toLowerCase()
    }

    function pX(XX, RX) {
      var CX;
      const PX = RX && (0, fX.k)(RX),
        GX = null !== (CX = null === PX || void 0 === PX ? void 0 : PX.syllableMs) && void 0 !== CX ? CX : fX.d,
        TX = function(XX) {
          const RX = [];
          for (const fX of (0, aX.pc)(XX))
            if ("string" === typeof fX)
              for (const XX of fX.split(/(\s+)/)) {
                if ("" === XX) continue;
                if (/^\s+$/.test(XX)) {
                  RX.push({
                    kind: "space",
                    text: XX
                  });
                  continue
                }
                if (!uX.test(XX)) {
                  RX.push({
                    kind: "word",
                    text: XX,
                    delayMs: 0
                  });
                  continue
                }
                let fX = !0;
                for (const aX of null !== (CX = XX.match(jX)) && void 0 !== CX ? CX : []) {
                  var CX;
                  const XX = RX.at(-1);
                  fX || "word" !== (null === XX || void 0 === XX ? void 0 : XX.kind) || uX.test(aX) || /[\p{L}\p{N}]/u.test(aX) ? (fX || RX.push({
                    kind: "space",
                    text: "\u200b"
                  }), RX.push({
                    kind: "word",
                    text: aX,
                    delayMs: 0
                  }), fX = !1) : XX.text += aX
                }
              } else RX.push({
                kind: "icon",
                text: fX.icon,
                delayMs: 0
              });
          return RX
        }(XX),
        SX = [];
      let pX = [];
      for (const fX of TX) "space" !== fX.kind && (pX.push(fX), NX.test(fX.text) && (SX.push(pX), pX = []));
      SX.push(pX);
      const BX = [];
      let VX = 0;
      for (const fX of SX) {
        var MX, UX;
        const XX = null !== (MX = null === (UX = fX.at(-1)) || void 0 === UX ? void 0 : UX.text) && void 0 !== MX ? MX : "",
          RX = eX.test(XX),
          CX = bX.test(XX),
          aX = fX.map((XX => "word" === XX.kind ? WX(XX.text) : 1)),
          TX = aX.findLastIndex((XX => XX > 0));
        for (const [eX, bX] of fX.entries()) {
          const XX = "word" === bX.kind,
            fX = aX[eX];
          bX.delayMs = VX;
          for (let aX = 0; PX && aX < fX; aX++) {
            const {
              intonation: nX
            } = PX;
            let AX = TX > 0 ? -nX.declineSemitones * (eX / TX) : 0;
            AX += zX(`${ZX(bX.text)}|${aX}`) * nX.variationSemitones;
            const NX = Math.min(1, nX.variationSemitones);
            let QX = PX.glideSemitones,
              uX = 1;
            CX && (AX += nX.exclaimLiftSemitones, uX *= oX), RX && eX === TX && (AX += nX.questionRiseSemitones * (fX > 1 ? .5 + .5 * aX / (fX - 1) : 1), aX === fX - 1 && (QX = Math.abs(QX) + nX.questionRiseSemitones / 2)), XX && JX(bX.text) && (AX += LX * NX, uX *= iX), fX > 1 && 0 === aX && (AX += dX * NX, uX *= cX), BX.push({
              atMs: VX + aX * GX,
              semitones: AX,
              glideSemitones: QX,
              durationMs: aX < fX - 1 ? Math.min(PX.durationMs, GX * hX) : PX.durationMs,
              level: uX
            })
          }
          VX += fX * GX + (NX.test(bX.text) ? AX : QX.test(bX.text) ? nX : 0)
        }
      }
      return {
        pieces: TX.map((XX => "space" === XX.kind ? XX : "icon" === XX.kind ? {
          kind: "icon",
          icon: XX.text,
          delayMs: XX.delayMs
        } : {
          kind: "word",
          text: XX.text,
          delayMs: XX.delayMs
        })),
        blips: BX
      }
    }
    var BX = CX(1275),
      VX = CX(1335),
      MX = CX(2148);

    function UX(XX) {
      if ("string" === typeof XX) return XX;
      const RX = VX.d.get().getCurrentLanguageCode();
      return (0, BX.r)(RX, XX.translationKey, (0, BX.q)(XX.params, MX.d.shown))
    }

    function FX(XX) {
      const RX = void 0 === XX.voice ? null : (0, fX.m)(XX.voice),
        CX = RX && (0, fX.k)(RX);
      return {
        plan: pX(UX(XX.line), CX),
        synth: CX
      }
    }

    function xX(XX) {
      const RX = [];
      let CX = [];
      for (const [aX, nX] of XX.entries()) {
        var fX;
        "space" === nX.kind && (" " !== nX.text || "icon" !== (null === (fX = XX[aX + 1]) || void 0 === fX ? void 0 : fX.kind)) ? (CX.length > 0 && RX.push(CX), RX.push([nX]), CX = []) : CX.push(nX)
      }
      return CX.length > 0 && RX.push(CX), RX
    }
  },
  40047: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      const fX = new Set,
        aX = new ResizeObserver(CX),
        nX = () => {
          const RX = new Set(document.querySelectorAll(XX));
          let nX = !1;
          for (const XX of fX) RX.has(XX) || (aX.unobserve(XX), fX.delete(XX), nX = !0);
          for (const XX of RX) fX.has(XX) || (aX.observe(XX), AX.observe(XX, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), fX.add(XX));
          nX && CX()
        },
        AX = new MutationObserver((RX => {
          RX.some((XX => "attributes" === XX.type)) && CX(), RX.some((RX => function(XX, RX, CX) {
            if ("childList" !== XX.type) return !1;
            for (const fX of XX.addedNodes)
              if (fX instanceof Element && (fX.matches(RX) || fX.querySelector(RX))) return !0;
            for (const fX of XX.removedNodes)
              if (fX instanceof Element)
                for (const XX of CX)
                  if (fX.contains(XX)) return !0;
            return !1
          }(RX, XX, fX))) && nX()
        }));
      AX.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const oX of RX) aX.observe(oX);
      return window.addEventListener("resize", CX), nX(), CX(), () => {
        aX.disconnect(), AX.disconnect(), window.removeEventListener("resize", CX)
      }
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  10070: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      f: () => iX
    });
    var fX = CX(23),
      aX = CX(1459),
      nX = CX(104);
    const AX = {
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

    function oX() {
      return (0, nX.isMobile)() && "function" === typeof navigator.vibrate
    }
    const iX = new class {
      constructor(XX) {
        this.deps = XX, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(XX, RX) {
        var CX;
        if (!this.deps.enabled()) return;
        const fX = AX[XX],
          aX = null !== RX && void 0 !== RX ? RX : fX.pattern;
        if (null === aX) return void console.warn("No vibration pattern for", XX);
        const nX = this.deps.now();
        nX - this.lastAnyAt < 40 && fX.priority < this.playingPriority || nX - (null !== (CX = this.lastAt.get(XX)) && void 0 !== CX ? CX : -1 / 0) < fX.minGapMs || nX < this.playingUntil && fX.priority < this.playingPriority || (this.lastAt.set(XX, nX), this.lastAnyAt = nX, this.playingUntil = nX + aX.reduce(((XX, RX) => XX + RX), 0), this.playingPriority = fX.priority, this.deps.vibrate(aX))
      }
    }({
      vibrate: XX => {
        navigator.vibrate([...XX])
      },
      now: () => performance.now(),
      enabled: () => oX() && fX.d.get("isTouchScreen") && fX.d.get("clientEscMenuOptions").vibration && !(0, aX.c)()
    })
  },
  5581: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      e: () => fX,
      i: () => nX,
      k: () => iX,
      m: () => AX
    });
    const fX = ["sine", "triangle", "square", "sawtooth"],
      aX = 55,
      nX = {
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

    function AX(XX) {
      return "string" !== typeof XX ? XX : Object.hasOwn(nX, XX) ? nX[XX] : null
    }

    function oX(XX, RX, CX) {
      return Math.min(CX, Math.max(RX, XX))
    }

    function iX(XX) {
      const RX = oX(XX.durationMs, 10, 500),
        CX = oX(XX.attackMs, 0, RX),
        {
          intonation: aX
        } = XX;
      return {
        waveform: fX.includes(XX.waveform) ? XX.waveform : "sine",
        pitchHz: oX(XX.pitchHz, 20, 4e3),
        glideSemitones: oX(XX.glideSemitones, -24, 24),
        durationMs: RX,
        attackMs: CX,
        releaseMs: oX(XX.releaseMs, 0, RX - CX),
        lowpassHz: null === XX.lowpassHz ? null : oX(XX.lowpassHz, 20, 2e4),
        volume: oX(XX.volume, 0, 2),
        intonation: {
          variationSemitones: oX(aX.variationSemitones, 0, 6),
          declineSemitones: oX(aX.declineSemitones, 0, 12),
          questionRiseSemitones: oX(aX.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: oX(aX.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: oX(XX.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);