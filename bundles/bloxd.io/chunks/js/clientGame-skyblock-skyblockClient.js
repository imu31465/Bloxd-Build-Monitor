export const id = 32;
export const ids = [32];
export const modules = {
  6105: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => er,
      f: () => Zr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(72),
      Cr = tr(1317),
      br = tr(6111),
      kr = tr(2207),
      Sr = tr(3644),
      Rr = tr(6116),
      Nr = tr(1423);
    const yr = new WeakMap;
    let qr = 0;

    function Br(rr) {
      let Lr = yr.get(rr);
      return void 0 === Lr && (Lr = qr++, yr.set(rr, Lr)), Lr
    }

    function ar(rr) {
      let {
        piece: Lr
      } = rr;
      return "space" === Lr.kind ? (0, Nr.jsx)(Nr.Fragment, {
        children: Lr.text
      }) : (0, Nr.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Lr.delayMs}ms`
        },
        children: (0, Nr.jsx)(br.d, {
          text: "icon" === Lr.kind ? `[[${Lr.icon}]]` : Lr.text
        })
      })
    }

    function er(rr) {
      let {
        display: Lr
      } = rr;
      const {
        selectedLanguage: tr
      } = (0, Cr.z)(), pr = (0, Kr.useMemo)((() => (0, Rr.c)((0, Rr.g)(Lr).plan.pieces)), [Lr, tr.code]);
      return (0, Nr.jsxs)("div", {
        className: sr()("Dialogue", {
          DialogueAnimateIn: !1 !== Lr.animateIn
        }),
        children: [Lr.speakerName && (0, Nr.jsx)(kr.c, {
          text: Lr.speakerName,
          className: "DialogueSpeaker"
        }), (0, Nr.jsx)("p", {
          className: "DialogueLine",
          children: pr.map(((rr, Lr) => 1 === rr.length && "space" === rr[0].kind ? rr[0].text : (0, Nr.jsx)("span", {
            className: "DialogueGlue",
            children: rr.map(((rr, Lr) => (0, Nr.jsx)(ar, {
              piece: rr
            }, Lr)))
          }, Lr)))
        })]
      })
    }
    const Zr = (0, Kr.memo)((function() {
      const rr = (0, Sr.g)("dialogue");
      return (0, Nr.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: rr && (0, Nr.jsx)(er, {
          display: rr
        }, Br(rr))
      })
    }))
  },
  6111: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(72),
      sr = tr(375),
      Kr = tr(2227),
      Cr = tr(1423);

    function br(rr) {
      let {
        text: Lr
      } = rr;
      const tr = [];
      let br = "";
      return (0, sr._b)(Lr).forEach(((rr, Lr) => {
        if ("string" === typeof rr || !(0, Kr.d)(rr.icon)) return void(br += "string" === typeof rr ? rr : rr.icon);
        const sr = Math.max(0, br.trimEnd().search(/\S{1,12}$/));
        tr.push((0, Cr.jsxs)(pr.Fragment, {
          children: [br.slice(0, sr), (0, Cr.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [br.slice(sr), (0, Cr.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": rr.icon,
              children: (0, Cr.jsx)(Kr.b, {
                itemName: rr.icon,
                amount: 0
              })
            })]
          })]
        }, Lr)), br = ""
      })), tr.push(br), (0, Cr.jsx)(Cr.Fragment, {
        children: tr
      })
    }
  },
  35935: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(5678),
      sr = tr(5684);

    function Kr(rr) {
      let {
        children: Lr,
        showing: tr,
        globallyUniqueKey: Kr,
        alwaysMountChildren: Cr = !1,
        doGameplayStartStopOnShow: br = !0,
        keepsMovement: kr = !1
      } = rr;
      return (0, sr.d)(!0, tr, Kr, kr), (0, pr.c)(br, tr), tr || Cr ? Lr : null
    }
  },
  6049: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br
    });
    var pr = tr(72);
    const sr = {
        open: 0,
        interrupting: 0
      },
      Kr = new Set;

    function Cr() {
      for (const rr of Kr) rr()
    }

    function br(rr) {
      let {
        interrupts: Lr = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      (0, pr.useLayoutEffect)((() => {
        if (!rr) return;
        const tr = Lr ? "interrupting" : "open";
        return sr[tr]++, Cr(), () => {
          sr[tr]--, Cr()
        }
      }), [rr, Lr])
    }
  },
  6116: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Dr,
      g: () => nr
    });
    var pr = tr(6122),
      sr = tr(375);
    const Kr = 120,
      Cr = 260,
      br = 1.15,
      kr = 1.2,
      Sr = 2,
      Rr = 1.08,
      Nr = .8,
      yr = .95,
      qr = 8,
      Br = "[\"')\\]\u300d\u300f\uff09]*",
      ar = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Br}$`),
      er = new RegExp(`[?\uff1f]${Br}$`),
      Zr = new RegExp(`[!\uff01]${Br}$`),
      vr = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      wr = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      xr = new RegExp(`[${wr}]`),
      jr = new RegExp(`[${wr}]|[^${wr}]+`, "g"),
      gr = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function cr(rr) {
      let Lr = 2166136261;
      for (let tr = 0; tr < rr.length; tr++) Lr ^= rr.charCodeAt(tr), Lr = Math.imul(Lr, 16777619);
      return (Lr >>> 0) / 4294967295 * 2 - 1
    }

    function lr(rr) {
      var Lr;
      if (xr.test(rr)) return 1;
      const tr = rr.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        pr = tr.replace(/[^0-9]/g, "");
      if (pr.length > 0 && !/\p{L}/u.test(tr)) return Math.min(pr.length, 4);
      const sr = null !== (Lr = tr.match(gr)) && void 0 !== Lr ? Lr : [];
      if (0 === sr.length) {
        var Kr, Cr;
        const rr = null !== (Kr = null === (Cr = tr.match(/\p{L}/gu)) || void 0 === Cr ? void 0 : Cr.length) && void 0 !== Kr ? Kr : 0;
        return 0 === rr ? 0 : Math.min(Math.max(1, Math.round(rr / 2.5)), qr)
      }
      const br = tr.replace(/[^\p{L}]/gu, ""),
        kr = sr.length > 1 && "e" === sr.at(-1) && br.endsWith("e") && !br.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(rr.replace(/[^\p{L}]/gu, ""));
      return Math.min(sr.length - (kr ? 1 : 0), qr)
    }

    function fr(rr) {
      return rr.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ur(rr) {
      const Lr = rr.replace(/[^\p{L}]/gu, "");
      return Lr.length >= 2 && Lr === Lr.toUpperCase() && Lr !== Lr.toLowerCase()
    }

    function Hr(rr, Lr) {
      var tr;
      const qr = Lr && (0, pr.k)(Lr),
        Br = null !== (tr = null === qr || void 0 === qr ? void 0 : qr.syllableMs) && void 0 !== tr ? tr : pr.b,
        wr = function(rr) {
          const Lr = [];
          for (const pr of (0, sr._b)(rr))
            if ("string" === typeof pr)
              for (const rr of pr.split(/(\s+)/)) {
                if ("" === rr) continue;
                if (/^\s+$/.test(rr)) {
                  Lr.push({
                    kind: "space",
                    text: rr
                  });
                  continue
                }
                if (!xr.test(rr)) {
                  Lr.push({
                    kind: "word",
                    text: rr,
                    delayMs: 0
                  });
                  continue
                }
                let pr = !0;
                for (const sr of null !== (tr = rr.match(jr)) && void 0 !== tr ? tr : []) {
                  var tr;
                  const rr = Lr.at(-1);
                  pr || "word" !== (null === rr || void 0 === rr ? void 0 : rr.kind) || xr.test(sr) || /[\p{L}\p{N}]/u.test(sr) ? (pr || Lr.push({
                    kind: "space",
                    text: "\u200b"
                  }), Lr.push({
                    kind: "word",
                    text: sr,
                    delayMs: 0
                  }), pr = !1) : rr.text += sr
                }
              } else Lr.push({
                kind: "icon",
                text: pr.icon,
                delayMs: 0
              });
          return Lr
        }(rr),
        gr = [];
      let Hr = [];
      for (const pr of wr) "space" !== pr.kind && (Hr.push(pr), ar.test(pr.text) && (gr.push(Hr), Hr = []));
      gr.push(Hr);
      const Er = [];
      let Yr = 0;
      for (const pr of gr) {
        var Fr, ir;
        const rr = null !== (Fr = null === (ir = pr.at(-1)) || void 0 === ir ? void 0 : ir.text) && void 0 !== Fr ? Fr : "",
          Lr = er.test(rr),
          tr = Zr.test(rr),
          sr = pr.map((rr => "word" === rr.kind ? lr(rr.text) : 1)),
          wr = sr.findLastIndex((rr => rr > 0));
        for (const [er, Zr] of pr.entries()) {
          const rr = "word" === Zr.kind,
            pr = sr[er];
          Zr.delayMs = Yr;
          for (let sr = 0; qr && sr < pr; sr++) {
            const {
              intonation: Kr
            } = qr;
            let Cr = wr > 0 ? -Kr.declineSemitones * (er / wr) : 0;
            Cr += cr(`${fr(Zr.text)}|${sr}`) * Kr.variationSemitones;
            const ar = Math.min(1, Kr.variationSemitones);
            let vr = qr.glideSemitones,
              xr = 1;
            tr && (Cr += Kr.exclaimLiftSemitones, xr *= br), Lr && er === wr && (Cr += Kr.questionRiseSemitones * (pr > 1 ? .5 + .5 * sr / (pr - 1) : 1), sr === pr - 1 && (vr = Math.abs(vr) + Kr.questionRiseSemitones / 2)), rr && ur(Zr.text) && (Cr += Sr * ar, xr *= kr), pr > 1 && 0 === sr && (Cr += Nr * ar, xr *= Rr), Er.push({
              atMs: Yr + sr * Br,
              semitones: Cr,
              glideSemitones: vr,
              durationMs: sr < pr - 1 ? Math.min(qr.durationMs, Br * yr) : qr.durationMs,
              level: xr
            })
          }
          Yr += pr * Br + (ar.test(Zr.text) ? Cr : vr.test(Zr.text) ? Kr : 0)
        }
      }
      return {
        pieces: wr.map((rr => "space" === rr.kind ? rr : "icon" === rr.kind ? {
          kind: "icon",
          icon: rr.text,
          delayMs: rr.delayMs
        } : {
          kind: "word",
          text: rr.text,
          delayMs: rr.delayMs
        })),
        blips: Er
      }
    }
    var Er = tr(1317),
      Yr = tr(1389),
      Fr = tr(2246);

    function ir(rr) {
      if ("string" === typeof rr) return rr;
      const Lr = Yr.d.get().getCurrentLanguageCode();
      return (0, Er.q)(Lr, rr.translationKey, (0, Er.n)(rr.params, Fr.e.shown))
    }

    function nr(rr) {
      const Lr = void 0 === rr.voice ? null : (0, pr.o)(rr.voice),
        tr = Lr && (0, pr.k)(Lr);
      return {
        plan: Hr(ir(rr.line), tr),
        synth: tr
      }
    }

    function Dr(rr) {
      const Lr = [];
      let tr = [];
      for (const [sr, Kr] of rr.entries()) {
        var pr;
        "space" === Kr.kind && (" " !== Kr.text || "icon" !== (null === (pr = rr[sr + 1]) || void 0 === pr ? void 0 : pr.kind)) ? (tr.length > 0 && Lr.push(tr), Lr.push([Kr]), tr = []) : tr.push(Kr)
      }
      return tr.length > 0 && Lr.push(tr), Lr
    }
  },
  40794: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      const pr = new Set,
        sr = new ResizeObserver(tr),
        Kr = () => {
          const Lr = new Set(document.querySelectorAll(rr));
          let Kr = !1;
          for (const rr of pr) Lr.has(rr) || (sr.unobserve(rr), pr.delete(rr), Kr = !0);
          for (const rr of Lr) pr.has(rr) || (sr.observe(rr), Cr.observe(rr, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), pr.add(rr));
          Kr && tr()
        },
        Cr = new MutationObserver((Lr => {
          Lr.some((rr => "attributes" === rr.type)) && tr(), Lr.some((Lr => function(rr, Lr, tr) {
            if ("childList" !== rr.type) return !1;
            for (const pr of rr.addedNodes)
              if (pr instanceof Element && (pr.matches(Lr) || pr.querySelector(Lr))) return !0;
            for (const pr of rr.removedNodes)
              if (pr instanceof Element)
                for (const rr of tr)
                  if (pr.contains(rr)) return !0;
            return !1
          }(Lr, rr, pr))) && Kr()
        }));
      Cr.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const br of Lr) sr.observe(br);
      return window.addEventListener("resize", tr), Kr(), tr(), () => {
        sr.disconnect(), Cr.disconnect(), window.removeEventListener("resize", tr)
      }
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  10297: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br,
      f: () => kr
    });
    var pr = tr(26),
      sr = tr(1516),
      Kr = tr(107);
    const Cr = {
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

    function br() {
      return (0, Kr.isMobile)() && "function" === typeof navigator.vibrate
    }
    const kr = new class {
      constructor(rr) {
        this.deps = rr, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(rr, Lr) {
        var tr;
        if (!this.deps.enabled()) return;
        const pr = Cr[rr],
          sr = null !== Lr && void 0 !== Lr ? Lr : pr.pattern;
        if (null === sr) return void console.warn("No vibration pattern for", rr);
        const Kr = this.deps.now();
        Kr - this.lastAnyAt < 40 && pr.priority < this.playingPriority || Kr - (null !== (tr = this.lastAt.get(rr)) && void 0 !== tr ? tr : -1 / 0) < pr.minGapMs || Kr < this.playingUntil && pr.priority < this.playingPriority || (this.lastAt.set(rr, Kr), this.lastAnyAt = Kr, this.playingUntil = Kr + sr.reduce(((rr, Lr) => rr + Lr), 0), this.playingPriority = pr.priority, this.deps.vibrate(sr))
      }
    }({
      vibrate: rr => {
        navigator.vibrate([...rr])
      },
      now: () => performance.now(),
      enabled: () => br() && pr.d.get("isTouchScreen") && pr.d.get("clientEscMenuOptions").vibration && !(0, sr.d)()
    })
  },
  6122: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      f: () => pr,
      j: () => Kr,
      k: () => kr,
      o: () => Cr
    });
    const pr = ["sine", "triangle", "square", "sawtooth"],
      sr = 55,
      Kr = {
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

    function Cr(rr) {
      return "string" !== typeof rr ? rr : Object.hasOwn(Kr, rr) ? Kr[rr] : null
    }

    function br(rr, Lr, tr) {
      return Math.min(tr, Math.max(Lr, rr))
    }

    function kr(rr) {
      const Lr = br(rr.durationMs, 10, 500),
        tr = br(rr.attackMs, 0, Lr),
        {
          intonation: sr
        } = rr;
      return {
        waveform: pr.includes(rr.waveform) ? rr.waveform : "sine",
        pitchHz: br(rr.pitchHz, 20, 4e3),
        glideSemitones: br(rr.glideSemitones, -24, 24),
        durationMs: Lr,
        attackMs: tr,
        releaseMs: br(rr.releaseMs, 0, Lr - tr),
        lowpassHz: null === rr.lowpassHz ? null : br(rr.lowpassHz, 20, 2e4),
        volume: br(rr.volume, 0, 2),
        intonation: {
          variationSemitones: br(sr.variationSemitones, 0, 6),
          declineSemitones: br(sr.declineSemitones, 0, 12),
          questionRiseSemitones: br(sr.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: br(sr.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: br(rr.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);