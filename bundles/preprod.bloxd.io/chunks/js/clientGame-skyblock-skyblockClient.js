export const id = 31;
export const ids = [31];
export const modules = {
  5967: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      d: () => iC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(81),
      AC = lC(1312),
      KC = lC(5973),
      LC = lC(2186),
      vC = lC(3564),
      bC = lC(5975),
      cC = lC(1431);
    const hC = new WeakMap;
    let kC = 0;

    function QC(CC) {
      let DC = hC.get(CC);
      return void 0 === DC && (DC = kC++, hC.set(CC, DC)), DC
    }

    function rC(CC) {
      let {
        piece: DC
      } = CC;
      return "space" === DC.kind ? (0, cC.jsx)(cC.Fragment, {
        children: DC.text
      }) : (0, cC.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${DC.delayMs}ms`
        },
        children: (0, cC.jsx)(KC.c, {
          text: "icon" === DC.kind ? `[[${DC.icon}]]` : DC.text
        })
      })
    }

    function yC(CC) {
      let {
        display: DC
      } = CC;
      const {
        selectedLanguage: lC
      } = (0, AC.E)(), oC = (0, PC.useMemo)((() => (0, bC.c)((0, bC.g)(DC).plan.pieces)), [DC, lC.code]);
      return (0, cC.jsxs)("div", {
        className: aC()("Dialogue", {
          DialogueAnimateIn: !1 !== DC.animateIn
        }),
        children: [DC.speakerName && (0, cC.jsx)(LC.b, {
          text: DC.speakerName,
          className: "DialogueSpeaker"
        }), (0, cC.jsx)("p", {
          className: "DialogueLine",
          children: oC.map(((CC, DC) => 1 === CC.length && "space" === CC[0].kind ? CC[0].text : (0, cC.jsx)("span", {
            className: "DialogueGlue",
            children: CC.map(((CC, DC) => (0, cC.jsx)(rC, {
              piece: CC
            }, DC)))
          }, DC)))
        })]
      })
    }
    const iC = (0, PC.memo)((function() {
      const CC = (0, vC.h)("dialogue");
      return (0, cC.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: CC && (0, cC.jsx)(yC, {
          display: CC
        }, QC(CC))
      })
    }))
  },
  5973: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC
    });
    var oC = lC(81),
      aC = lC(368),
      PC = lC(2203),
      AC = lC(1431);

    function KC(CC) {
      let {
        text: DC
      } = CC;
      const lC = [];
      let KC = "";
      return (0, aC.fc)(DC).forEach(((CC, DC) => {
        if ("string" === typeof CC || !(0, PC.d)(CC.icon)) return void(KC += "string" === typeof CC ? CC : CC.icon);
        const aC = Math.max(0, KC.trimEnd().search(/\S{1,12}$/));
        lC.push((0, AC.jsxs)(oC.Fragment, {
          children: [KC.slice(0, aC), (0, AC.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [KC.slice(aC), (0, AC.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": CC.icon,
              children: (0, AC.jsx)(PC.c, {
                itemName: CC.icon,
                amount: 0
              })
            })]
          })]
        }, DC)), KC = ""
      })), lC.push(KC), (0, AC.jsx)(AC.Fragment, {
        children: lC
      })
    }
  },
  35823: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(5590),
      aC = lC(5593);

    function PC(CC) {
      let {
        children: DC,
        showing: lC,
        globallyUniqueKey: PC,
        alwaysMountChildren: AC = !1,
        doGameplayStartStopOnShow: KC = !0,
        keepsMovement: LC = !1
      } = CC;
      return (0, aC.c)(!0, lC, PC, LC), (0, oC.c)(KC, lC), lC || AC ? DC : null
    }
  },
  5975: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => MC,
      g: () => dC
    });
    var oC = lC(5977),
      aC = lC(368);
    const PC = 120,
      AC = 260,
      KC = 1.15,
      LC = 1.2,
      vC = 2,
      bC = 1.08,
      cC = .8,
      hC = .95,
      kC = 8,
      QC = "[\"')\\]\u300d\u300f\uff09]*",
      rC = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${QC}$`),
      yC = new RegExp(`[?\uff1f]${QC}$`),
      iC = new RegExp(`[!\uff01]${QC}$`),
      XC = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      RC = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      EC = new RegExp(`[${RC}]`),
      xC = new RegExp(`[${RC}]|[^${RC}]+`, "g"),
      nC = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function wC(CC) {
      let DC = 2166136261;
      for (let lC = 0; lC < CC.length; lC++) DC ^= CC.charCodeAt(lC), DC = Math.imul(DC, 16777619);
      return (DC >>> 0) / 4294967295 * 2 - 1
    }

    function uC(CC) {
      var DC;
      if (EC.test(CC)) return 1;
      const lC = CC.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        oC = lC.replace(/[^0-9]/g, "");
      if (oC.length > 0 && !/\p{L}/u.test(lC)) return Math.min(oC.length, 4);
      const aC = null !== (DC = lC.match(nC)) && void 0 !== DC ? DC : [];
      if (0 === aC.length) {
        var PC, AC;
        const CC = null !== (PC = null === (AC = lC.match(/\p{L}/gu)) || void 0 === AC ? void 0 : AC.length) && void 0 !== PC ? PC : 0;
        return 0 === CC ? 0 : Math.min(Math.max(1, Math.round(CC / 2.5)), kC)
      }
      const KC = lC.replace(/[^\p{L}]/gu, ""),
        LC = aC.length > 1 && "e" === aC.at(-1) && KC.endsWith("e") && !KC.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(CC.replace(/[^\p{L}]/gu, ""));
      return Math.min(aC.length - (LC ? 1 : 0), kC)
    }

    function jC(CC) {
      return CC.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function SC(CC) {
      const DC = CC.replace(/[^\p{L}]/gu, "");
      return DC.length >= 2 && DC === DC.toUpperCase() && DC !== DC.toLowerCase()
    }

    function BC(CC, DC) {
      var lC;
      const kC = DC && (0, oC.h)(DC),
        QC = null !== (lC = null === kC || void 0 === kC ? void 0 : kC.syllableMs) && void 0 !== lC ? lC : oC.b,
        RC = function(CC) {
          const DC = [];
          for (const oC of (0, aC.fc)(CC))
            if ("string" === typeof oC)
              for (const CC of oC.split(/(\s+)/)) {
                if ("" === CC) continue;
                if (/^\s+$/.test(CC)) {
                  DC.push({
                    kind: "space",
                    text: CC
                  });
                  continue
                }
                if (!EC.test(CC)) {
                  DC.push({
                    kind: "word",
                    text: CC,
                    delayMs: 0
                  });
                  continue
                }
                let oC = !0;
                for (const aC of null !== (lC = CC.match(xC)) && void 0 !== lC ? lC : []) {
                  var lC;
                  const CC = DC.at(-1);
                  oC || "word" !== (null === CC || void 0 === CC ? void 0 : CC.kind) || EC.test(aC) || /[\p{L}\p{N}]/u.test(aC) ? (oC || DC.push({
                    kind: "space",
                    text: "\u200b"
                  }), DC.push({
                    kind: "word",
                    text: aC,
                    delayMs: 0
                  }), oC = !1) : CC.text += aC
                }
              } else DC.push({
                kind: "icon",
                text: oC.icon,
                delayMs: 0
              });
          return DC
        }(CC),
        nC = [];
      let BC = [];
      for (const oC of RC) "space" !== oC.kind && (BC.push(oC), rC.test(oC.text) && (nC.push(BC), BC = []));
      nC.push(BC);
      const sC = [];
      let ZC = 0;
      for (const oC of nC) {
        var UC, TC;
        const CC = null !== (UC = null === (TC = oC.at(-1)) || void 0 === TC ? void 0 : TC.text) && void 0 !== UC ? UC : "",
          DC = yC.test(CC),
          lC = iC.test(CC),
          aC = oC.map((CC => "word" === CC.kind ? uC(CC.text) : 1)),
          RC = aC.findLastIndex((CC => CC > 0));
        for (const [yC, iC] of oC.entries()) {
          const CC = "word" === iC.kind,
            oC = aC[yC];
          iC.delayMs = ZC;
          for (let aC = 0; kC && aC < oC; aC++) {
            const {
              intonation: PC
            } = kC;
            let AC = RC > 0 ? -PC.declineSemitones * (yC / RC) : 0;
            AC += wC(`${jC(iC.text)}|${aC}`) * PC.variationSemitones;
            const rC = Math.min(1, PC.variationSemitones);
            let XC = kC.glideSemitones,
              EC = 1;
            lC && (AC += PC.exclaimLiftSemitones, EC *= KC), DC && yC === RC && (AC += PC.questionRiseSemitones * (oC > 1 ? .5 + .5 * aC / (oC - 1) : 1), aC === oC - 1 && (XC = Math.abs(XC) + PC.questionRiseSemitones / 2)), CC && SC(iC.text) && (AC += vC * rC, EC *= LC), oC > 1 && 0 === aC && (AC += cC * rC, EC *= bC), sC.push({
              atMs: ZC + aC * QC,
              semitones: AC,
              glideSemitones: XC,
              durationMs: aC < oC - 1 ? Math.min(kC.durationMs, QC * hC) : kC.durationMs,
              level: EC
            })
          }
          ZC += oC * QC + (rC.test(iC.text) ? AC : XC.test(iC.text) ? PC : 0)
        }
      }
      return {
        pieces: RC.map((CC => "space" === CC.kind ? CC : "icon" === CC.kind ? {
          kind: "icon",
          icon: CC.text,
          delayMs: CC.delayMs
        } : {
          kind: "word",
          text: CC.text,
          delayMs: CC.delayMs
        })),
        blips: sC
      }
    }
    var sC = lC(1312),
      ZC = lC(1386),
      UC = lC(2220);

    function TC(CC) {
      if ("string" === typeof CC) return CC;
      const DC = ZC.e.get().getCurrentLanguageCode();
      return (0, sC.t)(DC, CC.translationKey, (0, sC.s)(CC.params, UC.e.shown))
    }

    function dC(CC) {
      const DC = void 0 === CC.voice ? null : (0, oC.l)(CC.voice),
        lC = DC && (0, oC.h)(DC);
      return {
        plan: BC(TC(CC.line), lC),
        synth: lC
      }
    }

    function MC(CC) {
      const DC = [];
      let lC = [];
      for (const [aC, PC] of CC.entries()) {
        var oC;
        "space" === PC.kind && (" " !== PC.text || "icon" !== (null === (oC = CC[aC + 1]) || void 0 === oC ? void 0 : oC.kind)) ? (lC.length > 0 && DC.push(lC), DC.push([PC]), lC = []) : lC.push(PC)
      }
      return lC.length > 0 && DC.push(lC), DC
    }
  },
  40594: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      const oC = new Set,
        aC = new ResizeObserver(lC),
        PC = () => {
          const DC = new Set(document.querySelectorAll(CC));
          let PC = !1;
          for (const CC of oC) DC.has(CC) || (aC.unobserve(CC), oC.delete(CC), PC = !0);
          for (const CC of DC) oC.has(CC) || (aC.observe(CC), AC.observe(CC, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), oC.add(CC));
          PC && lC()
        },
        AC = new MutationObserver((DC => {
          DC.some((CC => "attributes" === CC.type)) && lC(), DC.some((DC => function(CC, DC, lC) {
            if ("childList" !== CC.type) return !1;
            for (const oC of CC.addedNodes)
              if (oC instanceof Element && (oC.matches(DC) || oC.querySelector(DC))) return !0;
            for (const oC of CC.removedNodes)
              if (oC instanceof Element)
                for (const CC of lC)
                  if (oC.contains(CC)) return !0;
            return !1
          }(DC, CC, oC))) && PC()
        }));
      AC.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const KC of DC) aC.observe(KC);
      return window.addEventListener("resize", lC), PC(), lC(), () => {
        aC.disconnect(), AC.disconnect(), window.removeEventListener("resize", lC)
      }
    }
    lC.d(DC, {
      b: () => oC
    })
  },
  10265: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      f: () => LC
    });
    var oC = lC(22),
      aC = lC(1541),
      PC = lC(125);
    const AC = {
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

    function KC() {
      return (0, PC.isMobile)() && "function" === typeof navigator.vibrate
    }
    const LC = new class {
      constructor(CC) {
        this.deps = CC, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(CC, DC) {
        var lC;
        if (!this.deps.enabled()) return;
        const oC = AC[CC],
          aC = null !== DC && void 0 !== DC ? DC : oC.pattern;
        if (null === aC) return void console.warn("No vibration pattern for", CC);
        const PC = this.deps.now();
        PC - this.lastAnyAt < 40 && oC.priority < this.playingPriority || PC - (null !== (lC = this.lastAt.get(CC)) && void 0 !== lC ? lC : -1 / 0) < oC.minGapMs || PC < this.playingUntil && oC.priority < this.playingPriority || (this.lastAt.set(CC, PC), this.lastAnyAt = PC, this.playingUntil = PC + aC.reduce(((CC, DC) => CC + DC), 0), this.playingPriority = oC.priority, this.deps.vibrate(aC))
      }
    }({
      vibrate: CC => {
        navigator.vibrate([...CC])
      },
      now: () => performance.now(),
      enabled: () => KC() && oC.e.get("isTouchScreen") && oC.e.get("clientEscMenuOptions").vibration && !(0, aC.f)()
    })
  },
  5977: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      d: () => oC,
      g: () => PC,
      h: () => LC,
      l: () => AC
    });
    const oC = ["sine", "triangle", "square", "sawtooth"],
      aC = 55,
      PC = {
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

    function AC(CC) {
      return "string" !== typeof CC ? CC : Object.hasOwn(PC, CC) ? PC[CC] : null
    }

    function KC(CC, DC, lC) {
      return Math.min(lC, Math.max(DC, CC))
    }

    function LC(CC) {
      const DC = KC(CC.durationMs, 10, 500),
        lC = KC(CC.attackMs, 0, DC),
        {
          intonation: aC
        } = CC;
      return {
        waveform: oC.includes(CC.waveform) ? CC.waveform : "sine",
        pitchHz: KC(CC.pitchHz, 20, 4e3),
        glideSemitones: KC(CC.glideSemitones, -24, 24),
        durationMs: DC,
        attackMs: lC,
        releaseMs: KC(CC.releaseMs, 0, DC - lC),
        lowpassHz: null === CC.lowpassHz ? null : KC(CC.lowpassHz, 20, 2e4),
        volume: KC(CC.volume, 0, 2),
        intonation: {
          variationSemitones: KC(aC.variationSemitones, 0, 6),
          declineSemitones: KC(aC.declineSemitones, 0, 12),
          questionRiseSemitones: KC(aC.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: KC(aC.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: KC(CC.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);