export const id = 32;
export const ids = [32];
export const modules = {
  5987: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Oe,
      c: () => Re
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(59),
      Ne = Pe(1355),
      Qe = Pe(5994),
      Fe = Pe(2242),
      ge = Pe(3529),
      Ue = Pe(6e3),
      Ke = Pe(1456);
    const ke = new WeakMap;
    let ie = 0;

    function de(ee) {
      let Me = ke.get(ee);
      return void 0 === Me && (Me = ie++, ke.set(ee, Me)), Me
    }

    function me(ee) {
      let {
        piece: Me
      } = ee;
      return "space" === Me.kind ? (0, Ke.jsx)(Ke.Fragment, {
        children: Me.text
      }) : (0, Ke.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Me.delayMs}ms`
        },
        children: (0, Ke.jsx)(Qe.b, {
          text: "icon" === Me.kind ? `[[${Me.icon}]]` : Me.text
        })
      })
    }

    function Oe(ee) {
      let {
        display: Me
      } = ee;
      const {
        selectedLanguage: Pe
      } = (0, Ne.A)(), Be = (0, Ee.useMemo)((() => (0, Ue.b)((0, Ue.e)(Me).plan.pieces)), [Me, Pe.code]);
      return (0, Ke.jsxs)("div", {
        className: fe()("Dialogue", {
          DialogueAnimateIn: !1 !== Me.animateIn
        }),
        children: [Me.speakerName && (0, Ke.jsx)(Fe.e, {
          text: Me.speakerName,
          className: "DialogueSpeaker"
        }), (0, Ke.jsx)("p", {
          className: "DialogueLine",
          children: Be.map(((ee, Me) => 1 === ee.length && "space" === ee[0].kind ? ee[0].text : (0, Ke.jsx)("span", {
            className: "DialogueGlue",
            children: ee.map(((ee, Me) => (0, Ke.jsx)(me, {
              piece: ee
            }, Me)))
          }, Me)))
        })]
      })
    }
    const Re = (0, Ee.memo)((function() {
      const ee = (0, ge.k)("dialogue");
      return (0, Ke.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ee && (0, Ke.jsx)(Oe, {
          display: ee
        }, de(ee))
      })
    }))
  },
  5994: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe
    });
    var Be = Pe(59),
      fe = Pe(340),
      Ee = Pe(2261),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        text: Me
      } = ee;
      const Pe = [];
      let Qe = "";
      return (0, fe.xc)(Me).forEach(((ee, Me) => {
        if ("string" === typeof ee || !(0, Ee.h)(ee.icon)) return void(Qe += "string" === typeof ee ? ee : ee.icon);
        const fe = Math.max(0, Qe.trimEnd().search(/\S{1,12}$/));
        Pe.push((0, Ne.jsxs)(Be.Fragment, {
          children: [Qe.slice(0, fe), (0, Ne.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Qe.slice(fe), (0, Ne.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ee.icon,
              children: (0, Ne.jsx)(Ee.d, {
                itemName: ee.icon,
                amount: 0
              })
            })]
          })]
        }, Me)), Qe = ""
      })), Pe.push(Qe), (0, Ne.jsx)(Ne.Fragment, {
        children: Pe
      })
    }
  },
  36108: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(5525),
      fe = Pe(5533);

    function Ee(ee) {
      let {
        children: Me,
        showing: Pe,
        globallyUniqueKey: Ee,
        alwaysMountChildren: Ne = !1,
        doGameplayStartStopOnShow: Qe = !0,
        keepsMovement: Fe = !1
      } = ee;
      return (0, fe.b)(!0, Pe, Ee, Fe), (0, Be.b)(Qe, Pe), Pe || Ne ? Me : null
    }
  },
  5913: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe
    });
    var Be = Pe(59);
    const fe = {
        open: 0,
        interrupting: 0
      },
      Ee = new Set;

    function Ne() {
      for (const ee of Ee) ee()
    }

    function Qe(ee) {
      let {
        interrupts: Me = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Pe = Me ? "interrupting" : "open";
        return fe[Pe]++, Ne(), () => {
          fe[Pe]--, Ne()
        }
      }), [ee, Me])
    }
  },
  6e3: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => le,
      e: () => Xe
    });
    var Be = Pe(6002),
      fe = Pe(340);
    const Ee = 120,
      Ne = 260,
      Qe = 1.15,
      Fe = 1.2,
      ge = 2,
      Ue = 1.08,
      Ke = .8,
      ke = .95,
      ie = 8,
      de = "[\"')\\]\u300d\u300f\uff09]*",
      me = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${de}$`),
      Oe = new RegExp(`[?\uff1f]${de}$`),
      Re = new RegExp(`[!\uff01]${de}$`),
      ue = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Ze = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Se = new RegExp(`[${Ze}]`),
      re = new RegExp(`[${Ze}]|[^${Ze}]+`, "g"),
      Ie = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function De(ee) {
      let Me = 2166136261;
      for (let Pe = 0; Pe < ee.length; Pe++) Me ^= ee.charCodeAt(Pe), Me = Math.imul(Me, 16777619);
      return (Me >>> 0) / 4294967295 * 2 - 1
    }

    function be(ee) {
      var Me;
      if (Se.test(ee)) return 1;
      const Pe = ee.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Be = Pe.replace(/[^0-9]/g, "");
      if (Be.length > 0 && !/\p{L}/u.test(Pe)) return Math.min(Be.length, 4);
      const fe = null !== (Me = Pe.match(Ie)) && void 0 !== Me ? Me : [];
      if (0 === fe.length) {
        var Ee, Ne;
        const ee = null !== (Ee = null === (Ne = Pe.match(/\p{L}/gu)) || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Ee ? Ee : 0;
        return 0 === ee ? 0 : Math.min(Math.max(1, Math.round(ee / 2.5)), ie)
      }
      const Qe = Pe.replace(/[^\p{L}]/gu, ""),
        Fe = fe.length > 1 && "e" === fe.at(-1) && Qe.endsWith("e") && !Qe.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ee.replace(/[^\p{L}]/gu, ""));
      return Math.min(fe.length - (Fe ? 1 : 0), ie)
    }

    function ve(ee) {
      return ee.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ne(ee) {
      const Me = ee.replace(/[^\p{L}]/gu, "");
      return Me.length >= 2 && Me === Me.toUpperCase() && Me !== Me.toLowerCase()
    }

    function Ae(ee, Me) {
      var Pe;
      const ie = Me && (0, Be.l)(Me),
        de = null !== (Pe = null === ie || void 0 === ie ? void 0 : ie.syllableMs) && void 0 !== Pe ? Pe : Be.e,
        Ze = function(ee) {
          const Me = [];
          for (const Be of (0, fe.xc)(ee))
            if ("string" === typeof Be)
              for (const ee of Be.split(/(\s+)/)) {
                if ("" === ee) continue;
                if (/^\s+$/.test(ee)) {
                  Me.push({
                    kind: "space",
                    text: ee
                  });
                  continue
                }
                if (!Se.test(ee)) {
                  Me.push({
                    kind: "word",
                    text: ee,
                    delayMs: 0
                  });
                  continue
                }
                let Be = !0;
                for (const fe of null !== (Pe = ee.match(re)) && void 0 !== Pe ? Pe : []) {
                  var Pe;
                  const ee = Me.at(-1);
                  Be || "word" !== (null === ee || void 0 === ee ? void 0 : ee.kind) || Se.test(fe) || /[\p{L}\p{N}]/u.test(fe) ? (Be || Me.push({
                    kind: "space",
                    text: "\u200b"
                  }), Me.push({
                    kind: "word",
                    text: fe,
                    delayMs: 0
                  }), Be = !1) : ee.text += fe
                }
              } else Me.push({
                kind: "icon",
                text: Be.icon,
                delayMs: 0
              });
          return Me
        }(ee),
        Ie = [];
      let Ae = [];
      for (const Be of Ze) "space" !== Be.kind && (Ae.push(Be), me.test(Be.text) && (Ie.push(Ae), Ae = []));
      Ie.push(Ae);
      const ae = [];
      let oe = 0;
      for (const Be of Ie) {
        var we, Je;
        const ee = null !== (we = null === (Je = Be.at(-1)) || void 0 === Je ? void 0 : Je.text) && void 0 !== we ? we : "",
          Me = Oe.test(ee),
          Pe = Re.test(ee),
          fe = Be.map((ee => "word" === ee.kind ? be(ee.text) : 1)),
          Ze = fe.findLastIndex((ee => ee > 0));
        for (const [Oe, Re] of Be.entries()) {
          const ee = "word" === Re.kind,
            Be = fe[Oe];
          Re.delayMs = oe;
          for (let fe = 0; ie && fe < Be; fe++) {
            const {
              intonation: Ee
            } = ie;
            let Ne = Ze > 0 ? -Ee.declineSemitones * (Oe / Ze) : 0;
            Ne += De(`${ve(Re.text)}|${fe}`) * Ee.variationSemitones;
            const me = Math.min(1, Ee.variationSemitones);
            let ue = ie.glideSemitones,
              Se = 1;
            Pe && (Ne += Ee.exclaimLiftSemitones, Se *= Qe), Me && Oe === Ze && (Ne += Ee.questionRiseSemitones * (Be > 1 ? .5 + .5 * fe / (Be - 1) : 1), fe === Be - 1 && (ue = Math.abs(ue) + Ee.questionRiseSemitones / 2)), ee && ne(Re.text) && (Ne += ge * me, Se *= Fe), Be > 1 && 0 === fe && (Ne += Ke * me, Se *= Ue), ae.push({
              atMs: oe + fe * de,
              semitones: Ne,
              glideSemitones: ue,
              durationMs: fe < Be - 1 ? Math.min(ie.durationMs, de * ke) : ie.durationMs,
              level: Se
            })
          }
          oe += Be * de + (me.test(Re.text) ? Ne : ue.test(Re.text) ? Ee : 0)
        }
      }
      return {
        pieces: Ze.map((ee => "space" === ee.kind ? ee : "icon" === ee.kind ? {
          kind: "icon",
          icon: ee.text,
          delayMs: ee.delayMs
        } : {
          kind: "word",
          text: ee.text,
          delayMs: ee.delayMs
        })),
        blips: ae
      }
    }
    var ae = Pe(1355),
      oe = Pe(1415),
      we = Pe(2273);

    function Je(ee) {
      if ("string" === typeof ee) return ee;
      const Me = oe.e.get().getCurrentLanguageCode();
      return (0, ae.q)(Me, ee.translationKey, (0, ae.m)(ee.params, we.c.shown))
    }

    function Xe(ee) {
      const Me = void 0 === ee.voice ? null : (0, Be.o)(ee.voice),
        Pe = Me && (0, Be.l)(Me);
      return {
        plan: Ae(Je(ee.line), Pe),
        synth: Pe
      }
    }

    function le(ee) {
      const Me = [];
      let Pe = [];
      for (const [fe, Ee] of ee.entries()) {
        var Be;
        "space" === Ee.kind && (" " !== Ee.text || "icon" !== (null === (Be = ee[fe + 1]) || void 0 === Be ? void 0 : Be.kind)) ? (Pe.length > 0 && Me.push(Pe), Me.push([Ee]), Pe = []) : Pe.push(Ee)
      }
      return Pe.length > 0 && Me.push(Pe), Me
    }
  },
  41074: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      const Be = new Set,
        fe = new ResizeObserver(Pe),
        Ee = () => {
          const Me = new Set(document.querySelectorAll(ee));
          let Ee = !1;
          for (const ee of Be) Me.has(ee) || (fe.unobserve(ee), Be.delete(ee), Ee = !0);
          for (const ee of Me) Be.has(ee) || (fe.observe(ee), Ne.observe(ee, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Be.add(ee));
          Ee && Pe()
        },
        Ne = new MutationObserver((Me => {
          Me.some((ee => "attributes" === ee.type)) && Pe(), Me.some((Me => function(ee, Me, Pe) {
            if ("childList" !== ee.type) return !1;
            for (const Be of ee.addedNodes)
              if (Be instanceof Element && (Be.matches(Me) || Be.querySelector(Me))) return !0;
            for (const Be of ee.removedNodes)
              if (Be instanceof Element)
                for (const ee of Pe)
                  if (Be.contains(ee)) return !0;
            return !1
          }(Me, ee, Be))) && Ee()
        }));
      Ne.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Qe of Me) fe.observe(Qe);
      return window.addEventListener("resize", Pe), Ee(), Pe(), () => {
        fe.disconnect(), Ne.disconnect(), window.removeEventListener("resize", Pe)
      }
    }
    Pe.d(Me, {
      c: () => Be
    })
  },
  10343: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      f: () => Fe
    });
    var Be = Pe(24),
      fe = Pe(1551),
      Ee = Pe(105);
    const Ne = {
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

    function Qe() {
      return (0, Ee.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Fe = new class {
      constructor(ee) {
        this.deps = ee, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ee, Me) {
        var Pe;
        if (!this.deps.enabled()) return;
        const Be = Ne[ee],
          fe = null !== Me && void 0 !== Me ? Me : Be.pattern;
        if (null === fe) return void console.warn("No vibration pattern for", ee);
        const Ee = this.deps.now();
        Ee - this.lastAnyAt < 40 && Be.priority < this.playingPriority || Ee - (null !== (Pe = this.lastAt.get(ee)) && void 0 !== Pe ? Pe : -1 / 0) < Be.minGapMs || Ee < this.playingUntil && Be.priority < this.playingPriority || (this.lastAt.set(ee, Ee), this.lastAnyAt = Ee, this.playingUntil = Ee + fe.reduce(((ee, Me) => ee + Me), 0), this.playingPriority = Be.priority, this.deps.vibrate(fe))
      }
    }({
      vibrate: ee => {
        navigator.vibrate([...ee])
      },
      now: () => performance.now(),
      enabled: () => Qe() && Be.d.get("isTouchScreen") && Be.d.get("clientEscMenuOptions").vibration && !(0, fe.f)()
    })
  },
  6002: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      i: () => Be,
      k: () => Ee,
      l: () => Fe,
      o: () => Ne
    });
    const Be = ["sine", "triangle", "square", "sawtooth"],
      fe = 55,
      Ee = {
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

    function Ne(ee) {
      return "string" !== typeof ee ? ee : Object.hasOwn(Ee, ee) ? Ee[ee] : null
    }

    function Qe(ee, Me, Pe) {
      return Math.min(Pe, Math.max(Me, ee))
    }

    function Fe(ee) {
      const Me = Qe(ee.durationMs, 10, 500),
        Pe = Qe(ee.attackMs, 0, Me),
        {
          intonation: fe
        } = ee;
      return {
        waveform: Be.includes(ee.waveform) ? ee.waveform : "sine",
        pitchHz: Qe(ee.pitchHz, 20, 4e3),
        glideSemitones: Qe(ee.glideSemitones, -24, 24),
        durationMs: Me,
        attackMs: Pe,
        releaseMs: Qe(ee.releaseMs, 0, Me - Pe),
        lowpassHz: null === ee.lowpassHz ? null : Qe(ee.lowpassHz, 20, 2e4),
        volume: Qe(ee.volume, 0, 2),
        intonation: {
          variationSemitones: Qe(fe.variationSemitones, 0, 6),
          declineSemitones: Qe(fe.declineSemitones, 0, 12),
          questionRiseSemitones: Qe(fe.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Qe(fe.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Qe(ee.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);