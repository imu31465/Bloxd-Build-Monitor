export const id = 33;
export const ids = [33];
export const modules = {
  6468: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => eU,
      d: () => bU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(55),
      pU = FU(1424),
      nU = FU(6471),
      NU = FU(2363),
      dU = FU(3888),
      AU = FU(6480),
      oU = FU(1548);
    const WU = new WeakMap;
    let KU = 0;

    function xU(UU) {
      let uU = WU.get(UU);
      return void 0 === uU && (uU = KU++, WU.set(UU, uU)), uU
    }

    function LU(UU) {
      let {
        piece: uU
      } = UU;
      return "space" === uU.kind ? (0, oU.jsx)(oU.Fragment, {
        children: uU.text
      }) : (0, oU.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${uU.delayMs}ms`
        },
        children: (0, oU.jsx)(nU.e, {
          text: "icon" === uU.kind ? `[[${uU.icon}]]` : uU.text
        })
      })
    }

    function eU(UU) {
      let {
        display: uU
      } = UU;
      const {
        selectedLanguage: FU
      } = (0, pU.C)(), tU = (0, gU.useMemo)((() => (0, AU.b)((0, AU.c)(uU).plan.pieces)), [uU, FU.code]);
      return (0, oU.jsxs)("div", {
        className: aU()("Dialogue", {
          DialogueAnimateIn: !1 !== uU.animateIn
        }),
        children: [uU.speakerName && (0, oU.jsx)(NU.c, {
          text: uU.speakerName,
          className: "DialogueSpeaker"
        }), (0, oU.jsx)("p", {
          className: "DialogueLine",
          children: tU.map(((UU, uU) => 1 === UU.length && "space" === UU[0].kind ? UU[0].text : (0, oU.jsx)("span", {
            className: "DialogueGlue",
            children: UU.map(((UU, uU) => (0, oU.jsx)(LU, {
              piece: UU
            }, uU)))
          }, uU)))
        })]
      })
    }
    const bU = (0, gU.memo)((function() {
      const UU = (0, dU.i)("dialogue");
      return (0, oU.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: UU && (0, oU.jsx)(eU, {
          display: UU
        }, xU(UU))
      })
    }))
  },
  6471: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(55),
      aU = FU(371),
      gU = FU(2539),
      pU = FU(1548);

    function nU(UU) {
      let {
        text: uU
      } = UU;
      const FU = [];
      let nU = "";
      return (0, aU.qc)(uU).forEach(((UU, uU) => {
        if ("string" === typeof UU || !(0, gU.f)(UU.icon)) return void(nU += "string" === typeof UU ? UU : UU.icon);
        const aU = Math.max(0, nU.trimEnd().search(/\S{1,12}$/));
        FU.push((0, pU.jsxs)(tU.Fragment, {
          children: [nU.slice(0, aU), (0, pU.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [nU.slice(aU), (0, pU.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": UU.icon,
              children: (0, pU.jsx)(gU.e, {
                itemName: UU.icon,
                amount: 0
              })
            })]
          })]
        }, uU)), nU = ""
      })), FU.push(nU), (0, pU.jsx)(pU.Fragment, {
        children: FU
      })
    }
  },
  36733: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(6046),
      aU = FU(6053);

    function gU(UU) {
      let {
        children: uU,
        showing: FU,
        globallyUniqueKey: gU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: nU = !0,
        keepsMovement: NU = !1
      } = UU;
      return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
    }
  },
  6480: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => jU,
      c: () => ZU
    });
    var tU = FU(6484),
      aU = FU(371);
    const gU = 120,
      pU = 260,
      nU = 1.15,
      NU = 1.2,
      dU = 2,
      AU = 1.08,
      oU = .8,
      WU = .95,
      KU = 8,
      xU = "[\"')\\]\u300d\u300f\uff09]*",
      LU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${xU}$`),
      eU = new RegExp(`[?\uff1f]${xU}$`),
      bU = new RegExp(`[!\uff01]${xU}$`),
      qU = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      CU = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      vU = new RegExp(`[${CU}]`),
      iU = new RegExp(`[${CU}]|[^${CU}]+`, "g"),
      sU = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function GU(UU) {
      let uU = 2166136261;
      for (let FU = 0; FU < UU.length; FU++) uU ^= UU.charCodeAt(FU), uU = Math.imul(uU, 16777619);
      return (uU >>> 0) / 4294967295 * 2 - 1
    }

    function PU(UU) {
      var uU;
      if (vU.test(UU)) return 1;
      const FU = UU.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        tU = FU.replace(/[^0-9]/g, "");
      if (tU.length > 0 && !/\p{L}/u.test(FU)) return Math.min(tU.length, 4);
      const aU = null !== (uU = FU.match(sU)) && void 0 !== uU ? uU : [];
      if (0 === aU.length) {
        var gU, pU;
        const UU = null !== (gU = null === (pU = FU.match(/\p{L}/gu)) || void 0 === pU ? void 0 : pU.length) && void 0 !== gU ? gU : 0;
        return 0 === UU ? 0 : Math.min(Math.max(1, Math.round(UU / 2.5)), KU)
      }
      const nU = FU.replace(/[^\p{L}]/gu, ""),
        NU = aU.length > 1 && "e" === aU.at(-1) && nU.endsWith("e") && !nU.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(UU.replace(/[^\p{L}]/gu, ""));
      return Math.min(aU.length - (NU ? 1 : 0), KU)
    }

    function hU(UU) {
      return UU.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function EU(UU) {
      const uU = UU.replace(/[^\p{L}]/gu, "");
      return uU.length >= 2 && uU === uU.toUpperCase() && uU !== uU.toLowerCase()
    }

    function yU(UU, uU) {
      var FU;
      const KU = uU && (0, tU.k)(uU),
        xU = null !== (FU = null === KU || void 0 === KU ? void 0 : KU.syllableMs) && void 0 !== FU ? FU : tU.c,
        CU = function(UU) {
          const uU = [];
          for (const tU of (0, aU.qc)(UU))
            if ("string" === typeof tU)
              for (const UU of tU.split(/(\s+)/)) {
                if ("" === UU) continue;
                if (/^\s+$/.test(UU)) {
                  uU.push({
                    kind: "space",
                    text: UU
                  });
                  continue
                }
                if (!vU.test(UU)) {
                  uU.push({
                    kind: "word",
                    text: UU,
                    delayMs: 0
                  });
                  continue
                }
                let tU = !0;
                for (const aU of null !== (FU = UU.match(iU)) && void 0 !== FU ? FU : []) {
                  var FU;
                  const UU = uU.at(-1);
                  tU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || vU.test(aU) || /[\p{L}\p{N}]/u.test(aU) ? (tU || uU.push({
                    kind: "space",
                    text: "\u200b"
                  }), uU.push({
                    kind: "word",
                    text: aU,
                    delayMs: 0
                  }), tU = !1) : UU.text += aU
                }
              } else uU.push({
                kind: "icon",
                text: tU.icon,
                delayMs: 0
              });
          return uU
        }(UU),
        sU = [];
      let yU = [];
      for (const tU of CU) "space" !== tU.kind && (yU.push(tU), LU.test(tU.text) && (sU.push(yU), yU = []));
      sU.push(yU);
      const cU = [];
      let zU = 0;
      for (const tU of sU) {
        var JU, SU;
        const UU = null !== (JU = null === (SU = tU.at(-1)) || void 0 === SU ? void 0 : SU.text) && void 0 !== JU ? JU : "",
          uU = eU.test(UU),
          FU = bU.test(UU),
          aU = tU.map((UU => "word" === UU.kind ? PU(UU.text) : 1)),
          CU = aU.findLastIndex((UU => UU > 0));
        for (const [eU, bU] of tU.entries()) {
          const UU = "word" === bU.kind,
            tU = aU[eU];
          bU.delayMs = zU;
          for (let aU = 0; KU && aU < tU; aU++) {
            const {
              intonation: gU
            } = KU;
            let pU = CU > 0 ? -gU.declineSemitones * (eU / CU) : 0;
            pU += GU(`${hU(bU.text)}|${aU}`) * gU.variationSemitones;
            const LU = Math.min(1, gU.variationSemitones);
            let qU = KU.glideSemitones,
              vU = 1;
            FU && (pU += gU.exclaimLiftSemitones, vU *= nU), uU && eU === CU && (pU += gU.questionRiseSemitones * (tU > 1 ? .5 + .5 * aU / (tU - 1) : 1), aU === tU - 1 && (qU = Math.abs(qU) + gU.questionRiseSemitones / 2)), UU && EU(bU.text) && (pU += dU * LU, vU *= NU), tU > 1 && 0 === aU && (pU += oU * LU, vU *= AU), cU.push({
              atMs: zU + aU * xU,
              semitones: pU,
              glideSemitones: qU,
              durationMs: aU < tU - 1 ? Math.min(KU.durationMs, xU * WU) : KU.durationMs,
              level: vU
            })
          }
          zU += tU * xU + (LU.test(bU.text) ? pU : qU.test(bU.text) ? gU : 0)
        }
      }
      return {
        pieces: CU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
          kind: "icon",
          icon: UU.text,
          delayMs: UU.delayMs
        } : {
          kind: "word",
          text: UU.text,
          delayMs: UU.delayMs
        })),
        blips: cU
      }
    }
    var cU = FU(1424),
      zU = FU(1498),
      JU = FU(2406);

    function SU(UU) {
      if ("string" === typeof UU) return UU;
      const uU = zU.h.get().getCurrentLanguageCode();
      return (0, cU.t)(uU, UU.translationKey, (0, cU.r)(UU.params, JU.b.shown))
    }

    function ZU(UU) {
      const uU = void 0 === UU.voice ? null : (0, tU.m)(UU.voice),
        FU = uU && (0, tU.k)(uU);
      return {
        plan: yU(SU(UU.line), FU),
        synth: FU
      }
    }

    function jU(UU) {
      const uU = [];
      let FU = [];
      for (const [aU, gU] of UU.entries()) {
        var tU;
        "space" === gU.kind && (" " !== gU.text || "icon" !== (null === (tU = UU[aU + 1]) || void 0 === tU ? void 0 : tU.kind)) ? (FU.length > 0 && uU.push(FU), uU.push([gU]), FU = []) : FU.push(gU)
      }
      return FU.length > 0 && uU.push(FU), uU
    }
  },
  41854: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      const tU = new Set,
        aU = new ResizeObserver(FU),
        gU = () => {
          const uU = new Set(document.querySelectorAll(UU));
          let gU = !1;
          for (const UU of tU) uU.has(UU) || (aU.unobserve(UU), tU.delete(UU), gU = !0);
          for (const UU of uU) tU.has(UU) || (aU.observe(UU), pU.observe(UU, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), tU.add(UU));
          gU && FU()
        },
        pU = new MutationObserver((uU => {
          uU.some((UU => "attributes" === UU.type)) && FU(), uU.some((uU => function(UU, uU, FU) {
            if ("childList" !== UU.type) return !1;
            for (const tU of UU.addedNodes)
              if (tU instanceof Element && (tU.matches(uU) || tU.querySelector(uU))) return !0;
            for (const tU of UU.removedNodes)
              if (tU instanceof Element)
                for (const UU of FU)
                  if (tU.contains(UU)) return !0;
            return !1
          }(uU, UU, tU))) && gU()
        }));
      pU.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const nU of uU) aU.observe(nU);
      return window.addEventListener("resize", FU), gU(), FU(), () => {
        aU.disconnect(), pU.disconnect(), window.removeEventListener("resize", FU)
      }
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  10877: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      g: () => NU
    });
    var tU = FU(22),
      aU = FU(1646),
      gU = FU(101);
    const pU = {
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

    function nU() {
      return (0, gU.isMobile)() && "function" === typeof navigator.vibrate
    }
    const NU = new class {
      constructor(UU) {
        this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(UU, uU) {
        var FU;
        if (!this.deps.enabled()) return;
        const tU = pU[UU],
          aU = null !== uU && void 0 !== uU ? uU : tU.pattern;
        if (null === aU) return void console.warn("No vibration pattern for", UU);
        const gU = this.deps.now();
        gU - this.lastAnyAt < 40 && tU.priority < this.playingPriority || gU - (null !== (FU = this.lastAt.get(UU)) && void 0 !== FU ? FU : -1 / 0) < tU.minGapMs || gU < this.playingUntil && tU.priority < this.playingPriority || (this.lastAt.set(UU, gU), this.lastAnyAt = gU, this.playingUntil = gU + aU.reduce(((UU, uU) => UU + uU), 0), this.playingPriority = tU.priority, this.deps.vibrate(aU))
      }
    }({
      vibrate: UU => {
        navigator.vibrate([...UU])
      },
      now: () => performance.now(),
      enabled: () => nU() && tU.d.get("isTouchScreen") && tU.d.get("clientEscMenuOptions").vibration && !(0, aU.g)()
    })
  },
  41784: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => xU
    });
    var tU = FU(221),
      aU = FU(40967);
    const gU = 1.2,
      pU = {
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
        YA: .5,
        CaU: !1
      },
      nU = {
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
        YA: .5,
        CaU: !1
      },
      NU = {
        physicsBodyDimensions: {
          width: tU.e.hb,
          height: tU.e.Eb
        },
        hitBoxDimensions: {
          width: tU.e.hb + .4,
          height: tU.e.Eb + .6
        },
        eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
        rideHeight: tU.e.Eb - .3,
        YA: .5,
        CaU: !1
      },
      dU = {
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
        YA: .5,
        CaU: !1
      },
      AU = {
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
        YA: .5,
        CaU: !1
      },
      oU = {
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
        YA: .5,
        CaU: !1
      },
      WU = {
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
        YA: .5,
        CaU: !1
      },
      KU = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: tU.e.hb,
            height: tU.e.Eb
          },
          hitBoxDimensions: {
            width: tU.e.hb + .4,
            height: tU.e.Eb + .6
          },
          eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
          rideHeight: tU.e.Eb - .1,
          YA: aU.g.YA,
          CaU: !0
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        Camel: {
          modelScale: gU,
          physicsBodyDimensions: {
            width: .6,
            height: 2.52
          },
          hitBoxDimensions: {
            width: 1.92,
            height: 2.76
          },
          eyeHeight: 2.52,
          rideHeight: 1.7999999999999998,
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        "Cave Golem": pU,
        "Draugr Zombie": {
          ...NU,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": NU,
        "Frost Golem": pU,
        "Frost Zombie": {
          ...NU,
          defaultPose: "zombie"
        },
        "Frost Skeleton": NU,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: tU.e.hb,
            height: tU.e.Eb
          },
          hitBoxDimensions: {
            width: tU.e.hb + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          YA: .5,
          CaU: !1
        },
        Wolf: dU,
        Bear: AU,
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
          YA: .5,
          CaU: !1
        },
        Stag: oU,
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
          YA: .5,
          CaU: !1
        },
        Gorilla: WU,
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
          YA: .5,
          CaU: !1
        },
        "Draugr Huntress": NU,
        "Magma Golem": pU,
        "Spirit Golem": pU,
        "Spirit Wolf": dU,
        "Spirit Bear": AU,
        "Spirit Stag": oU,
        "Spirit Gorilla": WU,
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: tU.e.hb,
            height: tU.e.Eb
          },
          hitBoxDimensions: {
            width: tU.e.hb + .4,
            height: tU.e.Eb + .6
          },
          eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
          rideHeight: tU.e.Eb - .1,
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: tU.e.hb,
            height: tU.e.Eb
          },
          hitBoxDimensions: {
            width: tU.e.hb + .4,
            height: tU.e.Eb + .6
          },
          eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
          rideHeight: tU.e.Eb - .1,
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        Zombie: {
          ...NU,
          defaultPose: "zombie"
        },
        Skeleton: NU,
        Mummy: {
          ...NU,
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        "Iron Guardian": nU,
        "Gold Guardian": nU,
        "Diamond Guardian": nU,
        "Moonstone Guardian": nU,
        "Iron Goofy Golem": nU,
        "Gold Goofy Golem": nU,
        "Diamond Goofy Golem": nU,
        "Moonstone Goofy Golem": nU,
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
          YA: .5,
          CaU: !1
        }
      };

    function xU(UU) {
      return KU[UU]
    }
  },
  40361: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = {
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
  6484: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      g: () => tU,
      i: () => gU,
      k: () => NU,
      m: () => pU
    });
    const tU = ["sine", "triangle", "square", "sawtooth"],
      aU = 55,
      gU = {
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

    function pU(UU) {
      return "string" !== typeof UU ? UU : Object.hasOwn(gU, UU) ? gU[UU] : null
    }

    function nU(UU, uU, FU) {
      return Math.min(FU, Math.max(uU, UU))
    }

    function NU(UU) {
      const uU = nU(UU.durationMs, 10, 500),
        FU = nU(UU.attackMs, 0, uU),
        {
          intonation: aU
        } = UU;
      return {
        waveform: tU.includes(UU.waveform) ? UU.waveform : "sine",
        pitchHz: nU(UU.pitchHz, 20, 4e3),
        glideSemitones: nU(UU.glideSemitones, -24, 24),
        durationMs: uU,
        attackMs: FU,
        releaseMs: nU(UU.releaseMs, 0, uU - FU),
        lowpassHz: null === UU.lowpassHz ? null : nU(UU.lowpassHz, 20, 2e4),
        volume: nU(UU.volume, 0, 2),
        intonation: {
          variationSemitones: nU(aU.variationSemitones, 0, 6),
          declineSemitones: nU(aU.declineSemitones, 0, 12),
          questionRiseSemitones: nU(aU.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: nU(aU.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: nU(UU.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);