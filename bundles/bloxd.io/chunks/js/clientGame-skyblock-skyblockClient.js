export const id = 33;
export const ids = [33];
export const modules = {
  6332: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => CU,
      g: () => wU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(68),
      VU = yU(1440),
      kU = yU(6335),
      MU = yU(2306),
      ZU = yU(3761),
      nU = yU(6340),
      TU = yU(1548);
    const hU = new WeakMap;
    let PU = 0;

    function pU(UU) {
      let oU = hU.get(UU);
      return void 0 === oU && (oU = PU++, hU.set(UU, oU)), oU
    }

    function mU(UU) {
      let {
        piece: oU
      } = UU;
      return "space" === oU.kind ? (0, TU.jsx)(TU.Fragment, {
        children: oU.text
      }) : (0, TU.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${oU.delayMs}ms`
        },
        children: (0, TU.jsx)(kU.b, {
          text: "icon" === oU.kind ? `[[${oU.icon}]]` : oU.text
        })
      })
    }

    function CU(UU) {
      let {
        display: oU
      } = UU;
      const {
        selectedLanguage: yU
      } = (0, VU.J)(), qU = (0, DU.useMemo)((() => (0, nU.e)((0, nU.f)(oU).plan.pieces)), [oU, yU.code]);
      return (0, TU.jsxs)("div", {
        className: RU()("Dialogue", {
          DialogueAnimateIn: !1 !== oU.animateIn
        }),
        children: [oU.speakerName && (0, TU.jsx)(MU.c, {
          text: oU.speakerName,
          className: "DialogueSpeaker"
        }), (0, TU.jsx)("p", {
          className: "DialogueLine",
          children: qU.map(((UU, oU) => 1 === UU.length && "space" === UU[0].kind ? UU[0].text : (0, TU.jsx)("span", {
            className: "DialogueGlue",
            children: UU.map(((UU, oU) => (0, TU.jsx)(mU, {
              piece: UU
            }, oU)))
          }, oU)))
        })]
      })
    }
    const wU = (0, DU.memo)((function() {
      const UU = (0, ZU.g)("dialogue");
      return (0, TU.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: UU && (0, TU.jsx)(CU, {
          display: UU
        }, pU(UU))
      })
    }))
  },
  6335: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => kU
    });
    var qU = yU(68),
      RU = yU(390),
      DU = yU(2325),
      VU = yU(1548);

    function kU(UU) {
      let {
        text: oU
      } = UU;
      const yU = [];
      let kU = "";
      return (0, RU.hc)(oU).forEach(((UU, oU) => {
        if ("string" === typeof UU || !(0, DU.f)(UU.icon)) return void(kU += "string" === typeof UU ? UU : UU.icon);
        const RU = Math.max(0, kU.trimEnd().search(/\S{1,12}$/));
        yU.push((0, VU.jsxs)(qU.Fragment, {
          children: [kU.slice(0, RU), (0, VU.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [kU.slice(RU), (0, VU.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": UU.icon,
              children: (0, VU.jsx)(DU.d, {
                itemName: UU.icon,
                amount: 0
              })
            })]
          })]
        }, oU)), kU = ""
      })), yU.push(kU), (0, VU.jsx)(VU.Fragment, {
        children: yU
      })
    }
  },
  36417: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU
    });
    var qU = yU(5905),
      RU = yU(5910);

    function DU(UU) {
      let {
        children: oU,
        showing: yU,
        globallyUniqueKey: DU,
        alwaysMountChildren: VU = !1,
        doGameplayStartStopOnShow: kU = !0,
        keepsMovement: MU = !1
      } = UU;
      return (0, RU.e)(!0, yU, DU, MU), (0, qU.e)(kU, yU), yU || VU ? oU : null
    }
  },
  6340: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => xU,
      f: () => bU
    });
    var qU = yU(6342),
      RU = yU(390);
    const DU = 120,
      VU = 260,
      kU = 1.15,
      MU = 1.2,
      ZU = 2,
      nU = 1.08,
      TU = .8,
      hU = .95,
      PU = 8,
      pU = "[\"')\\]\u300d\u300f\uff09]*",
      mU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${pU}$`),
      CU = new RegExp(`[?\uff1f]${pU}$`),
      wU = new RegExp(`[!\uff01]${pU}$`),
      KU = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      FU = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      eU = new RegExp(`[${FU}]`),
      lU = new RegExp(`[${FU}]|[^${FU}]+`, "g"),
      sU = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function rU(UU) {
      let oU = 2166136261;
      for (let yU = 0; yU < UU.length; yU++) oU ^= UU.charCodeAt(yU), oU = Math.imul(oU, 16777619);
      return (oU >>> 0) / 4294967295 * 2 - 1
    }

    function aU(UU) {
      var oU;
      if (eU.test(UU)) return 1;
      const yU = UU.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        qU = yU.replace(/[^0-9]/g, "");
      if (qU.length > 0 && !/\p{L}/u.test(yU)) return Math.min(qU.length, 4);
      const RU = null !== (oU = yU.match(sU)) && void 0 !== oU ? oU : [];
      if (0 === RU.length) {
        var DU, VU;
        const UU = null !== (DU = null === (VU = yU.match(/\p{L}/gu)) || void 0 === VU ? void 0 : VU.length) && void 0 !== DU ? DU : 0;
        return 0 === UU ? 0 : Math.min(Math.max(1, Math.round(UU / 2.5)), PU)
      }
      const kU = yU.replace(/[^\p{L}]/gu, ""),
        MU = RU.length > 1 && "e" === RU.at(-1) && kU.endsWith("e") && !kU.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(UU.replace(/[^\p{L}]/gu, ""));
      return Math.min(RU.length - (MU ? 1 : 0), PU)
    }

    function OU(UU) {
      return UU.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function JU(UU) {
      const oU = UU.replace(/[^\p{L}]/gu, "");
      return oU.length >= 2 && oU === oU.toUpperCase() && oU !== oU.toLowerCase()
    }

    function GU(UU, oU) {
      var yU;
      const PU = oU && (0, qU.i)(oU),
        pU = null !== (yU = null === PU || void 0 === PU ? void 0 : PU.syllableMs) && void 0 !== yU ? yU : qU.c,
        FU = function(UU) {
          const oU = [];
          for (const qU of (0, RU.hc)(UU))
            if ("string" === typeof qU)
              for (const UU of qU.split(/(\s+)/)) {
                if ("" === UU) continue;
                if (/^\s+$/.test(UU)) {
                  oU.push({
                    kind: "space",
                    text: UU
                  });
                  continue
                }
                if (!eU.test(UU)) {
                  oU.push({
                    kind: "word",
                    text: UU,
                    delayMs: 0
                  });
                  continue
                }
                let qU = !0;
                for (const RU of null !== (yU = UU.match(lU)) && void 0 !== yU ? yU : []) {
                  var yU;
                  const UU = oU.at(-1);
                  qU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || eU.test(RU) || /[\p{L}\p{N}]/u.test(RU) ? (qU || oU.push({
                    kind: "space",
                    text: "\u200b"
                  }), oU.push({
                    kind: "word",
                    text: RU,
                    delayMs: 0
                  }), qU = !1) : UU.text += RU
                }
              } else oU.push({
                kind: "icon",
                text: qU.icon,
                delayMs: 0
              });
          return oU
        }(UU),
        sU = [];
      let GU = [];
      for (const qU of FU) "space" !== qU.kind && (GU.push(qU), mU.test(qU.text) && (sU.push(GU), GU = []));
      sU.push(GU);
      const YU = [];
      let QU = 0;
      for (const qU of sU) {
        var AU, HU;
        const UU = null !== (AU = null === (HU = qU.at(-1)) || void 0 === HU ? void 0 : HU.text) && void 0 !== AU ? AU : "",
          oU = CU.test(UU),
          yU = wU.test(UU),
          RU = qU.map((UU => "word" === UU.kind ? aU(UU.text) : 1)),
          FU = RU.findLastIndex((UU => UU > 0));
        for (const [CU, wU] of qU.entries()) {
          const UU = "word" === wU.kind,
            qU = RU[CU];
          wU.delayMs = QU;
          for (let RU = 0; PU && RU < qU; RU++) {
            const {
              intonation: DU
            } = PU;
            let VU = FU > 0 ? -DU.declineSemitones * (CU / FU) : 0;
            VU += rU(`${OU(wU.text)}|${RU}`) * DU.variationSemitones;
            const mU = Math.min(1, DU.variationSemitones);
            let KU = PU.glideSemitones,
              eU = 1;
            yU && (VU += DU.exclaimLiftSemitones, eU *= kU), oU && CU === FU && (VU += DU.questionRiseSemitones * (qU > 1 ? .5 + .5 * RU / (qU - 1) : 1), RU === qU - 1 && (KU = Math.abs(KU) + DU.questionRiseSemitones / 2)), UU && JU(wU.text) && (VU += ZU * mU, eU *= MU), qU > 1 && 0 === RU && (VU += TU * mU, eU *= nU), YU.push({
              atMs: QU + RU * pU,
              semitones: VU,
              glideSemitones: KU,
              durationMs: RU < qU - 1 ? Math.min(PU.durationMs, pU * hU) : PU.durationMs,
              level: eU
            })
          }
          QU += qU * pU + (mU.test(wU.text) ? VU : KU.test(wU.text) ? DU : 0)
        }
      }
      return {
        pieces: FU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
          kind: "icon",
          icon: UU.text,
          delayMs: UU.delayMs
        } : {
          kind: "word",
          text: UU.text,
          delayMs: UU.delayMs
        })),
        blips: YU
      }
    }
    var YU = yU(1440),
      QU = yU(1510),
      AU = yU(2343);

    function HU(UU) {
      if ("string" === typeof UU) return UU;
      const oU = QU.e.get().getCurrentLanguageCode();
      return (0, YU.u)(oU, UU.translationKey, (0, YU.q)(UU.params, AU.c.shown))
    }

    function bU(UU) {
      const oU = void 0 === UU.voice ? null : (0, qU.l)(UU.voice),
        yU = oU && (0, qU.i)(oU);
      return {
        plan: GU(HU(UU.line), yU),
        synth: yU
      }
    }

    function xU(UU) {
      const oU = [];
      let yU = [];
      for (const [RU, DU] of UU.entries()) {
        var qU;
        "space" === DU.kind && (" " !== DU.text || "icon" !== (null === (qU = UU[RU + 1]) || void 0 === qU ? void 0 : qU.kind)) ? (yU.length > 0 && oU.push(yU), oU.push([DU]), yU = []) : yU.push(DU)
      }
      return yU.length > 0 && oU.push(yU), oU
    }
  },
  41445: (UU, oU, yU) => {
    function qU(UU, oU, yU) {
      const qU = new Set,
        RU = new ResizeObserver(yU),
        DU = () => {
          const oU = new Set(document.querySelectorAll(UU));
          let DU = !1;
          for (const UU of qU) oU.has(UU) || (RU.unobserve(UU), qU.delete(UU), DU = !0);
          for (const UU of oU) qU.has(UU) || (RU.observe(UU), VU.observe(UU, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), qU.add(UU));
          DU && yU()
        },
        VU = new MutationObserver((oU => {
          oU.some((UU => "attributes" === UU.type)) && yU(), oU.some((oU => function(UU, oU, yU) {
            if ("childList" !== UU.type) return !1;
            for (const qU of UU.addedNodes)
              if (qU instanceof Element && (qU.matches(oU) || qU.querySelector(oU))) return !0;
            for (const qU of UU.removedNodes)
              if (qU instanceof Element)
                for (const UU of yU)
                  if (qU.contains(UU)) return !0;
            return !1
          }(oU, UU, qU))) && DU()
        }));
      VU.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const kU of oU) RU.observe(kU);
      return window.addEventListener("resize", yU), DU(), yU(), () => {
        RU.disconnect(), VU.disconnect(), window.removeEventListener("resize", yU)
      }
    }
    yU.d(oU, {
      b: () => qU
    })
  },
  10639: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => kU,
      c: () => MU
    });
    var qU = yU(21),
      RU = yU(1667),
      DU = yU(99);
    const VU = {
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

    function kU() {
      return (0, DU.isMobile)() && "function" === typeof navigator.vibrate
    }
    const MU = new class {
      constructor(UU) {
        this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(UU, oU) {
        var yU;
        if (!this.deps.enabled()) return;
        const qU = VU[UU],
          RU = null !== oU && void 0 !== oU ? oU : qU.pattern;
        if (null === RU) return void console.warn("No vibration pattern for", UU);
        const DU = this.deps.now();
        DU - this.lastAnyAt < 40 && qU.priority < this.playingPriority || DU - (null !== (yU = this.lastAt.get(UU)) && void 0 !== yU ? yU : -1 / 0) < qU.minGapMs || DU < this.playingUntil && qU.priority < this.playingPriority || (this.lastAt.set(UU, DU), this.lastAnyAt = DU, this.playingUntil = DU + RU.reduce(((UU, oU) => UU + oU), 0), this.playingPriority = qU.priority, this.deps.vibrate(RU))
      }
    }({
      vibrate: UU => {
        navigator.vibrate([...UU])
      },
      now: () => performance.now(),
      enabled: () => kU() && qU.e.get("isTouchScreen") && qU.e.get("clientEscMenuOptions").vibration && !(0, RU.f)()
    })
  },
  41396: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => pU
    });
    var qU = yU(224),
      RU = yU(40554);
    const DU = 1.2,
      VU = {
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
        KZ: .5,
        uRU: !1
      },
      kU = {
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
        KZ: .5,
        uRU: !1
      },
      MU = {
        physicsBodyDimensions: {
          width: qU.f.ew,
          height: qU.f.lw
        },
        hitBoxDimensions: {
          width: qU.f.ew + .4,
          height: qU.f.lw + .6
        },
        eyeHeight: qU.f.lw * qU.f.playerEyeToHeightRatio,
        rideHeight: qU.f.lw - .3,
        KZ: .5,
        uRU: !1
      },
      ZU = {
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
        KZ: .5,
        uRU: !1
      },
      nU = {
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
        KZ: .5,
        uRU: !1
      },
      TU = {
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
        KZ: .5,
        uRU: !1
      },
      hU = {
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
        KZ: .5,
        uRU: !1
      },
      PU = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: qU.f.ew,
            height: qU.f.lw
          },
          hitBoxDimensions: {
            width: qU.f.ew + .4,
            height: qU.f.lw + .6
          },
          eyeHeight: qU.f.lw * qU.f.playerEyeToHeightRatio,
          rideHeight: qU.f.lw - .1,
          KZ: RU.g.KZ,
          uRU: !0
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
        },
        Camel: {
          modelScale: DU,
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
        },
        "Cave Golem": VU,
        "Draugr Zombie": {
          ...MU,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": MU,
        "Frost Golem": VU,
        "Frost Zombie": {
          ...MU,
          defaultPose: "zombie"
        },
        "Frost Skeleton": MU,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: qU.f.ew,
            height: qU.f.lw
          },
          hitBoxDimensions: {
            width: qU.f.ew + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          KZ: .5,
          uRU: !1
        },
        Wolf: ZU,
        Bear: nU,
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
          KZ: .5,
          uRU: !1
        },
        Stag: TU,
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
          KZ: .5,
          uRU: !1
        },
        Gorilla: hU,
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
          KZ: .5,
          uRU: !1
        },
        "Draugr Huntress": MU,
        "Magma Golem": VU,
        "Spirit Golem": VU,
        "Spirit Wolf": ZU,
        "Spirit Bear": nU,
        "Spirit Stag": TU,
        "Spirit Gorilla": hU,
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: qU.f.ew,
            height: qU.f.lw
          },
          hitBoxDimensions: {
            width: qU.f.ew + .4,
            height: qU.f.lw + .6
          },
          eyeHeight: qU.f.lw * qU.f.playerEyeToHeightRatio,
          rideHeight: qU.f.lw - .1,
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: qU.f.ew,
            height: qU.f.lw
          },
          hitBoxDimensions: {
            width: qU.f.ew + .4,
            height: qU.f.lw + .6
          },
          eyeHeight: qU.f.lw * qU.f.playerEyeToHeightRatio,
          rideHeight: qU.f.lw - .1,
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
        },
        Zombie: {
          ...MU,
          defaultPose: "zombie"
        },
        Skeleton: MU,
        Mummy: {
          ...MU,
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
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
          KZ: .5,
          uRU: !1
        },
        "Iron Guardian": kU,
        "Gold Guardian": kU,
        "Diamond Guardian": kU,
        "Moonstone Guardian": kU,
        "Iron Goofy Golem": kU,
        "Gold Goofy Golem": kU,
        "Diamond Goofy Golem": kU,
        "Moonstone Goofy Golem": kU,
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
          KZ: .5,
          uRU: !1
        }
      };

    function pU(UU) {
      return PU[UU]
    }
  },
  39933: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => qU
    });
    const qU = {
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
  6342: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => RU,
      g: () => qU,
      h: () => DU,
      i: () => MU,
      l: () => VU
    });
    const qU = ["sine", "triangle", "square", "sawtooth"],
      RU = 55,
      DU = {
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

    function VU(UU) {
      return "string" !== typeof UU ? UU : Object.hasOwn(DU, UU) ? DU[UU] : null
    }

    function kU(UU, oU, yU) {
      return Math.min(yU, Math.max(oU, UU))
    }

    function MU(UU) {
      const oU = kU(UU.durationMs, 10, 500),
        yU = kU(UU.attackMs, 0, oU),
        {
          intonation: RU
        } = UU;
      return {
        waveform: qU.includes(UU.waveform) ? UU.waveform : "sine",
        pitchHz: kU(UU.pitchHz, 20, 4e3),
        glideSemitones: kU(UU.glideSemitones, -24, 24),
        durationMs: oU,
        attackMs: yU,
        releaseMs: kU(UU.releaseMs, 0, oU - yU),
        lowpassHz: null === UU.lowpassHz ? null : kU(UU.lowpassHz, 20, 2e4),
        volume: kU(UU.volume, 0, 2),
        intonation: {
          variationSemitones: kU(RU.variationSemitones, 0, 6),
          declineSemitones: kU(RU.declineSemitones, 0, 12),
          questionRiseSemitones: kU(RU.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: kU(RU.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: kU(UU.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);