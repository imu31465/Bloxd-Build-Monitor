export const id = 124;
export const ids = [124];
export const modules = {
  8014: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => aU,
      g: () => zU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(1527),
      KU = eU(8023),
      TU = eU(2648),
      wU = eU(4340),
      qU = eU(8029),
      uU = eU(1435);
    const AU = new WeakMap;
    let lU = 0;

    function JU(UU) {
      let jU = AU.get(UU);
      return void 0 === jU && (jU = lU++, AU.set(UU, jU)), jU
    }

    function WU(UU) {
      let {
        piece: jU
      } = UU;
      return "space" === jU.kind ? (0, uU.jsx)(uU.Fragment, {
        children: jU.text
      }) : (0, uU.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${jU.delayMs}ms`
        },
        children: (0, uU.jsx)(KU.c, {
          text: "icon" === jU.kind ? `[[${jU.icon}]]` : jU.text
        })
      })
    }

    function aU(UU) {
      let {
        display: jU
      } = UU;
      const {
        selectedLanguage: eU
      } = (0, pU.P)(), nU = (0, OU.useMemo)((() => (0, qU.b)((0, qU.f)(jU).plan.pieces)), [jU, eU.code]);
      return (0, uU.jsxs)("div", {
        className: FU()("Dialogue", {
          DialogueAnimateIn: !1 !== jU.animateIn
        }),
        children: [jU.speakerName && (0, uU.jsx)(TU.c, {
          text: jU.speakerName,
          className: "DialogueSpeaker"
        }), (0, uU.jsx)("p", {
          className: "DialogueLine",
          children: nU.map(((UU, jU) => 1 === UU.length && "space" === UU[0].kind ? UU[0].text : (0, uU.jsx)("span", {
            className: "DialogueGlue",
            children: UU.map(((UU, jU) => (0, uU.jsx)(WU, {
              piece: UU
            }, jU)))
          }, jU)))
        })]
      })
    }
    const zU = (0, OU.memo)((function() {
      const UU = (0, wU.h)("dialogue");
      return (0, uU.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: UU && (0, uU.jsx)(aU, {
          display: UU
        }, JU(UU))
      })
    }))
  },
  8023: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU
    });
    var nU = eU(70),
      FU = eU(460),
      OU = eU(2841),
      pU = eU(1435);

    function KU(UU) {
      let {
        text: jU
      } = UU;
      const eU = [];
      let KU = "";
      return (0, FU.sc)(jU).forEach(((UU, jU) => {
        if ("string" === typeof UU || !(0, OU.e)(UU.icon)) return void(KU += "string" === typeof UU ? UU : UU.icon);
        const FU = Math.max(0, KU.trimEnd().search(/\S{1,12}$/));
        eU.push((0, pU.jsxs)(nU.Fragment, {
          children: [KU.slice(0, FU), (0, pU.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [KU.slice(FU), (0, pU.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": UU.icon,
              children: (0, pU.jsx)(OU.c, {
                itemName: UU.icon,
                amount: 0
              })
            })]
          })]
        }, jU)), KU = ""
      })), eU.push(KU), (0, pU.jsx)(pU.Fragment, {
        children: eU
      })
    }
  },
  7936: (UU, jU, eU) => {
    eU.d(jU, {
      f: () => fU,
      b: () => zU
    });
    var nU = eU(70),
      FU = eU(1970),
      OU = eU(2648),
      pU = eU(7940),
      KU = eU(1435);
    const TU = (0, nU.memo)((function(UU) {
      let {
        initialParameters: jU
      } = UU;
      const eU = (0, nU.useRef)(null),
        FU = (0, nU.useRef)(null),
        TU = (0, nU.useRef)(0),
        wU = (0, nU.useRef)(null),
        qU = jU.description,
        uU = jU.ne,
        {
          scale: AU,
          rotation: lU
        } = null !== jU && void 0 !== jU ? jU : {},
        JU = (0, pU.h)();
      return (0, nU.useEffect)((() => {
        const UU = JU.onFrame((() => {
          const UU = JU.getState();
          if (!UU.isActive || !eU.current || !FU.current) return;
          const jU = UU.state;
          if (eU.current.value = jU.progress, jU.clickCount > TU.current) {
            TU.current = jU.clickCount;
            const UU = FU.current;
            UU.classList.add("pulse"), wU.current = setTimeout((() => {
              UU.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(wU.current), UU()
        }
      }), [JU]), (0, KU.jsx)(KU.Fragment, {
        children: (0, KU.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== AU && {
              "--scale": AU
            },
            ...null !== lU && {
              "--rotation": `${lU}deg`
            }
          },
          children: [(0, KU.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: eU
          }), (0, KU.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: FU,
            children: (0, KU.jsx)(OU.c, {
              text: [{
                icon: uU
              }]
            })
          }), (0, KU.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, KU.jsx)(OU.c, {
              text: qU
            })
          })]
        })
      })
    }));
    var wU = eU(1406),
      qU = eU.n(wU);
    const uU = 2 * Math.PI * 90,
      AU = (0, nU.memo)((function(UU) {
        let {
          initialParameters: jU
        } = UU;
        const eU = (0, nU.useRef)(null),
          FU = (0, nU.useRef)(null),
          TU = (0, nU.useRef)(null),
          wU = jU.label,
          AU = jU.icon,
          lU = jU.pe,
          {
            scale: JU,
            rotation: WU,
            Ke: aU
          } = null !== jU && void 0 !== jU ? jU : {},
          zU = (0, pU.h)();
        return (0, nU.useEffect)((() => {
          const UU = zU.onFrame((() => {
            var UU, jU;
            const nU = zU.getState();
            if (!nU.isActive || !FU.current) return;
            const OU = nU.state,
              pU = null !== (UU = OU.timeRemaining) && void 0 !== UU ? UU : 0,
              KU = null !== (jU = OU.Oe) && void 0 !== jU ? jU : 1,
              wU = uU * (1 - pU / KU);
            FU.current.style.strokeDashoffset = `${wU}`, eU.current && (eU.current.style.opacity = pU > 0 ? "1" : "0"), TU.current && lU && (TU.current.textContent = `${(pU/1e3).toFixed(1)}s`)
          }));
          return () => {
            UU()
          }
        }), [zU, lU]), (0, KU.jsxs)("div", {
          className: "QTETimedClick",
          ref: eU,
          style: {
            ...null !== JU && {
              "--scale": JU
            },
            ...null !== WU && {
              "--rotation": `${WU}deg`
            }
          },
          children: [(0, KU.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, KU.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, KU.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, KU.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: uU,
                ref: FU
              })]
            }), (0, KU.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, KU.jsx)(OU.c, {
                text: [{
                  icon: AU
                }],
                className: qU()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: aU
                })
              })
            })]
          }), (0, KU.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, KU.jsx)(OU.c, {
              text: wU,
              className: "QTETimedClickLabelText"
            }), lU && (0, KU.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: TU
            })]
          })]
        })
      })),
      lU = (0, nU.memo)((function(UU) {
        let {
          initialParameters: jU
        } = UU;
        const eU = (0, nU.useRef)(null),
          FU = (0, nU.useRef)(null),
          TU = (0, nU.useRef)(null),
          wU = (0, nU.useRef)(!1),
          qU = jU.description,
          uU = null === jU || void 0 === jU ? void 0 : jU.icon,
          AU = (0, pU.h)();
        return (0, nU.useEffect)((() => {
          const UU = AU.onFrame((() => {
            const UU = AU.getState();
            if (!UU.isActive) return;
            const jU = UU.state;
            if (eU.current) {
              const UU = 100 * (jU.catchZonePosition - jU.qe / 2);
              eU.current.style.left = `${UU}%`, eU.current.style.width = 100 * jU.qe + "%", jU.isCatching !== wU.current && (wU.current = jU.isCatching, jU.isCatching ? eU.current.classList.add("catching") : eU.current.classList.remove("catching"))
            }
            FU.current && (FU.current.style.left = 100 * jU.moverPosition + "%"), TU.current && (TU.current.value = jU.progress)
          }));
          return () => {
            UU()
          }
        }), [AU]), (0, KU.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, KU.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, KU.jsx)(OU.c, {
              text: qU
            })
          }), (0, KU.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: TU
          }), (0, KU.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, KU.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: eU
            }), (0, KU.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: FU,
              children: (0, KU.jsx)("span", {
                children: uU && (0, KU.jsx)(OU.c, {
                  text: [{
                    icon: uU,
                    style: {
                      fontSize: "4rem"
                    }
                  }]
                })
              })
            })]
          })]
        })
      }));
    var JU = eU(783);
    const WU = (0, nU.memo)((function(UU) {
        let {
          initialParameters: jU
        } = UU;
        const eU = (0, nU.useRef)(null),
          FU = jU.label,
          TU = jU.te,
          {
            icon: wU,
            scale: qU,
            rotation: uU
          } = null !== jU && void 0 !== jU ? jU : {},
          AU = 100 * (.5 - TU / 2),
          lU = 100 * TU,
          WU = (0, pU.h)();
        return (0, nU.useEffect)((() => {
          const UU = WU.onFrame((() => {
            const UU = WU.getState();
            if (!UU.isActive || !eU.current) return;
            const jU = UU.state;
            eU.current.style.left = 100 * jU.markerPosition + "%"
          }));
          return () => {
            UU()
          }
        }), [WU]), (0, KU.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, JU.I)(qU) && {
              "--scale": qU
            },
            ...!(0, JU.I)(uU) && {
              "--rotation": `${uU}deg`
            }
          },
          children: [wU && (0, KU.jsx)(OU.c, {
            text: [{
              icon: wU
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, KU.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, KU.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${AU}%`,
                width: `${lU}%`
              }
            }), (0, KU.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: eU
            })]
          }), (0, KU.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, KU.jsx)(OU.c, {
              text: FU
            })
          })]
        })
      })),
      aU = (0, nU.memo)((function(UU) {
        let {
          initialParameters: jU
        } = UU;
        const eU = (0, nU.useRef)(null),
          [FU, TU] = (0, nU.useState)((() => new Array(jU.De).fill("pending"))),
          [wU, qU] = (0, nU.useState)((() => {
            const UU = jU.Se;
            return (0, JU.I)(UU) || UU <= 0 ? [] : new Array(UU).fill("pending")
          })),
          uU = jU.label,
          {
            icon: AU
          } = jU,
          lU = (0, nU.useRef)(0),
          WU = (0, nU.useRef)(0),
          aU = (0, nU.useRef)([]),
          zU = (0, pU.h)();
        return (0, nU.useEffect)((() => {
          const UU = zU.onFrame((() => {
            const UU = zU.getState();
            if (!UU.isActive || !eU.current) return;
            const jU = UU.state,
              nU = 30 + 60 * jU.outerCircleProgress;
            if (eU.current.setAttribute("r", String(nU)), !0 === jU.lastClickResult && jU.successes > lU.current) {
              eU.current.classList.remove("QTERhythmClickOuterCircle--miss"), eU.current.classList.add("QTERhythmClickOuterCircle--hit");
              const UU = setTimeout((() => {
                var UU;
                null === (UU = eU.current) || void 0 === UU || UU.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              aU.current.push(UU)
            } else if (!1 === jU.lastClickResult && jU.misses > WU.current) {
              eU.current.classList.remove("QTERhythmClickOuterCircle--hit"), eU.current.classList.add("QTERhythmClickOuterCircle--miss");
              const UU = setTimeout((() => {
                var UU;
                null === (UU = eU.current) || void 0 === UU || UU.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              aU.current.push(UU)
            }
            jU.successes === lU.current && jU.misses === WU.current || (lU.current = jU.successes, WU.current = jU.misses, TU((UU => {
              const eU = [...UU];
              for (let nU = 0; nU < jU.De; nU++) eU[nU] = nU < jU.successes ? "success" : "pending";
              return eU
            })), qU((UU => {
              if (0 === UU.length) return UU;
              const eU = [...UU];
              for (let nU = 0; nU < eU.length; nU++) eU[nU] = nU < jU.misses ? "miss" : "pending";
              return eU
            })))
          }));
          return () => {
            UU();
            for (const UU of aU.current) clearTimeout(UU);
            aU.current = []
          }
        }), [zU]), (0, KU.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, KU.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: FU.map(((UU, jU) => (0, KU.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === UU ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, jU)))
          }), (0, KU.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, KU.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, KU.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, KU.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: eU
              })]
            }), AU && (0, KU.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, KU.jsx)(OU.c, {
                text: [{
                  icon: AU
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), wU.length > 0 && (0, KU.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: wU.map(((UU, jU) => (0, KU.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === UU ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, jU)))
          }), (0, KU.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, KU.jsx)(OU.c, {
              text: uU
            })
          })]
        })
      }));

    function zU(UU) {
      let {
        qte: jU
      } = UU;
      switch (jU.type) {
        case "progressBar":
          return (0, KU.jsx)(TU, {
            initialParameters: jU.parameters
          });
        case "timedClick":
          return (0, KU.jsx)(AU, {
            initialParameters: jU.parameters
          });
        case "gravityBar":
          return (0, KU.jsx)(lU, {
            initialParameters: jU.parameters
          });
        case "precisionBar":
          return (0, KU.jsx)(WU, {
            initialParameters: jU.parameters
          });
        case "rhythmClick":
          return (0, KU.jsx)(aU, {
            initialParameters: jU.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const fU = (0, nU.memo)((function() {
      const [UU, jU] = (0, nU.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, FU.f)("qteStateUpdated", (UU => {
        jU(UU)
      })), UU.isActive && UU.type ? (0, KU.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, KU.jsx)(zU, {
          qte: UU
        })
      }) : null
    }))
  },
  7940: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      h: () => TU
    });
    var nU = eU(70),
      FU = eU(1679),
      OU = eU(7942);
    const pU = {
        getState: () => OU.d.getCurrentState(),
        onFrame: FU.N
      },
      KU = (0, nU.createContext)(pU);

    function TU() {
      return (0, nU.useContext)(KU)
    }
  },
  8029: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => YU,
      f: () => rU
    });
    var nU = eU(8038),
      FU = eU(460);
    const OU = 120,
      pU = 260,
      KU = 1.15,
      TU = 1.2,
      wU = 2,
      qU = 1.08,
      uU = .8,
      AU = .95,
      lU = 8,
      JU = "[\"')\\]\u300d\u300f\uff09]*",
      WU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JU}$`),
      aU = new RegExp(`[?\uff1f]${JU}$`),
      zU = new RegExp(`[!\uff01]${JU}$`),
      fU = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      tU = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      HU = new RegExp(`[${tU}]`),
      DU = new RegExp(`[${tU}]|[^${tU}]+`, "g"),
      RU = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function LU(UU) {
      let jU = 2166136261;
      for (let eU = 0; eU < UU.length; eU++) jU ^= UU.charCodeAt(eU), jU = Math.imul(jU, 16777619);
      return (jU >>> 0) / 4294967295 * 2 - 1
    }

    function SU(UU) {
      var jU;
      if (HU.test(UU)) return 1;
      const eU = UU.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        nU = eU.replace(/[^0-9]/g, "");
      if (nU.length > 0 && !/\p{L}/u.test(eU)) return Math.min(nU.length, 4);
      const FU = null !== (jU = eU.match(RU)) && void 0 !== jU ? jU : [];
      if (0 === FU.length) {
        var OU, pU;
        const UU = null !== (OU = null === (pU = eU.match(/\p{L}/gu)) || void 0 === pU ? void 0 : pU.length) && void 0 !== OU ? OU : 0;
        return 0 === UU ? 0 : Math.min(Math.max(1, Math.round(UU / 2.5)), lU)
      }
      const KU = eU.replace(/[^\p{L}]/gu, ""),
        TU = FU.length > 1 && "e" === FU.at(-1) && KU.endsWith("e") && !KU.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(UU.replace(/[^\p{L}]/gu, ""));
      return Math.min(FU.length - (TU ? 1 : 0), lU)
    }

    function cU(UU) {
      return UU.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function NU(UU) {
      const jU = UU.replace(/[^\p{L}]/gu, "");
      return jU.length >= 2 && jU === jU.toUpperCase() && jU !== jU.toLowerCase()
    }

    function XU(UU, jU) {
      var eU;
      const lU = jU && (0, nU.m)(jU),
        JU = null !== (eU = null === lU || void 0 === lU ? void 0 : lU.syllableMs) && void 0 !== eU ? eU : nU.e,
        tU = function(UU) {
          const jU = [];
          for (const nU of (0, FU.sc)(UU))
            if ("string" === typeof nU)
              for (const UU of nU.split(/(\s+)/)) {
                if ("" === UU) continue;
                if (/^\s+$/.test(UU)) {
                  jU.push({
                    kind: "space",
                    text: UU
                  });
                  continue
                }
                if (!HU.test(UU)) {
                  jU.push({
                    kind: "word",
                    text: UU,
                    delayMs: 0
                  });
                  continue
                }
                let nU = !0;
                for (const FU of null !== (eU = UU.match(DU)) && void 0 !== eU ? eU : []) {
                  var eU;
                  const UU = jU.at(-1);
                  nU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || HU.test(FU) || /[\p{L}\p{N}]/u.test(FU) ? (nU || jU.push({
                    kind: "space",
                    text: "\u200b"
                  }), jU.push({
                    kind: "word",
                    text: FU,
                    delayMs: 0
                  }), nU = !1) : UU.text += FU
                }
              } else jU.push({
                kind: "icon",
                text: nU.icon,
                delayMs: 0
              });
          return jU
        }(UU),
        RU = [];
      let XU = [];
      for (const nU of tU) "space" !== nU.kind && (XU.push(nU), WU.test(nU.text) && (RU.push(XU), XU = []));
      RU.push(XU);
      const oU = [];
      let EU = 0;
      for (const nU of RU) {
        var BU, ZU;
        const UU = null !== (BU = null === (ZU = nU.at(-1)) || void 0 === ZU ? void 0 : ZU.text) && void 0 !== BU ? BU : "",
          jU = aU.test(UU),
          eU = zU.test(UU),
          FU = nU.map((UU => "word" === UU.kind ? SU(UU.text) : 1)),
          tU = FU.findLastIndex((UU => UU > 0));
        for (const [aU, zU] of nU.entries()) {
          const UU = "word" === zU.kind,
            nU = FU[aU];
          zU.delayMs = EU;
          for (let FU = 0; lU && FU < nU; FU++) {
            const {
              intonation: OU
            } = lU;
            let pU = tU > 0 ? -OU.declineSemitones * (aU / tU) : 0;
            pU += LU(`${cU(zU.text)}|${FU}`) * OU.variationSemitones;
            const WU = Math.min(1, OU.variationSemitones);
            let fU = lU.glideSemitones,
              HU = 1;
            eU && (pU += OU.exclaimLiftSemitones, HU *= KU), jU && aU === tU && (pU += OU.questionRiseSemitones * (nU > 1 ? .5 + .5 * FU / (nU - 1) : 1), FU === nU - 1 && (fU = Math.abs(fU) + OU.questionRiseSemitones / 2)), UU && NU(zU.text) && (pU += wU * WU, HU *= TU), nU > 1 && 0 === FU && (pU += uU * WU, HU *= qU), oU.push({
              atMs: EU + FU * JU,
              semitones: pU,
              glideSemitones: fU,
              durationMs: FU < nU - 1 ? Math.min(lU.durationMs, JU * AU) : lU.durationMs,
              level: HU
            })
          }
          EU += nU * JU + (WU.test(zU.text) ? pU : fU.test(zU.text) ? OU : 0)
        }
      }
      return {
        pieces: tU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
          kind: "icon",
          icon: UU.text,
          delayMs: UU.delayMs
        } : {
          kind: "word",
          text: UU.text,
          delayMs: UU.delayMs
        })),
        blips: oU
      }
    }
    var oU = eU(1527),
      EU = eU(1586),
      BU = eU(2698);

    function ZU(UU) {
      if ("string" === typeof UU) return UU;
      const jU = EU.h.get().getCurrentLanguageCode();
      return (0, oU.A)(jU, UU.translationKey, (0, oU.x)(UU.params, BU.e.shown))
    }

    function rU(UU) {
      const jU = void 0 === UU.voice ? null : (0, nU.o)(UU.voice),
        eU = jU && (0, nU.m)(jU);
      return {
        plan: XU(ZU(UU.line), eU),
        synth: eU
      }
    }

    function YU(UU) {
      const jU = [];
      let eU = [];
      for (const [FU, OU] of UU.entries()) {
        var nU;
        "space" === OU.kind && (" " !== OU.text || "icon" !== (null === (nU = UU[FU + 1]) || void 0 === nU ? void 0 : nU.kind)) ? (eU.length > 0 && jU.push(eU), jU.push([OU]), eU = []) : eU.push(OU)
      }
      return eU.length > 0 && jU.push(eU), jU
    }
  },
  7942: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => HU,
      g: () => zU
    });
    var nU = eU(1805),
      FU = eU(22);
    var OU = eU(474);
    var pU = eU(783);
    var KU = eU(4301),
      TU = eU(7950),
      wU = eU(7974),
      qU = eU(7849);
    class uU {
      constructor(UU, jU, eU, nU, FU, OU) {
        this.id = UU, this.type = jU, this.parameters = eU, this.tearDownNotification = nU, this.onDonePromise = FU, this.resolveRequest = OU
      }
    }
    const AU = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class lU {
      constructor(UU, jU, eU, nU, FU, OU) {
        this.id = UU, this.type = jU, this.parameters = eU, this.resolveRequest = nU, this.onDonePromise = FU, this.tearDownNotification = OU, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const pU = zU[jU];
        if (!pU) throw console.error(`No QTE implementation registered for type: ${jU}`), new Error(`No QTE implementation registered for type: ${jU}`);
        this.implementation = new pU(eU, (UU => {
          this.isCompleted = !0, this.resolveRequest(UU)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = FU.m.subscribe("QTEMouseState", (UU => {
          let {
            isDown: jU
          } = UU;
          this.isCompleted || this.implementation.handleMouseInput(jU)
        })), this.stopInputActions = (0, wU.h)((UU => {
          this.isCompleted || !AU.has(UU.action) && !(0, wU.g)(UU) || this.implementation.handleMouseInput(UU.down)
        })), this.tickSub = FU.m.subscribe("noaTick", (UU => {
          if (this.isCompleted) return;
          const jU = UU / 1e3;
          this.implementation.handleTick(jU)
        })), this.stopShellTicks = (0, TU.x)((() => {
          this.isCompleted || this.implementation.handleTick(KU.v / 1e3)
        }))
      }
      cleanup() {
        var UU, jU;
        this.mouseSub && (FU.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (UU = this.stopInputActions) || void 0 === UU || UU.call(this), this.stopInputActions = null, null === (jU = this.stopShellTicks) || void 0 === jU || jU.call(this), this.stopShellTicks = null, this.tickSub && (FU.m.unsubscribe(this.tickSub), this.tickSub = null)
      }
      async waitUntilDone() {
        await this.onDonePromise
      }
      getState() {
        return this.implementation.getState()
      }
      tearDown() {
        this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
      }
    }
    const JU = new nU.b,
      WU = new Map;
    let aU = null;
    const zU = {
      progressBar: class {
        constructor(UU, jU, eU) {
          var nU, FU, OU, pU;
          this.resolveRequest = jU, this.tearDownNotification = eU, this.progress = 0, this.Ue = void 0, this.je = void 0, this.ee = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const KU = UU;
          this.Ue = null !== (nU = KU.Ue) && void 0 !== nU ? nU : .075, this.je = null !== (FU = KU.je) && void 0 !== FU ? FU : 1, this.progress = null !== (OU = KU.dj) && void 0 !== OU ? OU : 30, this.ee = null !== (pU = KU.ee) && void 0 !== pU && pU, this.parameters = KU
        }
        handleMouseInput(UU) {
          UU && !this.isCompleted && (this.clickCount++, this.progress += this.je, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Ue, this.ee && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              progress: this.progress,
              clickCount: this.clickCount
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      timedClick: class {
        constructor(UU, jU, eU) {
          var nU;
          this.resolveRequest = jU, this.tearDownNotification = eU, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = UU, this.timeWindowMs = null !== (nU = this.parameters.Oe) && void 0 !== nU ? nU : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(UU) {
          if (!UU || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          const UU = Date.now() - this.startTime,
            jU = Math.max(0, this.timeWindowMs - UU);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: jU,
              Oe: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(UU, jU, eU) {
          var nU;
          this.resolveRequest = jU, this.tearDownNotification = eU, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const FU = UU;
          this.parameters = {
            ...FU,
            qe: OU.e.clamp(FU.qe, .05, 1)
          }, this.progress = null !== (nU = FU.dj) && void 0 !== nU ? nU : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(UU) {
          this.isMouseDown = UU
        }
        handleTick(UU) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(UU))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const UU = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += UU * this.parameters.ue * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const UU = OU.e.clamp(1 - .7 * this.parameters.Ae, 0, 1.4);
          return Math.floor(60 * UU + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Je : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = OU.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const UU = this.parameters.qe / 2,
            jU = UU,
            eU = 1 - UU;
          this.catchZonePosition <= jU ? (this.catchZonePosition = jU, this.catchZoneVelocity = 0) : this.catchZonePosition >= eU && (this.catchZonePosition = eU, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const UU = this.parameters.qe / 2;
          return this.moverPosition >= this.catchZonePosition - UU && this.moverPosition <= this.catchZonePosition + UU
        }
        updateProgress(UU) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.ae * UU : this.progress -= this.parameters.ze * UU, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.ee && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              qe: this.parameters.qe,
              moverPosition: this.moverPosition,
              progress: this.progress,
              isCatching: this.isMoverInCatchZone()
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      precisionBar: class {
        constructor(UU, jU, eU) {
          var nU, FU, pU, KU, TU;
          this.resolveRequest = jU, this.tearDownNotification = eU, this.startTime = void 0, this.speed = void 0, this.te = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const wU = UU;
          this.parameters = {
            ...wU,
            speed: null !== (nU = wU.speed) && void 0 !== nU ? nU : .5,
            te: OU.e.clamp(wU.te, .05, 1),
            label: null !== (FU = wU.label) && void 0 !== FU ? FU : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (pU = wU.icon) && void 0 !== pU ? pU : null,
            scale: null !== (KU = wU.scale) && void 0 !== KU ? KU : 1,
            rotation: null !== (TU = wU.rotation) && void 0 !== TU ? TU : 0
          }, this.speed = this.parameters.speed, this.te = this.parameters.te, this.startTime = Date.now()
        }
        handleMouseInput(UU) {
          if (UU) {
            this.updateMarkerPosition();
            const UU = Math.abs(this.markerPosition - .5) <= this.te / 2;
            this.complete(UU)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const UU = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = UU <= .5 ? 2 * UU : 2 - 2 * UU
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return this.updateMarkerPosition(), {
            type: this.type,
            parameters: this.parameters,
            state: {
              markerPosition: this.markerPosition
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      rhythmClick: class {
        constructor(UU, jU, eU) {
          this.resolveRequest = jU, this.tearDownNotification = eU, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = UU, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(UU) {
          if (!UU || this.isCompleted) return;
          const jU = this.getOuterCircleProgress();
          if (jU <= this.parameters.Le && jU >= -this.parameters.Le) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.De) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, pU.I)(this.parameters.Se) && this.misses > this.parameters.Se ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Le && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Re
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              De: this.parameters.De,
              misses: this.misses,
              lastClickResult: this.lastClickResult
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      }
    };

    function fU() {
      (0, qU.g)(KU.x.Qte, aU ? KU.x.Qte : 0), aU ? FU.m.Au("qteStateUpdated", aU.getState()) : FU.m.Au("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class tU {
      constructor(UU, jU) {
        this.resultPromise = UU, this.tearDownQTE = jU
      }
      static create(UU, jU, eU) {
        const nU = Promise.race([UU, jU]);
        return new tU(nU, eU)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class HU {
      static queueQTE(UU, jU, eU) {
        let nU, FU;
        const OU = new Promise((UU => {
            nU = UU
          })),
          pU = new Promise((UU => {
            FU = () => {
              UU("qteTornDown")
            }
          })),
          KU = Promise.race([OU, pU]).then((() => {})),
          TU = new uU(UU, jU, eU, FU, KU, nU);
        return WU.set(UU, TU), JU.enqueue(TU), aU || this.processNextQTE(), tU.create(OU, pU, FU)
      }
      static async processNextQTE() {
        if (aU || JU.isEmpty()) return void(JU.isEmpty() && aU && (aU = null, fU()));
        const UU = await JU.dequeue();
        if (!WU.has(UU.id)) return void await this.processNextQTE();
        WU.delete(UU.id);
        const jU = new lU(UU.id, UU.type, UU.parameters, UU.resolveRequest, UU.onDonePromise, UU.tearDownNotification);
        aU = jU, fU();
        try {
          await jU.waitUntilDone()
        } catch (eU) {
          console.error("Error while waiting for QTE to resolve:", eU.stack)
        }
        aU === jU && (aU.cleanup(), aU = null, fU()), await this.processNextQTE()
      }
      static cancelQTE(UU) {
        if (aU && aU.id === UU) return aU.tearDown(), aU = null, fU(), void this.processNextQTE();
        const jU = WU.get(UU);
        jU && (WU.delete(UU), jU.tearDownNotification())
      }
      static getCurrentState() {
        return aU ? aU.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        aU && (aU.tearDown(), aU = null), WU.forEach(((UU, jU) => {
          this.cancelQTE(jU)
        })), JU.emptyQueue(), WU.clear(), fU()
      }
    }
  },
  8004: (UU, jU, eU) => {
    function nU(UU) {
      return `#${[0,1,2].map((jU=>Math.round(Math.min(255,Math.max(0,UU[jU]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function FU(UU) {
      return [parseInt(UU.slice(1, 3), 16), parseInt(UU.slice(3, 5), 16), parseInt(UU.slice(5, 7), 16)]
    }
    eU.d(jU, {
      b: () => FU,
      d: () => nU
    })
  },
  8038: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU,
      h: () => nU,
      j: () => OU,
      m: () => TU,
      o: () => pU
    });
    const nU = ["sine", "triangle", "square", "sawtooth"],
      FU = 55,
      OU = {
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

    function pU(UU) {
      return "string" !== typeof UU ? UU : Object.hasOwn(OU, UU) ? OU[UU] : null
    }

    function KU(UU, jU, eU) {
      return Math.min(eU, Math.max(jU, UU))
    }

    function TU(UU) {
      const jU = KU(UU.durationMs, 10, 500),
        eU = KU(UU.attackMs, 0, jU),
        {
          intonation: FU
        } = UU;
      return {
        waveform: nU.includes(UU.waveform) ? UU.waveform : "sine",
        pitchHz: KU(UU.pitchHz, 20, 4e3),
        glideSemitones: KU(UU.glideSemitones, -24, 24),
        durationMs: jU,
        attackMs: eU,
        releaseMs: KU(UU.releaseMs, 0, jU - eU),
        lowpassHz: null === UU.lowpassHz ? null : KU(UU.lowpassHz, 20, 2e4),
        volume: KU(UU.volume, 0, 2),
        intonation: {
          variationSemitones: KU(FU.variationSemitones, 0, 6),
          declineSemitones: KU(FU.declineSemitones, 0, 12),
          questionRiseSemitones: KU(FU.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: KU(FU.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: KU(UU.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);