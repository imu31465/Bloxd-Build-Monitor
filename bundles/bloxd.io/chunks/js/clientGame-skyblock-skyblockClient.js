export const id = 33;
export const ids = [33];
export const modules = {
  6646: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Fs,
      e: () => is
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(66),
      Ys = xs(1418),
      Xs = xs(6648),
      rs = xs(2307),
      Es = xs(3847),
      qs = xs(6652),
      Ns = xs(1518);
    const Ks = new WeakMap;
    let ws = 0;

    function Ls(ss) {
      let ds = Ks.get(ss);
      return void 0 === ds && (ds = ws++, Ks.set(ss, ds)), ds
    }

    function Vs(ss) {
      let {
        piece: ds
      } = ss;
      return "space" === ds.kind ? (0, Ns.jsx)(Ns.Fragment, {
        children: ds.text
      }) : (0, Ns.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${ds.delayMs}ms`
        },
        children: (0, Ns.jsx)(Xs.d, {
          text: "icon" === ds.kind ? `[[${ds.icon}]]` : ds.text
        })
      })
    }

    function Fs(ss) {
      let {
        display: ds
      } = ss;
      const {
        selectedLanguage: xs
      } = (0, Ys.I)(), fs = (0, Gs.useMemo)((() => (0, qs.b)((0, qs.d)(ds).plan.pieces)), [ds, xs.code]);
      return (0, Ns.jsxs)("div", {
        className: Bs()("Dialogue", {
          DialogueAnimateIn: !1 !== ds.animateIn
        }),
        children: [ds.speakerName && (0, Ns.jsx)(rs.e, {
          text: ds.speakerName,
          className: "DialogueSpeaker"
        }), (0, Ns.jsx)("p", {
          className: "DialogueLine",
          children: fs.map(((ss, ds) => 1 === ss.length && "space" === ss[0].kind ? ss[0].text : (0, Ns.jsx)("span", {
            className: "DialogueGlue",
            children: ss.map(((ss, ds) => (0, Ns.jsx)(Vs, {
              piece: ss
            }, ds)))
          }, ds)))
        })]
      })
    }
    const is = (0, Gs.memo)((function() {
      const ss = (0, Es.g)("dialogue");
      return (0, Ns.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ss && (0, Ns.jsx)(Fs, {
          display: ss
        }, Ls(ss))
      })
    }))
  },
  6648: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs
    });
    var fs = xs(66),
      Bs = xs(447),
      Gs = xs(2492),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        text: ds
      } = ss;
      const xs = [];
      let Xs = "";
      return (0, Bs.Fc)(ds).forEach(((ss, ds) => {
        if ("string" === typeof ss || !(0, Gs.f)(ss.icon)) return void(Xs += "string" === typeof ss ? ss : ss.icon);
        const Bs = Math.max(0, Xs.trimEnd().search(/\S{1,12}$/));
        xs.push((0, Ys.jsxs)(fs.Fragment, {
          children: [Xs.slice(0, Bs), (0, Ys.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Xs.slice(Bs), (0, Ys.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ss.icon,
              children: (0, Ys.jsx)(Gs.d, {
                itemName: ss.icon,
                amount: 0
              })
            })]
          })]
        }, ds)), Xs = ""
      })), xs.push(Xs), (0, Ys.jsx)(Ys.Fragment, {
        children: xs
      })
    }
  },
  36659: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(5946),
      Bs = xs(5948);

    function Gs(ss) {
      let {
        children: ds,
        showing: xs,
        globallyUniqueKey: Gs,
        alwaysMountChildren: Ys = !1,
        doGameplayStartStopOnShow: Xs = !0,
        keepsMovement: rs = !1
      } = ss;
      return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
    }
  },
  6652: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Zs,
      d: () => ys
    });
    var fs = xs(6657),
      Bs = xs(447);
    const Gs = 120,
      Ys = 260,
      Xs = 1.15,
      rs = 1.2,
      Es = 2,
      qs = 1.08,
      Ns = .8,
      Ks = .95,
      ws = 8,
      Ls = "[\"')\\]\u300d\u300f\uff09]*",
      Vs = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Ls}$`),
      Fs = new RegExp(`[?\uff1f]${Ls}$`),
      is = new RegExp(`[!\uff01]${Ls}$`),
      Os = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      ps = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      us = new RegExp(`[${ps}]`),
      gs = new RegExp(`[${ps}]|[^${ps}]+`, "g"),
      es = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Rs(ss) {
      let ds = 2166136261;
      for (let xs = 0; xs < ss.length; xs++) ds ^= ss.charCodeAt(xs), ds = Math.imul(ds, 16777619);
      return (ds >>> 0) / 4294967295 * 2 - 1
    }

    function Ss(ss) {
      var ds;
      if (us.test(ss)) return 1;
      const xs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        fs = xs.replace(/[^0-9]/g, "");
      if (fs.length > 0 && !/\p{L}/u.test(xs)) return Math.min(fs.length, 4);
      const Bs = null !== (ds = xs.match(es)) && void 0 !== ds ? ds : [];
      if (0 === Bs.length) {
        var Gs, Ys;
        const ss = null !== (Gs = null === (Ys = xs.match(/\p{L}/gu)) || void 0 === Ys ? void 0 : Ys.length) && void 0 !== Gs ? Gs : 0;
        return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), ws)
      }
      const Xs = xs.replace(/[^\p{L}]/gu, ""),
        rs = Bs.length > 1 && "e" === Bs.at(-1) && Xs.endsWith("e") && !Xs.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
      return Math.min(Bs.length - (rs ? 1 : 0), ws)
    }

    function bs(ss) {
      return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Ws(ss) {
      const ds = ss.replace(/[^\p{L}]/gu, "");
      return ds.length >= 2 && ds === ds.toUpperCase() && ds !== ds.toLowerCase()
    }

    function cs(ss, ds) {
      var xs;
      const ws = ds && (0, fs.i)(ds),
        Ls = null !== (xs = null === ws || void 0 === ws ? void 0 : ws.syllableMs) && void 0 !== xs ? xs : fs.b,
        ps = function(ss) {
          const ds = [];
          for (const fs of (0, Bs.Fc)(ss))
            if ("string" === typeof fs)
              for (const ss of fs.split(/(\s+)/)) {
                if ("" === ss) continue;
                if (/^\s+$/.test(ss)) {
                  ds.push({
                    kind: "space",
                    text: ss
                  });
                  continue
                }
                if (!us.test(ss)) {
                  ds.push({
                    kind: "word",
                    text: ss,
                    delayMs: 0
                  });
                  continue
                }
                let fs = !0;
                for (const Bs of null !== (xs = ss.match(gs)) && void 0 !== xs ? xs : []) {
                  var xs;
                  const ss = ds.at(-1);
                  fs || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || us.test(Bs) || /[\p{L}\p{N}]/u.test(Bs) ? (fs || ds.push({
                    kind: "space",
                    text: "\u200b"
                  }), ds.push({
                    kind: "word",
                    text: Bs,
                    delayMs: 0
                  }), fs = !1) : ss.text += Bs
                }
              } else ds.push({
                kind: "icon",
                text: fs.icon,
                delayMs: 0
              });
          return ds
        }(ss),
        es = [];
      let cs = [];
      for (const fs of ps) "space" !== fs.kind && (cs.push(fs), Vs.test(fs.text) && (es.push(cs), cs = []));
      es.push(cs);
      const Hs = [];
      let vs = 0;
      for (const fs of es) {
        var Us, Ts;
        const ss = null !== (Us = null === (Ts = fs.at(-1)) || void 0 === Ts ? void 0 : Ts.text) && void 0 !== Us ? Us : "",
          ds = Fs.test(ss),
          xs = is.test(ss),
          Bs = fs.map((ss => "word" === ss.kind ? Ss(ss.text) : 1)),
          ps = Bs.findLastIndex((ss => ss > 0));
        for (const [Fs, is] of fs.entries()) {
          const ss = "word" === is.kind,
            fs = Bs[Fs];
          is.delayMs = vs;
          for (let Bs = 0; ws && Bs < fs; Bs++) {
            const {
              intonation: Gs
            } = ws;
            let Ys = ps > 0 ? -Gs.declineSemitones * (Fs / ps) : 0;
            Ys += Rs(`${bs(is.text)}|${Bs}`) * Gs.variationSemitones;
            const Vs = Math.min(1, Gs.variationSemitones);
            let Os = ws.glideSemitones,
              us = 1;
            xs && (Ys += Gs.exclaimLiftSemitones, us *= Xs), ds && Fs === ps && (Ys += Gs.questionRiseSemitones * (fs > 1 ? .5 + .5 * Bs / (fs - 1) : 1), Bs === fs - 1 && (Os = Math.abs(Os) + Gs.questionRiseSemitones / 2)), ss && Ws(is.text) && (Ys += Es * Vs, us *= rs), fs > 1 && 0 === Bs && (Ys += Ns * Vs, us *= qs), Hs.push({
              atMs: vs + Bs * Ls,
              semitones: Ys,
              glideSemitones: Os,
              durationMs: Bs < fs - 1 ? Math.min(ws.durationMs, Ls * Ks) : ws.durationMs,
              level: us
            })
          }
          vs += fs * Ls + (Vs.test(is.text) ? Ys : Os.test(is.text) ? Gs : 0)
        }
      }
      return {
        pieces: ps.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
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
    var Hs = xs(1418),
      vs = xs(1477),
      Us = xs(2371);

    function Ts(ss) {
      if ("string" === typeof ss) return ss;
      const ds = vs.h.get().getCurrentLanguageCode();
      return (0, Hs.w)(ds, ss.translationKey, (0, Hs.t)(ss.params, Us.e.shown))
    }

    function ys(ss) {
      const ds = void 0 === ss.voice ? null : (0, fs.m)(ss.voice),
        xs = ds && (0, fs.i)(ds);
      return {
        plan: cs(Ts(ss.line), xs),
        synth: xs
      }
    }

    function Zs(ss) {
      const ds = [];
      let xs = [];
      for (const [Bs, Gs] of ss.entries()) {
        var fs;
        "space" === Gs.kind && (" " !== Gs.text || "icon" !== (null === (fs = ss[Bs + 1]) || void 0 === fs ? void 0 : fs.kind)) ? (xs.length > 0 && ds.push(xs), ds.push([Gs]), xs = []) : xs.push(Gs)
      }
      return xs.length > 0 && ds.push(xs), ds
    }
  },
  41793: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      const fs = new Set,
        Bs = new ResizeObserver(xs),
        Gs = () => {
          const ds = new Set(document.querySelectorAll(ss));
          let Gs = !1;
          for (const ss of fs) ds.has(ss) || (Bs.unobserve(ss), fs.delete(ss), Gs = !0);
          for (const ss of ds) fs.has(ss) || (Bs.observe(ss), Ys.observe(ss, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), fs.add(ss));
          Gs && xs()
        },
        Ys = new MutationObserver((ds => {
          ds.some((ss => "attributes" === ss.type)) && xs(), ds.some((ds => function(ss, ds, xs) {
            if ("childList" !== ss.type) return !1;
            for (const fs of ss.addedNodes)
              if (fs instanceof Element && (fs.matches(ds) || fs.querySelector(ds))) return !0;
            for (const fs of ss.removedNodes)
              if (fs instanceof Element)
                for (const ss of xs)
                  if (fs.contains(ss)) return !0;
            return !1
          }(ds, ss, fs))) && Gs()
        }));
      Ys.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Xs of ds) Bs.observe(Xs);
      return window.addEventListener("resize", xs), Gs(), xs(), () => {
        Bs.disconnect(), Ys.disconnect(), window.removeEventListener("resize", xs)
      }
    }
    xs.d(ds, {
      c: () => fs
    })
  },
  10929: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      f: () => rs
    });
    var fs = xs(16),
      Bs = xs(1621),
      Gs = xs(117);
    const Ys = {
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

    function Xs() {
      return (0, Gs.isMobile)() && "function" === typeof navigator.vibrate
    }
    const rs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, ds) {
        var xs;
        if (!this.deps.enabled()) return;
        const fs = Ys[ss],
          Bs = null !== ds && void 0 !== ds ? ds : fs.pattern;
        if (null === Bs) return void console.warn("No vibration pattern for", ss);
        const Gs = this.deps.now();
        Gs - this.lastAnyAt < 40 && fs.priority < this.playingPriority || Gs - (null !== (xs = this.lastAt.get(ss)) && void 0 !== xs ? xs : -1 / 0) < fs.minGapMs || Gs < this.playingUntil && fs.priority < this.playingPriority || (this.lastAt.set(ss, Gs), this.lastAnyAt = Gs, this.playingUntil = Gs + Bs.reduce(((ss, ds) => ss + ds), 0), this.playingPriority = fs.priority, this.deps.vibrate(Bs))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => Xs() && fs.c.get("isTouchScreen") && fs.c.get("clientEscMenuOptions").vibration && !(0, Bs.e)()
    })
  },
  41722: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ls
    });
    var fs = xs(856),
      Bs = xs(40871);
    const Gs = 1.2,
      Ys = {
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
        BX: .5,
        ZJs: !1
      },
      Xs = {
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
        BX: .5,
        ZJs: !1
      },
      rs = {
        physicsBodyDimensions: {
          width: fs.e.uV,
          height: fs.e.gV
        },
        hitBoxDimensions: {
          width: fs.e.uV + .4,
          height: fs.e.gV + .6
        },
        eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
        rideHeight: fs.e.gV - .3,
        BX: .5,
        ZJs: !1
      },
      Es = {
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
        BX: .5,
        ZJs: !1
      },
      qs = {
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
        BX: .5,
        ZJs: !1
      },
      Ns = {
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
        BX: .5,
        ZJs: !1
      },
      Ks = {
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
        BX: .5,
        ZJs: !1
      },
      ws = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: fs.e.uV,
            height: fs.e.gV
          },
          hitBoxDimensions: {
            width: fs.e.uV + .4,
            height: fs.e.gV + .6
          },
          eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
          rideHeight: fs.e.gV - .1,
          BX: Bs.g.BX,
          ZJs: !0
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        Camel: {
          modelScale: Gs,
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        "Cave Golem": Ys,
        "Draugr Zombie": {
          ...rs,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": rs,
        "Frost Golem": Ys,
        "Frost Zombie": {
          ...rs,
          defaultPose: "zombie"
        },
        "Frost Skeleton": rs,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: fs.e.uV,
            height: fs.e.gV
          },
          hitBoxDimensions: {
            width: fs.e.uV + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          BX: .5,
          ZJs: !1
        },
        Wolf: Es,
        Bear: qs,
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
          BX: .5,
          ZJs: !1
        },
        Stag: Ns,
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
          BX: .5,
          ZJs: !1
        },
        Gorilla: Ks,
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
          BX: .5,
          ZJs: !1
        },
        "Draugr Huntress": rs,
        "Magma Golem": Ys,
        "Spirit Golem": Ys,
        "Spirit Wolf": Es,
        "Spirit Bear": qs,
        "Spirit Stag": Ns,
        "Spirit Gorilla": Ks,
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: fs.e.uV,
            height: fs.e.gV
          },
          hitBoxDimensions: {
            width: fs.e.uV + .4,
            height: fs.e.gV + .6
          },
          eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
          rideHeight: fs.e.gV - .1,
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: fs.e.uV,
            height: fs.e.gV
          },
          hitBoxDimensions: {
            width: fs.e.uV + .4,
            height: fs.e.gV + .6
          },
          eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
          rideHeight: fs.e.gV - .1,
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        Zombie: {
          ...rs,
          defaultPose: "zombie"
        },
        Skeleton: rs,
        Mummy: {
          ...rs,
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        "Iron Guardian": Xs,
        "Gold Guardian": Xs,
        "Diamond Guardian": Xs,
        "Moonstone Guardian": Xs,
        "Iron Goofy Golem": Xs,
        "Gold Goofy Golem": Xs,
        "Diamond Goofy Golem": Xs,
        "Moonstone Goofy Golem": Xs,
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
          BX: .5,
          ZJs: !1
        }
      };

    function Ls(ss) {
      return ws[ss]
    }
  },
  40224: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    const fs = {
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
  6657: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      d: () => fs,
      g: () => Gs,
      i: () => rs,
      m: () => Ys
    });
    const fs = ["sine", "triangle", "square", "sawtooth"],
      Bs = 55,
      Gs = {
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

    function Ys(ss) {
      return "string" !== typeof ss ? ss : Object.hasOwn(Gs, ss) ? Gs[ss] : null
    }

    function Xs(ss, ds, xs) {
      return Math.min(xs, Math.max(ds, ss))
    }

    function rs(ss) {
      const ds = Xs(ss.durationMs, 10, 500),
        xs = Xs(ss.attackMs, 0, ds),
        {
          intonation: Bs
        } = ss;
      return {
        waveform: fs.includes(ss.waveform) ? ss.waveform : "sine",
        pitchHz: Xs(ss.pitchHz, 20, 4e3),
        glideSemitones: Xs(ss.glideSemitones, -24, 24),
        durationMs: ds,
        attackMs: xs,
        releaseMs: Xs(ss.releaseMs, 0, ds - xs),
        lowpassHz: null === ss.lowpassHz ? null : Xs(ss.lowpassHz, 20, 2e4),
        volume: Xs(ss.volume, 0, 2),
        intonation: {
          variationSemitones: Xs(Bs.variationSemitones, 0, 6),
          declineSemitones: Xs(Bs.declineSemitones, 0, 12),
          questionRiseSemitones: Xs(Bs.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Xs(Bs.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Xs(ss.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);