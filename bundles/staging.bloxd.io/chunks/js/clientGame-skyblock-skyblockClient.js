export const id = 33;
export const ids = [33];
export const modules = {
  6536: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => BF,
      f: () => JF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(83),
      uF = IF(1393),
      iF = IF(6544),
      bF = IF(2249),
      oF = IF(3761),
      rF = IF(6549),
      GF = IF(1490);
    const kF = new WeakMap;
    let QF = 0;

    function YF(FF) {
      let cF = kF.get(FF);
      return void 0 === cF && (cF = QF++, kF.set(FF, cF)), cF
    }

    function zF(FF) {
      let {
        piece: cF
      } = FF;
      return "space" === cF.kind ? (0, GF.jsx)(GF.Fragment, {
        children: cF.text
      }) : (0, GF.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${cF.delayMs}ms`
        },
        children: (0, GF.jsx)(iF.e, {
          text: "icon" === cF.kind ? `[[${cF.icon}]]` : cF.text
        })
      })
    }

    function BF(FF) {
      let {
        display: cF
      } = FF;
      const {
        selectedLanguage: IF
      } = (0, uF.F)(), KF = (0, AF.useMemo)((() => (0, rF.d)((0, rF.h)(cF).plan.pieces)), [cF, IF.code]);
      return (0, GF.jsxs)("div", {
        className: sF()("Dialogue", {
          DialogueAnimateIn: !1 !== cF.animateIn
        }),
        children: [cF.speakerName && (0, GF.jsx)(bF.d, {
          text: cF.speakerName,
          className: "DialogueSpeaker"
        }), (0, GF.jsx)("p", {
          className: "DialogueLine",
          children: KF.map(((FF, cF) => 1 === FF.length && "space" === FF[0].kind ? FF[0].text : (0, GF.jsx)("span", {
            className: "DialogueGlue",
            children: FF.map(((FF, cF) => (0, GF.jsx)(zF, {
              piece: FF
            }, cF)))
          }, cF)))
        })]
      })
    }
    const JF = (0, AF.memo)((function() {
      const FF = (0, oF.e)("dialogue");
      return (0, GF.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: FF && (0, GF.jsx)(BF, {
          display: FF
        }, YF(FF))
      })
    }))
  },
  6544: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF
    });
    var KF = IF(83),
      sF = IF(440),
      AF = IF(2441),
      uF = IF(1490);

    function iF(FF) {
      let {
        text: cF
      } = FF;
      const IF = [];
      let iF = "";
      return (0, sF.oc)(cF).forEach(((FF, cF) => {
        if ("string" === typeof FF || !(0, AF.e)(FF.icon)) return void(iF += "string" === typeof FF ? FF : FF.icon);
        const sF = Math.max(0, iF.trimEnd().search(/\S{1,12}$/));
        IF.push((0, uF.jsxs)(KF.Fragment, {
          children: [iF.slice(0, sF), (0, uF.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [iF.slice(sF), (0, uF.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": FF.icon,
              children: (0, uF.jsx)(AF.c, {
                itemName: FF.icon,
                amount: 0
              })
            })]
          })]
        }, cF)), iF = ""
      })), IF.push(iF), (0, uF.jsx)(uF.Fragment, {
        children: IF
      })
    }
  },
  36439: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(5867),
      sF = IF(5869);

    function AF(FF) {
      let {
        children: cF,
        showing: IF,
        globallyUniqueKey: AF,
        alwaysMountChildren: uF = !1,
        doGameplayStartStopOnShow: iF = !0,
        keepsMovement: bF = !1
      } = FF;
      return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
    }
  },
  6549: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => TF,
      h: () => PF
    });
    var KF = IF(6555),
      sF = IF(440);
    const AF = 120,
      uF = 260,
      iF = 1.15,
      bF = 1.2,
      oF = 2,
      rF = 1.08,
      GF = .8,
      kF = .95,
      QF = 8,
      YF = "[\"')\\]\u300d\u300f\uff09]*",
      zF = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${YF}$`),
      BF = new RegExp(`[?\uff1f]${YF}$`),
      JF = new RegExp(`[!\uff01]${YF}$`),
      SF = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      VF = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      tF = new RegExp(`[${VF}]`),
      RF = new RegExp(`[${VF}]|[^${VF}]+`, "g"),
      pF = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function fF(FF) {
      let cF = 2166136261;
      for (let IF = 0; IF < FF.length; IF++) cF ^= FF.charCodeAt(IF), cF = Math.imul(cF, 16777619);
      return (cF >>> 0) / 4294967295 * 2 - 1
    }

    function MF(FF) {
      var cF;
      if (tF.test(FF)) return 1;
      const IF = FF.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        KF = IF.replace(/[^0-9]/g, "");
      if (KF.length > 0 && !/\p{L}/u.test(IF)) return Math.min(KF.length, 4);
      const sF = null !== (cF = IF.match(pF)) && void 0 !== cF ? cF : [];
      if (0 === sF.length) {
        var AF, uF;
        const FF = null !== (AF = null === (uF = IF.match(/\p{L}/gu)) || void 0 === uF ? void 0 : uF.length) && void 0 !== AF ? AF : 0;
        return 0 === FF ? 0 : Math.min(Math.max(1, Math.round(FF / 2.5)), QF)
      }
      const iF = IF.replace(/[^\p{L}]/gu, ""),
        bF = sF.length > 1 && "e" === sF.at(-1) && iF.endsWith("e") && !iF.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(FF.replace(/[^\p{L}]/gu, ""));
      return Math.min(sF.length - (bF ? 1 : 0), QF)
    }

    function eF(FF) {
      return FF.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function DF(FF) {
      const cF = FF.replace(/[^\p{L}]/gu, "");
      return cF.length >= 2 && cF === cF.toUpperCase() && cF !== cF.toLowerCase()
    }

    function LF(FF, cF) {
      var IF;
      const QF = cF && (0, KF.k)(cF),
        YF = null !== (IF = null === QF || void 0 === QF ? void 0 : QF.syllableMs) && void 0 !== IF ? IF : KF.b,
        VF = function(FF) {
          const cF = [];
          for (const KF of (0, sF.oc)(FF))
            if ("string" === typeof KF)
              for (const FF of KF.split(/(\s+)/)) {
                if ("" === FF) continue;
                if (/^\s+$/.test(FF)) {
                  cF.push({
                    kind: "space",
                    text: FF
                  });
                  continue
                }
                if (!tF.test(FF)) {
                  cF.push({
                    kind: "word",
                    text: FF,
                    delayMs: 0
                  });
                  continue
                }
                let KF = !0;
                for (const sF of null !== (IF = FF.match(RF)) && void 0 !== IF ? IF : []) {
                  var IF;
                  const FF = cF.at(-1);
                  KF || "word" !== (null === FF || void 0 === FF ? void 0 : FF.kind) || tF.test(sF) || /[\p{L}\p{N}]/u.test(sF) ? (KF || cF.push({
                    kind: "space",
                    text: "\u200b"
                  }), cF.push({
                    kind: "word",
                    text: sF,
                    delayMs: 0
                  }), KF = !1) : FF.text += sF
                }
              } else cF.push({
                kind: "icon",
                text: KF.icon,
                delayMs: 0
              });
          return cF
        }(FF),
        pF = [];
      let LF = [];
      for (const KF of VF) "space" !== KF.kind && (LF.push(KF), zF.test(KF.text) && (pF.push(LF), LF = []));
      pF.push(LF);
      const CF = [];
      let xF = 0;
      for (const KF of pF) {
        var aF, qF;
        const FF = null !== (aF = null === (qF = KF.at(-1)) || void 0 === qF ? void 0 : qF.text) && void 0 !== aF ? aF : "",
          cF = BF.test(FF),
          IF = JF.test(FF),
          sF = KF.map((FF => "word" === FF.kind ? MF(FF.text) : 1)),
          VF = sF.findLastIndex((FF => FF > 0));
        for (const [BF, JF] of KF.entries()) {
          const FF = "word" === JF.kind,
            KF = sF[BF];
          JF.delayMs = xF;
          for (let sF = 0; QF && sF < KF; sF++) {
            const {
              intonation: AF
            } = QF;
            let uF = VF > 0 ? -AF.declineSemitones * (BF / VF) : 0;
            uF += fF(`${eF(JF.text)}|${sF}`) * AF.variationSemitones;
            const zF = Math.min(1, AF.variationSemitones);
            let SF = QF.glideSemitones,
              tF = 1;
            IF && (uF += AF.exclaimLiftSemitones, tF *= iF), cF && BF === VF && (uF += AF.questionRiseSemitones * (KF > 1 ? .5 + .5 * sF / (KF - 1) : 1), sF === KF - 1 && (SF = Math.abs(SF) + AF.questionRiseSemitones / 2)), FF && DF(JF.text) && (uF += oF * zF, tF *= bF), KF > 1 && 0 === sF && (uF += GF * zF, tF *= rF), CF.push({
              atMs: xF + sF * YF,
              semitones: uF,
              glideSemitones: SF,
              durationMs: sF < KF - 1 ? Math.min(QF.durationMs, YF * kF) : QF.durationMs,
              level: tF
            })
          }
          xF += KF * YF + (zF.test(JF.text) ? uF : SF.test(JF.text) ? AF : 0)
        }
      }
      return {
        pieces: VF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
          kind: "icon",
          icon: FF.text,
          delayMs: FF.delayMs
        } : {
          kind: "word",
          text: FF.text,
          delayMs: FF.delayMs
        })),
        blips: CF
      }
    }
    var CF = IF(1393),
      xF = IF(1442),
      aF = IF(2306);

    function qF(FF) {
      if ("string" === typeof FF) return FF;
      const cF = xF.h.get().getCurrentLanguageCode();
      return (0, CF.s)(cF, FF.translationKey, (0, CF.q)(FF.params, aF.c.shown))
    }

    function PF(FF) {
      const cF = void 0 === FF.voice ? null : (0, KF.m)(FF.voice),
        IF = cF && (0, KF.k)(cF);
      return {
        plan: LF(qF(FF.line), IF),
        synth: IF
      }
    }

    function TF(FF) {
      const cF = [];
      let IF = [];
      for (const [sF, AF] of FF.entries()) {
        var KF;
        "space" === AF.kind && (" " !== AF.text || "icon" !== (null === (KF = FF[sF + 1]) || void 0 === KF ? void 0 : KF.kind)) ? (IF.length > 0 && cF.push(IF), cF.push([AF]), IF = []) : IF.push(AF)
      }
      return IF.length > 0 && cF.push(IF), cF
    }
  },
  41530: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      const KF = new Set,
        sF = new ResizeObserver(IF),
        AF = () => {
          const cF = new Set(document.querySelectorAll(FF));
          let AF = !1;
          for (const FF of KF) cF.has(FF) || (sF.unobserve(FF), KF.delete(FF), AF = !0);
          for (const FF of cF) KF.has(FF) || (sF.observe(FF), uF.observe(FF, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), KF.add(FF));
          AF && IF()
        },
        uF = new MutationObserver((cF => {
          cF.some((FF => "attributes" === FF.type)) && IF(), cF.some((cF => function(FF, cF, IF) {
            if ("childList" !== FF.type) return !1;
            for (const KF of FF.addedNodes)
              if (KF instanceof Element && (KF.matches(cF) || KF.querySelector(cF))) return !0;
            for (const KF of FF.removedNodes)
              if (KF instanceof Element)
                for (const FF of IF)
                  if (KF.contains(FF)) return !0;
            return !1
          }(cF, FF, KF))) && AF()
        }));
      uF.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const iF of cF) sF.observe(iF);
      return window.addEventListener("resize", IF), AF(), IF(), () => {
        sF.disconnect(), uF.disconnect(), window.removeEventListener("resize", IF)
      }
    }
    IF.d(cF, {
      c: () => KF
    })
  },
  10880: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF
    });
    var KF = IF(26),
      sF = IF(1582),
      AF = IF(120);
    const uF = {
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
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function iF() {
      return (0, AF.isMobile)() && "function" === typeof navigator.vibrate
    }
    const bF = new class {
      constructor(FF) {
        this.deps = FF, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(FF, cF) {
        var IF;
        if (!this.deps.enabled()) return;
        const KF = uF[FF],
          sF = null !== cF && void 0 !== cF ? cF : KF.pattern;
        if (null === sF) return void console.warn("No vibration pattern for", FF);
        const AF = this.deps.now();
        AF - this.lastAnyAt < 40 && KF.priority < this.playingPriority || AF - (null !== (IF = this.lastAt.get(FF)) && void 0 !== IF ? IF : -1 / 0) < KF.minGapMs || AF < this.playingUntil && KF.priority < this.playingPriority || (this.lastAt.set(FF, AF), this.lastAnyAt = AF, this.playingUntil = AF + sF.reduce(((FF, cF) => FF + cF), 0), this.playingPriority = KF.priority, this.deps.vibrate(sF))
      }
    }({
      vibrate: FF => {
        navigator.vibrate([...FF])
      },
      now: () => performance.now(),
      enabled: () => iF() && KF.c.get("isTouchScreen") && KF.c.get("clientEscMenuOptions").vibration && !(0, sF.f)()
    })
  },
  41471: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      g: () => YF
    });
    var KF = IF(879),
      sF = IF(40643);
    const AF = 1.2,
      uF = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        Cu: .5,
        MsF: !1
      },
      iF = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        Cu: .5,
        MsF: !1
      },
      bF = {
        physicsBodyDimensions: {
          width: KF.g.fJ,
          height: KF.g.MJ
        },
        hitBoxDimensions: {
          width: KF.g.fJ + .4,
          height: KF.g.MJ + .6
        },
        eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
        rideHeight: KF.g.MJ - .3,
        Cu: .5,
        MsF: !1
      },
      oF = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        Cu: .5,
        MsF: !1
      },
      rF = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        Cu: .5,
        MsF: !1
      },
      GF = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        Cu: .5,
        MsF: !1
      },
      kF = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        Cu: .5,
        MsF: !1
      },
      QF = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: KF.g.fJ,
            height: KF.g.MJ
          },
          hitBoxDimensions: {
            width: KF.g.fJ + .4,
            height: KF.g.MJ + .6
          },
          eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
          rideHeight: KF.g.MJ - .1,
          Cu: sF.i.Cu,
          MsF: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          Cu: .5,
          MsF: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          Cu: .5,
          MsF: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          Cu: .5,
          MsF: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          Cu: .5,
          MsF: !1
        },
        Camel: {
          modelScale: AF,
          physicsBodyDimensions: {
            width: .5 * AF,
            height: 2.1 * AF
          },
          hitBoxDimensions: {
            width: 1.6 * AF,
            height: 2.3 * AF
          },
          eyeHeight: 2.1 * AF,
          rideHeight: 1.5 * AF,
          Cu: .5,
          MsF: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          Cu: .5,
          MsF: !1
        },
        "Cave Golem": uF,
        "Draugr Zombie": {
          ...bF,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": bF,
        "Frost Golem": uF,
        "Frost Zombie": {
          ...bF,
          defaultPose: "zombie"
        },
        "Frost Skeleton": bF,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: KF.g.fJ,
            height: KF.g.MJ
          },
          hitBoxDimensions: {
            width: KF.g.fJ + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Cu: .5,
          MsF: !1
        },
        Wolf: oF,
        Bear: rF,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          Cu: .5,
          MsF: !1
        },
        Stag: GF,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          Cu: .5,
          MsF: !1
        },
        Gorilla: kF,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          Cu: .5,
          MsF: !1
        },
        "Draugr Huntress": bF,
        "Magma Golem": uF,
        "Spirit Golem": uF,
        "Spirit Wolf": oF,
        "Spirit Bear": rF,
        "Spirit Stag": GF,
        "Spirit Gorilla": kF,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          Cu: .5,
          MsF: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          Cu: .5,
          MsF: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          Cu: .5,
          MsF: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: KF.g.fJ,
            height: KF.g.MJ
          },
          hitBoxDimensions: {
            width: KF.g.fJ + .4,
            height: KF.g.MJ + .6
          },
          eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
          rideHeight: KF.g.MJ - .1,
          Cu: .5,
          MsF: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          Cu: .5,
          MsF: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: KF.g.fJ,
            height: KF.g.MJ
          },
          hitBoxDimensions: {
            width: KF.g.fJ + .4,
            height: KF.g.MJ + .6
          },
          eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
          rideHeight: KF.g.MJ - .1,
          Cu: .5,
          MsF: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          Cu: .5,
          MsF: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          Cu: .5,
          MsF: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          Cu: .5,
          MsF: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          Cu: .5,
          MsF: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          Cu: .5,
          MsF: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          Cu: .5,
          MsF: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          Cu: .5,
          MsF: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          Cu: .5,
          MsF: !1
        },
        Zombie: {
          ...bF,
          defaultPose: "zombie"
        },
        Skeleton: bF,
        Mummy: {
          ...bF,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          Cu: .5,
          MsF: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          Cu: .5,
          MsF: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          Cu: .5,
          MsF: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          Cu: .5,
          MsF: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          Cu: .5,
          MsF: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          Cu: .5,
          MsF: !1
        },
        "Iron Guardian": iF,
        "Gold Guardian": iF,
        "Diamond Guardian": iF,
        "Moonstone Guardian": iF,
        "Iron Goofy Golem": iF,
        "Gold Goofy Golem": iF,
        "Diamond Goofy Golem": iF,
        "Moonstone Goofy Golem": iF,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          Cu: .5,
          MsF: !1
        }
      };

    function YF(FF) {
      return QF[FF]
    }
  },
  40040: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    const KF = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  6555: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => KF,
      j: () => AF,
      k: () => bF,
      m: () => uF
    });
    const KF = ["sine", "triangle", "square", "sawtooth"],
      sF = 55,
      AF = {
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

    function uF(FF) {
      return "string" !== typeof FF ? FF : Object.hasOwn(AF, FF) ? AF[FF] : null
    }

    function iF(FF, cF, IF) {
      return Math.min(IF, Math.max(cF, FF))
    }

    function bF(FF) {
      const cF = iF(FF.durationMs, 10, 500),
        IF = iF(FF.attackMs, 0, cF),
        {
          intonation: sF
        } = FF;
      return {
        waveform: KF.includes(FF.waveform) ? FF.waveform : "sine",
        pitchHz: iF(FF.pitchHz, 20, 4e3),
        glideSemitones: iF(FF.glideSemitones, -24, 24),
        durationMs: cF,
        attackMs: IF,
        releaseMs: iF(FF.releaseMs, 0, cF - IF),
        lowpassHz: null === FF.lowpassHz ? null : iF(FF.lowpassHz, 20, 2e4),
        volume: iF(FF.volume, 0, 2),
        intonation: {
          variationSemitones: iF(sF.variationSemitones, 0, 6),
          declineSemitones: iF(sF.declineSemitones, 0, 12),
          questionRiseSemitones: iF(sF.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: iF(sF.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: iF(FF.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);