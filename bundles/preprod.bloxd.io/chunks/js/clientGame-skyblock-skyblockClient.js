export const id = 33;
export const ids = [33];
export const modules = {
  6897: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      g: () => xP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(71),
      SP = RP(1442),
      GP = RP(6900),
      lP = RP(2359),
      wP = RP(3867),
      IP = RP(6908),
      gP = RP(1536);
    const jP = new WeakMap;
    let vP = 0;

    function yP(PP) {
      let JP = jP.get(PP);
      return void 0 === JP && (JP = vP++, jP.set(PP, JP)), JP
    }

    function zP(PP) {
      let {
        piece: JP
      } = PP;
      return "space" === JP.kind ? (0, gP.jsx)(gP.Fragment, {
        children: JP.text
      }) : (0, gP.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${JP.delayMs}ms`
        },
        children: (0, gP.jsx)(GP.c, {
          text: "icon" === JP.kind ? `[[${JP.icon}]]` : JP.text
        })
      })
    }

    function pP(PP) {
      let {
        display: JP
      } = PP;
      const {
        selectedLanguage: RP
      } = (0, SP.A)(), AP = (0, sP.useMemo)((() => (0, IP.e)((0, IP.i)(JP).plan.pieces)), [JP, RP.code]);
      return (0, gP.jsxs)("div", {
        className: fP()("Dialogue", {
          DialogueAnimateIn: !1 !== JP.animateIn
        }),
        children: [JP.speakerName && (0, gP.jsx)(lP.d, {
          text: JP.speakerName,
          className: "DialogueSpeaker"
        }), (0, gP.jsx)("p", {
          className: "DialogueLine",
          children: AP.map(((PP, JP) => 1 === PP.length && "space" === PP[0].kind ? PP[0].text : (0, gP.jsx)("span", {
            className: "DialogueGlue",
            children: PP.map(((PP, JP) => (0, gP.jsx)(zP, {
              piece: PP
            }, JP)))
          }, JP)))
        })]
      })
    }
    const xP = (0, sP.memo)((function() {
      const PP = (0, wP.j)("dialogue");
      return (0, gP.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: PP && (0, gP.jsx)(pP, {
          display: PP
        }, yP(PP))
      })
    }))
  },
  6900: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP
    });
    var AP = RP(71),
      fP = RP(445),
      sP = RP(2537),
      SP = RP(1536);

    function GP(PP) {
      let {
        text: JP
      } = PP;
      const RP = [];
      let GP = "";
      return (0, fP.nc)(JP).forEach(((PP, JP) => {
        if ("string" === typeof PP || !(0, sP.h)(PP.icon)) return void(GP += "string" === typeof PP ? PP : PP.icon);
        const fP = Math.max(0, GP.trimEnd().search(/\S{1,12}$/));
        RP.push((0, SP.jsxs)(AP.Fragment, {
          children: [GP.slice(0, fP), (0, SP.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [GP.slice(fP), (0, SP.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": PP.icon,
              children: (0, SP.jsx)(sP.d, {
                itemName: PP.icon,
                amount: 0
              })
            })]
          })]
        }, JP)), GP = ""
      })), RP.push(GP), (0, SP.jsx)(SP.Fragment, {
        children: RP
      })
    }
  },
  37095: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(6171),
      fP = RP(6177);

    function sP(PP) {
      let {
        children: JP,
        showing: RP,
        globallyUniqueKey: sP,
        alwaysMountChildren: SP = !1,
        doGameplayStartStopOnShow: GP = !0,
        keepsMovement: lP = !1
      } = PP;
      return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
    }
  },
  6908: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => oP,
      i: () => XP
    });
    var AP = RP(6917),
      fP = RP(445);
    const sP = 120,
      SP = 260,
      GP = 1.15,
      lP = 1.2,
      wP = 2,
      IP = 1.08,
      gP = .8,
      jP = .95,
      vP = 8,
      yP = "[\"')\\]\u300d\u300f\uff09]*",
      zP = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${yP}$`),
      pP = new RegExp(`[?\uff1f]${yP}$`),
      xP = new RegExp(`[!\uff01]${yP}$`),
      LP = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      HP = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      ZP = new RegExp(`[${HP}]`),
      nP = new RegExp(`[${HP}]|[^${HP}]+`, "g"),
      DP = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function TP(PP) {
      let JP = 2166136261;
      for (let RP = 0; RP < PP.length; RP++) JP ^= PP.charCodeAt(RP), JP = Math.imul(JP, 16777619);
      return (JP >>> 0) / 4294967295 * 2 - 1
    }

    function hP(PP) {
      var JP;
      if (ZP.test(PP)) return 1;
      const RP = PP.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        AP = RP.replace(/[^0-9]/g, "");
      if (AP.length > 0 && !/\p{L}/u.test(RP)) return Math.min(AP.length, 4);
      const fP = null !== (JP = RP.match(DP)) && void 0 !== JP ? JP : [];
      if (0 === fP.length) {
        var sP, SP;
        const PP = null !== (sP = null === (SP = RP.match(/\p{L}/gu)) || void 0 === SP ? void 0 : SP.length) && void 0 !== sP ? sP : 0;
        return 0 === PP ? 0 : Math.min(Math.max(1, Math.round(PP / 2.5)), vP)
      }
      const GP = RP.replace(/[^\p{L}]/gu, ""),
        lP = fP.length > 1 && "e" === fP.at(-1) && GP.endsWith("e") && !GP.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(PP.replace(/[^\p{L}]/gu, ""));
      return Math.min(fP.length - (lP ? 1 : 0), vP)
    }

    function aP(PP) {
      return PP.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function YP(PP) {
      const JP = PP.replace(/[^\p{L}]/gu, "");
      return JP.length >= 2 && JP === JP.toUpperCase() && JP !== JP.toLowerCase()
    }

    function iP(PP, JP) {
      var RP;
      const vP = JP && (0, AP.i)(JP),
        yP = null !== (RP = null === vP || void 0 === vP ? void 0 : vP.syllableMs) && void 0 !== RP ? RP : AP.c,
        HP = function(PP) {
          const JP = [];
          for (const AP of (0, fP.nc)(PP))
            if ("string" === typeof AP)
              for (const PP of AP.split(/(\s+)/)) {
                if ("" === PP) continue;
                if (/^\s+$/.test(PP)) {
                  JP.push({
                    kind: "space",
                    text: PP
                  });
                  continue
                }
                if (!ZP.test(PP)) {
                  JP.push({
                    kind: "word",
                    text: PP,
                    delayMs: 0
                  });
                  continue
                }
                let AP = !0;
                for (const fP of null !== (RP = PP.match(nP)) && void 0 !== RP ? RP : []) {
                  var RP;
                  const PP = JP.at(-1);
                  AP || "word" !== (null === PP || void 0 === PP ? void 0 : PP.kind) || ZP.test(fP) || /[\p{L}\p{N}]/u.test(fP) ? (AP || JP.push({
                    kind: "space",
                    text: "\u200b"
                  }), JP.push({
                    kind: "word",
                    text: fP,
                    delayMs: 0
                  }), AP = !1) : PP.text += fP
                }
              } else JP.push({
                kind: "icon",
                text: AP.icon,
                delayMs: 0
              });
          return JP
        }(PP),
        DP = [];
      let iP = [];
      for (const AP of HP) "space" !== AP.kind && (iP.push(AP), zP.test(AP.text) && (DP.push(iP), iP = []));
      DP.push(iP);
      const WP = [];
      let mP = 0;
      for (const AP of DP) {
        var OP, rP;
        const PP = null !== (OP = null === (rP = AP.at(-1)) || void 0 === rP ? void 0 : rP.text) && void 0 !== OP ? OP : "",
          JP = pP.test(PP),
          RP = xP.test(PP),
          fP = AP.map((PP => "word" === PP.kind ? hP(PP.text) : 1)),
          HP = fP.findLastIndex((PP => PP > 0));
        for (const [pP, xP] of AP.entries()) {
          const PP = "word" === xP.kind,
            AP = fP[pP];
          xP.delayMs = mP;
          for (let fP = 0; vP && fP < AP; fP++) {
            const {
              intonation: sP
            } = vP;
            let SP = HP > 0 ? -sP.declineSemitones * (pP / HP) : 0;
            SP += TP(`${aP(xP.text)}|${fP}`) * sP.variationSemitones;
            const zP = Math.min(1, sP.variationSemitones);
            let LP = vP.glideSemitones,
              ZP = 1;
            RP && (SP += sP.exclaimLiftSemitones, ZP *= GP), JP && pP === HP && (SP += sP.questionRiseSemitones * (AP > 1 ? .5 + .5 * fP / (AP - 1) : 1), fP === AP - 1 && (LP = Math.abs(LP) + sP.questionRiseSemitones / 2)), PP && YP(xP.text) && (SP += wP * zP, ZP *= lP), AP > 1 && 0 === fP && (SP += gP * zP, ZP *= IP), WP.push({
              atMs: mP + fP * yP,
              semitones: SP,
              glideSemitones: LP,
              durationMs: fP < AP - 1 ? Math.min(vP.durationMs, yP * jP) : vP.durationMs,
              level: ZP
            })
          }
          mP += AP * yP + (zP.test(xP.text) ? SP : LP.test(xP.text) ? sP : 0)
        }
      }
      return {
        pieces: HP.map((PP => "space" === PP.kind ? PP : "icon" === PP.kind ? {
          kind: "icon",
          icon: PP.text,
          delayMs: PP.delayMs
        } : {
          kind: "word",
          text: PP.text,
          delayMs: PP.delayMs
        })),
        blips: WP
      }
    }
    var WP = RP(1442),
      mP = RP(1486),
      OP = RP(2412);

    function rP(PP) {
      if ("string" === typeof PP) return PP;
      const JP = mP.g.get().getCurrentLanguageCode();
      return (0, WP.t)(JP, PP.translationKey, (0, WP.q)(PP.params, OP.b.shown))
    }

    function XP(PP) {
      const JP = void 0 === PP.voice ? null : (0, AP.l)(PP.voice),
        RP = JP && (0, AP.i)(JP);
      return {
        plan: iP(rP(PP.line), RP),
        synth: RP
      }
    }

    function oP(PP) {
      const JP = [];
      let RP = [];
      for (const [fP, sP] of PP.entries()) {
        var AP;
        "space" === sP.kind && (" " !== sP.text || "icon" !== (null === (AP = PP[fP + 1]) || void 0 === AP ? void 0 : AP.kind)) ? (RP.length > 0 && JP.push(RP), JP.push([sP]), RP = []) : RP.push(sP)
      }
      return RP.length > 0 && JP.push(RP), JP
    }
  },
  42452: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      const AP = new Set,
        fP = new ResizeObserver(RP),
        sP = () => {
          const JP = new Set(document.querySelectorAll(PP));
          let sP = !1;
          for (const PP of AP) JP.has(PP) || (fP.unobserve(PP), AP.delete(PP), sP = !0);
          for (const PP of JP) AP.has(PP) || (fP.observe(PP), SP.observe(PP, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), AP.add(PP));
          sP && RP()
        },
        SP = new MutationObserver((JP => {
          JP.some((PP => "attributes" === PP.type)) && RP(), JP.some((JP => function(PP, JP, RP) {
            if ("childList" !== PP.type) return !1;
            for (const AP of PP.addedNodes)
              if (AP instanceof Element && (AP.matches(JP) || AP.querySelector(JP))) return !0;
            for (const AP of PP.removedNodes)
              if (AP instanceof Element)
                for (const PP of RP)
                  if (AP.contains(PP)) return !0;
            return !1
          }(JP, PP, AP))) && sP()
        }));
      SP.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const GP of JP) fP.observe(GP);
      return window.addEventListener("resize", RP), sP(), RP(), () => {
        fP.disconnect(), SP.disconnect(), window.removeEventListener("resize", RP)
      }
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  11235: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      h: () => lP
    });
    var AP = RP(16),
      fP = RP(1637),
      sP = RP(115);
    const SP = {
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

    function GP() {
      return (0, sP.isMobile)() && "function" === typeof navigator.vibrate
    }
    const lP = new class {
      constructor(PP) {
        this.deps = PP, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(PP, JP) {
        var RP;
        if (!this.deps.enabled()) return;
        const AP = SP[PP],
          fP = null !== JP && void 0 !== JP ? JP : AP.pattern;
        if (null === fP) return void console.warn("No vibration pattern for", PP);
        const sP = this.deps.now();
        sP - this.lastAnyAt < 40 && AP.priority < this.playingPriority || sP - (null !== (RP = this.lastAt.get(PP)) && void 0 !== RP ? RP : -1 / 0) < AP.minGapMs || sP < this.playingUntil && AP.priority < this.playingPriority || (this.lastAt.set(PP, sP), this.lastAnyAt = sP, this.playingUntil = sP + fP.reduce(((PP, JP) => PP + JP), 0), this.playingPriority = AP.priority, this.deps.vibrate(fP))
      }
    }({
      vibrate: PP => {
        navigator.vibrate([...PP])
      },
      now: () => performance.now(),
      enabled: () => GP() && AP.e.get("isTouchScreen") && AP.e.get("clientEscMenuOptions").vibration && !(0, fP.d)()
    })
  },
  42399: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      g: () => yP
    });
    var AP = RP(898),
      fP = RP(41567);
    const sP = 1.2,
      SP = {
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
        Rg: .5,
        SsP: !1
      },
      GP = {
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
        Rg: .5,
        SsP: !1
      },
      lP = {
        physicsBodyDimensions: {
          width: AP.d.Zx,
          height: AP.d.nx
        },
        hitBoxDimensions: {
          width: AP.d.Zx + .4,
          height: AP.d.nx + .6
        },
        eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
        rideHeight: AP.d.nx - .3,
        Rg: .5,
        SsP: !1
      },
      wP = {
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
        Rg: .5,
        SsP: !1
      },
      IP = {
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
        Rg: .5,
        SsP: !1
      },
      gP = {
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
        Rg: .5,
        SsP: !1
      },
      jP = {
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
        Rg: .5,
        SsP: !1
      },
      vP = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: AP.d.Zx,
            height: AP.d.nx
          },
          hitBoxDimensions: {
            width: AP.d.Zx + .4,
            height: AP.d.nx + .6
          },
          eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
          rideHeight: AP.d.nx - .1,
          Rg: fP.h.Rg,
          SsP: !0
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        Camel: {
          modelScale: sP,
          physicsBodyDimensions: {
            width: .5 * sP,
            height: 2.1 * sP
          },
          hitBoxDimensions: {
            width: 1.6 * sP,
            height: 2.3 * sP
          },
          eyeHeight: 2.1 * sP,
          rideHeight: 1.5 * sP,
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        "Cave Golem": SP,
        "Draugr Zombie": {
          ...lP,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": lP,
        "Frost Golem": SP,
        "Frost Zombie": {
          ...lP,
          defaultPose: "zombie"
        },
        "Frost Skeleton": lP,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: AP.d.Zx,
            height: AP.d.nx
          },
          hitBoxDimensions: {
            width: AP.d.Zx + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Rg: .5,
          SsP: !1
        },
        Wolf: wP,
        Bear: IP,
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
          Rg: .5,
          SsP: !1
        },
        Stag: gP,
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
          Rg: .5,
          SsP: !1
        },
        Gorilla: jP,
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
          Rg: .5,
          SsP: !1
        },
        "Draugr Huntress": lP,
        "Magma Golem": SP,
        "Spirit Golem": SP,
        "Spirit Wolf": wP,
        "Spirit Bear": IP,
        "Spirit Stag": gP,
        "Spirit Gorilla": jP,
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: AP.d.Zx,
            height: AP.d.nx
          },
          hitBoxDimensions: {
            width: AP.d.Zx + .4,
            height: AP.d.nx + .6
          },
          eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
          rideHeight: AP.d.nx - .1,
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: AP.d.Zx,
            height: AP.d.nx
          },
          hitBoxDimensions: {
            width: AP.d.Zx + .4,
            height: AP.d.nx + .6
          },
          eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
          rideHeight: AP.d.nx - .1,
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        Zombie: {
          ...lP,
          defaultPose: "zombie"
        },
        Skeleton: lP,
        Mummy: {
          ...lP,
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        "Iron Guardian": GP,
        "Gold Guardian": GP,
        "Diamond Guardian": GP,
        "Moonstone Guardian": GP,
        "Iron Goofy Golem": GP,
        "Gold Goofy Golem": GP,
        "Diamond Goofy Golem": GP,
        "Moonstone Goofy Golem": GP,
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
          Rg: .5,
          SsP: !1
        }
      };

    function yP(PP) {
      return vP[PP]
    }
  },
  40934: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    const AP = {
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
  41715: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => pP,
      h: () => zP,
      l: () => HP,
      p: () => vP,
      t: () => gP,
      u: () => GP,
      v: () => xP,
      x: () => lP,
      z: () => jP
    });
    var AP = RP(11740),
      fP = RP(11649);
    const sP = AP.i.map((PP => {
        const JP = (0, AP.e)(PP.source, PP.reach).map((PP => fP.f[PP].id)),
          RP = "water" === PP.family;
        return Object.freeze({
          name: PP.kind,
          family: PP.family,
          reach: PP.reach,
          stepTicks: RP ? 5 : 10,
          slopeDistance: RP ? 4 : 2,
          sourceId: fP.f[PP.source].id,
          fallingId: fP.f[(0, AP.c)(PP.source)].id,
          flowingIds: Object.freeze(JP),
          makesSources: RP,
          stillId: fP.f[PP.still].id
        })
      })),
      SP = new Map;
    for (const ZP of sP) SP.set(ZP.sourceId, Object.freeze({
      kind: ZP,
      state: "source",
      distance: 0
    })), SP.set(ZP.fallingId, Object.freeze({
      kind: ZP,
      state: "falling",
      distance: 0
    })), ZP.flowingIds.forEach(((PP, JP) => {
      SP.set(PP, Object.freeze({
        kind: ZP,
        state: "flowing",
        distance: JP + 1
      }))
    }));

    function GP(PP) {
      return sP.find((JP => JP.name === PP))
    }

    function lP(PP) {
      return null === PP ? void 0 : SP.get(PP)
    }
    const wP = new Uint8Array(65536);
    for (const [ZP, nP] of SP) wP[ZP] = "source" === nP.state ? 1 : 2;
    const IP = new Map;
    for (const ZP of sP) IP.set(ZP.stillId, ZP.family);

    function gP(PP) {
      var JP, RP;
      return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.kind.family) && void 0 !== JP ? JP : jP(PP)
    }

    function jP(PP) {
      var JP;
      return null === PP ? null : null !== (JP = IP.get(PP)) && void 0 !== JP ? JP : null
    }
    fP.f.Obsidian.id, fP.f["Messy Stone"].id;

    function vP(PP) {
      return sP.filter((JP => JP.family === PP)).flatMap((PP => [PP.stillId, PP.sourceId, PP.fallingId, ...PP.flowingIds]))
    }
    const yP = 64,
      zP = 48,
      pP = 15;

    function xP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let PP = 0;
        for (const JP of sP) PP = Math.max(PP, JP.stillId, JP.sourceId, JP.fallingId, ...JP.flowingIds);
        return PP
      }() + 1;
      const JP = new Uint8Array(PP);
      for (const AP of sP) {
        const fP = ("water" === AP.family ? 1 : 2) << 4;
        for (const RP of [AP.stillId, AP.sourceId]) RP < PP && (JP[RP] = fP);
        for (const sP of [AP.fallingId, ...AP.flowingIds]) sP < PP && (JP[sP] = fP | yP | ("flowing" !== (RP = SP.get(sP)).state ? 0 : 2 + Math.round(12 * RP.distance / RP.kind.reach)))
      }
      var RP;
      return JP
    }
    let LP = null;

    function HP() {
      return LP ??= xP(), LP
    }
  },
  6917: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      f: () => AP,
      h: () => sP,
      i: () => lP,
      l: () => SP
    });
    const AP = ["sine", "triangle", "square", "sawtooth"],
      fP = 55,
      sP = {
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

    function SP(PP) {
      return "string" !== typeof PP ? PP : Object.hasOwn(sP, PP) ? sP[PP] : null
    }

    function GP(PP, JP, RP) {
      return Math.min(RP, Math.max(JP, PP))
    }

    function lP(PP) {
      const JP = GP(PP.durationMs, 10, 500),
        RP = GP(PP.attackMs, 0, JP),
        {
          intonation: fP
        } = PP;
      return {
        waveform: AP.includes(PP.waveform) ? PP.waveform : "sine",
        pitchHz: GP(PP.pitchHz, 20, 4e3),
        glideSemitones: GP(PP.glideSemitones, -24, 24),
        durationMs: JP,
        attackMs: RP,
        releaseMs: GP(PP.releaseMs, 0, JP - RP),
        lowpassHz: null === PP.lowpassHz ? null : GP(PP.lowpassHz, 20, 2e4),
        volume: GP(PP.volume, 0, 2),
        intonation: {
          variationSemitones: GP(fP.variationSemitones, 0, 6),
          declineSemitones: GP(fP.declineSemitones, 0, 12),
          questionRiseSemitones: GP(fP.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: GP(fP.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: GP(PP.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);