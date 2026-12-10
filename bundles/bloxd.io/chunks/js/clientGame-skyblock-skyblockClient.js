export const id = 33;
export const ids = [33];
export const modules = {
  7107: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs,
      g: () => Ms
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(67),
      Es = Gs(1389),
      Ks = Gs(7115),
      bs = Gs(2277),
      os = Gs(3882),
      Zs = Gs(7121),
      Us = Gs(1481);
    const Ps = new WeakMap;
    let xs = 0;

    function qs(ss) {
      let ws = Ps.get(ss);
      return void 0 === ws && (ws = xs++, Ps.set(ss, ws)), ws
    }

    function ks(ss) {
      let {
        piece: ws
      } = ss;
      return "space" === ws.kind ? (0, Us.jsx)(Us.Fragment, {
        children: ws.text
      }) : (0, Us.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${ws.delayMs}ms`
        },
        children: (0, Us.jsx)(Ks.d, {
          text: "icon" === ws.kind ? `[[${ws.icon}]]` : ws.text
        })
      })
    }

    function Qs(ss) {
      let {
        display: ws
      } = ss;
      const {
        selectedLanguage: Gs
      } = (0, Es.B)(), us = (0, cs.useMemo)((() => (0, Zs.e)((0, Zs.h)(ws).plan.pieces)), [ws, Gs.code]);
      return (0, Us.jsxs)("div", {
        className: ns()("Dialogue", {
          DialogueAnimateIn: !1 !== ws.animateIn
        }),
        children: [ws.speakerName && (0, Us.jsx)(bs.b, {
          text: ws.speakerName,
          className: "DialogueSpeaker"
        }), (0, Us.jsx)("p", {
          className: "DialogueLine",
          children: us.map(((ss, ws) => 1 === ss.length && "space" === ss[0].kind ? ss[0].text : (0, Us.jsx)("span", {
            className: "DialogueGlue",
            children: ss.map(((ss, ws) => (0, Us.jsx)(ks, {
              piece: ss
            }, ws)))
          }, ws)))
        })]
      })
    }
    const Ms = (0, cs.memo)((function() {
      const ss = (0, os.i)("dialogue");
      return (0, Us.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ss && (0, Us.jsx)(Qs, {
          display: ss
        }, qs(ss))
      })
    }))
  },
  7115: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks
    });
    var us = Gs(67),
      ns = Gs(405),
      cs = Gs(2437),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        text: ws
      } = ss;
      const Gs = [];
      let Ks = "";
      return (0, ns.gc)(ws).forEach(((ss, ws) => {
        if ("string" === typeof ss || !(0, cs.h)(ss.icon)) return void(Ks += "string" === typeof ss ? ss : ss.icon);
        const ns = Math.max(0, Ks.trimEnd().search(/\S{1,12}$/));
        Gs.push((0, Es.jsxs)(us.Fragment, {
          children: [Ks.slice(0, ns), (0, Es.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Ks.slice(ns), (0, Es.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ss.icon,
              children: (0, Es.jsx)(cs.e, {
                itemName: ss.icon,
                amount: 0
              })
            })]
          })]
        }, ws)), Ks = ""
      })), Gs.push(Ks), (0, Es.jsx)(Es.Fragment, {
        children: Gs
      })
    }
  },
  37308: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(6339),
      ns = Gs(6342);

    function cs(ss) {
      let {
        children: ws,
        showing: Gs,
        globallyUniqueKey: cs,
        alwaysMountChildren: Es = !1,
        doGameplayStartStopOnShow: Ks = !0,
        keepsMovement: bs = !1
      } = ss;
      return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
    }
  },
  7121: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => hs,
      h: () => Ts
    });
    var us = Gs(7128),
      ns = Gs(405);
    const cs = 120,
      Es = 260,
      Ks = 1.15,
      bs = 1.2,
      os = 2,
      Zs = 1.08,
      Us = .8,
      Ps = .95,
      xs = 8,
      qs = "[\"')\\]\u300d\u300f\uff09]*",
      ks = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${qs}$`),
      Qs = new RegExp(`[?\uff1f]${qs}$`),
      Ms = new RegExp(`[!\uff01]${qs}$`),
      ls = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Cs = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      ms = new RegExp(`[${Cs}]`),
      gs = new RegExp(`[${Cs}]|[^${Cs}]+`, "g"),
      rs = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Ds(ss) {
      let ws = 2166136261;
      for (let Gs = 0; Gs < ss.length; Gs++) ws ^= ss.charCodeAt(Gs), ws = Math.imul(ws, 16777619);
      return (ws >>> 0) / 4294967295 * 2 - 1
    }

    function ys(ss) {
      var ws;
      if (ms.test(ss)) return 1;
      const Gs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        us = Gs.replace(/[^0-9]/g, "");
      if (us.length > 0 && !/\p{L}/u.test(Gs)) return Math.min(us.length, 4);
      const ns = null !== (ws = Gs.match(rs)) && void 0 !== ws ? ws : [];
      if (0 === ns.length) {
        var cs, Es;
        const ss = null !== (cs = null === (Es = Gs.match(/\p{L}/gu)) || void 0 === Es ? void 0 : Es.length) && void 0 !== cs ? cs : 0;
        return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), xs)
      }
      const Ks = Gs.replace(/[^\p{L}]/gu, ""),
        bs = ns.length > 1 && "e" === ns.at(-1) && Ks.endsWith("e") && !Ks.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
      return Math.min(ns.length - (bs ? 1 : 0), xs)
    }

    function Fs(ss) {
      return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function zs(ss) {
      const ws = ss.replace(/[^\p{L}]/gu, "");
      return ws.length >= 2 && ws === ws.toUpperCase() && ws !== ws.toLowerCase()
    }

    function Os(ss, ws) {
      var Gs;
      const xs = ws && (0, us.j)(ws),
        qs = null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.syllableMs) && void 0 !== Gs ? Gs : us.b,
        Cs = function(ss) {
          const ws = [];
          for (const us of (0, ns.gc)(ss))
            if ("string" === typeof us)
              for (const ss of us.split(/(\s+)/)) {
                if ("" === ss) continue;
                if (/^\s+$/.test(ss)) {
                  ws.push({
                    kind: "space",
                    text: ss
                  });
                  continue
                }
                if (!ms.test(ss)) {
                  ws.push({
                    kind: "word",
                    text: ss,
                    delayMs: 0
                  });
                  continue
                }
                let us = !0;
                for (const ns of null !== (Gs = ss.match(gs)) && void 0 !== Gs ? Gs : []) {
                  var Gs;
                  const ss = ws.at(-1);
                  us || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || ms.test(ns) || /[\p{L}\p{N}]/u.test(ns) ? (us || ws.push({
                    kind: "space",
                    text: "\u200b"
                  }), ws.push({
                    kind: "word",
                    text: ns,
                    delayMs: 0
                  }), us = !1) : ss.text += ns
                }
              } else ws.push({
                kind: "icon",
                text: us.icon,
                delayMs: 0
              });
          return ws
        }(ss),
        rs = [];
      let Os = [];
      for (const us of Cs) "space" !== us.kind && (Os.push(us), ks.test(us.text) && (rs.push(Os), Os = []));
      rs.push(Os);
      const Is = [];
      let es = 0;
      for (const us of rs) {
        var Bs, Hs;
        const ss = null !== (Bs = null === (Hs = us.at(-1)) || void 0 === Hs ? void 0 : Hs.text) && void 0 !== Bs ? Bs : "",
          ws = Qs.test(ss),
          Gs = Ms.test(ss),
          ns = us.map((ss => "word" === ss.kind ? ys(ss.text) : 1)),
          Cs = ns.findLastIndex((ss => ss > 0));
        for (const [Qs, Ms] of us.entries()) {
          const ss = "word" === Ms.kind,
            us = ns[Qs];
          Ms.delayMs = es;
          for (let ns = 0; xs && ns < us; ns++) {
            const {
              intonation: cs
            } = xs;
            let Es = Cs > 0 ? -cs.declineSemitones * (Qs / Cs) : 0;
            Es += Ds(`${Fs(Ms.text)}|${ns}`) * cs.variationSemitones;
            const ks = Math.min(1, cs.variationSemitones);
            let ls = xs.glideSemitones,
              ms = 1;
            Gs && (Es += cs.exclaimLiftSemitones, ms *= Ks), ws && Qs === Cs && (Es += cs.questionRiseSemitones * (us > 1 ? .5 + .5 * ns / (us - 1) : 1), ns === us - 1 && (ls = Math.abs(ls) + cs.questionRiseSemitones / 2)), ss && zs(Ms.text) && (Es += os * ks, ms *= bs), us > 1 && 0 === ns && (Es += Us * ks, ms *= Zs), Is.push({
              atMs: es + ns * qs,
              semitones: Es,
              glideSemitones: ls,
              durationMs: ns < us - 1 ? Math.min(xs.durationMs, qs * Ps) : xs.durationMs,
              level: ms
            })
          }
          es += us * qs + (ks.test(Ms.text) ? Es : ls.test(Ms.text) ? cs : 0)
        }
      }
      return {
        pieces: Cs.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
          kind: "icon",
          icon: ss.text,
          delayMs: ss.delayMs
        } : {
          kind: "word",
          text: ss.text,
          delayMs: ss.delayMs
        })),
        blips: Is
      }
    }
    var Is = Gs(1389),
      es = Gs(1436),
      Bs = Gs(2314);

    function Hs(ss) {
      if ("string" === typeof ss) return ss;
      const ws = es.f.get().getCurrentLanguageCode();
      return (0, Is.w)(ws, ss.translationKey, (0, Is.u)(ss.params, Bs.b.shown))
    }

    function Ts(ss) {
      const ws = void 0 === ss.voice ? null : (0, us.m)(ss.voice),
        Gs = ws && (0, us.j)(ws);
      return {
        plan: Os(Hs(ss.line), Gs),
        synth: Gs
      }
    }

    function hs(ss) {
      const ws = [];
      let Gs = [];
      for (const [ns, cs] of ss.entries()) {
        var us;
        "space" === cs.kind && (" " !== cs.text || "icon" !== (null === (us = ss[ns + 1]) || void 0 === us ? void 0 : us.kind)) ? (Gs.length > 0 && ws.push(Gs), ws.push([cs]), Gs = []) : Gs.push(cs)
      }
      return Gs.length > 0 && ws.push(Gs), ws
    }
  },
  42498: (ss, ws, Gs) => {
    function us(ss, ws, Gs) {
      const us = new Set,
        ns = new ResizeObserver(Gs),
        cs = () => {
          const ws = new Set(document.querySelectorAll(ss));
          let cs = !1;
          for (const ss of us) ws.has(ss) || (ns.unobserve(ss), us.delete(ss), cs = !0);
          for (const ss of ws) us.has(ss) || (ns.observe(ss), Es.observe(ss, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), us.add(ss));
          cs && Gs()
        },
        Es = new MutationObserver((ws => {
          ws.some((ss => "attributes" === ss.type)) && Gs(), ws.some((ws => function(ss, ws, Gs) {
            if ("childList" !== ss.type) return !1;
            for (const us of ss.addedNodes)
              if (us instanceof Element && (us.matches(ws) || us.querySelector(ws))) return !0;
            for (const us of ss.removedNodes)
              if (us instanceof Element)
                for (const ss of Gs)
                  if (us.contains(ss)) return !0;
            return !1
          }(ws, ss, us))) && cs()
        }));
      Es.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Ks of ws) ns.observe(Ks);
      return window.addEventListener("resize", Gs), cs(), Gs(), () => {
        ns.disconnect(), Es.disconnect(), window.removeEventListener("resize", Gs)
      }
    }
    Gs.d(ws, {
      b: () => us
    })
  },
  11432: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      e: () => bs
    });
    var us = Gs(22),
      ns = Gs(1593),
      cs = Gs(100);
    const Es = {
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

    function Ks() {
      return (0, cs.isMobile)() && "function" === typeof navigator.vibrate
    }
    const bs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, ws) {
        var Gs;
        if (!this.deps.enabled()) return;
        const us = Es[ss],
          ns = null !== ws && void 0 !== ws ? ws : us.pattern;
        if (null === ns) return void console.warn("No vibration pattern for", ss);
        const cs = this.deps.now();
        cs - this.lastAnyAt < 40 && us.priority < this.playingPriority || cs - (null !== (Gs = this.lastAt.get(ss)) && void 0 !== Gs ? Gs : -1 / 0) < us.minGapMs || cs < this.playingUntil && us.priority < this.playingPriority || (this.lastAt.set(ss, cs), this.lastAnyAt = cs, this.playingUntil = cs + ns.reduce(((ss, ws) => ss + ws), 0), this.playingPriority = us.priority, this.deps.vibrate(ns))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => Ks() && us.e.get("isTouchScreen") && us.e.get("clientEscMenuOptions").vibration && !(0, ns.c)()
    })
  },
  42434: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      h: () => qs
    });
    var us = Gs(838),
      ns = Gs(41624);
    const cs = 1.2,
      Es = {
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
        aj: .5,
        Qcs: !1
      },
      Ks = {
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
        aj: .5,
        Qcs: !1
      },
      bs = {
        physicsBodyDimensions: {
          width: us.i.Ik,
          height: us.i.ek
        },
        hitBoxDimensions: {
          width: us.i.Ik + .4,
          height: us.i.ek + .6
        },
        eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
        rideHeight: us.i.ek - .3,
        aj: .5,
        Qcs: !1
      },
      os = {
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
        aj: .5,
        Qcs: !1
      },
      Zs = {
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
        aj: .5,
        Qcs: !1
      },
      Us = {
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
        aj: .5,
        Qcs: !1
      },
      Ps = {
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
        aj: .5,
        Qcs: !1
      },
      xs = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: us.i.Ik,
            height: us.i.ek
          },
          hitBoxDimensions: {
            width: us.i.Ik + .4,
            height: us.i.ek + .6
          },
          eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
          rideHeight: us.i.ek - .1,
          aj: ns.f.aj,
          Qcs: !0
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        Camel: {
          modelScale: cs,
          physicsBodyDimensions: {
            width: .5 * cs,
            height: 2.1 * cs
          },
          hitBoxDimensions: {
            width: 1.6 * cs,
            height: 2.3 * cs
          },
          eyeHeight: 2.1 * cs,
          rideHeight: 1.5 * cs,
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        "Cave Golem": Es,
        "Draugr Zombie": {
          ...bs,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": bs,
        "Frost Golem": Es,
        "Frost Zombie": {
          ...bs,
          defaultPose: "zombie"
        },
        "Frost Skeleton": bs,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: us.i.Ik,
            height: us.i.ek
          },
          hitBoxDimensions: {
            width: us.i.Ik + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          aj: .5,
          Qcs: !1
        },
        Wolf: os,
        Bear: Zs,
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
          aj: .5,
          Qcs: !1
        },
        Stag: Us,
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
          aj: .5,
          Qcs: !1
        },
        Gorilla: Ps,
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
          aj: .5,
          Qcs: !1
        },
        "Draugr Huntress": bs,
        "Magma Golem": Es,
        "Spirit Golem": Es,
        "Spirit Wolf": os,
        "Spirit Bear": Zs,
        "Spirit Stag": Us,
        "Spirit Gorilla": Ps,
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: us.i.Ik,
            height: us.i.ek
          },
          hitBoxDimensions: {
            width: us.i.Ik + .4,
            height: us.i.ek + .6
          },
          eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
          rideHeight: us.i.ek - .1,
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: us.i.Ik,
            height: us.i.ek
          },
          hitBoxDimensions: {
            width: us.i.Ik + .4,
            height: us.i.ek + .6
          },
          eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
          rideHeight: us.i.ek - .1,
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        Zombie: {
          ...bs,
          defaultPose: "zombie"
        },
        Skeleton: bs,
        Mummy: {
          ...bs,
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        "Iron Guardian": Ks,
        "Gold Guardian": Ks,
        "Diamond Guardian": Ks,
        "Moonstone Guardian": Ks,
        "Iron Goofy Golem": Ks,
        "Gold Goofy Golem": Ks,
        "Diamond Goofy Golem": Ks,
        "Moonstone Goofy Golem": Ks,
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
          aj: .5,
          Qcs: !1
        }
      };

    function qs(ss) {
      return xs[ss]
    }
  },
  41055: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    const us = {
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
  41768: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => bs,
      D: () => Ps,
      d: () => Qs,
      h: () => ks,
      j: () => Cs,
      m: () => xs,
      q: () => Us,
      t: () => Ks,
      w: () => Ms
    });
    var us = Gs(11966),
      ns = Gs(11861);
    const cs = us.l.map((ss => {
        const ws = (0, us.g)(ss.source, ss.reach).map((ss => ns.i[ss].id)),
          Gs = "water" === ss.family;
        return Object.freeze({
          name: ss.kind,
          family: ss.family,
          reach: ss.reach,
          stepTicks: Gs ? 5 : 10,
          slopeDistance: Gs ? 4 : 2,
          sourceId: ns.i[ss.source].id,
          fallingId: ns.i[(0, us.e)(ss.source)].id,
          flowingIds: Object.freeze(ws),
          makesSources: Gs,
          stillId: ns.i[ss.still].id
        })
      })),
      Es = new Map;
    for (const ms of cs) Es.set(ms.sourceId, Object.freeze({
      kind: ms,
      state: "source",
      oU: 0
    })), Es.set(ms.fallingId, Object.freeze({
      kind: ms,
      state: "falling",
      oU: 0
    })), ms.flowingIds.forEach(((ss, ws) => {
      Es.set(ss, Object.freeze({
        kind: ms,
        state: "flowing",
        oU: ws + 1
      }))
    }));

    function Ks(ss) {
      return cs.find((ws => ws.name === ss))
    }

    function bs(ss) {
      return null === ss ? void 0 : Es.get(ss)
    }
    const os = new Uint8Array(65536);
    for (const [ms, gs] of Es) os[ms] = "source" === gs.state ? 1 : 2;
    const Zs = new Map;
    for (const ms of cs) Zs.set(ms.stillId, ms.family);

    function Us(ss) {
      var ws, Gs;
      return null !== (ws = null === (Gs = bs(ss)) || void 0 === Gs ? void 0 : Gs.kind.family) && void 0 !== ws ? ws : Ps(ss)
    }

    function Ps(ss) {
      var ws;
      return null === ss ? null : null !== (ws = Zs.get(ss)) && void 0 !== ws ? ws : null
    }
    ns.i.Obsidian.id, ns.i["Messy Stone"].id;

    function xs(ss) {
      return cs.filter((ws => ws.family === ss)).flatMap((ss => [ss.stillId, ss.sourceId, ss.fallingId, ...ss.flowingIds]))
    }
    const qs = 64,
      ks = 48,
      Qs = 15;

    function Ms() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let ss = 0;
        for (const ws of cs) ss = Math.max(ss, ws.stillId, ws.sourceId, ws.fallingId, ...ws.flowingIds);
        return ss
      }() + 1;
      const ws = new Uint8Array(ss);
      for (const us of cs) {
        const ns = ("water" === us.family ? 1 : 2) << 4;
        for (const Gs of [us.stillId, us.sourceId]) Gs < ss && (ws[Gs] = ns);
        for (const cs of [us.fallingId, ...us.flowingIds]) cs < ss && (ws[cs] = ns | qs | ("flowing" !== (Gs = Es.get(cs)).state ? 0 : 2 + Math.round(12 * Gs.oU / Gs.kind.reach)))
      }
      var Gs;
      return ws
    }
    let ls = null;

    function Cs() {
      return ls ??= Ms(), ls
    }
  },
  7128: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      e: () => us,
      f: () => cs,
      j: () => bs,
      m: () => Es
    });
    const us = ["sine", "triangle", "square", "sawtooth"],
      ns = 55,
      cs = {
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

    function Es(ss) {
      return "string" !== typeof ss ? ss : Object.hasOwn(cs, ss) ? cs[ss] : null
    }

    function Ks(ss, ws, Gs) {
      return Math.min(Gs, Math.max(ws, ss))
    }

    function bs(ss) {
      const ws = Ks(ss.durationMs, 10, 500),
        Gs = Ks(ss.attackMs, 0, ws),
        {
          intonation: ns
        } = ss;
      return {
        waveform: us.includes(ss.waveform) ? ss.waveform : "sine",
        pitchHz: Ks(ss.pitchHz, 20, 4e3),
        glideSemitones: Ks(ss.glideSemitones, -24, 24),
        durationMs: ws,
        attackMs: Gs,
        releaseMs: Ks(ss.releaseMs, 0, ws - Gs),
        lowpassHz: null === ss.lowpassHz ? null : Ks(ss.lowpassHz, 20, 2e4),
        volume: Ks(ss.volume, 0, 2),
        intonation: {
          variationSemitones: Ks(ns.variationSemitones, 0, 6),
          declineSemitones: Ks(ns.declineSemitones, 0, 12),
          questionRiseSemitones: Ks(ns.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Ks(ns.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Ks(ss.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);