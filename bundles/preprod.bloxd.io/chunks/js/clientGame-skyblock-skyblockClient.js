export const id = 33;
export const ids = [33];
export const modules = {
  6861: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => kb,
      d: () => ib
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(73),
      Sb = Qb(1477),
      rb = Qb(6864),
      fb = Qb(2367),
      mb = Qb(3813),
      Ab = Qb(6870),
      Fb = Qb(1569);
    const wb = new WeakMap;
    let Xb = 0;

    function Gb(bb) {
      let Lb = wb.get(bb);
      return void 0 === Lb && (Lb = Xb++, wb.set(bb, Lb)), Lb
    }

    function Tb(bb) {
      let {
        piece: Lb
      } = bb;
      return "space" === Lb.kind ? (0, Fb.jsx)(Fb.Fragment, {
        children: Lb.text
      }) : (0, Fb.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Lb.delayMs}ms`
        },
        children: (0, Fb.jsx)(rb.e, {
          text: "icon" === Lb.kind ? `[[${Lb.icon}]]` : Lb.text
        })
      })
    }

    function kb(bb) {
      let {
        display: Lb
      } = bb;
      const {
        selectedLanguage: Qb
      } = (0, Sb.F)(), Yb = (0, Hb.useMemo)((() => (0, Ab.e)((0, Ab.h)(Lb).plan.pieces)), [Lb, Qb.code]);
      return (0, Fb.jsxs)("div", {
        className: Vb()("Dialogue", {
          DialogueAnimateIn: !1 !== Lb.animateIn
        }),
        children: [Lb.speakerName && (0, Fb.jsx)(fb.d, {
          text: Lb.speakerName,
          className: "DialogueSpeaker"
        }), (0, Fb.jsx)("p", {
          className: "DialogueLine",
          children: Yb.map(((bb, Lb) => 1 === bb.length && "space" === bb[0].kind ? bb[0].text : (0, Fb.jsx)("span", {
            className: "DialogueGlue",
            children: bb.map(((bb, Lb) => (0, Fb.jsx)(Tb, {
              piece: bb
            }, Lb)))
          }, Lb)))
        })]
      })
    }
    const ib = (0, Hb.memo)((function() {
      const bb = (0, mb.j)("dialogue");
      return (0, Fb.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: bb && (0, Fb.jsx)(kb, {
          display: bb
        }, Gb(bb))
      })
    }))
  },
  6864: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb
    });
    var Yb = Qb(73),
      Vb = Qb(430),
      Hb = Qb(2556),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        text: Lb
      } = bb;
      const Qb = [];
      let rb = "";
      return (0, Vb.lc)(Lb).forEach(((bb, Lb) => {
        if ("string" === typeof bb || !(0, Hb.g)(bb.icon)) return void(rb += "string" === typeof bb ? bb : bb.icon);
        const Vb = Math.max(0, rb.trimEnd().search(/\S{1,12}$/));
        Qb.push((0, Sb.jsxs)(Yb.Fragment, {
          children: [rb.slice(0, Vb), (0, Sb.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [rb.slice(Vb), (0, Sb.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": bb.icon,
              children: (0, Sb.jsx)(Hb.c, {
                itemName: bb.icon,
                amount: 0
              })
            })]
          })]
        }, Lb)), rb = ""
      })), Qb.push(rb), (0, Sb.jsx)(Sb.Fragment, {
        children: Qb
      })
    }
  },
  36801: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(6108),
      Vb = Qb(6116);

    function Hb(bb) {
      let {
        children: Lb,
        showing: Qb,
        globallyUniqueKey: Hb,
        alwaysMountChildren: Sb = !1,
        doGameplayStartStopOnShow: rb = !0,
        keepsMovement: fb = !1
      } = bb;
      return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
    }
  },
  6870: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ib,
      h: () => jb
    });
    var Yb = Qb(6878),
      Vb = Qb(430);
    const Hb = 120,
      Sb = 260,
      rb = 1.15,
      fb = 1.2,
      mb = 2,
      Ab = 1.08,
      Fb = .8,
      wb = .95,
      Xb = 8,
      Gb = "[\"')\\]\u300d\u300f\uff09]*",
      Tb = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Gb}$`),
      kb = new RegExp(`[?\uff1f]${Gb}$`),
      ib = new RegExp(`[!\uff01]${Gb}$`),
      ab = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      lb = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Nb = new RegExp(`[${lb}]`),
      sb = new RegExp(`[${lb}]|[^${lb}]+`, "g"),
      xb = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function zb(bb) {
      let Lb = 2166136261;
      for (let Qb = 0; Qb < bb.length; Qb++) Lb ^= bb.charCodeAt(Qb), Lb = Math.imul(Lb, 16777619);
      return (Lb >>> 0) / 4294967295 * 2 - 1
    }

    function Pb(bb) {
      var Lb;
      if (Nb.test(bb)) return 1;
      const Qb = bb.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Yb = Qb.replace(/[^0-9]/g, "");
      if (Yb.length > 0 && !/\p{L}/u.test(Qb)) return Math.min(Yb.length, 4);
      const Vb = null !== (Lb = Qb.match(xb)) && void 0 !== Lb ? Lb : [];
      if (0 === Vb.length) {
        var Hb, Sb;
        const bb = null !== (Hb = null === (Sb = Qb.match(/\p{L}/gu)) || void 0 === Sb ? void 0 : Sb.length) && void 0 !== Hb ? Hb : 0;
        return 0 === bb ? 0 : Math.min(Math.max(1, Math.round(bb / 2.5)), Xb)
      }
      const rb = Qb.replace(/[^\p{L}]/gu, ""),
        fb = Vb.length > 1 && "e" === Vb.at(-1) && rb.endsWith("e") && !rb.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(bb.replace(/[^\p{L}]/gu, ""));
      return Math.min(Vb.length - (fb ? 1 : 0), Xb)
    }

    function gb(bb) {
      return bb.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Jb(bb) {
      const Lb = bb.replace(/[^\p{L}]/gu, "");
      return Lb.length >= 2 && Lb === Lb.toUpperCase() && Lb !== Lb.toLowerCase()
    }

    function eb(bb, Lb) {
      var Qb;
      const Xb = Lb && (0, Yb.l)(Lb),
        Gb = null !== (Qb = null === Xb || void 0 === Xb ? void 0 : Xb.syllableMs) && void 0 !== Qb ? Qb : Yb.e,
        lb = function(bb) {
          const Lb = [];
          for (const Yb of (0, Vb.lc)(bb))
            if ("string" === typeof Yb)
              for (const bb of Yb.split(/(\s+)/)) {
                if ("" === bb) continue;
                if (/^\s+$/.test(bb)) {
                  Lb.push({
                    kind: "space",
                    text: bb
                  });
                  continue
                }
                if (!Nb.test(bb)) {
                  Lb.push({
                    kind: "word",
                    text: bb,
                    delayMs: 0
                  });
                  continue
                }
                let Yb = !0;
                for (const Vb of null !== (Qb = bb.match(sb)) && void 0 !== Qb ? Qb : []) {
                  var Qb;
                  const bb = Lb.at(-1);
                  Yb || "word" !== (null === bb || void 0 === bb ? void 0 : bb.kind) || Nb.test(Vb) || /[\p{L}\p{N}]/u.test(Vb) ? (Yb || Lb.push({
                    kind: "space",
                    text: "\u200b"
                  }), Lb.push({
                    kind: "word",
                    text: Vb,
                    delayMs: 0
                  }), Yb = !1) : bb.text += Vb
                }
              } else Lb.push({
                kind: "icon",
                text: Yb.icon,
                delayMs: 0
              });
          return Lb
        }(bb),
        xb = [];
      let eb = [];
      for (const Yb of lb) "space" !== Yb.kind && (eb.push(Yb), Tb.test(Yb.text) && (xb.push(eb), eb = []));
      xb.push(eb);
      const Kb = [];
      let pb = 0;
      for (const Yb of xb) {
        var Mb, ob;
        const bb = null !== (Mb = null === (ob = Yb.at(-1)) || void 0 === ob ? void 0 : ob.text) && void 0 !== Mb ? Mb : "",
          Lb = kb.test(bb),
          Qb = ib.test(bb),
          Vb = Yb.map((bb => "word" === bb.kind ? Pb(bb.text) : 1)),
          lb = Vb.findLastIndex((bb => bb > 0));
        for (const [kb, ib] of Yb.entries()) {
          const bb = "word" === ib.kind,
            Yb = Vb[kb];
          ib.delayMs = pb;
          for (let Vb = 0; Xb && Vb < Yb; Vb++) {
            const {
              intonation: Hb
            } = Xb;
            let Sb = lb > 0 ? -Hb.declineSemitones * (kb / lb) : 0;
            Sb += zb(`${gb(ib.text)}|${Vb}`) * Hb.variationSemitones;
            const Tb = Math.min(1, Hb.variationSemitones);
            let ab = Xb.glideSemitones,
              Nb = 1;
            Qb && (Sb += Hb.exclaimLiftSemitones, Nb *= rb), Lb && kb === lb && (Sb += Hb.questionRiseSemitones * (Yb > 1 ? .5 + .5 * Vb / (Yb - 1) : 1), Vb === Yb - 1 && (ab = Math.abs(ab) + Hb.questionRiseSemitones / 2)), bb && Jb(ib.text) && (Sb += mb * Tb, Nb *= fb), Yb > 1 && 0 === Vb && (Sb += Fb * Tb, Nb *= Ab), Kb.push({
              atMs: pb + Vb * Gb,
              semitones: Sb,
              glideSemitones: ab,
              durationMs: Vb < Yb - 1 ? Math.min(Xb.durationMs, Gb * wb) : Xb.durationMs,
              level: Nb
            })
          }
          pb += Yb * Gb + (Tb.test(ib.text) ? Sb : ab.test(ib.text) ? Hb : 0)
        }
      }
      return {
        pieces: lb.map((bb => "space" === bb.kind ? bb : "icon" === bb.kind ? {
          kind: "icon",
          icon: bb.text,
          delayMs: bb.delayMs
        } : {
          kind: "word",
          text: bb.text,
          delayMs: bb.delayMs
        })),
        blips: Kb
      }
    }
    var Kb = Qb(1477),
      pb = Qb(1518),
      Mb = Qb(2421);

    function ob(bb) {
      if ("string" === typeof bb) return bb;
      const Lb = pb.f.get().getCurrentLanguageCode();
      return (0, Kb.w)(Lb, bb.translationKey, (0, Kb.t)(bb.params, Mb.c.shown))
    }

    function jb(bb) {
      const Lb = void 0 === bb.voice ? null : (0, Yb.o)(bb.voice),
        Qb = Lb && (0, Yb.l)(Lb);
      return {
        plan: eb(ob(bb.line), Qb),
        synth: Qb
      }
    }

    function Ib(bb) {
      const Lb = [];
      let Qb = [];
      for (const [Vb, Hb] of bb.entries()) {
        var Yb;
        "space" === Hb.kind && (" " !== Hb.text || "icon" !== (null === (Yb = bb[Vb + 1]) || void 0 === Yb ? void 0 : Yb.kind)) ? (Qb.length > 0 && Lb.push(Qb), Lb.push([Hb]), Qb = []) : Qb.push(Hb)
      }
      return Qb.length > 0 && Lb.push(Qb), Lb
    }
  },
  42131: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      const Yb = new Set,
        Vb = new ResizeObserver(Qb),
        Hb = () => {
          const Lb = new Set(document.querySelectorAll(bb));
          let Hb = !1;
          for (const bb of Yb) Lb.has(bb) || (Vb.unobserve(bb), Yb.delete(bb), Hb = !0);
          for (const bb of Lb) Yb.has(bb) || (Vb.observe(bb), Sb.observe(bb, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Yb.add(bb));
          Hb && Qb()
        },
        Sb = new MutationObserver((Lb => {
          Lb.some((bb => "attributes" === bb.type)) && Qb(), Lb.some((Lb => function(bb, Lb, Qb) {
            if ("childList" !== bb.type) return !1;
            for (const Yb of bb.addedNodes)
              if (Yb instanceof Element && (Yb.matches(Lb) || Yb.querySelector(Lb))) return !0;
            for (const Yb of bb.removedNodes)
              if (Yb instanceof Element)
                for (const bb of Qb)
                  if (Yb.contains(bb)) return !0;
            return !1
          }(Lb, bb, Yb))) && Hb()
        }));
      Sb.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const rb of Lb) Vb.observe(rb);
      return window.addEventListener("resize", Qb), Hb(), Qb(), () => {
        Vb.disconnect(), Sb.disconnect(), window.removeEventListener("resize", Qb)
      }
    }
    Qb.d(Lb, {
      e: () => Yb
    })
  },
  11067: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => fb
    });
    var Yb = Qb(23),
      Vb = Qb(1676),
      Hb = Qb(111);
    const Sb = {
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

    function rb() {
      return (0, Hb.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fb = new class {
      constructor(bb) {
        this.deps = bb, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(bb, Lb) {
        var Qb;
        if (!this.deps.enabled()) return;
        const Yb = Sb[bb],
          Vb = null !== Lb && void 0 !== Lb ? Lb : Yb.pattern;
        if (null === Vb) return void console.warn("No vibration pattern for", bb);
        const Hb = this.deps.now();
        Hb - this.lastAnyAt < 40 && Yb.priority < this.playingPriority || Hb - (null !== (Qb = this.lastAt.get(bb)) && void 0 !== Qb ? Qb : -1 / 0) < Yb.minGapMs || Hb < this.playingUntil && Yb.priority < this.playingPriority || (this.lastAt.set(bb, Hb), this.lastAnyAt = Hb, this.playingUntil = Hb + Vb.reduce(((bb, Lb) => bb + Lb), 0), this.playingPriority = Yb.priority, this.deps.vibrate(Vb))
      }
    }({
      vibrate: bb => {
        navigator.vibrate([...bb])
      },
      now: () => performance.now(),
      enabled: () => rb() && Yb.c.get("isTouchScreen") && Yb.c.get("clientEscMenuOptions").vibration && !(0, Vb.f)()
    })
  },
  42060: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => Gb
    });
    var Yb = Qb(901),
      Vb = Qb(41237);
    const Hb = 1.2,
      Sb = {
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
        MS: .5,
        eHb: !1
      },
      rb = {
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
        MS: .5,
        eHb: !1
      },
      fb = {
        physicsBodyDimensions: {
          width: Yb.f.wi,
          height: Yb.f.Xi
        },
        hitBoxDimensions: {
          width: Yb.f.wi + .4,
          height: Yb.f.Xi + .6
        },
        eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
        rideHeight: Yb.f.Xi - .3,
        MS: .5,
        eHb: !1
      },
      mb = {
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
        MS: .5,
        eHb: !1
      },
      Ab = {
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
        MS: .5,
        eHb: !1
      },
      Fb = {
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
        MS: .5,
        eHb: !1
      },
      wb = {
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
        MS: .5,
        eHb: !1
      },
      Xb = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Yb.f.wi,
            height: Yb.f.Xi
          },
          hitBoxDimensions: {
            width: Yb.f.wi + .4,
            height: Yb.f.Xi + .6
          },
          eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
          rideHeight: Yb.f.Xi - .1,
          MS: Vb.c.MS,
          eHb: !0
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        Camel: {
          modelScale: Hb,
          physicsBodyDimensions: {
            width: .5 * Hb,
            height: 2.1 * Hb
          },
          hitBoxDimensions: {
            width: 1.6 * Hb,
            height: 2.3 * Hb
          },
          eyeHeight: 2.1 * Hb,
          rideHeight: 1.5 * Hb,
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        "Cave Golem": Sb,
        "Draugr Zombie": {
          ...fb,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": fb,
        "Frost Golem": Sb,
        "Frost Zombie": {
          ...fb,
          defaultPose: "zombie"
        },
        "Frost Skeleton": fb,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Yb.f.wi,
            height: Yb.f.Xi
          },
          hitBoxDimensions: {
            width: Yb.f.wi + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          MS: .5,
          eHb: !1
        },
        Wolf: mb,
        Bear: Ab,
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
          MS: .5,
          eHb: !1
        },
        Stag: Fb,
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
          MS: .5,
          eHb: !1
        },
        Gorilla: wb,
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
          MS: .5,
          eHb: !1
        },
        "Draugr Huntress": fb,
        "Magma Golem": Sb,
        "Spirit Golem": Sb,
        "Spirit Wolf": mb,
        "Spirit Bear": Ab,
        "Spirit Stag": Fb,
        "Spirit Gorilla": wb,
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Yb.f.wi,
            height: Yb.f.Xi
          },
          hitBoxDimensions: {
            width: Yb.f.wi + .4,
            height: Yb.f.Xi + .6
          },
          eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
          rideHeight: Yb.f.Xi - .1,
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Yb.f.wi,
            height: Yb.f.Xi
          },
          hitBoxDimensions: {
            width: Yb.f.wi + .4,
            height: Yb.f.Xi + .6
          },
          eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
          rideHeight: Yb.f.Xi - .1,
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        Zombie: {
          ...fb,
          defaultPose: "zombie"
        },
        Skeleton: fb,
        Mummy: {
          ...fb,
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        "Iron Guardian": rb,
        "Gold Guardian": rb,
        "Diamond Guardian": rb,
        "Moonstone Guardian": rb,
        "Iron Goofy Golem": rb,
        "Gold Goofy Golem": rb,
        "Diamond Goofy Golem": rb,
        "Moonstone Goofy Golem": rb,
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
          MS: .5,
          eHb: !1
        }
      };

    function Gb(bb) {
      return Xb[bb]
    }
  },
  40584: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    const Yb = {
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
  41369: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => kb,
      d: () => Tb,
      e: () => lb,
      f: () => Xb,
      g: () => Fb,
      i: () => rb,
      k: () => ib,
      l: () => fb,
      o: () => wb
    });
    var Yb = Qb(11577),
      Vb = Qb(11506);
    const Hb = Yb.s.map((bb => {
        const Lb = (0, Yb.l)(bb.source, bb.reach).map((bb => Vb.f[bb].id)),
          Qb = "water" === bb.family;
        return Object.freeze({
          name: bb.kind,
          family: bb.family,
          reach: bb.reach,
          stepTicks: Qb ? 5 : 10,
          slopeDistance: Qb ? 4 : 2,
          sourceId: Vb.f[bb.source].id,
          fallingId: Vb.f[(0, Yb.i)(bb.source)].id,
          flowingIds: Object.freeze(Lb),
          makesSources: Qb,
          stillId: Vb.f[bb.still].id
        })
      })),
      Sb = new Map;
    for (const Nb of Hb) Sb.set(Nb.sourceId, Object.freeze({
      kind: Nb,
      state: "source",
      distance: 0
    })), Sb.set(Nb.fallingId, Object.freeze({
      kind: Nb,
      state: "falling",
      distance: 0
    })), Nb.flowingIds.forEach(((bb, Lb) => {
      Sb.set(bb, Object.freeze({
        kind: Nb,
        state: "flowing",
        distance: Lb + 1
      }))
    }));

    function rb(bb) {
      return Hb.find((Lb => Lb.name === bb))
    }

    function fb(bb) {
      return null === bb ? void 0 : Sb.get(bb)
    }
    const mb = new Uint8Array(65536);
    for (const [Nb, sb] of Sb) mb[Nb] = "source" === sb.state ? 1 : 2;
    const Ab = new Map;
    for (const Nb of Hb) Ab.set(Nb.stillId, Nb.family);

    function Fb(bb) {
      var Lb, Qb;
      return null !== (Lb = null === (Qb = fb(bb)) || void 0 === Qb ? void 0 : Qb.kind.family) && void 0 !== Lb ? Lb : wb(bb)
    }

    function wb(bb) {
      var Lb;
      return null === bb ? null : null !== (Lb = Ab.get(bb)) && void 0 !== Lb ? Lb : null
    }
    Vb.f.Obsidian.id, Vb.f["Messy Stone"].id;

    function Xb(bb) {
      return Hb.filter((Lb => Lb.family === bb)).flatMap((bb => [bb.stillId, bb.sourceId, bb.fallingId, ...bb.flowingIds]))
    }
    const Gb = 64,
      Tb = 48,
      kb = 15;

    function ib() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let bb = 0;
        for (const Lb of Hb) bb = Math.max(bb, Lb.stillId, Lb.sourceId, Lb.fallingId, ...Lb.flowingIds);
        return bb
      }() + 1;
      const Lb = new Uint8Array(bb);
      for (const Yb of Hb) {
        const Vb = ("water" === Yb.family ? 1 : 2) << 4;
        for (const Qb of [Yb.stillId, Yb.sourceId]) Qb < bb && (Lb[Qb] = Vb);
        for (const Hb of [Yb.fallingId, ...Yb.flowingIds]) Hb < bb && (Lb[Hb] = Vb | Gb | ("flowing" !== (Qb = Sb.get(Hb)).state ? 0 : 2 + Math.round(12 * Qb.distance / Qb.kind.reach)))
      }
      var Qb;
      return Lb
    }
    let ab = null;

    function lb() {
      return ab ??= ib(), ab
    }
  },
  6878: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      g: () => Yb,
      k: () => Hb,
      l: () => fb,
      o: () => Sb
    });
    const Yb = ["sine", "triangle", "square", "sawtooth"],
      Vb = 55,
      Hb = {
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

    function Sb(bb) {
      return "string" !== typeof bb ? bb : Object.hasOwn(Hb, bb) ? Hb[bb] : null
    }

    function rb(bb, Lb, Qb) {
      return Math.min(Qb, Math.max(Lb, bb))
    }

    function fb(bb) {
      const Lb = rb(bb.durationMs, 10, 500),
        Qb = rb(bb.attackMs, 0, Lb),
        {
          intonation: Vb
        } = bb;
      return {
        waveform: Yb.includes(bb.waveform) ? bb.waveform : "sine",
        pitchHz: rb(bb.pitchHz, 20, 4e3),
        glideSemitones: rb(bb.glideSemitones, -24, 24),
        durationMs: Lb,
        attackMs: Qb,
        releaseMs: rb(bb.releaseMs, 0, Lb - Qb),
        lowpassHz: null === bb.lowpassHz ? null : rb(bb.lowpassHz, 20, 2e4),
        volume: rb(bb.volume, 0, 2),
        intonation: {
          variationSemitones: rb(Vb.variationSemitones, 0, 6),
          declineSemitones: rb(Vb.declineSemitones, 0, 12),
          questionRiseSemitones: rb(Vb.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: rb(Vb.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: rb(bb.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);