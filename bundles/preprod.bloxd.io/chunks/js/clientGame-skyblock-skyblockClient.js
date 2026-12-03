export const id = 33;
export const ids = [33];
export const modules = {
  6482: (II, RI, sI) => {
    sI.d(RI, {
      e: () => XI,
      h: () => wI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(73),
      eI = sI(1468),
      gI = sI(6491),
      MI = sI(2405),
      OI = sI(3850),
      lI = sI(6493),
      AI = sI(1575);
    const cI = new WeakMap;
    let zI = 0;

    function JI(II) {
      let RI = cI.get(II);
      return void 0 === RI && (RI = zI++, cI.set(II, RI)), RI
    }

    function qI(II) {
      let {
        piece: RI
      } = II;
      return "space" === RI.kind ? (0, AI.jsx)(AI.Fragment, {
        children: RI.text
      }) : (0, AI.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${RI.delayMs}ms`
        },
        children: (0, AI.jsx)(gI.e, {
          text: "icon" === RI.kind ? `[[${RI.icon}]]` : RI.text
        })
      })
    }

    function XI(II) {
      let {
        display: RI
      } = II;
      const {
        selectedLanguage: sI
      } = (0, eI.H)(), WI = (0, TI.useMemo)((() => (0, lI.b)((0, lI.f)(RI).plan.pieces)), [RI, sI.code]);
      return (0, AI.jsxs)("div", {
        className: QI()("Dialogue", {
          DialogueAnimateIn: !1 !== RI.animateIn
        }),
        children: [RI.speakerName && (0, AI.jsx)(MI.c, {
          text: RI.speakerName,
          className: "DialogueSpeaker"
        }), (0, AI.jsx)("p", {
          className: "DialogueLine",
          children: WI.map(((II, RI) => 1 === II.length && "space" === II[0].kind ? II[0].text : (0, AI.jsx)("span", {
            className: "DialogueGlue",
            children: II.map(((II, RI) => (0, AI.jsx)(qI, {
              piece: II
            }, RI)))
          }, RI)))
        })]
      })
    }
    const wI = (0, TI.memo)((function() {
      const II = (0, OI.f)("dialogue");
      return (0, AI.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: II && (0, AI.jsx)(XI, {
          display: II
        }, JI(II))
      })
    }))
  },
  6491: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI
    });
    var WI = sI(73),
      QI = sI(406),
      TI = sI(2579),
      eI = sI(1575);

    function gI(II) {
      let {
        text: RI
      } = II;
      const sI = [];
      let gI = "";
      return (0, QI.yc)(RI).forEach(((II, RI) => {
        if ("string" === typeof II || !(0, TI.h)(II.icon)) return void(gI += "string" === typeof II ? II : II.icon);
        const QI = Math.max(0, gI.trimEnd().search(/\S{1,12}$/));
        sI.push((0, eI.jsxs)(WI.Fragment, {
          children: [gI.slice(0, QI), (0, eI.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [gI.slice(QI), (0, eI.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": II.icon,
              children: (0, eI.jsx)(TI.d, {
                itemName: II.icon,
                amount: 0
              })
            })]
          })]
        }, RI)), gI = ""
      })), sI.push(gI), (0, eI.jsx)(eI.Fragment, {
        children: sI
      })
    }
  },
  36594: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(6034),
      QI = sI(6036);

    function TI(II) {
      let {
        children: RI,
        showing: sI,
        globallyUniqueKey: TI,
        alwaysMountChildren: eI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: MI = !1
      } = II;
      return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
    }
  },
  6493: (II, RI, sI) => {
    sI.d(RI, {
      b: () => CI,
      f: () => LI
    });
    var WI = sI(6500),
      QI = sI(406);
    const TI = 120,
      eI = 260,
      gI = 1.15,
      MI = 1.2,
      OI = 2,
      lI = 1.08,
      AI = .8,
      cI = .95,
      zI = 8,
      JI = "[\"')\\]\u300d\u300f\uff09]*",
      qI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JI}$`),
      XI = new RegExp(`[?\uff1f]${JI}$`),
      wI = new RegExp(`[!\uff01]${JI}$`),
      EI = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      kI = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      bI = new RegExp(`[${kI}]`),
      xI = new RegExp(`[${kI}]|[^${kI}]+`, "g"),
      SI = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function HI(II) {
      let RI = 2166136261;
      for (let sI = 0; sI < II.length; sI++) RI ^= II.charCodeAt(sI), RI = Math.imul(RI, 16777619);
      return (RI >>> 0) / 4294967295 * 2 - 1
    }

    function pI(II) {
      var RI;
      if (bI.test(II)) return 1;
      const sI = II.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        WI = sI.replace(/[^0-9]/g, "");
      if (WI.length > 0 && !/\p{L}/u.test(sI)) return Math.min(WI.length, 4);
      const QI = null !== (RI = sI.match(SI)) && void 0 !== RI ? RI : [];
      if (0 === QI.length) {
        var TI, eI;
        const II = null !== (TI = null === (eI = sI.match(/\p{L}/gu)) || void 0 === eI ? void 0 : eI.length) && void 0 !== TI ? TI : 0;
        return 0 === II ? 0 : Math.min(Math.max(1, Math.round(II / 2.5)), zI)
      }
      const gI = sI.replace(/[^\p{L}]/gu, ""),
        MI = QI.length > 1 && "e" === QI.at(-1) && gI.endsWith("e") && !gI.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(II.replace(/[^\p{L}]/gu, ""));
      return Math.min(QI.length - (MI ? 1 : 0), zI)
    }

    function vI(II) {
      return II.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function KI(II) {
      const RI = II.replace(/[^\p{L}]/gu, "");
      return RI.length >= 2 && RI === RI.toUpperCase() && RI !== RI.toLowerCase()
    }

    function rI(II, RI) {
      var sI;
      const zI = RI && (0, WI.o)(RI),
        JI = null !== (sI = null === zI || void 0 === zI ? void 0 : zI.syllableMs) && void 0 !== sI ? sI : WI.e,
        kI = function(II) {
          const RI = [];
          for (const WI of (0, QI.yc)(II))
            if ("string" === typeof WI)
              for (const II of WI.split(/(\s+)/)) {
                if ("" === II) continue;
                if (/^\s+$/.test(II)) {
                  RI.push({
                    kind: "space",
                    text: II
                  });
                  continue
                }
                if (!bI.test(II)) {
                  RI.push({
                    kind: "word",
                    text: II,
                    delayMs: 0
                  });
                  continue
                }
                let WI = !0;
                for (const QI of null !== (sI = II.match(xI)) && void 0 !== sI ? sI : []) {
                  var sI;
                  const II = RI.at(-1);
                  WI || "word" !== (null === II || void 0 === II ? void 0 : II.kind) || bI.test(QI) || /[\p{L}\p{N}]/u.test(QI) ? (WI || RI.push({
                    kind: "space",
                    text: "\u200b"
                  }), RI.push({
                    kind: "word",
                    text: QI,
                    delayMs: 0
                  }), WI = !1) : II.text += QI
                }
              } else RI.push({
                kind: "icon",
                text: WI.icon,
                delayMs: 0
              });
          return RI
        }(II),
        SI = [];
      let rI = [];
      for (const WI of kI) "space" !== WI.kind && (rI.push(WI), qI.test(WI.text) && (SI.push(rI), rI = []));
      SI.push(rI);
      const dI = [];
      let jI = 0;
      for (const WI of SI) {
        var nI, ZI;
        const II = null !== (nI = null === (ZI = WI.at(-1)) || void 0 === ZI ? void 0 : ZI.text) && void 0 !== nI ? nI : "",
          RI = XI.test(II),
          sI = wI.test(II),
          QI = WI.map((II => "word" === II.kind ? pI(II.text) : 1)),
          kI = QI.findLastIndex((II => II > 0));
        for (const [XI, wI] of WI.entries()) {
          const II = "word" === wI.kind,
            WI = QI[XI];
          wI.delayMs = jI;
          for (let QI = 0; zI && QI < WI; QI++) {
            const {
              intonation: TI
            } = zI;
            let eI = kI > 0 ? -TI.declineSemitones * (XI / kI) : 0;
            eI += HI(`${vI(wI.text)}|${QI}`) * TI.variationSemitones;
            const qI = Math.min(1, TI.variationSemitones);
            let EI = zI.glideSemitones,
              bI = 1;
            sI && (eI += TI.exclaimLiftSemitones, bI *= gI), RI && XI === kI && (eI += TI.questionRiseSemitones * (WI > 1 ? .5 + .5 * QI / (WI - 1) : 1), QI === WI - 1 && (EI = Math.abs(EI) + TI.questionRiseSemitones / 2)), II && KI(wI.text) && (eI += OI * qI, bI *= MI), WI > 1 && 0 === QI && (eI += AI * qI, bI *= lI), dI.push({
              atMs: jI + QI * JI,
              semitones: eI,
              glideSemitones: EI,
              durationMs: QI < WI - 1 ? Math.min(zI.durationMs, JI * cI) : zI.durationMs,
              level: bI
            })
          }
          jI += WI * JI + (qI.test(wI.text) ? eI : EI.test(wI.text) ? TI : 0)
        }
      }
      return {
        pieces: kI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
          kind: "icon",
          icon: II.text,
          delayMs: II.delayMs
        } : {
          kind: "word",
          text: II.text,
          delayMs: II.delayMs
        })),
        blips: dI
      }
    }
    var dI = sI(1468),
      jI = sI(1525),
      nI = sI(2456);

    function ZI(II) {
      if ("string" === typeof II) return II;
      const RI = jI.e.get().getCurrentLanguageCode();
      return (0, dI.v)(RI, II.translationKey, (0, dI.t)(II.params, nI.e.shown))
    }

    function LI(II) {
      const RI = void 0 === II.voice ? null : (0, WI.q)(II.voice),
        sI = RI && (0, WI.o)(RI);
      return {
        plan: rI(ZI(II.line), sI),
        synth: sI
      }
    }

    function CI(II) {
      const RI = [];
      let sI = [];
      for (const [QI, TI] of II.entries()) {
        var WI;
        "space" === TI.kind && (" " !== TI.text || "icon" !== (null === (WI = II[QI + 1]) || void 0 === WI ? void 0 : WI.kind)) ? (sI.length > 0 && RI.push(sI), RI.push([TI]), sI = []) : sI.push(TI)
      }
      return sI.length > 0 && RI.push(sI), RI
    }
  },
  41712: (II, RI, sI) => {
    function WI(II, RI, sI) {
      const WI = new Set,
        QI = new ResizeObserver(sI),
        TI = () => {
          const RI = new Set(document.querySelectorAll(II));
          let TI = !1;
          for (const II of WI) RI.has(II) || (QI.unobserve(II), WI.delete(II), TI = !0);
          for (const II of RI) WI.has(II) || (QI.observe(II), eI.observe(II, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), WI.add(II));
          TI && sI()
        },
        eI = new MutationObserver((RI => {
          RI.some((II => "attributes" === II.type)) && sI(), RI.some((RI => function(II, RI, sI) {
            if ("childList" !== II.type) return !1;
            for (const WI of II.addedNodes)
              if (WI instanceof Element && (WI.matches(RI) || WI.querySelector(RI))) return !0;
            for (const WI of II.removedNodes)
              if (WI instanceof Element)
                for (const II of sI)
                  if (WI.contains(II)) return !0;
            return !1
          }(RI, II, WI))) && TI()
        }));
      eI.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const gI of RI) QI.observe(gI);
      return window.addEventListener("resize", sI), TI(), sI(), () => {
        QI.disconnect(), eI.disconnect(), window.removeEventListener("resize", sI)
      }
    }
    sI.d(RI, {
      d: () => WI
    })
  },
  10886: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      d: () => MI
    });
    var WI = sI(30),
      QI = sI(1686),
      TI = sI(117);
    const eI = {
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

    function gI() {
      return (0, TI.isMobile)() && "function" === typeof navigator.vibrate
    }
    const MI = new class {
      constructor(II) {
        this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(II, RI) {
        var sI;
        if (!this.deps.enabled()) return;
        const WI = eI[II],
          QI = null !== RI && void 0 !== RI ? RI : WI.pattern;
        if (null === QI) return void console.warn("No vibration pattern for", II);
        const TI = this.deps.now();
        TI - this.lastAnyAt < 40 && WI.priority < this.playingPriority || TI - (null !== (sI = this.lastAt.get(II)) && void 0 !== sI ? sI : -1 / 0) < WI.minGapMs || TI < this.playingUntil && WI.priority < this.playingPriority || (this.lastAt.set(II, TI), this.lastAnyAt = TI, this.playingUntil = TI + QI.reduce(((II, RI) => II + RI), 0), this.playingPriority = WI.priority, this.deps.vibrate(QI))
      }
    }({
      vibrate: II => {
        navigator.vibrate([...II])
      },
      now: () => performance.now(),
      enabled: () => gI() && WI.b.get("isTouchScreen") && WI.b.get("clientEscMenuOptions").vibration && !(0, QI.e)()
    })
  },
  41656: (II, RI, sI) => {
    sI.d(RI, {
      c: () => JI
    });
    var WI = sI(237),
      QI = sI(40815);
    const TI = 1.2,
      eI = {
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
        yl: .5,
        EQI: !1
      },
      gI = {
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
        yl: .5,
        EQI: !1
      },
      MI = {
        physicsBodyDimensions: {
          width: WI.i.ew,
          height: WI.i.gw
        },
        hitBoxDimensions: {
          width: WI.i.ew + .4,
          height: WI.i.gw + .6
        },
        eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
        rideHeight: WI.i.gw - .3,
        yl: .5,
        EQI: !1
      },
      OI = {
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
        yl: .5,
        EQI: !1
      },
      lI = {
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
        yl: .5,
        EQI: !1
      },
      AI = {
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
        yl: .5,
        EQI: !1
      },
      cI = {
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
        yl: .5,
        EQI: !1
      },
      zI = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: WI.i.ew,
            height: WI.i.gw
          },
          hitBoxDimensions: {
            width: WI.i.ew + .4,
            height: WI.i.gw + .6
          },
          eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
          rideHeight: WI.i.gw - .1,
          yl: QI.d.yl,
          EQI: !0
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        Camel: {
          modelScale: TI,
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        "Cave Golem": eI,
        "Draugr Zombie": {
          ...MI,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": MI,
        "Frost Golem": eI,
        "Frost Zombie": {
          ...MI,
          defaultPose: "zombie"
        },
        "Frost Skeleton": MI,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: WI.i.ew,
            height: WI.i.gw
          },
          hitBoxDimensions: {
            width: WI.i.ew + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          yl: .5,
          EQI: !1
        },
        Wolf: OI,
        Bear: lI,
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
          yl: .5,
          EQI: !1
        },
        Stag: AI,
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
          yl: .5,
          EQI: !1
        },
        Gorilla: cI,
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
          yl: .5,
          EQI: !1
        },
        "Draugr Huntress": MI,
        "Magma Golem": eI,
        "Spirit Golem": eI,
        "Spirit Wolf": OI,
        "Spirit Bear": lI,
        "Spirit Stag": AI,
        "Spirit Gorilla": cI,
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: WI.i.ew,
            height: WI.i.gw
          },
          hitBoxDimensions: {
            width: WI.i.ew + .4,
            height: WI.i.gw + .6
          },
          eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
          rideHeight: WI.i.gw - .1,
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: WI.i.ew,
            height: WI.i.gw
          },
          hitBoxDimensions: {
            width: WI.i.ew + .4,
            height: WI.i.gw + .6
          },
          eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
          rideHeight: WI.i.gw - .1,
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        Zombie: {
          ...MI,
          defaultPose: "zombie"
        },
        Skeleton: MI,
        Mummy: {
          ...MI,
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        "Iron Guardian": gI,
        "Gold Guardian": gI,
        "Diamond Guardian": gI,
        "Moonstone Guardian": gI,
        "Iron Goofy Golem": gI,
        "Gold Goofy Golem": gI,
        "Diamond Goofy Golem": gI,
        "Moonstone Goofy Golem": gI,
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
          yl: .5,
          EQI: !1
        }
      };

    function JI(II) {
      return zI[II]
    }
  },
  40211: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = {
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
  6500: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      g: () => WI,
      k: () => TI,
      o: () => MI,
      q: () => eI
    });
    const WI = ["sine", "triangle", "square", "sawtooth"],
      QI = 55,
      TI = {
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

    function eI(II) {
      return "string" !== typeof II ? II : Object.hasOwn(TI, II) ? TI[II] : null
    }

    function gI(II, RI, sI) {
      return Math.min(sI, Math.max(RI, II))
    }

    function MI(II) {
      const RI = gI(II.durationMs, 10, 500),
        sI = gI(II.attackMs, 0, RI),
        {
          intonation: QI
        } = II;
      return {
        waveform: WI.includes(II.waveform) ? II.waveform : "sine",
        pitchHz: gI(II.pitchHz, 20, 4e3),
        glideSemitones: gI(II.glideSemitones, -24, 24),
        durationMs: RI,
        attackMs: sI,
        releaseMs: gI(II.releaseMs, 0, RI - sI),
        lowpassHz: null === II.lowpassHz ? null : gI(II.lowpassHz, 20, 2e4),
        volume: gI(II.volume, 0, 2),
        intonation: {
          variationSemitones: gI(QI.variationSemitones, 0, 6),
          declineSemitones: gI(QI.declineSemitones, 0, 12),
          questionRiseSemitones: gI(QI.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: gI(QI.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: gI(II.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);