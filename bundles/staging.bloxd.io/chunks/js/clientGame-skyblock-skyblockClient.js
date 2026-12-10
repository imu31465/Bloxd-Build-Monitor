export const id = 33;
export const ids = [33];
export const modules = {
  7261: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => TN,
      f: () => hN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(77),
      uN = eN(1441),
      KN = eN(7265),
      HN = eN(2386),
      FN = eN(4004),
      fN = eN(7273),
      rN = eN(1521);
    const dN = new WeakMap;
    let LN = 0;

    function BN(NN) {
      let nN = dN.get(NN);
      return void 0 === nN && (nN = LN++, dN.set(NN, nN)), nN
    }

    function jN(NN) {
      let {
        piece: nN
      } = NN;
      return "space" === nN.kind ? (0, rN.jsx)(rN.Fragment, {
        children: nN.text
      }) : (0, rN.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${nN.delayMs}ms`
        },
        children: (0, rN.jsx)(KN.d, {
          text: "icon" === nN.kind ? `[[${nN.icon}]]` : nN.text
        })
      })
    }

    function TN(NN) {
      let {
        display: nN
      } = NN;
      const {
        selectedLanguage: eN
      } = (0, uN.D)(), tN = (0, VN.useMemo)((() => (0, fN.c)((0, fN.e)(nN).plan.pieces)), [nN, eN.code]);
      return (0, rN.jsxs)("div", {
        className: ON()("Dialogue", {
          DialogueAnimateIn: !1 !== nN.animateIn
        }),
        children: [nN.speakerName && (0, rN.jsx)(HN.b, {
          text: nN.speakerName,
          className: "DialogueSpeaker"
        }), (0, rN.jsx)("p", {
          className: "DialogueLine",
          children: tN.map(((NN, nN) => 1 === NN.length && "space" === NN[0].kind ? NN[0].text : (0, rN.jsx)("span", {
            className: "DialogueGlue",
            children: NN.map(((NN, nN) => (0, rN.jsx)(jN, {
              piece: NN
            }, nN)))
          }, nN)))
        })]
      })
    }
    const hN = (0, VN.memo)((function() {
      const NN = (0, FN.k)("dialogue");
      return (0, rN.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: NN && (0, rN.jsx)(TN, {
          display: NN
        }, BN(NN))
      })
    }))
  },
  7265: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN
    });
    var tN = eN(77),
      ON = eN(435),
      VN = eN(2573),
      uN = eN(1521);

    function KN(NN) {
      let {
        text: nN
      } = NN;
      const eN = [];
      let KN = "";
      return (0, ON.jc)(nN).forEach(((NN, nN) => {
        if ("string" === typeof NN || !(0, VN.h)(NN.icon)) return void(KN += "string" === typeof NN ? NN : NN.icon);
        const ON = Math.max(0, KN.trimEnd().search(/\S{1,12}$/));
        eN.push((0, uN.jsxs)(tN.Fragment, {
          children: [KN.slice(0, ON), (0, uN.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [KN.slice(ON), (0, uN.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": NN.icon,
              children: (0, uN.jsx)(VN.e, {
                itemName: NN.icon,
                amount: 0
              })
            })]
          })]
        }, nN)), KN = ""
      })), eN.push(KN), (0, uN.jsx)(uN.Fragment, {
        children: eN
      })
    }
  },
  37406: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(6491),
      ON = eN(6499);

    function VN(NN) {
      let {
        children: nN,
        showing: eN,
        globallyUniqueKey: VN,
        alwaysMountChildren: uN = !1,
        doGameplayStartStopOnShow: KN = !0,
        keepsMovement: HN = !1
      } = NN;
      return (0, ON.e)(!0, eN, VN, HN), (0, tN.e)(KN, eN), eN || uN ? nN : null
    }
  },
  7273: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => MN,
      e: () => CN
    });
    var tN = eN(7275),
      ON = eN(435);
    const VN = 120,
      uN = 260,
      KN = 1.15,
      HN = 1.2,
      FN = 2,
      fN = 1.08,
      rN = .8,
      dN = .95,
      LN = 8,
      BN = "[\"')\\]\u300d\u300f\uff09]*",
      jN = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${BN}$`),
      TN = new RegExp(`[?\uff1f]${BN}$`),
      hN = new RegExp(`[!\uff01]${BN}$`),
      RN = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      XN = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      YN = new RegExp(`[${XN}]`),
      gN = new RegExp(`[${XN}]|[^${XN}]+`, "g"),
      JN = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function iN(NN) {
      let nN = 2166136261;
      for (let eN = 0; eN < NN.length; eN++) nN ^= NN.charCodeAt(eN), nN = Math.imul(nN, 16777619);
      return (nN >>> 0) / 4294967295 * 2 - 1
    }

    function wN(NN) {
      var nN;
      if (YN.test(NN)) return 1;
      const eN = NN.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        tN = eN.replace(/[^0-9]/g, "");
      if (tN.length > 0 && !/\p{L}/u.test(eN)) return Math.min(tN.length, 4);
      const ON = null !== (nN = eN.match(JN)) && void 0 !== nN ? nN : [];
      if (0 === ON.length) {
        var VN, uN;
        const NN = null !== (VN = null === (uN = eN.match(/\p{L}/gu)) || void 0 === uN ? void 0 : uN.length) && void 0 !== VN ? VN : 0;
        return 0 === NN ? 0 : Math.min(Math.max(1, Math.round(NN / 2.5)), LN)
      }
      const KN = eN.replace(/[^\p{L}]/gu, ""),
        HN = ON.length > 1 && "e" === ON.at(-1) && KN.endsWith("e") && !KN.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(NN.replace(/[^\p{L}]/gu, ""));
      return Math.min(ON.length - (HN ? 1 : 0), LN)
    }

    function ZN(NN) {
      return NN.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function bN(NN) {
      const nN = NN.replace(/[^\p{L}]/gu, "");
      return nN.length >= 2 && nN === nN.toUpperCase() && nN !== nN.toLowerCase()
    }

    function GN(NN, nN) {
      var eN;
      const LN = nN && (0, tN.k)(nN),
        BN = null !== (eN = null === LN || void 0 === LN ? void 0 : LN.syllableMs) && void 0 !== eN ? eN : tN.b,
        XN = function(NN) {
          const nN = [];
          for (const tN of (0, ON.jc)(NN))
            if ("string" === typeof tN)
              for (const NN of tN.split(/(\s+)/)) {
                if ("" === NN) continue;
                if (/^\s+$/.test(NN)) {
                  nN.push({
                    kind: "space",
                    text: NN
                  });
                  continue
                }
                if (!YN.test(NN)) {
                  nN.push({
                    kind: "word",
                    text: NN,
                    delayMs: 0
                  });
                  continue
                }
                let tN = !0;
                for (const ON of null !== (eN = NN.match(gN)) && void 0 !== eN ? eN : []) {
                  var eN;
                  const NN = nN.at(-1);
                  tN || "word" !== (null === NN || void 0 === NN ? void 0 : NN.kind) || YN.test(ON) || /[\p{L}\p{N}]/u.test(ON) ? (tN || nN.push({
                    kind: "space",
                    text: "\u200b"
                  }), nN.push({
                    kind: "word",
                    text: ON,
                    delayMs: 0
                  }), tN = !1) : NN.text += ON
                }
              } else nN.push({
                kind: "icon",
                text: tN.icon,
                delayMs: 0
              });
          return nN
        }(NN),
        JN = [];
      let GN = [];
      for (const tN of XN) "space" !== tN.kind && (GN.push(tN), jN.test(tN.text) && (JN.push(GN), GN = []));
      JN.push(GN);
      const sN = [];
      let cN = 0;
      for (const tN of JN) {
        var oN, yN;
        const NN = null !== (oN = null === (yN = tN.at(-1)) || void 0 === yN ? void 0 : yN.text) && void 0 !== oN ? oN : "",
          nN = TN.test(NN),
          eN = hN.test(NN),
          ON = tN.map((NN => "word" === NN.kind ? wN(NN.text) : 1)),
          XN = ON.findLastIndex((NN => NN > 0));
        for (const [TN, hN] of tN.entries()) {
          const NN = "word" === hN.kind,
            tN = ON[TN];
          hN.delayMs = cN;
          for (let ON = 0; LN && ON < tN; ON++) {
            const {
              intonation: VN
            } = LN;
            let uN = XN > 0 ? -VN.declineSemitones * (TN / XN) : 0;
            uN += iN(`${ZN(hN.text)}|${ON}`) * VN.variationSemitones;
            const jN = Math.min(1, VN.variationSemitones);
            let RN = LN.glideSemitones,
              YN = 1;
            eN && (uN += VN.exclaimLiftSemitones, YN *= KN), nN && TN === XN && (uN += VN.questionRiseSemitones * (tN > 1 ? .5 + .5 * ON / (tN - 1) : 1), ON === tN - 1 && (RN = Math.abs(RN) + VN.questionRiseSemitones / 2)), NN && bN(hN.text) && (uN += FN * jN, YN *= HN), tN > 1 && 0 === ON && (uN += rN * jN, YN *= fN), sN.push({
              atMs: cN + ON * BN,
              semitones: uN,
              glideSemitones: RN,
              durationMs: ON < tN - 1 ? Math.min(LN.durationMs, BN * dN) : LN.durationMs,
              level: YN
            })
          }
          cN += tN * BN + (jN.test(hN.text) ? uN : RN.test(hN.text) ? VN : 0)
        }
      }
      return {
        pieces: XN.map((NN => "space" === NN.kind ? NN : "icon" === NN.kind ? {
          kind: "icon",
          icon: NN.text,
          delayMs: NN.delayMs
        } : {
          kind: "word",
          text: NN.text,
          delayMs: NN.delayMs
        })),
        blips: sN
      }
    }
    var sN = eN(1441),
      cN = eN(1485),
      oN = eN(2435);

    function yN(NN) {
      if ("string" === typeof NN) return NN;
      const nN = cN.f.get().getCurrentLanguageCode();
      return (0, sN.r)(nN, NN.translationKey, (0, sN.n)(NN.params, oN.d.shown))
    }

    function CN(NN) {
      const nN = void 0 === NN.voice ? null : (0, tN.n)(NN.voice),
        eN = nN && (0, tN.k)(nN);
      return {
        plan: GN(yN(NN.line), eN),
        synth: eN
      }
    }

    function MN(NN) {
      const nN = [];
      let eN = [];
      for (const [ON, VN] of NN.entries()) {
        var tN;
        "space" === VN.kind && (" " !== VN.text || "icon" !== (null === (tN = NN[ON + 1]) || void 0 === tN ? void 0 : tN.kind)) ? (eN.length > 0 && nN.push(eN), nN.push([VN]), eN = []) : eN.push(VN)
      }
      return eN.length > 0 && nN.push(eN), nN
    }
  },
  42743: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      const tN = new Set,
        ON = new ResizeObserver(eN),
        VN = () => {
          const nN = new Set(document.querySelectorAll(NN));
          let VN = !1;
          for (const NN of tN) nN.has(NN) || (ON.unobserve(NN), tN.delete(NN), VN = !0);
          for (const NN of nN) tN.has(NN) || (ON.observe(NN), uN.observe(NN, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), tN.add(NN));
          VN && eN()
        },
        uN = new MutationObserver((nN => {
          nN.some((NN => "attributes" === NN.type)) && eN(), nN.some((nN => function(NN, nN, eN) {
            if ("childList" !== NN.type) return !1;
            for (const tN of NN.addedNodes)
              if (tN instanceof Element && (tN.matches(nN) || tN.querySelector(nN))) return !0;
            for (const tN of NN.removedNodes)
              if (tN instanceof Element)
                for (const NN of eN)
                  if (tN.contains(NN)) return !0;
            return !1
          }(nN, NN, tN))) && VN()
        }));
      uN.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const KN of nN) ON.observe(KN);
      return window.addEventListener("resize", eN), VN(), eN(), () => {
        ON.disconnect(), uN.disconnect(), window.removeEventListener("resize", eN)
      }
    }
    eN.d(nN, {
      d: () => tN
    })
  },
  11707: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      g: () => HN
    });
    var tN = eN(21),
      ON = eN(1650),
      VN = eN(125);
    const uN = {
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

    function KN() {
      return (0, VN.isMobile)() && "function" === typeof navigator.vibrate
    }
    const HN = new class {
      constructor(NN) {
        this.deps = NN, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(NN, nN) {
        var eN;
        if (!this.deps.enabled()) return;
        const tN = uN[NN],
          ON = null !== nN && void 0 !== nN ? nN : tN.pattern;
        if (null === ON) return void console.warn("No vibration pattern for", NN);
        const VN = this.deps.now();
        VN - this.lastAnyAt < 40 && tN.priority < this.playingPriority || VN - (null !== (eN = this.lastAt.get(NN)) && void 0 !== eN ? eN : -1 / 0) < tN.minGapMs || VN < this.playingUntil && tN.priority < this.playingPriority || (this.lastAt.set(NN, VN), this.lastAnyAt = VN, this.playingUntil = VN + ON.reduce(((NN, nN) => NN + nN), 0), this.playingPriority = tN.priority, this.deps.vibrate(ON))
      }
    }({
      vibrate: NN => {
        navigator.vibrate([...NN])
      },
      now: () => performance.now(),
      enabled: () => KN() && tN.d.get("isTouchScreen") && tN.d.get("clientEscMenuOptions").vibration && !(0, ON.c)()
    })
  },
  42688: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      f: () => BN
    });
    var tN = eN(888),
      ON = eN(41842);
    const VN = 1.2,
      uN = {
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
        aF: .5,
        zON: !1
      },
      KN = {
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
        aF: .5,
        zON: !1
      },
      HN = {
        physicsBodyDimensions: {
          width: tN.d.Rh,
          height: tN.d.Xh
        },
        hitBoxDimensions: {
          width: tN.d.Rh + .4,
          height: tN.d.Xh + .6
        },
        eyeHeight: tN.d.Xh * tN.d.playerEyeToHeightRatio,
        rideHeight: tN.d.Xh - .3,
        aF: .5,
        zON: !1
      },
      FN = {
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
        aF: .5,
        zON: !1
      },
      fN = {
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
        aF: .5,
        zON: !1
      },
      rN = {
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
        aF: .5,
        zON: !1
      },
      dN = {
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
        aF: .5,
        zON: !1
      },
      LN = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: tN.d.Rh,
            height: tN.d.Xh
          },
          hitBoxDimensions: {
            width: tN.d.Rh + .4,
            height: tN.d.Xh + .6
          },
          eyeHeight: tN.d.Xh * tN.d.playerEyeToHeightRatio,
          rideHeight: tN.d.Xh - .1,
          aF: ON.g.aF,
          zON: !0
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        Camel: {
          modelScale: VN,
          physicsBodyDimensions: {
            width: .5 * VN,
            height: 2.1 * VN
          },
          hitBoxDimensions: {
            width: 1.6 * VN,
            height: 2.3 * VN
          },
          eyeHeight: 2.1 * VN,
          rideHeight: 1.5 * VN,
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        "Cave Golem": uN,
        "Draugr Zombie": {
          ...HN,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": HN,
        "Frost Golem": uN,
        "Frost Zombie": {
          ...HN,
          defaultPose: "zombie"
        },
        "Frost Skeleton": HN,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: tN.d.Rh,
            height: tN.d.Xh
          },
          hitBoxDimensions: {
            width: tN.d.Rh + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          aF: .5,
          zON: !1
        },
        Wolf: FN,
        Bear: fN,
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
          aF: .5,
          zON: !1
        },
        Stag: rN,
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
          aF: .5,
          zON: !1
        },
        Gorilla: dN,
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
          aF: .5,
          zON: !1
        },
        "Draugr Huntress": HN,
        "Magma Golem": uN,
        "Spirit Golem": uN,
        "Spirit Wolf": FN,
        "Spirit Bear": fN,
        "Spirit Stag": rN,
        "Spirit Gorilla": dN,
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: tN.d.Rh,
            height: tN.d.Xh
          },
          hitBoxDimensions: {
            width: tN.d.Rh + .4,
            height: tN.d.Xh + .6
          },
          eyeHeight: tN.d.Xh * tN.d.playerEyeToHeightRatio,
          rideHeight: tN.d.Xh - .1,
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: tN.d.Rh,
            height: tN.d.Xh
          },
          hitBoxDimensions: {
            width: tN.d.Rh + .4,
            height: tN.d.Xh + .6
          },
          eyeHeight: tN.d.Xh * tN.d.playerEyeToHeightRatio,
          rideHeight: tN.d.Xh - .1,
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        Zombie: {
          ...HN,
          defaultPose: "zombie"
        },
        Skeleton: HN,
        Mummy: {
          ...HN,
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        "Iron Guardian": KN,
        "Gold Guardian": KN,
        "Diamond Guardian": KN,
        "Moonstone Guardian": KN,
        "Iron Goofy Golem": KN,
        "Gold Goofy Golem": KN,
        "Diamond Goofy Golem": KN,
        "Moonstone Goofy Golem": KN,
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
          aF: .5,
          zON: !1
        }
      };

    function BN(NN) {
      return LN[NN]
    }
  },
  41224: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    const tN = {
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
  41986: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      f: () => jN,
      i: () => XN,
      j: () => LN,
      k: () => rN,
      n: () => KN,
      q: () => hN,
      s: () => HN,
      w: () => dN
    });
    var tN = eN(12234),
      ON = eN(12141);
    const VN = tN.m.map((NN => {
        const nN = (0, tN.h)(NN.source, NN.reach).map((NN => ON.j[NN].id)),
          eN = "water" === NN.family;
        return Object.freeze({
          name: NN.kind,
          family: NN.family,
          reach: NN.reach,
          stepTicks: eN ? 5 : 10,
          slopeDistance: eN ? 4 : 2,
          sourceId: ON.j[NN.source].id,
          fallingId: ON.j[(0, tN.d)(NN.source)].id,
          flowingIds: Object.freeze(nN),
          makesSources: eN,
          stillId: ON.j[NN.still].id
        })
      })),
      uN = new Map;
    for (const YN of VN) uN.set(YN.sourceId, Object.freeze({
      kind: YN,
      state: "source",
      fL: 0
    })), uN.set(YN.fallingId, Object.freeze({
      kind: YN,
      state: "falling",
      fL: 0
    })), YN.flowingIds.forEach(((NN, nN) => {
      uN.set(NN, Object.freeze({
        kind: YN,
        state: "flowing",
        fL: nN + 1
      }))
    }));

    function KN(NN) {
      return VN.find((nN => nN.name === NN))
    }

    function HN(NN) {
      return null === NN ? void 0 : uN.get(NN)
    }
    const FN = new Uint8Array(65536);
    for (const [YN, gN] of uN) FN[YN] = "source" === gN.state ? 1 : 2;
    const fN = new Map;
    for (const YN of VN) fN.set(YN.stillId, YN.family);

    function rN(NN) {
      var nN, eN;
      return null !== (nN = null === (eN = HN(NN)) || void 0 === eN ? void 0 : eN.kind.family) && void 0 !== nN ? nN : dN(NN)
    }

    function dN(NN) {
      var nN;
      return null === NN ? null : null !== (nN = fN.get(NN)) && void 0 !== nN ? nN : null
    }
    ON.j.Obsidian.id, ON.j["Messy Stone"].id;

    function LN(NN) {
      return VN.filter((nN => nN.family === NN)).flatMap((NN => [NN.stillId, NN.sourceId, NN.fallingId, ...NN.flowingIds]))
    }
    const BN = 64,
      jN = 48,
      TN = 15;

    function hN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let NN = 0;
        for (const nN of VN) NN = Math.max(NN, nN.stillId, nN.sourceId, nN.fallingId, ...nN.flowingIds);
        return NN
      }() + 1;
      const nN = new Uint8Array(NN);
      for (const tN of VN) {
        const ON = ("water" === tN.family ? 1 : 2) << 4;
        for (const eN of [tN.stillId, tN.sourceId]) eN < NN && (nN[eN] = ON);
        for (const VN of [tN.fallingId, ...tN.flowingIds]) VN < NN && (nN[VN] = ON | BN | ("flowing" !== (eN = uN.get(VN)).state ? 0 : 2 + Math.round(12 * eN.fL / eN.kind.reach)))
      }
      var eN;
      return nN
    }
    let RN = null;

    function XN() {
      return RN ??= hN(), RN
    }
  },
  7275: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      f: () => tN,
      h: () => VN,
      k: () => HN,
      n: () => uN
    });
    const tN = ["sine", "triangle", "square", "sawtooth"],
      ON = 55,
      VN = {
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

    function uN(NN) {
      return "string" !== typeof NN ? NN : Object.hasOwn(VN, NN) ? VN[NN] : null
    }

    function KN(NN, nN, eN) {
      return Math.min(eN, Math.max(nN, NN))
    }

    function HN(NN) {
      const nN = KN(NN.durationMs, 10, 500),
        eN = KN(NN.attackMs, 0, nN),
        {
          intonation: ON
        } = NN;
      return {
        waveform: tN.includes(NN.waveform) ? NN.waveform : "sine",
        pitchHz: KN(NN.pitchHz, 20, 4e3),
        glideSemitones: KN(NN.glideSemitones, -24, 24),
        durationMs: nN,
        attackMs: eN,
        releaseMs: KN(NN.releaseMs, 0, nN - eN),
        lowpassHz: null === NN.lowpassHz ? null : KN(NN.lowpassHz, 20, 2e4),
        volume: KN(NN.volume, 0, 2),
        intonation: {
          variationSemitones: KN(ON.variationSemitones, 0, 6),
          declineSemitones: KN(ON.declineSemitones, 0, 12),
          questionRiseSemitones: KN(ON.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: KN(ON.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: KN(NN.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);