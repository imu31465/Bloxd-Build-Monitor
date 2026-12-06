export const id = 33;
export const ids = [33];
export const modules = {
  6708: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ts,
      h: () => Ms
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(49),
      Ps = ts(1428),
      Os = ts(6712),
      zs = ts(2295),
      hs = ts(3846),
      ps = ts(6714),
      xs = ts(1516);
    const Ds = new WeakMap;
    let qs = 0;

    function fs(ss) {
      let Cs = Ds.get(ss);
      return void 0 === Cs && (Cs = qs++, Ds.set(ss, Cs)), Cs
    }

    function Hs(ss) {
      let {
        piece: Cs
      } = ss;
      return "space" === Cs.kind ? (0, xs.jsx)(xs.Fragment, {
        children: Cs.text
      }) : (0, xs.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Cs.delayMs}ms`
        },
        children: (0, xs.jsx)(Os.b, {
          text: "icon" === Cs.kind ? `[[${Cs.icon}]]` : Cs.text
        })
      })
    }

    function Ts(ss) {
      let {
        display: Cs
      } = ss;
      const {
        selectedLanguage: ts
      } = (0, Ps.F)(), ks = (0, Es.useMemo)((() => (0, ps.c)((0, ps.g)(Cs).plan.pieces)), [Cs, ts.code]);
      return (0, xs.jsxs)("div", {
        className: os()("Dialogue", {
          DialogueAnimateIn: !1 !== Cs.animateIn
        }),
        children: [Cs.speakerName && (0, xs.jsx)(zs.c, {
          text: Cs.speakerName,
          className: "DialogueSpeaker"
        }), (0, xs.jsx)("p", {
          className: "DialogueLine",
          children: ks.map(((ss, Cs) => 1 === ss.length && "space" === ss[0].kind ? ss[0].text : (0, xs.jsx)("span", {
            className: "DialogueGlue",
            children: ss.map(((ss, Cs) => (0, xs.jsx)(Hs, {
              piece: ss
            }, Cs)))
          }, Cs)))
        })]
      })
    }
    const Ms = (0, Es.memo)((function() {
      const ss = (0, hs.i)("dialogue");
      return (0, xs.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ss && (0, xs.jsx)(Ts, {
          display: ss
        }, fs(ss))
      })
    }))
  },
  6712: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os
    });
    var ks = ts(49),
      os = ts(392),
      Es = ts(2477),
      Ps = ts(1516);

    function Os(ss) {
      let {
        text: Cs
      } = ss;
      const ts = [];
      let Os = "";
      return (0, os.pc)(Cs).forEach(((ss, Cs) => {
        if ("string" === typeof ss || !(0, Es.g)(ss.icon)) return void(Os += "string" === typeof ss ? ss : ss.icon);
        const os = Math.max(0, Os.trimEnd().search(/\S{1,12}$/));
        ts.push((0, Ps.jsxs)(ks.Fragment, {
          children: [Os.slice(0, os), (0, Ps.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Os.slice(os), (0, Ps.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ss.icon,
              children: (0, Ps.jsx)(Es.c, {
                itemName: ss.icon,
                amount: 0
              })
            })]
          })]
        }, Cs)), Os = ""
      })), ts.push(Os), (0, Ps.jsx)(Ps.Fragment, {
        children: ts
      })
    }
  },
  36505: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(5974),
      os = ts(5982);

    function Es(ss) {
      let {
        children: Cs,
        showing: ts,
        globallyUniqueKey: Es,
        alwaysMountChildren: Ps = !1,
        doGameplayStartStopOnShow: Os = !0,
        keepsMovement: zs = !1
      } = ss;
      return (0, os.e)(!0, ts, Es, zs), (0, ks.b)(Os, ts), ts || Ps ? Cs : null
    }
  },
  6714: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ks,
      g: () => cs
    });
    var ks = ts(6716),
      os = ts(392);
    const Es = 120,
      Ps = 260,
      Os = 1.15,
      zs = 1.2,
      hs = 2,
      ps = 1.08,
      xs = .8,
      Ds = .95,
      qs = 8,
      fs = "[\"')\\]\u300d\u300f\uff09]*",
      Hs = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${fs}$`),
      Ts = new RegExp(`[?\uff1f]${fs}$`),
      Ms = new RegExp(`[!\uff01]${fs}$`),
      ws = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Xs = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      As = new RegExp(`[${Xs}]`),
      Ss = new RegExp(`[${Xs}]|[^${Xs}]+`, "g"),
      us = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function ns(ss) {
      let Cs = 2166136261;
      for (let ts = 0; ts < ss.length; ts++) Cs ^= ss.charCodeAt(ts), Cs = Math.imul(Cs, 16777619);
      return (Cs >>> 0) / 4294967295 * 2 - 1
    }

    function vs(ss) {
      var Cs;
      if (As.test(ss)) return 1;
      const ts = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        ks = ts.replace(/[^0-9]/g, "");
      if (ks.length > 0 && !/\p{L}/u.test(ts)) return Math.min(ks.length, 4);
      const os = null !== (Cs = ts.match(us)) && void 0 !== Cs ? Cs : [];
      if (0 === os.length) {
        var Es, Ps;
        const ss = null !== (Es = null === (Ps = ts.match(/\p{L}/gu)) || void 0 === Ps ? void 0 : Ps.length) && void 0 !== Es ? Es : 0;
        return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), qs)
      }
      const Os = ts.replace(/[^\p{L}]/gu, ""),
        zs = os.length > 1 && "e" === os.at(-1) && Os.endsWith("e") && !Os.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
      return Math.min(os.length - (zs ? 1 : 0), qs)
    }

    function ls(ss) {
      return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Vs(ss) {
      const Cs = ss.replace(/[^\p{L}]/gu, "");
      return Cs.length >= 2 && Cs === Cs.toUpperCase() && Cs !== Cs.toLowerCase()
    }

    function Gs(ss, Cs) {
      var ts;
      const qs = Cs && (0, ks.h)(Cs),
        fs = null !== (ts = null === qs || void 0 === qs ? void 0 : qs.syllableMs) && void 0 !== ts ? ts : ks.e,
        Xs = function(ss) {
          const Cs = [];
          for (const ks of (0, os.pc)(ss))
            if ("string" === typeof ks)
              for (const ss of ks.split(/(\s+)/)) {
                if ("" === ss) continue;
                if (/^\s+$/.test(ss)) {
                  Cs.push({
                    kind: "space",
                    text: ss
                  });
                  continue
                }
                if (!As.test(ss)) {
                  Cs.push({
                    kind: "word",
                    text: ss,
                    delayMs: 0
                  });
                  continue
                }
                let ks = !0;
                for (const os of null !== (ts = ss.match(Ss)) && void 0 !== ts ? ts : []) {
                  var ts;
                  const ss = Cs.at(-1);
                  ks || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || As.test(os) || /[\p{L}\p{N}]/u.test(os) ? (ks || Cs.push({
                    kind: "space",
                    text: "\u200b"
                  }), Cs.push({
                    kind: "word",
                    text: os,
                    delayMs: 0
                  }), ks = !1) : ss.text += os
                }
              } else Cs.push({
                kind: "icon",
                text: ks.icon,
                delayMs: 0
              });
          return Cs
        }(ss),
        us = [];
      let Gs = [];
      for (const ks of Xs) "space" !== ks.kind && (Gs.push(ks), Hs.test(ks.text) && (us.push(Gs), Gs = []));
      us.push(Gs);
      const as = [];
      let Fs = 0;
      for (const ks of us) {
        var Bs, bs;
        const ss = null !== (Bs = null === (bs = ks.at(-1)) || void 0 === bs ? void 0 : bs.text) && void 0 !== Bs ? Bs : "",
          Cs = Ts.test(ss),
          ts = Ms.test(ss),
          os = ks.map((ss => "word" === ss.kind ? vs(ss.text) : 1)),
          Xs = os.findLastIndex((ss => ss > 0));
        for (const [Ts, Ms] of ks.entries()) {
          const ss = "word" === Ms.kind,
            ks = os[Ts];
          Ms.delayMs = Fs;
          for (let os = 0; qs && os < ks; os++) {
            const {
              intonation: Es
            } = qs;
            let Ps = Xs > 0 ? -Es.declineSemitones * (Ts / Xs) : 0;
            Ps += ns(`${ls(Ms.text)}|${os}`) * Es.variationSemitones;
            const Hs = Math.min(1, Es.variationSemitones);
            let ws = qs.glideSemitones,
              As = 1;
            ts && (Ps += Es.exclaimLiftSemitones, As *= Os), Cs && Ts === Xs && (Ps += Es.questionRiseSemitones * (ks > 1 ? .5 + .5 * os / (ks - 1) : 1), os === ks - 1 && (ws = Math.abs(ws) + Es.questionRiseSemitones / 2)), ss && Vs(Ms.text) && (Ps += hs * Hs, As *= zs), ks > 1 && 0 === os && (Ps += xs * Hs, As *= ps), as.push({
              atMs: Fs + os * fs,
              semitones: Ps,
              glideSemitones: ws,
              durationMs: os < ks - 1 ? Math.min(qs.durationMs, fs * Ds) : qs.durationMs,
              level: As
            })
          }
          Fs += ks * fs + (Hs.test(Ms.text) ? Ps : ws.test(Ms.text) ? Es : 0)
        }
      }
      return {
        pieces: Xs.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
          kind: "icon",
          icon: ss.text,
          delayMs: ss.delayMs
        } : {
          kind: "word",
          text: ss.text,
          delayMs: ss.delayMs
        })),
        blips: as
      }
    }
    var as = ts(1428),
      Fs = ts(1464),
      Bs = ts(2354);

    function bs(ss) {
      if ("string" === typeof ss) return ss;
      const Cs = Fs.g.get().getCurrentLanguageCode();
      return (0, as.v)(Cs, ss.translationKey, (0, as.s)(ss.params, Bs.c.shown))
    }

    function cs(ss) {
      const Cs = void 0 === ss.voice ? null : (0, ks.l)(ss.voice),
        ts = Cs && (0, ks.h)(Cs);
      return {
        plan: Gs(bs(ss.line), ts),
        synth: ts
      }
    }

    function Ks(ss) {
      const Cs = [];
      let ts = [];
      for (const [os, Es] of ss.entries()) {
        var ks;
        "space" === Es.kind && (" " !== Es.text || "icon" !== (null === (ks = ss[os + 1]) || void 0 === ks ? void 0 : ks.kind)) ? (ts.length > 0 && Cs.push(ts), Cs.push([Es]), ts = []) : ts.push(Es)
      }
      return ts.length > 0 && Cs.push(ts), Cs
    }
  },
  41650: (ss, Cs, ts) => {
    function ks(ss, Cs, ts) {
      const ks = new Set,
        os = new ResizeObserver(ts),
        Es = () => {
          const Cs = new Set(document.querySelectorAll(ss));
          let Es = !1;
          for (const ss of ks) Cs.has(ss) || (os.unobserve(ss), ks.delete(ss), Es = !0);
          for (const ss of Cs) ks.has(ss) || (os.observe(ss), Ps.observe(ss, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), ks.add(ss));
          Es && ts()
        },
        Ps = new MutationObserver((Cs => {
          Cs.some((ss => "attributes" === ss.type)) && ts(), Cs.some((Cs => function(ss, Cs, ts) {
            if ("childList" !== ss.type) return !1;
            for (const ks of ss.addedNodes)
              if (ks instanceof Element && (ks.matches(Cs) || ks.querySelector(Cs))) return !0;
            for (const ks of ss.removedNodes)
              if (ks instanceof Element)
                for (const ss of ts)
                  if (ks.contains(ss)) return !0;
            return !1
          }(Cs, ss, ks))) && Es()
        }));
      Ps.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Os of Cs) os.observe(Os);
      return window.addEventListener("resize", ts), Es(), ts(), () => {
        os.disconnect(), Ps.disconnect(), window.removeEventListener("resize", ts)
      }
    }
    ts.d(Cs, {
      b: () => ks
    })
  },
  11087: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      e: () => zs
    });
    var ks = ts(12),
      os = ts(1619),
      Es = ts(91);
    const Ps = {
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

    function Os() {
      return (0, Es.isMobile)() && "function" === typeof navigator.vibrate
    }
    const zs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, Cs) {
        var ts;
        if (!this.deps.enabled()) return;
        const ks = Ps[ss],
          os = null !== Cs && void 0 !== Cs ? Cs : ks.pattern;
        if (null === os) return void console.warn("No vibration pattern for", ss);
        const Es = this.deps.now();
        Es - this.lastAnyAt < 40 && ks.priority < this.playingPriority || Es - (null !== (ts = this.lastAt.get(ss)) && void 0 !== ts ? ts : -1 / 0) < ks.minGapMs || Es < this.playingUntil && ks.priority < this.playingPriority || (this.lastAt.set(ss, Es), this.lastAnyAt = Es, this.playingUntil = Es + os.reduce(((ss, Cs) => ss + Cs), 0), this.playingPriority = ks.priority, this.deps.vibrate(os))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => Os() && ks.c.get("isTouchScreen") && ks.c.get("clientEscMenuOptions").vibration && !(0, os.d)()
    })
  },
  41576: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      f: () => fs
    });
    var ks = ts(831),
      os = ts(40721);
    const Es = 1.2,
      Ps = {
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
        YP: .5,
        MEs: !1
      },
      Os = {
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
        YP: .5,
        MEs: !1
      },
      zs = {
        physicsBodyDimensions: {
          width: ks.f.gM,
          height: ks.f.yM
        },
        hitBoxDimensions: {
          width: ks.f.gM + .4,
          height: ks.f.yM + .6
        },
        eyeHeight: ks.f.yM * ks.f.playerEyeToHeightRatio,
        rideHeight: ks.f.yM - .3,
        YP: .5,
        MEs: !1
      },
      hs = {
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
        YP: .5,
        MEs: !1
      },
      ps = {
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
        YP: .5,
        MEs: !1
      },
      xs = {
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
        YP: .5,
        MEs: !1
      },
      Ds = {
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
        YP: .5,
        MEs: !1
      },
      qs = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: ks.f.gM,
            height: ks.f.yM
          },
          hitBoxDimensions: {
            width: ks.f.gM + .4,
            height: ks.f.yM + .6
          },
          eyeHeight: ks.f.yM * ks.f.playerEyeToHeightRatio,
          rideHeight: ks.f.yM - .1,
          YP: os.d.YP,
          MEs: !0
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        Camel: {
          modelScale: Es,
          physicsBodyDimensions: {
            width: .5 * Es,
            height: 2.1 * Es
          },
          hitBoxDimensions: {
            width: 1.6 * Es,
            height: 2.3 * Es
          },
          eyeHeight: 2.1 * Es,
          rideHeight: 1.5 * Es,
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        "Cave Golem": Ps,
        "Draugr Zombie": {
          ...zs,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": zs,
        "Frost Golem": Ps,
        "Frost Zombie": {
          ...zs,
          defaultPose: "zombie"
        },
        "Frost Skeleton": zs,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: ks.f.gM,
            height: ks.f.yM
          },
          hitBoxDimensions: {
            width: ks.f.gM + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          YP: .5,
          MEs: !1
        },
        Wolf: hs,
        Bear: ps,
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
          YP: .5,
          MEs: !1
        },
        Stag: xs,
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
          YP: .5,
          MEs: !1
        },
        Gorilla: Ds,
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
          YP: .5,
          MEs: !1
        },
        "Draugr Huntress": zs,
        "Magma Golem": Ps,
        "Spirit Golem": Ps,
        "Spirit Wolf": hs,
        "Spirit Bear": ps,
        "Spirit Stag": xs,
        "Spirit Gorilla": Ds,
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: ks.f.gM,
            height: ks.f.yM
          },
          hitBoxDimensions: {
            width: ks.f.gM + .4,
            height: ks.f.yM + .6
          },
          eyeHeight: ks.f.yM * ks.f.playerEyeToHeightRatio,
          rideHeight: ks.f.yM - .1,
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: ks.f.gM,
            height: ks.f.yM
          },
          hitBoxDimensions: {
            width: ks.f.gM + .4,
            height: ks.f.yM + .6
          },
          eyeHeight: ks.f.yM * ks.f.playerEyeToHeightRatio,
          rideHeight: ks.f.yM - .1,
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        Zombie: {
          ...zs,
          defaultPose: "zombie"
        },
        Skeleton: zs,
        Mummy: {
          ...zs,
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        "Iron Guardian": Os,
        "Gold Guardian": Os,
        "Diamond Guardian": Os,
        "Moonstone Guardian": Os,
        "Iron Goofy Golem": Os,
        "Gold Goofy Golem": Os,
        "Diamond Goofy Golem": Os,
        "Moonstone Goofy Golem": Os,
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
          YP: .5,
          MEs: !1
        }
      };

    function fs(ss) {
      return qs[ss]
    }
  },
  40139: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    const ks = {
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
  6716: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      f: () => ks,
      g: () => Es,
      h: () => zs,
      l: () => Ps
    });
    const ks = ["sine", "triangle", "square", "sawtooth"],
      os = 55,
      Es = {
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

    function Ps(ss) {
      return "string" !== typeof ss ? ss : Object.hasOwn(Es, ss) ? Es[ss] : null
    }

    function Os(ss, Cs, ts) {
      return Math.min(ts, Math.max(Cs, ss))
    }

    function zs(ss) {
      const Cs = Os(ss.durationMs, 10, 500),
        ts = Os(ss.attackMs, 0, Cs),
        {
          intonation: os
        } = ss;
      return {
        waveform: ks.includes(ss.waveform) ? ss.waveform : "sine",
        pitchHz: Os(ss.pitchHz, 20, 4e3),
        glideSemitones: Os(ss.glideSemitones, -24, 24),
        durationMs: Cs,
        attackMs: ts,
        releaseMs: Os(ss.releaseMs, 0, Cs - ts),
        lowpassHz: null === ss.lowpassHz ? null : Os(ss.lowpassHz, 20, 2e4),
        volume: Os(ss.volume, 0, 2),
        intonation: {
          variationSemitones: Os(os.variationSemitones, 0, 6),
          declineSemitones: Os(os.declineSemitones, 0, 12),
          questionRiseSemitones: Os(os.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Os(os.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Os(ss.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);