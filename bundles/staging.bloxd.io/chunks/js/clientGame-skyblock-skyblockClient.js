export const id = 33;
export const ids = [33];
export const modules = {
  6555: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => is,
      e: () => Ds
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(60),
      bs = qs(1467),
      gs = qs(6558),
      vs = qs(2334),
      Fs = qs(3819),
      zs = qs(6562),
      Xs = qs(1552);
    const ds = new WeakMap;
    let os = 0;

    function Bs(ss) {
      let Ms = ds.get(ss);
      return void 0 === Ms && (Ms = os++, ds.set(ss, Ms)), Ms
    }

    function Os(ss) {
      let {
        piece: Ms
      } = ss;
      return "space" === Ms.kind ? (0, Xs.jsx)(Xs.Fragment, {
        children: Ms.text
      }) : (0, Xs.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Ms.delayMs}ms`
        },
        children: (0, Xs.jsx)(gs.c, {
          text: "icon" === Ms.kind ? `[[${Ms.icon}]]` : Ms.text
        })
      })
    }

    function is(ss) {
      let {
        display: Ms
      } = ss;
      const {
        selectedLanguage: qs
      } = (0, bs.H)(), Ps = (0, Ys.useMemo)((() => (0, zs.b)((0, zs.e)(Ms).plan.pieces)), [Ms, qs.code]);
      return (0, Xs.jsxs)("div", {
        className: as()("Dialogue", {
          DialogueAnimateIn: !1 !== Ms.animateIn
        }),
        children: [Ms.speakerName && (0, Xs.jsx)(vs.c, {
          text: Ms.speakerName,
          className: "DialogueSpeaker"
        }), (0, Xs.jsx)("p", {
          className: "DialogueLine",
          children: Ps.map(((ss, Ms) => 1 === ss.length && "space" === ss[0].kind ? ss[0].text : (0, Xs.jsx)("span", {
            className: "DialogueGlue",
            children: ss.map(((ss, Ms) => (0, Xs.jsx)(Os, {
              piece: ss
            }, Ms)))
          }, Ms)))
        })]
      })
    }
    const Ds = (0, Ys.memo)((function() {
      const ss = (0, Fs.i)("dialogue");
      return (0, Xs.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ss && (0, Xs.jsx)(is, {
          display: ss
        }, Bs(ss))
      })
    }))
  },
  6558: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs
    });
    var Ps = qs(60),
      as = qs(436),
      Ys = qs(2500),
      bs = qs(1552);

    function gs(ss) {
      let {
        text: Ms
      } = ss;
      const qs = [];
      let gs = "";
      return (0, as.qc)(Ms).forEach(((ss, Ms) => {
        if ("string" === typeof ss || !(0, Ys.f)(ss.icon)) return void(gs += "string" === typeof ss ? ss : ss.icon);
        const as = Math.max(0, gs.trimEnd().search(/\S{1,12}$/));
        qs.push((0, bs.jsxs)(Ps.Fragment, {
          children: [gs.slice(0, as), (0, bs.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [gs.slice(as), (0, bs.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ss.icon,
              children: (0, bs.jsx)(Ys.b, {
                itemName: ss.icon,
                amount: 0
              })
            })]
          })]
        }, Ms)), gs = ""
      })), qs.push(gs), (0, bs.jsx)(bs.Fragment, {
        children: qs
      })
    }
  },
  36418: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(5879),
      as = qs(5881);

    function Ys(ss) {
      let {
        children: Ms,
        showing: qs,
        globallyUniqueKey: Ys,
        alwaysMountChildren: bs = !1,
        doGameplayStartStopOnShow: gs = !0,
        keepsMovement: vs = !1
      } = ss;
      return (0, as.c)(!0, qs, Ys, vs), (0, Ps.d)(gs, qs), qs || bs ? Ms : null
    }
  },
  6562: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => xs,
      e: () => ks
    });
    var Ps = qs(6570),
      as = qs(436);
    const Ys = 120,
      bs = 260,
      gs = 1.15,
      vs = 1.2,
      Fs = 2,
      zs = 1.08,
      Xs = .8,
      ds = .95,
      os = 8,
      Bs = "[\"')\\]\u300d\u300f\uff09]*",
      Os = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Bs}$`),
      is = new RegExp(`[?\uff1f]${Bs}$`),
      Ds = new RegExp(`[!\uff01]${Bs}$`),
      ts = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Gs = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Zs = new RegExp(`[${Gs}]`),
      Us = new RegExp(`[${Gs}]|[^${Gs}]+`, "g"),
      Qs = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Ws(ss) {
      let Ms = 2166136261;
      for (let qs = 0; qs < ss.length; qs++) Ms ^= ss.charCodeAt(qs), Ms = Math.imul(Ms, 16777619);
      return (Ms >>> 0) / 4294967295 * 2 - 1
    }

    function Es(ss) {
      var Ms;
      if (Zs.test(ss)) return 1;
      const qs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Ps = qs.replace(/[^0-9]/g, "");
      if (Ps.length > 0 && !/\p{L}/u.test(qs)) return Math.min(Ps.length, 4);
      const as = null !== (Ms = qs.match(Qs)) && void 0 !== Ms ? Ms : [];
      if (0 === as.length) {
        var Ys, bs;
        const ss = null !== (Ys = null === (bs = qs.match(/\p{L}/gu)) || void 0 === bs ? void 0 : bs.length) && void 0 !== Ys ? Ys : 0;
        return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), os)
      }
      const gs = qs.replace(/[^\p{L}]/gu, ""),
        vs = as.length > 1 && "e" === as.at(-1) && gs.endsWith("e") && !gs.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
      return Math.min(as.length - (vs ? 1 : 0), os)
    }

    function cs(ss) {
      return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Ss(ss) {
      const Ms = ss.replace(/[^\p{L}]/gu, "");
      return Ms.length >= 2 && Ms === Ms.toUpperCase() && Ms !== Ms.toLowerCase()
    }

    function ps(ss, Ms) {
      var qs;
      const os = Ms && (0, Ps.m)(Ms),
        Bs = null !== (qs = null === os || void 0 === os ? void 0 : os.syllableMs) && void 0 !== qs ? qs : Ps.e,
        Gs = function(ss) {
          const Ms = [];
          for (const Ps of (0, as.qc)(ss))
            if ("string" === typeof Ps)
              for (const ss of Ps.split(/(\s+)/)) {
                if ("" === ss) continue;
                if (/^\s+$/.test(ss)) {
                  Ms.push({
                    kind: "space",
                    text: ss
                  });
                  continue
                }
                if (!Zs.test(ss)) {
                  Ms.push({
                    kind: "word",
                    text: ss,
                    delayMs: 0
                  });
                  continue
                }
                let Ps = !0;
                for (const as of null !== (qs = ss.match(Us)) && void 0 !== qs ? qs : []) {
                  var qs;
                  const ss = Ms.at(-1);
                  Ps || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || Zs.test(as) || /[\p{L}\p{N}]/u.test(as) ? (Ps || Ms.push({
                    kind: "space",
                    text: "\u200b"
                  }), Ms.push({
                    kind: "word",
                    text: as,
                    delayMs: 0
                  }), Ps = !1) : ss.text += as
                }
              } else Ms.push({
                kind: "icon",
                text: Ps.icon,
                delayMs: 0
              });
          return Ms
        }(ss),
        Qs = [];
      let ps = [];
      for (const Ps of Gs) "space" !== Ps.kind && (ps.push(Ps), Os.test(Ps.text) && (Qs.push(ps), ps = []));
      Qs.push(ps);
      const Hs = [];
      let Ks = 0;
      for (const Ps of Qs) {
        var ns, Is;
        const ss = null !== (ns = null === (Is = Ps.at(-1)) || void 0 === Is ? void 0 : Is.text) && void 0 !== ns ? ns : "",
          Ms = is.test(ss),
          qs = Ds.test(ss),
          as = Ps.map((ss => "word" === ss.kind ? Es(ss.text) : 1)),
          Gs = as.findLastIndex((ss => ss > 0));
        for (const [is, Ds] of Ps.entries()) {
          const ss = "word" === Ds.kind,
            Ps = as[is];
          Ds.delayMs = Ks;
          for (let as = 0; os && as < Ps; as++) {
            const {
              intonation: Ys
            } = os;
            let bs = Gs > 0 ? -Ys.declineSemitones * (is / Gs) : 0;
            bs += Ws(`${cs(Ds.text)}|${as}`) * Ys.variationSemitones;
            const Os = Math.min(1, Ys.variationSemitones);
            let ts = os.glideSemitones,
              Zs = 1;
            qs && (bs += Ys.exclaimLiftSemitones, Zs *= gs), Ms && is === Gs && (bs += Ys.questionRiseSemitones * (Ps > 1 ? .5 + .5 * as / (Ps - 1) : 1), as === Ps - 1 && (ts = Math.abs(ts) + Ys.questionRiseSemitones / 2)), ss && Ss(Ds.text) && (bs += Fs * Os, Zs *= vs), Ps > 1 && 0 === as && (bs += Xs * Os, Zs *= zs), Hs.push({
              atMs: Ks + as * Bs,
              semitones: bs,
              glideSemitones: ts,
              durationMs: as < Ps - 1 ? Math.min(os.durationMs, Bs * ds) : os.durationMs,
              level: Zs
            })
          }
          Ks += Ps * Bs + (Os.test(Ds.text) ? bs : ts.test(Ds.text) ? Ys : 0)
        }
      }
      return {
        pieces: Gs.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
          kind: "icon",
          icon: ss.text,
          delayMs: ss.delayMs
        } : {
          kind: "word",
          text: ss.text,
          delayMs: ss.delayMs
        })),
        blips: Hs
      }
    }
    var Hs = qs(1467),
      Ks = qs(1511),
      ns = qs(2380);

    function Is(ss) {
      if ("string" === typeof ss) return ss;
      const Ms = Ks.f.get().getCurrentLanguageCode();
      return (0, Hs.w)(Ms, ss.translationKey, (0, Hs.t)(ss.params, ns.c.shown))
    }

    function ks(ss) {
      const Ms = void 0 === ss.voice ? null : (0, Ps.q)(ss.voice),
        qs = Ms && (0, Ps.m)(Ms);
      return {
        plan: ps(Is(ss.line), qs),
        synth: qs
      }
    }

    function xs(ss) {
      const Ms = [];
      let qs = [];
      for (const [as, Ys] of ss.entries()) {
        var Ps;
        "space" === Ys.kind && (" " !== Ys.text || "icon" !== (null === (Ps = ss[as + 1]) || void 0 === Ps ? void 0 : Ps.kind)) ? (qs.length > 0 && Ms.push(qs), Ms.push([Ys]), qs = []) : qs.push(Ys)
      }
      return qs.length > 0 && Ms.push(qs), Ms
    }
  },
  41568: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      const Ps = new Set,
        as = new ResizeObserver(qs),
        Ys = () => {
          const Ms = new Set(document.querySelectorAll(ss));
          let Ys = !1;
          for (const ss of Ps) Ms.has(ss) || (as.unobserve(ss), Ps.delete(ss), Ys = !0);
          for (const ss of Ms) Ps.has(ss) || (as.observe(ss), bs.observe(ss, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Ps.add(ss));
          Ys && qs()
        },
        bs = new MutationObserver((Ms => {
          Ms.some((ss => "attributes" === ss.type)) && qs(), Ms.some((Ms => function(ss, Ms, qs) {
            if ("childList" !== ss.type) return !1;
            for (const Ps of ss.addedNodes)
              if (Ps instanceof Element && (Ps.matches(Ms) || Ps.querySelector(Ms))) return !0;
            for (const Ps of ss.removedNodes)
              if (Ps instanceof Element)
                for (const ss of qs)
                  if (Ps.contains(ss)) return !0;
            return !1
          }(Ms, ss, Ps))) && Ys()
        }));
      bs.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const gs of Ms) as.observe(gs);
      return window.addEventListener("resize", qs), Ys(), qs(), () => {
        as.disconnect(), bs.disconnect(), window.removeEventListener("resize", qs)
      }
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  10842: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      c: () => vs
    });
    var Ps = qs(25),
      as = qs(1654),
      Ys = qs(90);
    const bs = {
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

    function gs() {
      return (0, Ys.isMobile)() && "function" === typeof navigator.vibrate
    }
    const vs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, Ms) {
        var qs;
        if (!this.deps.enabled()) return;
        const Ps = bs[ss],
          as = null !== Ms && void 0 !== Ms ? Ms : Ps.pattern;
        if (null === as) return void console.warn("No vibration pattern for", ss);
        const Ys = this.deps.now();
        Ys - this.lastAnyAt < 40 && Ps.priority < this.playingPriority || Ys - (null !== (qs = this.lastAt.get(ss)) && void 0 !== qs ? qs : -1 / 0) < Ps.minGapMs || Ys < this.playingUntil && Ps.priority < this.playingPriority || (this.lastAt.set(ss, Ys), this.lastAnyAt = Ys, this.playingUntil = Ys + as.reduce(((ss, Ms) => ss + Ms), 0), this.playingPriority = Ps.priority, this.deps.vibrate(as))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => gs() && Ps.d.get("isTouchScreen") && Ps.d.get("clientEscMenuOptions").vibration && !(0, as.h)()
    })
  },
  41520: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      g: () => Bs
    });
    var Ps = qs(902),
      as = qs(40692);
    const Ys = 1.2,
      bs = {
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
        Wb: .5,
        sYs: !1
      },
      gs = {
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
        Wb: .5,
        sYs: !1
      },
      vs = {
        physicsBodyDimensions: {
          width: Ps.f.oi,
          height: Ps.f.Bi
        },
        hitBoxDimensions: {
          width: Ps.f.oi + .4,
          height: Ps.f.Bi + .6
        },
        eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
        rideHeight: Ps.f.Bi - .3,
        Wb: .5,
        sYs: !1
      },
      Fs = {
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
        Wb: .5,
        sYs: !1
      },
      zs = {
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
        Wb: .5,
        sYs: !1
      },
      Xs = {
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
        Wb: .5,
        sYs: !1
      },
      ds = {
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
        Wb: .5,
        sYs: !1
      },
      os = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Ps.f.oi,
            height: Ps.f.Bi
          },
          hitBoxDimensions: {
            width: Ps.f.oi + .4,
            height: Ps.f.Bi + .6
          },
          eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
          rideHeight: Ps.f.Bi - .1,
          Wb: as.f.Wb,
          sYs: !0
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        Camel: {
          modelScale: Ys,
          physicsBodyDimensions: {
            width: .5 * Ys,
            height: 2.1 * Ys
          },
          hitBoxDimensions: {
            width: 1.6 * Ys,
            height: 2.3 * Ys
          },
          eyeHeight: 2.1 * Ys,
          rideHeight: 1.5 * Ys,
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        "Cave Golem": bs,
        "Draugr Zombie": {
          ...vs,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": vs,
        "Frost Golem": bs,
        "Frost Zombie": {
          ...vs,
          defaultPose: "zombie"
        },
        "Frost Skeleton": vs,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Ps.f.oi,
            height: Ps.f.Bi
          },
          hitBoxDimensions: {
            width: Ps.f.oi + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Wb: .5,
          sYs: !1
        },
        Wolf: Fs,
        Bear: zs,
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
          Wb: .5,
          sYs: !1
        },
        Stag: Xs,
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
          Wb: .5,
          sYs: !1
        },
        Gorilla: ds,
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
          Wb: .5,
          sYs: !1
        },
        "Draugr Huntress": vs,
        "Magma Golem": bs,
        "Spirit Golem": bs,
        "Spirit Wolf": Fs,
        "Spirit Bear": zs,
        "Spirit Stag": Xs,
        "Spirit Gorilla": ds,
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Ps.f.oi,
            height: Ps.f.Bi
          },
          hitBoxDimensions: {
            width: Ps.f.oi + .4,
            height: Ps.f.Bi + .6
          },
          eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
          rideHeight: Ps.f.Bi - .1,
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Ps.f.oi,
            height: Ps.f.Bi
          },
          hitBoxDimensions: {
            width: Ps.f.oi + .4,
            height: Ps.f.Bi + .6
          },
          eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
          rideHeight: Ps.f.Bi - .1,
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        Zombie: {
          ...vs,
          defaultPose: "zombie"
        },
        Skeleton: vs,
        Mummy: {
          ...vs,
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        "Iron Guardian": gs,
        "Gold Guardian": gs,
        "Diamond Guardian": gs,
        "Moonstone Guardian": gs,
        "Iron Goofy Golem": gs,
        "Gold Goofy Golem": gs,
        "Diamond Goofy Golem": gs,
        "Moonstone Goofy Golem": gs,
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
          Wb: .5,
          sYs: !1
        }
      };

    function Bs(ss) {
      return os[ss]
    }
  },
  40030: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    const Ps = {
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
  6570: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      g: () => Ps,
      j: () => Ys,
      m: () => vs,
      q: () => bs
    });
    const Ps = ["sine", "triangle", "square", "sawtooth"],
      as = 55,
      Ys = {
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

    function bs(ss) {
      return "string" !== typeof ss ? ss : Object.hasOwn(Ys, ss) ? Ys[ss] : null
    }

    function gs(ss, Ms, qs) {
      return Math.min(qs, Math.max(Ms, ss))
    }

    function vs(ss) {
      const Ms = gs(ss.durationMs, 10, 500),
        qs = gs(ss.attackMs, 0, Ms),
        {
          intonation: as
        } = ss;
      return {
        waveform: Ps.includes(ss.waveform) ? ss.waveform : "sine",
        pitchHz: gs(ss.pitchHz, 20, 4e3),
        glideSemitones: gs(ss.glideSemitones, -24, 24),
        durationMs: Ms,
        attackMs: qs,
        releaseMs: gs(ss.releaseMs, 0, Ms - qs),
        lowpassHz: null === ss.lowpassHz ? null : gs(ss.lowpassHz, 20, 2e4),
        volume: gs(ss.volume, 0, 2),
        intonation: {
          variationSemitones: gs(as.variationSemitones, 0, 6),
          declineSemitones: gs(as.declineSemitones, 0, 12),
          questionRiseSemitones: gs(as.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: gs(as.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: gs(ss.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);