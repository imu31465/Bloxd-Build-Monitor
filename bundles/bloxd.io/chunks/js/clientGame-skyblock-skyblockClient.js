export const id = 33;
export const ids = [33];
export const modules = {
  6884: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ne,
      c: () => Pe
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(69),
      Re = je(1412),
      ne = je(6889),
      Ye = je(2320),
      re = je(3888),
      oe = je(6892),
      Ke = je(1515);
    const ie = new WeakMap;
    let Ae = 0;

    function we(ee) {
      let Qe = ie.get(ee);
      return void 0 === Qe && (Qe = Ae++, ie.set(ee, Qe)), Qe
    }

    function fe(ee) {
      let {
        piece: Qe
      } = ee;
      return "space" === Qe.kind ? (0, Ke.jsx)(Ke.Fragment, {
        children: Qe.text
      }) : (0, Ke.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Qe.delayMs}ms`
        },
        children: (0, Ke.jsx)(ne.e, {
          text: "icon" === Qe.kind ? `[[${Qe.icon}]]` : Qe.text
        })
      })
    }

    function Ne(ee) {
      let {
        display: Qe
      } = ee;
      const {
        selectedLanguage: je
      } = (0, Re.F)(), le = (0, ae.useMemo)((() => (0, oe.b)((0, oe.c)(Qe).plan.pieces)), [Qe, je.code]);
      return (0, Ke.jsxs)("div", {
        className: Me()("Dialogue", {
          DialogueAnimateIn: !1 !== Qe.animateIn
        }),
        children: [Qe.speakerName && (0, Ke.jsx)(Ye.e, {
          text: Qe.speakerName,
          className: "DialogueSpeaker"
        }), (0, Ke.jsx)("p", {
          className: "DialogueLine",
          children: le.map(((ee, Qe) => 1 === ee.length && "space" === ee[0].kind ? ee[0].text : (0, Ke.jsx)("span", {
            className: "DialogueGlue",
            children: ee.map(((ee, Qe) => (0, Ke.jsx)(fe, {
              piece: ee
            }, Qe)))
          }, Qe)))
        })]
      })
    }
    const Pe = (0, ae.memo)((function() {
      const ee = (0, re.k)("dialogue");
      return (0, Ke.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ee && (0, Ke.jsx)(Ne, {
          display: ee
        }, we(ee))
      })
    }))
  },
  6889: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne
    });
    var le = je(69),
      Me = je(439),
      ae = je(2516),
      Re = je(1515);

    function ne(ee) {
      let {
        text: Qe
      } = ee;
      const je = [];
      let ne = "";
      return (0, Me.ec)(Qe).forEach(((ee, Qe) => {
        if ("string" === typeof ee || !(0, ae.g)(ee.icon)) return void(ne += "string" === typeof ee ? ee : ee.icon);
        const Me = Math.max(0, ne.trimEnd().search(/\S{1,12}$/));
        je.push((0, Re.jsxs)(le.Fragment, {
          children: [ne.slice(0, Me), (0, Re.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [ne.slice(Me), (0, Re.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ee.icon,
              children: (0, Re.jsx)(ae.c, {
                itemName: ee.icon,
                amount: 0
              })
            })]
          })]
        }, Qe)), ne = ""
      })), je.push(ne), (0, Re.jsx)(Re.Fragment, {
        children: je
      })
    }
  },
  37090: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(6156),
      Me = je(6160);

    function ae(ee) {
      let {
        children: Qe,
        showing: je,
        globallyUniqueKey: ae,
        alwaysMountChildren: Re = !1,
        doGameplayStartStopOnShow: ne = !0,
        keepsMovement: Ye = !1
      } = ee;
      return (0, Me.b)(!0, je, ae, Ye), (0, le.d)(ne, je), je || Re ? Qe : null
    }
  },
  6892: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => qe,
      c: () => Ue
    });
    var le = je(6896),
      Me = je(439);
    const ae = 120,
      Re = 260,
      ne = 1.15,
      Ye = 1.2,
      re = 2,
      oe = 1.08,
      Ke = .8,
      ie = .95,
      Ae = 8,
      we = "[\"')\\]\u300d\u300f\uff09]*",
      fe = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${we}$`),
      Ne = new RegExp(`[?\uff1f]${we}$`),
      Pe = new RegExp(`[!\uff01]${we}$`),
      me = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      pe = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      ce = new RegExp(`[${pe}]`),
      ve = new RegExp(`[${pe}]|[^${pe}]+`, "g"),
      Se = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function he(ee) {
      let Qe = 2166136261;
      for (let je = 0; je < ee.length; je++) Qe ^= ee.charCodeAt(je), Qe = Math.imul(Qe, 16777619);
      return (Qe >>> 0) / 4294967295 * 2 - 1
    }

    function Ge(ee) {
      var Qe;
      if (ce.test(ee)) return 1;
      const je = ee.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        le = je.replace(/[^0-9]/g, "");
      if (le.length > 0 && !/\p{L}/u.test(je)) return Math.min(le.length, 4);
      const Me = null !== (Qe = je.match(Se)) && void 0 !== Qe ? Qe : [];
      if (0 === Me.length) {
        var ae, Re;
        const ee = null !== (ae = null === (Re = je.match(/\p{L}/gu)) || void 0 === Re ? void 0 : Re.length) && void 0 !== ae ? ae : 0;
        return 0 === ee ? 0 : Math.min(Math.max(1, Math.round(ee / 2.5)), Ae)
      }
      const ne = je.replace(/[^\p{L}]/gu, ""),
        Ye = Me.length > 1 && "e" === Me.at(-1) && ne.endsWith("e") && !ne.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ee.replace(/[^\p{L}]/gu, ""));
      return Math.min(Me.length - (Ye ? 1 : 0), Ae)
    }

    function Fe(ee) {
      return ee.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ge(ee) {
      const Qe = ee.replace(/[^\p{L}]/gu, "");
      return Qe.length >= 2 && Qe === Qe.toUpperCase() && Qe !== Qe.toLowerCase()
    }

    function te(ee, Qe) {
      var je;
      const Ae = Qe && (0, le.k)(Qe),
        we = null !== (je = null === Ae || void 0 === Ae ? void 0 : Ae.syllableMs) && void 0 !== je ? je : le.e,
        pe = function(ee) {
          const Qe = [];
          for (const le of (0, Me.ec)(ee))
            if ("string" === typeof le)
              for (const ee of le.split(/(\s+)/)) {
                if ("" === ee) continue;
                if (/^\s+$/.test(ee)) {
                  Qe.push({
                    kind: "space",
                    text: ee
                  });
                  continue
                }
                if (!ce.test(ee)) {
                  Qe.push({
                    kind: "word",
                    text: ee,
                    delayMs: 0
                  });
                  continue
                }
                let le = !0;
                for (const Me of null !== (je = ee.match(ve)) && void 0 !== je ? je : []) {
                  var je;
                  const ee = Qe.at(-1);
                  le || "word" !== (null === ee || void 0 === ee ? void 0 : ee.kind) || ce.test(Me) || /[\p{L}\p{N}]/u.test(Me) ? (le || Qe.push({
                    kind: "space",
                    text: "\u200b"
                  }), Qe.push({
                    kind: "word",
                    text: Me,
                    delayMs: 0
                  }), le = !1) : ee.text += Me
                }
              } else Qe.push({
                kind: "icon",
                text: le.icon,
                delayMs: 0
              });
          return Qe
        }(ee),
        Se = [];
      let te = [];
      for (const le of pe) "space" !== le.kind && (te.push(le), fe.test(le.text) && (Se.push(te), te = []));
      Se.push(te);
      const Be = [];
      let ze = 0;
      for (const le of Se) {
        var Le, Te;
        const ee = null !== (Le = null === (Te = le.at(-1)) || void 0 === Te ? void 0 : Te.text) && void 0 !== Le ? Le : "",
          Qe = Ne.test(ee),
          je = Pe.test(ee),
          Me = le.map((ee => "word" === ee.kind ? Ge(ee.text) : 1)),
          pe = Me.findLastIndex((ee => ee > 0));
        for (const [Ne, Pe] of le.entries()) {
          const ee = "word" === Pe.kind,
            le = Me[Ne];
          Pe.delayMs = ze;
          for (let Me = 0; Ae && Me < le; Me++) {
            const {
              intonation: ae
            } = Ae;
            let Re = pe > 0 ? -ae.declineSemitones * (Ne / pe) : 0;
            Re += he(`${Fe(Pe.text)}|${Me}`) * ae.variationSemitones;
            const fe = Math.min(1, ae.variationSemitones);
            let me = Ae.glideSemitones,
              ce = 1;
            je && (Re += ae.exclaimLiftSemitones, ce *= ne), Qe && Ne === pe && (Re += ae.questionRiseSemitones * (le > 1 ? .5 + .5 * Me / (le - 1) : 1), Me === le - 1 && (me = Math.abs(me) + ae.questionRiseSemitones / 2)), ee && ge(Pe.text) && (Re += re * fe, ce *= Ye), le > 1 && 0 === Me && (Re += Ke * fe, ce *= oe), Be.push({
              atMs: ze + Me * we,
              semitones: Re,
              glideSemitones: me,
              durationMs: Me < le - 1 ? Math.min(Ae.durationMs, we * ie) : Ae.durationMs,
              level: ce
            })
          }
          ze += le * we + (fe.test(Pe.text) ? Re : me.test(Pe.text) ? ae : 0)
        }
      }
      return {
        pieces: pe.map((ee => "space" === ee.kind ? ee : "icon" === ee.kind ? {
          kind: "icon",
          icon: ee.text,
          delayMs: ee.delayMs
        } : {
          kind: "word",
          text: ee.text,
          delayMs: ee.delayMs
        })),
        blips: Be
      }
    }
    var Be = je(1412),
      ze = je(1474),
      Le = je(2388);

    function Te(ee) {
      if ("string" === typeof ee) return ee;
      const Qe = ze.h.get().getCurrentLanguageCode();
      return (0, Be.w)(Qe, ee.translationKey, (0, Be.v)(ee.params, Le.e.shown))
    }

    function Ue(ee) {
      const Qe = void 0 === ee.voice ? null : (0, le.n)(ee.voice),
        je = Qe && (0, le.k)(Qe);
      return {
        plan: te(Te(ee.line), je),
        synth: je
      }
    }

    function qe(ee) {
      const Qe = [];
      let je = [];
      for (const [Me, ae] of ee.entries()) {
        var le;
        "space" === ae.kind && (" " !== ae.text || "icon" !== (null === (le = ee[Me + 1]) || void 0 === le ? void 0 : le.kind)) ? (je.length > 0 && Qe.push(je), Qe.push([ae]), je = []) : je.push(ae)
      }
      return je.length > 0 && Qe.push(je), Qe
    }
  },
  42412: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      const le = new Set,
        Me = new ResizeObserver(je),
        ae = () => {
          const Qe = new Set(document.querySelectorAll(ee));
          let ae = !1;
          for (const ee of le) Qe.has(ee) || (Me.unobserve(ee), le.delete(ee), ae = !0);
          for (const ee of Qe) le.has(ee) || (Me.observe(ee), Re.observe(ee, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), le.add(ee));
          ae && je()
        },
        Re = new MutationObserver((Qe => {
          Qe.some((ee => "attributes" === ee.type)) && je(), Qe.some((Qe => function(ee, Qe, je) {
            if ("childList" !== ee.type) return !1;
            for (const le of ee.addedNodes)
              if (le instanceof Element && (le.matches(Qe) || le.querySelector(Qe))) return !0;
            for (const le of ee.removedNodes)
              if (le instanceof Element)
                for (const ee of je)
                  if (le.contains(ee)) return !0;
            return !1
          }(Qe, ee, le))) && ae()
        }));
      Re.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const ne of Qe) Me.observe(ne);
      return window.addEventListener("resize", je), ae(), je(), () => {
        Me.disconnect(), Re.disconnect(), window.removeEventListener("resize", je)
      }
    }
    je.d(Qe, {
      e: () => le
    })
  },
  11222: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      e: () => Ye
    });
    var le = je(20),
      Me = je(1624),
      ae = je(117);
    const Re = {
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

    function ne() {
      return (0, ae.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Ye = new class {
      constructor(ee) {
        this.deps = ee, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ee, Qe) {
        var je;
        if (!this.deps.enabled()) return;
        const le = Re[ee],
          Me = null !== Qe && void 0 !== Qe ? Qe : le.pattern;
        if (null === Me) return void console.warn("No vibration pattern for", ee);
        const ae = this.deps.now();
        ae - this.lastAnyAt < 40 && le.priority < this.playingPriority || ae - (null !== (je = this.lastAt.get(ee)) && void 0 !== je ? je : -1 / 0) < le.minGapMs || ae < this.playingUntil && le.priority < this.playingPriority || (this.lastAt.set(ee, ae), this.lastAnyAt = ae, this.playingUntil = ae + Me.reduce(((ee, Qe) => ee + Qe), 0), this.playingPriority = le.priority, this.deps.vibrate(Me))
      }
    }({
      vibrate: ee => {
        navigator.vibrate([...ee])
      },
      now: () => performance.now(),
      enabled: () => ne() && le.d.get("isTouchScreen") && le.d.get("clientEscMenuOptions").vibration && !(0, Me.h)()
    })
  },
  42347: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      h: () => we
    });
    var le = je(862),
      Me = je(41491);
    const ae = 1.2,
      Re = {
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
        RK: .5,
        xMe: !1
      },
      ne = {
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
        RK: .5,
        xMe: !1
      },
      Ye = {
        physicsBodyDimensions: {
          width: le.h.SP,
          height: le.h.hP
        },
        hitBoxDimensions: {
          width: le.h.SP + .4,
          height: le.h.hP + .6
        },
        eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
        rideHeight: le.h.hP - .3,
        RK: .5,
        xMe: !1
      },
      re = {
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
        RK: .5,
        xMe: !1
      },
      oe = {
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
        RK: .5,
        xMe: !1
      },
      Ke = {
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
        RK: .5,
        xMe: !1
      },
      ie = {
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
        RK: .5,
        xMe: !1
      },
      Ae = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: le.h.SP,
            height: le.h.hP
          },
          hitBoxDimensions: {
            width: le.h.SP + .4,
            height: le.h.hP + .6
          },
          eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
          rideHeight: le.h.hP - .1,
          RK: Me.e.RK,
          xMe: !0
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        Camel: {
          modelScale: ae,
          physicsBodyDimensions: {
            width: .5 * ae,
            height: 2.1 * ae
          },
          hitBoxDimensions: {
            width: 1.6 * ae,
            height: 2.3 * ae
          },
          eyeHeight: 2.1 * ae,
          rideHeight: 1.5 * ae,
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        "Cave Golem": Re,
        "Draugr Zombie": {
          ...Ye,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Ye,
        "Frost Golem": Re,
        "Frost Zombie": {
          ...Ye,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Ye,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: le.h.SP,
            height: le.h.hP
          },
          hitBoxDimensions: {
            width: le.h.SP + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          RK: .5,
          xMe: !1
        },
        Wolf: re,
        Bear: oe,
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
          RK: .5,
          xMe: !1
        },
        Stag: Ke,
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
          RK: .5,
          xMe: !1
        },
        Gorilla: ie,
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
          RK: .5,
          xMe: !1
        },
        "Draugr Huntress": Ye,
        "Magma Golem": Re,
        "Spirit Golem": Re,
        "Spirit Wolf": re,
        "Spirit Bear": oe,
        "Spirit Stag": Ke,
        "Spirit Gorilla": ie,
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: le.h.SP,
            height: le.h.hP
          },
          hitBoxDimensions: {
            width: le.h.SP + .4,
            height: le.h.hP + .6
          },
          eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
          rideHeight: le.h.hP - .1,
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: le.h.SP,
            height: le.h.hP
          },
          hitBoxDimensions: {
            width: le.h.SP + .4,
            height: le.h.hP + .6
          },
          eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
          rideHeight: le.h.hP - .1,
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        Zombie: {
          ...Ye,
          defaultPose: "zombie"
        },
        Skeleton: Ye,
        Mummy: {
          ...Ye,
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        "Iron Guardian": ne,
        "Gold Guardian": ne,
        "Diamond Guardian": ne,
        "Moonstone Guardian": ne,
        "Iron Goofy Golem": ne,
        "Gold Goofy Golem": ne,
        "Diamond Goofy Golem": ne,
        "Moonstone Goofy Golem": ne,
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
          RK: .5,
          xMe: !1
        }
      };

    function we(ee) {
      return Ae[ee]
    }
  },
  40862: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    const le = {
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
  41641: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ne,
      f: () => fe,
      j: () => pe,
      l: () => Ae,
      p: () => Ke,
      r: () => ne,
      s: () => Pe,
      w: () => Ye,
      y: () => ie
    });
    var le = je(11733),
      Me = je(11649);
    const ae = le.p.map((ee => {
        const Qe = (0, le.k)(ee.source, ee.reach).map((ee => Me.l[ee].id)),
          je = "water" === ee.family;
        return Object.freeze({
          name: ee.kind,
          family: ee.family,
          reach: ee.reach,
          stepTicks: je ? 5 : 10,
          slopeDistance: je ? 4 : 2,
          sourceId: Me.l[ee.source].id,
          fallingId: Me.l[(0, le.g)(ee.source)].id,
          flowingIds: Object.freeze(Qe),
          makesSources: je,
          stillId: Me.l[ee.still].id
        })
      })),
      Re = new Map;
    for (const ce of ae) Re.set(ce.sourceId, Object.freeze({
      kind: ce,
      state: "source",
      distance: 0
    })), Re.set(ce.fallingId, Object.freeze({
      kind: ce,
      state: "falling",
      distance: 0
    })), ce.flowingIds.forEach(((ee, Qe) => {
      Re.set(ee, Object.freeze({
        kind: ce,
        state: "flowing",
        distance: Qe + 1
      }))
    }));

    function ne(ee) {
      return ae.find((Qe => Qe.name === ee))
    }

    function Ye(ee) {
      return null === ee ? void 0 : Re.get(ee)
    }
    const re = new Uint8Array(65536);
    for (const [ce, ve] of Re) re[ce] = "source" === ve.state ? 1 : 2;
    const oe = new Map;
    for (const ce of ae) oe.set(ce.stillId, ce.family);

    function Ke(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = Ye(ee)) || void 0 === je ? void 0 : je.kind.family) && void 0 !== Qe ? Qe : ie(ee)
    }

    function ie(ee) {
      var Qe;
      return null === ee ? null : null !== (Qe = oe.get(ee)) && void 0 !== Qe ? Qe : null
    }
    Me.l.Obsidian.id, Me.l["Messy Stone"].id;

    function Ae(ee) {
      return ae.filter((Qe => Qe.family === ee)).flatMap((ee => [ee.stillId, ee.sourceId, ee.fallingId, ...ee.flowingIds]))
    }
    const we = 64,
      fe = 48,
      Ne = 15;

    function Pe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let ee = 0;
        for (const Qe of ae) ee = Math.max(ee, Qe.stillId, Qe.sourceId, Qe.fallingId, ...Qe.flowingIds);
        return ee
      }() + 1;
      const Qe = new Uint8Array(ee);
      for (const le of ae) {
        const Me = ("water" === le.family ? 1 : 2) << 4;
        for (const je of [le.stillId, le.sourceId]) je < ee && (Qe[je] = Me);
        for (const ae of [le.fallingId, ...le.flowingIds]) ae < ee && (Qe[ae] = Me | we | ("flowing" !== (je = Re.get(ae)).state ? 0 : 2 + Math.round(12 * je.distance / je.kind.reach)))
      }
      var je;
      return Qe
    }
    let me = null;

    function pe() {
      return me ??= Pe(), me
    }
  },
  6896: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      f: () => le,
      j: () => ae,
      k: () => Ye,
      n: () => Re
    });
    const le = ["sine", "triangle", "square", "sawtooth"],
      Me = 55,
      ae = {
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

    function Re(ee) {
      return "string" !== typeof ee ? ee : Object.hasOwn(ae, ee) ? ae[ee] : null
    }

    function ne(ee, Qe, je) {
      return Math.min(je, Math.max(Qe, ee))
    }

    function Ye(ee) {
      const Qe = ne(ee.durationMs, 10, 500),
        je = ne(ee.attackMs, 0, Qe),
        {
          intonation: Me
        } = ee;
      return {
        waveform: le.includes(ee.waveform) ? ee.waveform : "sine",
        pitchHz: ne(ee.pitchHz, 20, 4e3),
        glideSemitones: ne(ee.glideSemitones, -24, 24),
        durationMs: Qe,
        attackMs: je,
        releaseMs: ne(ee.releaseMs, 0, Qe - je),
        lowpassHz: null === ee.lowpassHz ? null : ne(ee.lowpassHz, 20, 2e4),
        volume: ne(ee.volume, 0, 2),
        intonation: {
          variationSemitones: ne(Me.variationSemitones, 0, 6),
          declineSemitones: ne(Me.declineSemitones, 0, 12),
          questionRiseSemitones: ne(Me.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: ne(Me.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: ne(ee.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);