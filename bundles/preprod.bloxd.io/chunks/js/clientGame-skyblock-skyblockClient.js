export const id = 33;
export const ids = [33];
export const modules = {
  7179: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      h: () => it
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(64),
      bt = ht(1418),
      Ut = ht(7186),
      Gt = ht(2353),
      et = ht(3941),
      kt = ht(7193),
      mt = ht(1504);
    const Tt = new WeakMap;
    let Ot = 0;

    function rt(tt) {
      let pt = Tt.get(tt);
      return void 0 === pt && (pt = Ot++, Tt.set(tt, pt)), pt
    }

    function ft(tt) {
      let {
        piece: pt
      } = tt;
      return "space" === pt.kind ? (0, mt.jsx)(mt.Fragment, {
        children: pt.text
      }) : (0, mt.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${pt.delayMs}ms`
        },
        children: (0, mt.jsx)(Ut.b, {
          text: "icon" === pt.kind ? `[[${pt.icon}]]` : pt.text
        })
      })
    }

    function Kt(tt) {
      let {
        display: pt
      } = tt;
      const {
        selectedLanguage: ht
      } = (0, bt.A)(), Lt = (0, At.useMemo)((() => (0, kt.b)((0, kt.e)(pt).plan.pieces)), [pt, ht.code]);
      return (0, mt.jsxs)("div", {
        className: Rt()("Dialogue", {
          DialogueAnimateIn: !1 !== pt.animateIn
        }),
        children: [pt.speakerName && (0, mt.jsx)(Gt.c, {
          text: pt.speakerName,
          className: "DialogueSpeaker"
        }), (0, mt.jsx)("p", {
          className: "DialogueLine",
          children: Lt.map(((tt, pt) => 1 === tt.length && "space" === tt[0].kind ? tt[0].text : (0, mt.jsx)("span", {
            className: "DialogueGlue",
            children: tt.map(((tt, pt) => (0, mt.jsx)(ft, {
              piece: tt
            }, pt)))
          }, pt)))
        })]
      })
    }
    const it = (0, At.memo)((function() {
      const tt = (0, et.j)("dialogue");
      return (0, mt.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: tt && (0, mt.jsx)(Kt, {
          display: tt
        }, rt(tt))
      })
    }))
  },
  7186: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut
    });
    var Lt = ht(64),
      Rt = ht(424),
      At = ht(2509),
      bt = ht(1504);

    function Ut(tt) {
      let {
        text: pt
      } = tt;
      const ht = [];
      let Ut = "";
      return (0, Rt.mc)(pt).forEach(((tt, pt) => {
        if ("string" === typeof tt || !(0, At.f)(tt.icon)) return void(Ut += "string" === typeof tt ? tt : tt.icon);
        const Rt = Math.max(0, Ut.trimEnd().search(/\S{1,12}$/));
        ht.push((0, bt.jsxs)(Lt.Fragment, {
          children: [Ut.slice(0, Rt), (0, bt.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Ut.slice(Rt), (0, bt.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": tt.icon,
              children: (0, bt.jsx)(At.e, {
                itemName: tt.icon,
                amount: 0
              })
            })]
          })]
        }, pt)), Ut = ""
      })), ht.push(Ut), (0, bt.jsx)(bt.Fragment, {
        children: ht
      })
    }
  },
  37430: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(6443),
      Rt = ht(6450);

    function At(tt) {
      let {
        children: pt,
        showing: ht,
        globallyUniqueKey: At,
        alwaysMountChildren: bt = !1,
        doGameplayStartStopOnShow: Ut = !0,
        keepsMovement: Gt = !1
      } = tt;
      return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
    }
  },
  7193: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => ut,
      e: () => Wt
    });
    var Lt = ht(7195),
      Rt = ht(424);
    const At = 120,
      bt = 260,
      Ut = 1.15,
      Gt = 1.2,
      et = 2,
      kt = 1.08,
      mt = .8,
      Tt = .95,
      Ot = 8,
      rt = "[\"')\\]\u300d\u300f\uff09]*",
      ft = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${rt}$`),
      Kt = new RegExp(`[?\uff1f]${rt}$`),
      it = new RegExp(`[!\uff01]${rt}$`),
      qt = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      ot = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      It = new RegExp(`[${ot}]`),
      Qt = new RegExp(`[${ot}]|[^${ot}]+`, "g"),
      Yt = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Bt(tt) {
      let pt = 2166136261;
      for (let ht = 0; ht < tt.length; ht++) pt ^= tt.charCodeAt(ht), pt = Math.imul(pt, 16777619);
      return (pt >>> 0) / 4294967295 * 2 - 1
    }

    function Dt(tt) {
      var pt;
      if (It.test(tt)) return 1;
      const ht = tt.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Lt = ht.replace(/[^0-9]/g, "");
      if (Lt.length > 0 && !/\p{L}/u.test(ht)) return Math.min(Lt.length, 4);
      const Rt = null !== (pt = ht.match(Yt)) && void 0 !== pt ? pt : [];
      if (0 === Rt.length) {
        var At, bt;
        const tt = null !== (At = null === (bt = ht.match(/\p{L}/gu)) || void 0 === bt ? void 0 : bt.length) && void 0 !== At ? At : 0;
        return 0 === tt ? 0 : Math.min(Math.max(1, Math.round(tt / 2.5)), Ot)
      }
      const Ut = ht.replace(/[^\p{L}]/gu, ""),
        Gt = Rt.length > 1 && "e" === Rt.at(-1) && Ut.endsWith("e") && !Ut.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(tt.replace(/[^\p{L}]/gu, ""));
      return Math.min(Rt.length - (Gt ? 1 : 0), Ot)
    }

    function Mt(tt) {
      return tt.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Ct(tt) {
      const pt = tt.replace(/[^\p{L}]/gu, "");
      return pt.length >= 2 && pt === pt.toUpperCase() && pt !== pt.toLowerCase()
    }

    function jt(tt, pt) {
      var ht;
      const Ot = pt && (0, Lt.l)(pt),
        rt = null !== (ht = null === Ot || void 0 === Ot ? void 0 : Ot.syllableMs) && void 0 !== ht ? ht : Lt.d,
        ot = function(tt) {
          const pt = [];
          for (const Lt of (0, Rt.mc)(tt))
            if ("string" === typeof Lt)
              for (const tt of Lt.split(/(\s+)/)) {
                if ("" === tt) continue;
                if (/^\s+$/.test(tt)) {
                  pt.push({
                    kind: "space",
                    text: tt
                  });
                  continue
                }
                if (!It.test(tt)) {
                  pt.push({
                    kind: "word",
                    text: tt,
                    delayMs: 0
                  });
                  continue
                }
                let Lt = !0;
                for (const Rt of null !== (ht = tt.match(Qt)) && void 0 !== ht ? ht : []) {
                  var ht;
                  const tt = pt.at(-1);
                  Lt || "word" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || It.test(Rt) || /[\p{L}\p{N}]/u.test(Rt) ? (Lt || pt.push({
                    kind: "space",
                    text: "\u200b"
                  }), pt.push({
                    kind: "word",
                    text: Rt,
                    delayMs: 0
                  }), Lt = !1) : tt.text += Rt
                }
              } else pt.push({
                kind: "icon",
                text: Lt.icon,
                delayMs: 0
              });
          return pt
        }(tt),
        Yt = [];
      let jt = [];
      for (const Lt of ot) "space" !== Lt.kind && (jt.push(Lt), ft.test(Lt.text) && (Yt.push(jt), jt = []));
      Yt.push(jt);
      const lt = [];
      let Xt = 0;
      for (const Lt of Yt) {
        var st, dt;
        const tt = null !== (st = null === (dt = Lt.at(-1)) || void 0 === dt ? void 0 : dt.text) && void 0 !== st ? st : "",
          pt = Kt.test(tt),
          ht = it.test(tt),
          Rt = Lt.map((tt => "word" === tt.kind ? Dt(tt.text) : 1)),
          ot = Rt.findLastIndex((tt => tt > 0));
        for (const [Kt, it] of Lt.entries()) {
          const tt = "word" === it.kind,
            Lt = Rt[Kt];
          it.delayMs = Xt;
          for (let Rt = 0; Ot && Rt < Lt; Rt++) {
            const {
              intonation: At
            } = Ot;
            let bt = ot > 0 ? -At.declineSemitones * (Kt / ot) : 0;
            bt += Bt(`${Mt(it.text)}|${Rt}`) * At.variationSemitones;
            const ft = Math.min(1, At.variationSemitones);
            let qt = Ot.glideSemitones,
              It = 1;
            ht && (bt += At.exclaimLiftSemitones, It *= Ut), pt && Kt === ot && (bt += At.questionRiseSemitones * (Lt > 1 ? .5 + .5 * Rt / (Lt - 1) : 1), Rt === Lt - 1 && (qt = Math.abs(qt) + At.questionRiseSemitones / 2)), tt && Ct(it.text) && (bt += et * ft, It *= Gt), Lt > 1 && 0 === Rt && (bt += mt * ft, It *= kt), lt.push({
              atMs: Xt + Rt * rt,
              semitones: bt,
              glideSemitones: qt,
              durationMs: Rt < Lt - 1 ? Math.min(Ot.durationMs, rt * Tt) : Ot.durationMs,
              level: It
            })
          }
          Xt += Lt * rt + (ft.test(it.text) ? bt : qt.test(it.text) ? At : 0)
        }
      }
      return {
        pieces: ot.map((tt => "space" === tt.kind ? tt : "icon" === tt.kind ? {
          kind: "icon",
          icon: tt.text,
          delayMs: tt.delayMs
        } : {
          kind: "word",
          text: tt.text,
          delayMs: tt.delayMs
        })),
        blips: lt
      }
    }
    var lt = ht(1418),
      Xt = ht(1460),
      st = ht(2395);

    function dt(tt) {
      if ("string" === typeof tt) return tt;
      const pt = Xt.f.get().getCurrentLanguageCode();
      return (0, lt.r)(pt, tt.translationKey, (0, lt.q)(tt.params, st.e.shown))
    }

    function Wt(tt) {
      const pt = void 0 === tt.voice ? null : (0, Lt.n)(tt.voice),
        ht = pt && (0, Lt.l)(pt);
      return {
        plan: jt(dt(tt.line), ht),
        synth: ht
      }
    }

    function ut(tt) {
      const pt = [];
      let ht = [];
      for (const [Rt, At] of tt.entries()) {
        var Lt;
        "space" === At.kind && (" " !== At.text || "icon" !== (null === (Lt = tt[Rt + 1]) || void 0 === Lt ? void 0 : Lt.kind)) ? (ht.length > 0 && pt.push(ht), pt.push([At]), ht = []) : ht.push(At)
      }
      return ht.length > 0 && pt.push(ht), pt
    }
  },
  42734: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      const Lt = new Set,
        Rt = new ResizeObserver(ht),
        At = () => {
          const pt = new Set(document.querySelectorAll(tt));
          let At = !1;
          for (const tt of Lt) pt.has(tt) || (Rt.unobserve(tt), Lt.delete(tt), At = !0);
          for (const tt of pt) Lt.has(tt) || (Rt.observe(tt), bt.observe(tt, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Lt.add(tt));
          At && ht()
        },
        bt = new MutationObserver((pt => {
          pt.some((tt => "attributes" === tt.type)) && ht(), pt.some((pt => function(tt, pt, ht) {
            if ("childList" !== tt.type) return !1;
            for (const Lt of tt.addedNodes)
              if (Lt instanceof Element && (Lt.matches(pt) || Lt.querySelector(pt))) return !0;
            for (const Lt of tt.removedNodes)
              if (Lt instanceof Element)
                for (const tt of ht)
                  if (Lt.contains(tt)) return !0;
            return !1
          }(pt, tt, Lt))) && At()
        }));
      bt.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Ut of pt) Rt.observe(Ut);
      return window.addEventListener("resize", ht), At(), ht(), () => {
        Rt.disconnect(), bt.disconnect(), window.removeEventListener("resize", ht)
      }
    }
    ht.d(pt, {
      e: () => Lt
    })
  },
  11528: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      g: () => Gt
    });
    var Lt = ht(22),
      Rt = ht(1613),
      At = ht(97);
    const bt = {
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

    function Ut() {
      return (0, At.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Gt = new class {
      constructor(tt) {
        this.deps = tt, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(tt, pt) {
        var ht;
        if (!this.deps.enabled()) return;
        const Lt = bt[tt],
          Rt = null !== pt && void 0 !== pt ? pt : Lt.pattern;
        if (null === Rt) return void console.warn("No vibration pattern for", tt);
        const At = this.deps.now();
        At - this.lastAnyAt < 40 && Lt.priority < this.playingPriority || At - (null !== (ht = this.lastAt.get(tt)) && void 0 !== ht ? ht : -1 / 0) < Lt.minGapMs || At < this.playingUntil && Lt.priority < this.playingPriority || (this.lastAt.set(tt, At), this.lastAnyAt = At, this.playingUntil = At + Rt.reduce(((tt, pt) => tt + pt), 0), this.playingPriority = Lt.priority, this.deps.vibrate(Rt))
      }
    }({
      vibrate: tt => {
        navigator.vibrate([...tt])
      },
      now: () => performance.now(),
      enabled: () => Ut() && Lt.b.get("isTouchScreen") && Lt.b.get("clientEscMenuOptions").vibration && !(0, Rt.e)()
    })
  },
  42676: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      h: () => rt
    });
    var Lt = ht(864),
      Rt = ht(41846);
    const At = 1.2,
      bt = {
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
        He: .5,
        JRt: !1
      },
      Ut = {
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
        He: .5,
        JRt: !1
      },
      Gt = {
        physicsBodyDimensions: {
          width: Lt.e.Bi,
          height: Lt.e.Di
        },
        hitBoxDimensions: {
          width: Lt.e.Bi + .4,
          height: Lt.e.Di + .6
        },
        eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
        rideHeight: Lt.e.Di - .3,
        He: .5,
        JRt: !1
      },
      et = {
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
        He: .5,
        JRt: !1
      },
      kt = {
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
        He: .5,
        JRt: !1
      },
      mt = {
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
        He: .5,
        JRt: !1
      },
      Tt = {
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
        He: .5,
        JRt: !1
      },
      Ot = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Lt.e.Bi,
            height: Lt.e.Di
          },
          hitBoxDimensions: {
            width: Lt.e.Bi + .4,
            height: Lt.e.Di + .6
          },
          eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
          rideHeight: Lt.e.Di - .1,
          He: Rt.f.He,
          JRt: !0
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        Camel: {
          modelScale: At,
          physicsBodyDimensions: {
            width: .5 * At,
            height: 2.1 * At
          },
          hitBoxDimensions: {
            width: 1.6 * At,
            height: 2.3 * At
          },
          eyeHeight: 2.1 * At,
          rideHeight: 1.5 * At,
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        "Cave Golem": bt,
        "Draugr Zombie": {
          ...Gt,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Gt,
        "Frost Golem": bt,
        "Frost Zombie": {
          ...Gt,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Gt,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Lt.e.Bi,
            height: Lt.e.Di
          },
          hitBoxDimensions: {
            width: Lt.e.Bi + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          He: .5,
          JRt: !1
        },
        Wolf: et,
        Bear: kt,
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
          He: .5,
          JRt: !1
        },
        Stag: mt,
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
          He: .5,
          JRt: !1
        },
        Gorilla: Tt,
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
          He: .5,
          JRt: !1
        },
        "Draugr Huntress": Gt,
        "Magma Golem": bt,
        "Spirit Golem": bt,
        "Spirit Wolf": et,
        "Spirit Bear": kt,
        "Spirit Stag": mt,
        "Spirit Gorilla": Tt,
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Lt.e.Bi,
            height: Lt.e.Di
          },
          hitBoxDimensions: {
            width: Lt.e.Bi + .4,
            height: Lt.e.Di + .6
          },
          eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
          rideHeight: Lt.e.Di - .1,
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Lt.e.Bi,
            height: Lt.e.Di
          },
          hitBoxDimensions: {
            width: Lt.e.Bi + .4,
            height: Lt.e.Di + .6
          },
          eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
          rideHeight: Lt.e.Di - .1,
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        Zombie: {
          ...Gt,
          defaultPose: "zombie"
        },
        Skeleton: Gt,
        Mummy: {
          ...Gt,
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        "Iron Guardian": Ut,
        "Gold Guardian": Ut,
        "Diamond Guardian": Ut,
        "Moonstone Guardian": Ut,
        "Iron Goofy Golem": Ut,
        "Gold Goofy Golem": Ut,
        "Diamond Goofy Golem": Ut,
        "Moonstone Goofy Golem": Ut,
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
          He: .5,
          JRt: !1
        }
      };

    function rt(tt) {
      return Ot[tt]
    }
  },
  41186: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    const Lt = {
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
  41982: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Kt,
      g: () => ft,
      h: () => ot,
      i: () => Ot,
      j: () => mt,
      m: () => Ut,
      q: () => it,
      s: () => Gt,
      v: () => Tt
    });
    var Lt = ht(12029),
      Rt = ht(11932);
    const At = Lt.p.map((tt => {
        const pt = (0, Lt.k)(tt.source, tt.reach).map((tt => Rt.g[tt].id)),
          ht = "water" === tt.family;
        return Object.freeze({
          name: tt.kind,
          family: tt.family,
          reach: tt.reach,
          stepTicks: ht ? 5 : 10,
          slopeDistance: ht ? 4 : 2,
          sourceId: Rt.g[tt.source].id,
          fallingId: Rt.g[(0, Lt.h)(tt.source)].id,
          flowingIds: Object.freeze(pt),
          makesSources: ht,
          stillId: Rt.g[tt.still].id
        })
      })),
      bt = new Map;
    for (const It of At) bt.set(It.sourceId, Object.freeze({
      kind: It,
      state: "source",
      LO: 0
    })), bt.set(It.fallingId, Object.freeze({
      kind: It,
      state: "falling",
      LO: 0
    })), It.flowingIds.forEach(((tt, pt) => {
      bt.set(tt, Object.freeze({
        kind: It,
        state: "flowing",
        LO: pt + 1
      }))
    }));

    function Ut(tt) {
      return At.find((pt => pt.name === tt))
    }

    function Gt(tt) {
      return null === tt ? void 0 : bt.get(tt)
    }
    const et = new Uint8Array(65536);
    for (const [It, Qt] of bt) et[It] = "source" === Qt.state ? 1 : 2;
    const kt = new Map;
    for (const It of At) kt.set(It.stillId, It.family);

    function mt(tt) {
      var pt, ht;
      return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.kind.family) && void 0 !== pt ? pt : Tt(tt)
    }

    function Tt(tt) {
      var pt;
      return null === tt ? null : null !== (pt = kt.get(tt)) && void 0 !== pt ? pt : null
    }
    Rt.g.Obsidian.id, Rt.g["Messy Stone"].id;

    function Ot(tt) {
      return At.filter((pt => pt.family === tt)).flatMap((tt => [tt.stillId, tt.sourceId, tt.fallingId, ...tt.flowingIds]))
    }
    const rt = 64,
      ft = 48,
      Kt = 15;

    function it() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let tt = 0;
        for (const pt of At) tt = Math.max(tt, pt.stillId, pt.sourceId, pt.fallingId, ...pt.flowingIds);
        return tt
      }() + 1;
      const pt = new Uint8Array(tt);
      for (const Lt of At) {
        const Rt = ("water" === Lt.family ? 1 : 2) << 4;
        for (const ht of [Lt.stillId, Lt.sourceId]) ht < tt && (pt[ht] = Rt);
        for (const At of [Lt.fallingId, ...Lt.flowingIds]) At < tt && (pt[At] = Rt | rt | ("flowing" !== (ht = bt.get(At)).state ? 0 : 2 + Math.round(12 * ht.LO / ht.kind.reach)))
      }
      var ht;
      return pt
    }
    let qt = null;

    function ot() {
      return qt ??= it(), qt
    }
  },
  7195: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      g: () => Lt,
      k: () => At,
      l: () => Gt,
      n: () => bt
    });
    const Lt = ["sine", "triangle", "square", "sawtooth"],
      Rt = 55,
      At = {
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

    function bt(tt) {
      return "string" !== typeof tt ? tt : Object.hasOwn(At, tt) ? At[tt] : null
    }

    function Ut(tt, pt, ht) {
      return Math.min(ht, Math.max(pt, tt))
    }

    function Gt(tt) {
      const pt = Ut(tt.durationMs, 10, 500),
        ht = Ut(tt.attackMs, 0, pt),
        {
          intonation: Rt
        } = tt;
      return {
        waveform: Lt.includes(tt.waveform) ? tt.waveform : "sine",
        pitchHz: Ut(tt.pitchHz, 20, 4e3),
        glideSemitones: Ut(tt.glideSemitones, -24, 24),
        durationMs: pt,
        attackMs: ht,
        releaseMs: Ut(tt.releaseMs, 0, pt - ht),
        lowpassHz: null === tt.lowpassHz ? null : Ut(tt.lowpassHz, 20, 2e4),
        volume: Ut(tt.volume, 0, 2),
        intonation: {
          variationSemitones: Ut(Rt.variationSemitones, 0, 6),
          declineSemitones: Ut(Rt.declineSemitones, 0, 12),
          questionRiseSemitones: Ut(Rt.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Ut(Rt.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Ut(tt.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);