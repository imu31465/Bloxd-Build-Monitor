export const id = 120;
export const ids = [120];
export const modules = {
  7589: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => rD,
      f: () => GD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(1447),
      dD = FD(7598),
      uD = FD(2677),
      pD = FD(4150),
      zD = FD(7600),
      jD = FD(1349);
    const tD = new WeakMap;
    let eD = 0;

    function yD(DD) {
      let JD = tD.get(DD);
      return void 0 === JD && (JD = eD++, tD.set(DD, JD)), JD
    }

    function hD(DD) {
      let {
        piece: JD
      } = DD;
      return "space" === JD.kind ? (0, jD.jsx)(jD.Fragment, {
        children: JD.text
      }) : (0, jD.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${JD.delayMs}ms`
        },
        children: (0, jD.jsx)(dD.e, {
          text: "icon" === JD.kind ? `[[${JD.icon}]]` : JD.text
        })
      })
    }

    function rD(DD) {
      let {
        display: JD
      } = DD;
      const {
        selectedLanguage: FD
      } = (0, xD.I)(), kD = (0, UD.useMemo)((() => (0, zD.d)((0, zD.g)(JD).plan.pieces)), [JD, FD.code]);
      return (0, jD.jsxs)("div", {
        className: sD()("Dialogue", {
          DialogueAnimateIn: !1 !== JD.animateIn
        }),
        children: [JD.speakerName && (0, jD.jsx)(uD.d, {
          text: JD.speakerName,
          className: "DialogueSpeaker"
        }), (0, jD.jsx)("p", {
          className: "DialogueLine",
          children: kD.map(((DD, JD) => 1 === DD.length && "space" === DD[0].kind ? DD[0].text : (0, jD.jsx)("span", {
            className: "DialogueGlue",
            children: DD.map(((DD, JD) => (0, jD.jsx)(hD, {
              piece: DD
            }, JD)))
          }, JD)))
        })]
      })
    }
    const GD = (0, UD.memo)((function() {
      const DD = (0, pD.n)("dialogue");
      return (0, jD.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: DD && (0, jD.jsx)(rD, {
          display: DD
        }, yD(DD))
      })
    }))
  },
  7598: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD
    });
    var kD = FD(66),
      sD = FD(414),
      UD = FD(2822),
      xD = FD(1349);

    function dD(DD) {
      let {
        text: JD
      } = DD;
      const FD = [];
      let dD = "";
      return (0, sD.oc)(JD).forEach(((DD, JD) => {
        if ("string" === typeof DD || !(0, UD.f)(DD.icon)) return void(dD += "string" === typeof DD ? DD : DD.icon);
        const sD = Math.max(0, dD.trimEnd().search(/\S{1,12}$/));
        FD.push((0, xD.jsxs)(kD.Fragment, {
          children: [dD.slice(0, sD), (0, xD.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [dD.slice(sD), (0, xD.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": DD.icon,
              children: (0, xD.jsx)(UD.c, {
                itemName: DD.icon,
                amount: 0
              })
            })]
          })]
        }, JD)), dD = ""
      })), FD.push(dD), (0, xD.jsx)(xD.Fragment, {
        children: FD
      })
    }
  },
  7518: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => BD,
      d: () => GD
    });
    var kD = FD(66),
      sD = FD(1855),
      UD = FD(2677),
      xD = FD(7527),
      dD = FD(1349);
    const uD = (0, kD.memo)((function(DD) {
      let {
        initialParameters: JD
      } = DD;
      const FD = (0, kD.useRef)(null),
        sD = (0, kD.useRef)(null),
        uD = (0, kD.useRef)(0),
        pD = (0, kD.useRef)(null),
        zD = JD.description,
        jD = JD.hU,
        {
          scale: tD,
          rotation: eD
        } = null !== JD && void 0 !== JD ? JD : {},
        yD = (0, xD.c)();
      return (0, kD.useEffect)((() => {
        const DD = yD.onFrame((() => {
          const DD = yD.getState();
          if (!DD.isActive || !FD.current || !sD.current) return;
          const JD = DD.state;
          if (FD.current.value = JD.progress, JD.clickCount > uD.current) {
            uD.current = JD.clickCount;
            const DD = sD.current;
            DD.classList.add("pulse"), pD.current = setTimeout((() => {
              DD.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(pD.current), DD()
        }
      }), [yD]), (0, dD.jsx)(dD.Fragment, {
        children: (0, dD.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== tD && {
              "--scale": tD
            },
            ...null !== eD && {
              "--rotation": `${eD}deg`
            }
          },
          children: [(0, dD.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: FD
          }), (0, dD.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: sD,
            children: (0, dD.jsx)(UD.d, {
              text: [{
                icon: jD
              }]
            })
          }), (0, dD.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, dD.jsx)(UD.d, {
              text: zD
            })
          })]
        })
      })
    }));
    var pD = FD(1319),
      zD = FD.n(pD);
    const jD = 2 * Math.PI * 90,
      tD = (0, kD.memo)((function(DD) {
        let {
          initialParameters: JD
        } = DD;
        const FD = (0, kD.useRef)(null),
          sD = (0, kD.useRef)(null),
          uD = (0, kD.useRef)(null),
          pD = JD.label,
          tD = JD.icon,
          eD = JD.BU,
          {
            scale: yD,
            rotation: hD,
            LU: rD
          } = null !== JD && void 0 !== JD ? JD : {},
          GD = (0, xD.c)();
        return (0, kD.useEffect)((() => {
          const DD = GD.onFrame((() => {
            var DD, JD;
            const kD = GD.getState();
            if (!kD.isActive || !sD.current) return;
            const UD = kD.state,
              xD = null !== (DD = UD.timeRemaining) && void 0 !== DD ? DD : 0,
              dD = null !== (JD = UD.GU) && void 0 !== JD ? JD : 1,
              pD = jD * (1 - xD / dD);
            sD.current.style.strokeDashoffset = `${pD}`, FD.current && (FD.current.style.opacity = xD > 0 ? "1" : "0"), uD.current && eD && (uD.current.textContent = `${(xD/1e3).toFixed(1)}s`)
          }));
          return () => {
            DD()
          }
        }), [GD, eD]), (0, dD.jsxs)("div", {
          className: "QTETimedClick",
          ref: FD,
          style: {
            ...null !== yD && {
              "--scale": yD
            },
            ...null !== hD && {
              "--rotation": `${hD}deg`
            }
          },
          children: [(0, dD.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, dD.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, dD.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, dD.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: jD,
                ref: sD
              })]
            }), (0, dD.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, dD.jsx)(UD.d, {
                text: [{
                  icon: tD
                }],
                className: zD()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: rD
                })
              })
            })]
          }), (0, dD.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, dD.jsx)(UD.d, {
              text: pD,
              className: "QTETimedClickLabelText"
            }), eD && (0, dD.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: uD
            })]
          })]
        })
      })),
      eD = (0, kD.memo)((function(DD) {
        let {
          initialParameters: JD
        } = DD;
        const FD = (0, kD.useRef)(null),
          sD = (0, kD.useRef)(null),
          uD = (0, kD.useRef)(null),
          pD = (0, kD.useRef)(!1),
          zD = JD.description,
          jD = null === JD || void 0 === JD ? void 0 : JD.icon,
          tD = (0, xD.c)();
        return (0, kD.useEffect)((() => {
          const DD = tD.onFrame((() => {
            const DD = tD.getState();
            if (!DD.isActive) return;
            const JD = DD.state;
            if (FD.current) {
              const DD = 100 * (JD.catchZonePosition - JD.fU / 2);
              FD.current.style.left = `${DD}%`, FD.current.style.width = 100 * JD.fU + "%", JD.isCatching !== pD.current && (pD.current = JD.isCatching, JD.isCatching ? FD.current.classList.add("catching") : FD.current.classList.remove("catching"))
            }
            sD.current && (sD.current.style.left = 100 * JD.moverPosition + "%"), uD.current && (uD.current.value = JD.progress)
          }));
          return () => {
            DD()
          }
        }), [tD]), (0, dD.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, dD.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, dD.jsx)(UD.d, {
              text: zD
            })
          }), (0, dD.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: uD
          }), (0, dD.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, dD.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: FD
            }), (0, dD.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: sD,
              children: (0, dD.jsx)("span", {
                children: jD && (0, dD.jsx)(UD.d, {
                  text: [{
                    icon: jD,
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
    var yD = FD(723);
    const hD = (0, kD.memo)((function(DD) {
        let {
          initialParameters: JD
        } = DD;
        const FD = (0, kD.useRef)(null),
          sD = JD.label,
          uD = JD.VU,
          {
            icon: pD,
            scale: zD,
            rotation: jD
          } = null !== JD && void 0 !== JD ? JD : {},
          tD = 100 * (.5 - uD / 2),
          eD = 100 * uD,
          hD = (0, xD.c)();
        return (0, kD.useEffect)((() => {
          const DD = hD.onFrame((() => {
            const DD = hD.getState();
            if (!DD.isActive || !FD.current) return;
            const JD = DD.state;
            FD.current.style.left = 100 * JD.markerPosition + "%"
          }));
          return () => {
            DD()
          }
        }), [hD]), (0, dD.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, yD.B)(zD) && {
              "--scale": zD
            },
            ...!(0, yD.B)(jD) && {
              "--rotation": `${jD}deg`
            }
          },
          children: [pD && (0, dD.jsx)(UD.d, {
            text: [{
              icon: pD
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, dD.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, dD.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${tD}%`,
                width: `${eD}%`
              }
            }), (0, dD.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: FD
            })]
          }), (0, dD.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, dD.jsx)(UD.d, {
              text: sD
            })
          })]
        })
      })),
      rD = (0, kD.memo)((function(DD) {
        let {
          initialParameters: JD
        } = DD;
        const FD = (0, kD.useRef)(null),
          [sD, uD] = (0, kD.useState)((() => new Array(JD.TU).fill("pending"))),
          [pD, zD] = (0, kD.useState)((() => {
            const DD = JD.KU;
            return (0, yD.B)(DD) || DD <= 0 ? [] : new Array(DD).fill("pending")
          })),
          jD = JD.label,
          {
            icon: tD
          } = JD,
          eD = (0, kD.useRef)(0),
          hD = (0, kD.useRef)(0),
          rD = (0, kD.useRef)([]),
          GD = (0, xD.c)();
        return (0, kD.useEffect)((() => {
          const DD = GD.onFrame((() => {
            const DD = GD.getState();
            if (!DD.isActive || !FD.current) return;
            const JD = DD.state,
              kD = 30 + 60 * JD.outerCircleProgress;
            if (FD.current.setAttribute("r", String(kD)), !0 === JD.lastClickResult && JD.successes > eD.current) {
              FD.current.classList.remove("QTERhythmClickOuterCircle--miss"), FD.current.classList.add("QTERhythmClickOuterCircle--hit");
              const DD = setTimeout((() => {
                var DD;
                null === (DD = FD.current) || void 0 === DD || DD.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              rD.current.push(DD)
            } else if (!1 === JD.lastClickResult && JD.misses > hD.current) {
              FD.current.classList.remove("QTERhythmClickOuterCircle--hit"), FD.current.classList.add("QTERhythmClickOuterCircle--miss");
              const DD = setTimeout((() => {
                var DD;
                null === (DD = FD.current) || void 0 === DD || DD.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              rD.current.push(DD)
            }
            JD.successes === eD.current && JD.misses === hD.current || (eD.current = JD.successes, hD.current = JD.misses, uD((DD => {
              const FD = [...DD];
              for (let kD = 0; kD < JD.TU; kD++) FD[kD] = kD < JD.successes ? "success" : "pending";
              return FD
            })), zD((DD => {
              if (0 === DD.length) return DD;
              const FD = [...DD];
              for (let kD = 0; kD < FD.length; kD++) FD[kD] = kD < JD.misses ? "miss" : "pending";
              return FD
            })))
          }));
          return () => {
            DD();
            for (const DD of rD.current) clearTimeout(DD);
            rD.current = []
          }
        }), [GD]), (0, dD.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, dD.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: sD.map(((DD, JD) => (0, dD.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === DD ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, JD)))
          }), (0, dD.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, dD.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, dD.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, dD.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: FD
              })]
            }), tD && (0, dD.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, dD.jsx)(UD.d, {
                text: [{
                  icon: tD
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), pD.length > 0 && (0, dD.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: pD.map(((DD, JD) => (0, dD.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === DD ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, JD)))
          }), (0, dD.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, dD.jsx)(UD.d, {
              text: jD
            })
          })]
        })
      }));

    function GD(DD) {
      let {
        qte: JD
      } = DD;
      switch (JD.type) {
        case "progressBar":
          return (0, dD.jsx)(uD, {
            initialParameters: JD.parameters
          });
        case "timedClick":
          return (0, dD.jsx)(tD, {
            initialParameters: JD.parameters
          });
        case "gravityBar":
          return (0, dD.jsx)(eD, {
            initialParameters: JD.parameters
          });
        case "precisionBar":
          return (0, dD.jsx)(hD, {
            initialParameters: JD.parameters
          });
        case "rhythmClick":
          return (0, dD.jsx)(rD, {
            initialParameters: JD.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const BD = (0, kD.memo)((function() {
      const [DD, JD] = (0, kD.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, sD.f)("qteStateUpdated", (DD => {
        JD(DD)
      })), DD.isActive && DD.type ? (0, dD.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, dD.jsx)(GD, {
          qte: DD
        })
      }) : null
    }))
  },
  7527: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      c: () => uD
    });
    var kD = FD(66),
      sD = FD(1578),
      UD = FD(7529);
    const xD = {
        getState: () => UD.c.getCurrentState(),
        onFrame: sD.Q
      },
      dD = (0, kD.createContext)(xD);

    function uD() {
      return (0, kD.useContext)(dD)
    }
  },
  7600: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => KD,
      g: () => mD
    });
    var kD = FD(7608),
      sD = FD(414);
    const UD = 120,
      xD = 260,
      dD = 1.15,
      uD = 1.2,
      pD = 2,
      zD = 1.08,
      jD = .8,
      tD = .95,
      eD = 8,
      yD = "[\"')\\]\u300d\u300f\uff09]*",
      hD = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${yD}$`),
      rD = new RegExp(`[?\uff1f]${yD}$`),
      GD = new RegExp(`[!\uff01]${yD}$`),
      BD = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      LD = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      SD = new RegExp(`[${LD}]`),
      fD = new RegExp(`[${LD}]|[^${LD}]+`, "g"),
      nD = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function qD(DD) {
      let JD = 2166136261;
      for (let FD = 0; FD < DD.length; FD++) JD ^= DD.charCodeAt(FD), JD = Math.imul(JD, 16777619);
      return (JD >>> 0) / 4294967295 * 2 - 1
    }

    function ID(DD) {
      var JD;
      if (SD.test(DD)) return 1;
      const FD = DD.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        kD = FD.replace(/[^0-9]/g, "");
      if (kD.length > 0 && !/\p{L}/u.test(FD)) return Math.min(kD.length, 4);
      const sD = null !== (JD = FD.match(nD)) && void 0 !== JD ? JD : [];
      if (0 === sD.length) {
        var UD, xD;
        const DD = null !== (UD = null === (xD = FD.match(/\p{L}/gu)) || void 0 === xD ? void 0 : xD.length) && void 0 !== UD ? UD : 0;
        return 0 === DD ? 0 : Math.min(Math.max(1, Math.round(DD / 2.5)), eD)
      }
      const dD = FD.replace(/[^\p{L}]/gu, ""),
        uD = sD.length > 1 && "e" === sD.at(-1) && dD.endsWith("e") && !dD.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(DD.replace(/[^\p{L}]/gu, ""));
      return Math.min(sD.length - (uD ? 1 : 0), eD)
    }

    function cD(DD) {
      return DD.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function CD(DD) {
      const JD = DD.replace(/[^\p{L}]/gu, "");
      return JD.length >= 2 && JD === JD.toUpperCase() && JD !== JD.toLowerCase()
    }

    function ZD(DD, JD) {
      var FD;
      const eD = JD && (0, kD.n)(JD),
        yD = null !== (FD = null === eD || void 0 === eD ? void 0 : eD.syllableMs) && void 0 !== FD ? FD : kD.c,
        LD = function(DD) {
          const JD = [];
          for (const kD of (0, sD.oc)(DD))
            if ("string" === typeof kD)
              for (const DD of kD.split(/(\s+)/)) {
                if ("" === DD) continue;
                if (/^\s+$/.test(DD)) {
                  JD.push({
                    kind: "space",
                    text: DD
                  });
                  continue
                }
                if (!SD.test(DD)) {
                  JD.push({
                    kind: "word",
                    text: DD,
                    delayMs: 0
                  });
                  continue
                }
                let kD = !0;
                for (const sD of null !== (FD = DD.match(fD)) && void 0 !== FD ? FD : []) {
                  var FD;
                  const DD = JD.at(-1);
                  kD || "word" !== (null === DD || void 0 === DD ? void 0 : DD.kind) || SD.test(sD) || /[\p{L}\p{N}]/u.test(sD) ? (kD || JD.push({
                    kind: "space",
                    text: "\u200b"
                  }), JD.push({
                    kind: "word",
                    text: sD,
                    delayMs: 0
                  }), kD = !1) : DD.text += sD
                }
              } else JD.push({
                kind: "icon",
                text: kD.icon,
                delayMs: 0
              });
          return JD
        }(DD),
        nD = [];
      let ZD = [];
      for (const kD of LD) "space" !== kD.kind && (ZD.push(kD), hD.test(kD.text) && (nD.push(ZD), ZD = []));
      nD.push(ZD);
      const VD = [];
      let bD = 0;
      for (const kD of nD) {
        var TD, iD;
        const DD = null !== (TD = null === (iD = kD.at(-1)) || void 0 === iD ? void 0 : iD.text) && void 0 !== TD ? TD : "",
          JD = rD.test(DD),
          FD = GD.test(DD),
          sD = kD.map((DD => "word" === DD.kind ? ID(DD.text) : 1)),
          LD = sD.findLastIndex((DD => DD > 0));
        for (const [rD, GD] of kD.entries()) {
          const DD = "word" === GD.kind,
            kD = sD[rD];
          GD.delayMs = bD;
          for (let sD = 0; eD && sD < kD; sD++) {
            const {
              intonation: UD
            } = eD;
            let xD = LD > 0 ? -UD.declineSemitones * (rD / LD) : 0;
            xD += qD(`${cD(GD.text)}|${sD}`) * UD.variationSemitones;
            const hD = Math.min(1, UD.variationSemitones);
            let BD = eD.glideSemitones,
              SD = 1;
            FD && (xD += UD.exclaimLiftSemitones, SD *= dD), JD && rD === LD && (xD += UD.questionRiseSemitones * (kD > 1 ? .5 + .5 * sD / (kD - 1) : 1), sD === kD - 1 && (BD = Math.abs(BD) + UD.questionRiseSemitones / 2)), DD && CD(GD.text) && (xD += pD * hD, SD *= uD), kD > 1 && 0 === sD && (xD += jD * hD, SD *= zD), VD.push({
              atMs: bD + sD * yD,
              semitones: xD,
              glideSemitones: BD,
              durationMs: sD < kD - 1 ? Math.min(eD.durationMs, yD * tD) : eD.durationMs,
              level: SD
            })
          }
          bD += kD * yD + (hD.test(GD.text) ? xD : BD.test(GD.text) ? UD : 0)
        }
      }
      return {
        pieces: LD.map((DD => "space" === DD.kind ? DD : "icon" === DD.kind ? {
          kind: "icon",
          icon: DD.text,
          delayMs: DD.delayMs
        } : {
          kind: "word",
          text: DD.text,
          delayMs: DD.delayMs
        })),
        blips: VD
      }
    }
    var VD = FD(1447),
      bD = FD(1495),
      TD = FD(2719);

    function iD(DD) {
      if ("string" === typeof DD) return DD;
      const JD = bD.g.get().getCurrentLanguageCode();
      return (0, VD.x)(JD, DD.translationKey, (0, VD.u)(DD.params, TD.b.shown))
    }

    function mD(DD) {
      const JD = void 0 === DD.voice ? null : (0, kD.p)(DD.voice),
        FD = JD && (0, kD.n)(JD);
      return {
        plan: ZD(iD(DD.line), FD),
        synth: FD
      }
    }

    function KD(DD) {
      const JD = [];
      let FD = [];
      for (const [sD, UD] of DD.entries()) {
        var kD;
        "space" === UD.kind && (" " !== UD.text || "icon" !== (null === (kD = DD[sD + 1]) || void 0 === kD ? void 0 : kD.kind)) ? (FD.length > 0 && JD.push(FD), JD.push([UD]), FD = []) : FD.push(UD)
      }
      return FD.length > 0 && JD.push(FD), JD
    }
  },
  7529: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => SD,
      g: () => GD
    });
    var kD = FD(1707),
      sD = FD(22);
    var UD = FD(424);
    var xD = FD(723);
    var dD = FD(4121),
      uD = FD(7532),
      pD = FD(7553),
      zD = FD(7563);
    class jD {
      constructor(DD, JD, FD, kD, sD, UD) {
        this.id = DD, this.type = JD, this.parameters = FD, this.tearDownNotification = kD, this.onDonePromise = sD, this.resolveRequest = UD
      }
    }
    const tD = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class eD {
      constructor(DD, JD, FD, kD, sD, UD) {
        this.id = DD, this.type = JD, this.parameters = FD, this.resolveRequest = kD, this.onDonePromise = sD, this.tearDownNotification = UD, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const xD = GD[JD];
        if (!xD) throw console.error(`No QTE implementation registered for type: ${JD}`), new Error(`No QTE implementation registered for type: ${JD}`);
        this.implementation = new xD(FD, (DD => {
          this.isCompleted = !0, this.resolveRequest(DD)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = sD.h.subscribe("QTEMouseState", (DD => {
          let {
            isDown: JD
          } = DD;
          this.isCompleted || this.implementation.handleMouseInput(JD)
        })), this.stopInputActions = (0, pD.k)((DD => {
          this.isCompleted || !tD.has(DD.action) && !(0, pD.h)(DD) || this.implementation.handleMouseInput(DD.down)
        })), this.tickSub = sD.h.subscribe("noaTick", (DD => {
          if (this.isCompleted) return;
          const JD = DD / 1e3;
          this.implementation.handleTick(JD)
        })), this.stopShellTicks = (0, uD.x)((() => {
          this.isCompleted || this.implementation.handleTick(dD.r / 1e3)
        }))
      }
      cleanup() {
        var DD, JD;
        this.mouseSub && (sD.h.unsubscribe(this.mouseSub), this.mouseSub = null), null === (DD = this.stopInputActions) || void 0 === DD || DD.call(this), this.stopInputActions = null, null === (JD = this.stopShellTicks) || void 0 === JD || JD.call(this), this.stopShellTicks = null, this.tickSub && (sD.h.unsubscribe(this.tickSub), this.tickSub = null)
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
    const yD = new kD.d,
      hD = new Map;
    let rD = null;
    const GD = {
      progressBar: class {
        constructor(DD, JD, FD) {
          var kD, sD, UD, xD;
          this.resolveRequest = JD, this.tearDownNotification = FD, this.progress = 0, this.tU = void 0, this.eU = void 0, this.yU = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const dD = DD;
          this.tU = null !== (kD = dD.tU) && void 0 !== kD ? kD : .075, this.eU = null !== (sD = dD.eU) && void 0 !== sD ? sD : 1, this.progress = null !== (UD = dD.jU) && void 0 !== UD ? UD : 30, this.yU = null !== (xD = dD.yU) && void 0 !== xD && xD, this.parameters = dD
        }
        handleMouseInput(DD) {
          DD && !this.isCompleted && (this.clickCount++, this.progress += this.eU, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.tU, this.yU && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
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
        constructor(DD, JD, FD) {
          var kD;
          this.resolveRequest = JD, this.tearDownNotification = FD, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = DD, this.timeWindowMs = null !== (kD = this.parameters.GU) && void 0 !== kD ? kD : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(DD) {
          if (!DD || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          const DD = Date.now() - this.startTime,
            JD = Math.max(0, this.timeWindowMs - DD);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: JD,
              GU: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(DD, JD, FD) {
          var kD;
          this.resolveRequest = JD, this.tearDownNotification = FD, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const sD = DD;
          this.parameters = {
            ...sD,
            fU: UD.d.clamp(sD.fU, .05, 1)
          }, this.progress = null !== (kD = sD.jU) && void 0 !== kD ? kD : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(DD) {
          this.isMouseDown = DD
        }
        handleTick(DD) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(DD))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const DD = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += DD * this.parameters.nU * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const DD = UD.d.clamp(1 - .7 * this.parameters.qU, 0, 1.4);
          return Math.floor(60 * DD + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.IU : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = UD.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const DD = this.parameters.fU / 2,
            JD = DD,
            FD = 1 - DD;
          this.catchZonePosition <= JD ? (this.catchZonePosition = JD, this.catchZoneVelocity = 0) : this.catchZonePosition >= FD && (this.catchZonePosition = FD, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const DD = this.parameters.fU / 2;
          return this.moverPosition >= this.catchZonePosition - DD && this.moverPosition <= this.catchZonePosition + DD
        }
        updateProgress(DD) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.cU * DD : this.progress -= this.parameters.CU * DD, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.yU && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              fU: this.parameters.fU,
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
        constructor(DD, JD, FD) {
          var kD, sD, xD, dD, uD;
          this.resolveRequest = JD, this.tearDownNotification = FD, this.startTime = void 0, this.speed = void 0, this.VU = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const pD = DD;
          this.parameters = {
            ...pD,
            speed: null !== (kD = pD.speed) && void 0 !== kD ? kD : .5,
            VU: UD.d.clamp(pD.VU, .05, 1),
            label: null !== (sD = pD.label) && void 0 !== sD ? sD : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (xD = pD.icon) && void 0 !== xD ? xD : null,
            scale: null !== (dD = pD.scale) && void 0 !== dD ? dD : 1,
            rotation: null !== (uD = pD.rotation) && void 0 !== uD ? uD : 0
          }, this.speed = this.parameters.speed, this.VU = this.parameters.VU, this.startTime = Date.now()
        }
        handleMouseInput(DD) {
          if (DD) {
            this.updateMarkerPosition();
            const DD = Math.abs(this.markerPosition - .5) <= this.VU / 2;
            this.complete(DD)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const DD = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = DD <= .5 ? 2 * DD : 2 - 2 * DD
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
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
        constructor(DD, JD, FD) {
          this.resolveRequest = JD, this.tearDownNotification = FD, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = DD, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(DD) {
          if (!DD || this.isCompleted) return;
          const JD = this.getOuterCircleProgress();
          if (JD <= this.parameters.mU && JD >= -this.parameters.mU) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.TU) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, xD.B)(this.parameters.KU) && this.misses > this.parameters.KU ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.mU && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.iU
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              TU: this.parameters.TU,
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

    function BD() {
      (0, zD.h)(dD.w.Qte, rD ? dD.w.Qte : 0), rD ? sD.h.zj("qteStateUpdated", rD.getState()) : sD.h.zj("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class LD {
      constructor(DD, JD) {
        this.resultPromise = DD, this.tearDownQTE = JD
      }
      static create(DD, JD, FD) {
        const kD = Promise.race([DD, JD]);
        return new LD(kD, FD)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class SD {
      static queueQTE(DD, JD, FD) {
        let kD, sD;
        const UD = new Promise((DD => {
            kD = DD
          })),
          xD = new Promise((DD => {
            sD = () => {
              DD("qteTornDown")
            }
          })),
          dD = Promise.race([UD, xD]).then((() => {})),
          uD = new jD(DD, JD, FD, sD, dD, kD);
        return hD.set(DD, uD), yD.enqueue(uD), rD || this.processNextQTE(), LD.create(UD, xD, sD)
      }
      static async processNextQTE() {
        if (rD || yD.isEmpty()) return void(yD.isEmpty() && rD && (rD = null, BD()));
        const DD = await yD.dequeue();
        if (!hD.has(DD.id)) return void await this.processNextQTE();
        hD.delete(DD.id);
        const JD = new eD(DD.id, DD.type, DD.parameters, DD.resolveRequest, DD.onDonePromise, DD.tearDownNotification);
        rD = JD, BD();
        try {
          await JD.waitUntilDone()
        } catch (FD) {
          console.error("Error while waiting for QTE to resolve:", FD.stack)
        }
        rD === JD && (rD.cleanup(), rD = null, BD()), await this.processNextQTE()
      }
      static cancelQTE(DD) {
        if (rD && rD.id === DD) return rD.tearDown(), rD = null, BD(), void this.processNextQTE();
        const JD = hD.get(DD);
        JD && (hD.delete(DD), JD.tearDownNotification())
      }
      static getCurrentState() {
        return rD ? rD.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        rD && (rD.tearDown(), rD = null), hD.forEach(((DD, JD) => {
          this.cancelQTE(JD)
        })), yD.emptyQueue(), hD.clear(), BD()
      }
    }
  },
  7579: (DD, JD, FD) => {
    function kD(DD) {
      return `#${[0,1,2].map((JD=>Math.round(Math.min(255,Math.max(0,DD[JD]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function sD(DD) {
      return [parseInt(DD.slice(1, 3), 16), parseInt(DD.slice(3, 5), 16), parseInt(DD.slice(5, 7), 16)]
    }
    FD.d(JD, {
      d: () => sD,
      f: () => kD
    })
  },
  7608: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => kD,
      j: () => UD,
      n: () => uD,
      p: () => xD
    });
    const kD = ["sine", "triangle", "square", "sawtooth"],
      sD = 55,
      UD = {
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

    function xD(DD) {
      return "string" !== typeof DD ? DD : Object.hasOwn(UD, DD) ? UD[DD] : null
    }

    function dD(DD, JD, FD) {
      return Math.min(FD, Math.max(JD, DD))
    }

    function uD(DD) {
      const JD = dD(DD.durationMs, 10, 500),
        FD = dD(DD.attackMs, 0, JD),
        {
          intonation: sD
        } = DD;
      return {
        waveform: kD.includes(DD.waveform) ? DD.waveform : "sine",
        pitchHz: dD(DD.pitchHz, 20, 4e3),
        glideSemitones: dD(DD.glideSemitones, -24, 24),
        durationMs: JD,
        attackMs: FD,
        releaseMs: dD(DD.releaseMs, 0, JD - FD),
        lowpassHz: null === DD.lowpassHz ? null : dD(DD.lowpassHz, 20, 2e4),
        volume: dD(DD.volume, 0, 2),
        intonation: {
          variationSemitones: dD(sD.variationSemitones, 0, 6),
          declineSemitones: dD(sD.declineSemitones, 0, 12),
          questionRiseSemitones: dD(sD.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: dD(sD.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: dD(DD.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);