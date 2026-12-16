export const id = 124;
export const ids = [124];
export const modules = {
  7824: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Zw,
      g: () => gw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(1527),
      pw = Uw(7832),
      ow = Uw(2581),
      Lw = Uw(4325),
      Kw = Uw(7836),
      tw = Uw(1428);
    const ew = new WeakMap;
    let Qw = 0;

    function hw(ww) {
      let Pw = ew.get(ww);
      return void 0 === Pw && (Pw = Qw++, ew.set(ww, Pw)), Pw
    }

    function Ew(ww) {
      let {
        piece: Pw
      } = ww;
      return "space" === Pw.kind ? (0, tw.jsx)(tw.Fragment, {
        children: Pw.text
      }) : (0, tw.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Pw.delayMs}ms`
        },
        children: (0, tw.jsx)(pw.d, {
          text: "icon" === Pw.kind ? `[[${Pw.icon}]]` : Pw.text
        })
      })
    }

    function Zw(ww) {
      let {
        display: Pw
      } = ww;
      const {
        selectedLanguage: Uw
      } = (0, jw.F)(), Fw = (0, uw.useMemo)((() => (0, Kw.b)((0, Kw.f)(Pw).plan.pieces)), [Pw, Uw.code]);
      return (0, tw.jsxs)("div", {
        className: Dw()("Dialogue", {
          DialogueAnimateIn: !1 !== Pw.animateIn
        }),
        children: [Pw.speakerName && (0, tw.jsx)(ow.d, {
          text: Pw.speakerName,
          className: "DialogueSpeaker"
        }), (0, tw.jsx)("p", {
          className: "DialogueLine",
          children: Fw.map(((ww, Pw) => 1 === ww.length && "space" === ww[0].kind ? ww[0].text : (0, tw.jsx)("span", {
            className: "DialogueGlue",
            children: ww.map(((ww, Pw) => (0, tw.jsx)(Ew, {
              piece: ww
            }, Pw)))
          }, Pw)))
        })]
      })
    }
    const gw = (0, uw.memo)((function() {
      const ww = (0, Lw.n)("dialogue");
      return (0, tw.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ww && (0, tw.jsx)(Zw, {
          display: ww
        }, hw(ww))
      })
    }))
  },
  7832: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(459),
      uw = Uw(2780),
      jw = Uw(1428);

    function pw(ww) {
      let {
        text: Pw
      } = ww;
      const Uw = [];
      let pw = "";
      return (0, Dw.xc)(Pw).forEach(((ww, Pw) => {
        if ("string" === typeof ww || !(0, uw.i)(ww.icon)) return void(pw += "string" === typeof ww ? ww : ww.icon);
        const Dw = Math.max(0, pw.trimEnd().search(/\S{1,12}$/));
        Uw.push((0, jw.jsxs)(Fw.Fragment, {
          children: [pw.slice(0, Dw), (0, jw.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [pw.slice(Dw), (0, jw.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ww.icon,
              children: (0, jw.jsx)(uw.e, {
                itemName: ww.icon,
                amount: 0
              })
            })]
          })]
        }, Pw)), pw = ""
      })), Uw.push(pw), (0, jw.jsx)(jw.Fragment, {
        children: Uw
      })
    }
  },
  7745: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      g: () => Ww,
      d: () => gw
    });
    var Fw = Uw(76),
      Dw = Uw(1938),
      uw = Uw(2581),
      jw = Uw(7748),
      pw = Uw(1428);
    const ow = (0, Fw.memo)((function(ww) {
      let {
        initialParameters: Pw
      } = ww;
      const Uw = (0, Fw.useRef)(null),
        Dw = (0, Fw.useRef)(null),
        ow = (0, Fw.useRef)(0),
        Lw = (0, Fw.useRef)(null),
        Kw = Pw.description,
        tw = Pw.NU,
        {
          scale: ew,
          rotation: Qw
        } = null !== Pw && void 0 !== Pw ? Pw : {},
        hw = (0, jw.g)();
      return (0, Fw.useEffect)((() => {
        const ww = hw.onFrame((() => {
          const ww = hw.getState();
          if (!ww.isActive || !Uw.current || !Dw.current) return;
          const Pw = ww.state;
          if (Uw.current.value = Pw.progress, Pw.clickCount > ow.current) {
            ow.current = Pw.clickCount;
            const ww = Dw.current;
            ww.classList.add("pulse"), Lw.current = setTimeout((() => {
              ww.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(Lw.current), ww()
        }
      }), [hw]), (0, pw.jsx)(pw.Fragment, {
        children: (0, pw.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== ew && {
              "--scale": ew
            },
            ...null !== Qw && {
              "--rotation": `${Qw}deg`
            }
          },
          children: [(0, pw.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: Uw
          }), (0, pw.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: Dw,
            children: (0, pw.jsx)(uw.d, {
              text: [{
                icon: tw
              }]
            })
          }), (0, pw.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, pw.jsx)(uw.d, {
              text: Kw
            })
          })]
        })
      })
    }));
    var Lw = Uw(1390),
      Kw = Uw.n(Lw);
    const tw = 2 * Math.PI * 90,
      ew = (0, Fw.memo)((function(ww) {
        let {
          initialParameters: Pw
        } = ww;
        const Uw = (0, Fw.useRef)(null),
          Dw = (0, Fw.useRef)(null),
          ow = (0, Fw.useRef)(null),
          Lw = Pw.label,
          ew = Pw.icon,
          Qw = Pw.PF,
          {
            scale: hw,
            rotation: Ew,
            UF: Zw
          } = null !== Pw && void 0 !== Pw ? Pw : {},
          gw = (0, jw.g)();
        return (0, Fw.useEffect)((() => {
          const ww = gw.onFrame((() => {
            var ww, Pw;
            const Fw = gw.getState();
            if (!Fw.isActive || !Dw.current) return;
            const uw = Fw.state,
              jw = null !== (ww = uw.timeRemaining) && void 0 !== ww ? ww : 0,
              pw = null !== (Pw = uw.wF) && void 0 !== Pw ? Pw : 1,
              Lw = tw * (1 - jw / pw);
            Dw.current.style.strokeDashoffset = `${Lw}`, Uw.current && (Uw.current.style.opacity = jw > 0 ? "1" : "0"), ow.current && Qw && (ow.current.textContent = `${(jw/1e3).toFixed(1)}s`)
          }));
          return () => {
            ww()
          }
        }), [gw, Qw]), (0, pw.jsxs)("div", {
          className: "QTETimedClick",
          ref: Uw,
          style: {
            ...null !== hw && {
              "--scale": hw
            },
            ...null !== Ew && {
              "--rotation": `${Ew}deg`
            }
          },
          children: [(0, pw.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, pw.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, pw.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, pw.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: tw,
                ref: Dw
              })]
            }), (0, pw.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, pw.jsx)(uw.d, {
                text: [{
                  icon: ew
                }],
                className: Kw()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: Zw
                })
              })
            })]
          }), (0, pw.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, pw.jsx)(uw.d, {
              text: Lw,
              className: "QTETimedClickLabelText"
            }), Qw && (0, pw.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: ow
            })]
          })]
        })
      })),
      Qw = (0, Fw.memo)((function(ww) {
        let {
          initialParameters: Pw
        } = ww;
        const Uw = (0, Fw.useRef)(null),
          Dw = (0, Fw.useRef)(null),
          ow = (0, Fw.useRef)(null),
          Lw = (0, Fw.useRef)(!1),
          Kw = Pw.description,
          tw = null === Pw || void 0 === Pw ? void 0 : Pw.icon,
          ew = (0, jw.g)();
        return (0, Fw.useEffect)((() => {
          const ww = ew.onFrame((() => {
            const ww = ew.getState();
            if (!ww.isActive) return;
            const Pw = ww.state;
            if (Uw.current) {
              const ww = 100 * (Pw.catchZonePosition - Pw.DF / 2);
              Uw.current.style.left = `${ww}%`, Uw.current.style.width = 100 * Pw.DF + "%", Pw.isCatching !== Lw.current && (Lw.current = Pw.isCatching, Pw.isCatching ? Uw.current.classList.add("catching") : Uw.current.classList.remove("catching"))
            }
            Dw.current && (Dw.current.style.left = 100 * Pw.moverPosition + "%"), ow.current && (ow.current.value = Pw.progress)
          }));
          return () => {
            ww()
          }
        }), [ew]), (0, pw.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, pw.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, pw.jsx)(uw.d, {
              text: Kw
            })
          }), (0, pw.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: ow
          }), (0, pw.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, pw.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: Uw
            }), (0, pw.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: Dw,
              children: (0, pw.jsx)("span", {
                children: tw && (0, pw.jsx)(uw.d, {
                  text: [{
                    icon: tw,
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
    var hw = Uw(797);
    const Ew = (0, Fw.memo)((function(ww) {
        let {
          initialParameters: Pw
        } = ww;
        const Uw = (0, Fw.useRef)(null),
          Dw = Pw.label,
          ow = Pw.tF,
          {
            icon: Lw,
            scale: Kw,
            rotation: tw
          } = null !== Pw && void 0 !== Pw ? Pw : {},
          ew = 100 * (.5 - ow / 2),
          Qw = 100 * ow,
          Ew = (0, jw.g)();
        return (0, Fw.useEffect)((() => {
          const ww = Ew.onFrame((() => {
            const ww = Ew.getState();
            if (!ww.isActive || !Uw.current) return;
            const Pw = ww.state;
            Uw.current.style.left = 100 * Pw.markerPosition + "%"
          }));
          return () => {
            ww()
          }
        }), [Ew]), (0, pw.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, hw.C)(Kw) && {
              "--scale": Kw
            },
            ...!(0, hw.C)(tw) && {
              "--rotation": `${tw}deg`
            }
          },
          children: [Lw && (0, pw.jsx)(uw.d, {
            text: [{
              icon: Lw
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, pw.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, pw.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${ew}%`,
                width: `${Qw}%`
              }
            }), (0, pw.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: Uw
            })]
          }), (0, pw.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, pw.jsx)(uw.d, {
              text: Dw
            })
          })]
        })
      })),
      Zw = (0, Fw.memo)((function(ww) {
        let {
          initialParameters: Pw
        } = ww;
        const Uw = (0, Fw.useRef)(null),
          [Dw, ow] = (0, Fw.useState)((() => new Array(Pw.QF).fill("pending"))),
          [Lw, Kw] = (0, Fw.useState)((() => {
            const ww = Pw.ZF;
            return (0, hw.C)(ww) || ww <= 0 ? [] : new Array(ww).fill("pending")
          })),
          tw = Pw.label,
          {
            icon: ew
          } = Pw,
          Qw = (0, Fw.useRef)(0),
          Ew = (0, Fw.useRef)(0),
          Zw = (0, Fw.useRef)([]),
          gw = (0, jw.g)();
        return (0, Fw.useEffect)((() => {
          const ww = gw.onFrame((() => {
            const ww = gw.getState();
            if (!ww.isActive || !Uw.current) return;
            const Pw = ww.state,
              Fw = 30 + 60 * Pw.outerCircleProgress;
            if (Uw.current.setAttribute("r", String(Fw)), !0 === Pw.lastClickResult && Pw.successes > Qw.current) {
              Uw.current.classList.remove("QTERhythmClickOuterCircle--miss"), Uw.current.classList.add("QTERhythmClickOuterCircle--hit");
              const ww = setTimeout((() => {
                var ww;
                null === (ww = Uw.current) || void 0 === ww || ww.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              Zw.current.push(ww)
            } else if (!1 === Pw.lastClickResult && Pw.misses > Ew.current) {
              Uw.current.classList.remove("QTERhythmClickOuterCircle--hit"), Uw.current.classList.add("QTERhythmClickOuterCircle--miss");
              const ww = setTimeout((() => {
                var ww;
                null === (ww = Uw.current) || void 0 === ww || ww.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              Zw.current.push(ww)
            }
            Pw.successes === Qw.current && Pw.misses === Ew.current || (Qw.current = Pw.successes, Ew.current = Pw.misses, ow((ww => {
              const Uw = [...ww];
              for (let Fw = 0; Fw < Pw.QF; Fw++) Uw[Fw] = Fw < Pw.successes ? "success" : "pending";
              return Uw
            })), Kw((ww => {
              if (0 === ww.length) return ww;
              const Uw = [...ww];
              for (let Fw = 0; Fw < Uw.length; Fw++) Uw[Fw] = Fw < Pw.misses ? "miss" : "pending";
              return Uw
            })))
          }));
          return () => {
            ww();
            for (const ww of Zw.current) clearTimeout(ww);
            Zw.current = []
          }
        }), [gw]), (0, pw.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, pw.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Dw.map(((ww, Pw) => (0, pw.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === ww ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, Pw)))
          }), (0, pw.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, pw.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, pw.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, pw.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: Uw
              })]
            }), ew && (0, pw.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, pw.jsx)(uw.d, {
                text: [{
                  icon: ew
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), Lw.length > 0 && (0, pw.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Lw.map(((ww, Pw) => (0, pw.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === ww ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, Pw)))
          }), (0, pw.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, pw.jsx)(uw.d, {
              text: tw
            })
          })]
        })
      }));

    function gw(ww) {
      let {
        qte: Pw
      } = ww;
      switch (Pw.type) {
        case "progressBar":
          return (0, pw.jsx)(ow, {
            initialParameters: Pw.parameters
          });
        case "timedClick":
          return (0, pw.jsx)(ew, {
            initialParameters: Pw.parameters
          });
        case "gravityBar":
          return (0, pw.jsx)(Qw, {
            initialParameters: Pw.parameters
          });
        case "precisionBar":
          return (0, pw.jsx)(Ew, {
            initialParameters: Pw.parameters
          });
        case "rhythmClick":
          return (0, pw.jsx)(Zw, {
            initialParameters: Pw.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const Ww = (0, Fw.memo)((function() {
      const [ww, Pw] = (0, Fw.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, Dw.i)("qteStateUpdated", (ww => {
        Pw(ww)
      })), ww.isActive && ww.type ? (0, pw.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, pw.jsx)(gw, {
          qte: ww
        })
      }) : null
    }))
  },
  7748: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      g: () => ow
    });
    var Fw = Uw(76),
      Dw = Uw(1644),
      uw = Uw(7755);
    const jw = {
        getState: () => uw.c.getCurrentState(),
        onFrame: Dw.T
      },
      pw = (0, Fw.createContext)(jw);

    function ow() {
      return (0, Fw.useContext)(pw)
    }
  },
  7836: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Sw,
      f: () => Yw
    });
    var Fw = Uw(7845),
      Dw = Uw(459);
    const uw = 120,
      jw = 260,
      pw = 1.15,
      ow = 1.2,
      Lw = 2,
      Kw = 1.08,
      tw = .8,
      ew = .95,
      Qw = 8,
      hw = "[\"')\\]\u300d\u300f\uff09]*",
      Ew = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${hw}$`),
      Zw = new RegExp(`[?\uff1f]${hw}$`),
      gw = new RegExp(`[!\uff01]${hw}$`),
      Ww = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      nw = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      sw = new RegExp(`[${nw}]`),
      aw = new RegExp(`[${nw}]|[^${nw}]+`, "g"),
      Aw = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function lw(ww) {
      let Pw = 2166136261;
      for (let Uw = 0; Uw < ww.length; Uw++) Pw ^= ww.charCodeAt(Uw), Pw = Math.imul(Pw, 16777619);
      return (Pw >>> 0) / 4294967295 * 2 - 1
    }

    function dw(ww) {
      var Pw;
      if (sw.test(ww)) return 1;
      const Uw = ww.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Fw = Uw.replace(/[^0-9]/g, "");
      if (Fw.length > 0 && !/\p{L}/u.test(Uw)) return Math.min(Fw.length, 4);
      const Dw = null !== (Pw = Uw.match(Aw)) && void 0 !== Pw ? Pw : [];
      if (0 === Dw.length) {
        var uw, jw;
        const ww = null !== (uw = null === (jw = Uw.match(/\p{L}/gu)) || void 0 === jw ? void 0 : jw.length) && void 0 !== uw ? uw : 0;
        return 0 === ww ? 0 : Math.min(Math.max(1, Math.round(ww / 2.5)), Qw)
      }
      const pw = Uw.replace(/[^\p{L}]/gu, ""),
        ow = Dw.length > 1 && "e" === Dw.at(-1) && pw.endsWith("e") && !pw.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ww.replace(/[^\p{L}]/gu, ""));
      return Math.min(Dw.length - (ow ? 1 : 0), Qw)
    }

    function Hw(ww) {
      return ww.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function qw(ww) {
      const Pw = ww.replace(/[^\p{L}]/gu, "");
      return Pw.length >= 2 && Pw === Pw.toUpperCase() && Pw !== Pw.toLowerCase()
    }

    function Mw(ww, Pw) {
      var Uw;
      const Qw = Pw && (0, Fw.i)(Pw),
        hw = null !== (Uw = null === Qw || void 0 === Qw ? void 0 : Qw.syllableMs) && void 0 !== Uw ? Uw : Fw.b,
        nw = function(ww) {
          const Pw = [];
          for (const Fw of (0, Dw.xc)(ww))
            if ("string" === typeof Fw)
              for (const ww of Fw.split(/(\s+)/)) {
                if ("" === ww) continue;
                if (/^\s+$/.test(ww)) {
                  Pw.push({
                    kind: "space",
                    text: ww
                  });
                  continue
                }
                if (!sw.test(ww)) {
                  Pw.push({
                    kind: "word",
                    text: ww,
                    delayMs: 0
                  });
                  continue
                }
                let Fw = !0;
                for (const Dw of null !== (Uw = ww.match(aw)) && void 0 !== Uw ? Uw : []) {
                  var Uw;
                  const ww = Pw.at(-1);
                  Fw || "word" !== (null === ww || void 0 === ww ? void 0 : ww.kind) || sw.test(Dw) || /[\p{L}\p{N}]/u.test(Dw) ? (Fw || Pw.push({
                    kind: "space",
                    text: "\u200b"
                  }), Pw.push({
                    kind: "word",
                    text: Dw,
                    delayMs: 0
                  }), Fw = !1) : ww.text += Dw
                }
              } else Pw.push({
                kind: "icon",
                text: Fw.icon,
                delayMs: 0
              });
          return Pw
        }(ww),
        Aw = [];
      let Mw = [];
      for (const Fw of nw) "space" !== Fw.kind && (Mw.push(Fw), Ew.test(Fw.text) && (Aw.push(Mw), Mw = []));
      Aw.push(Mw);
      const mw = [];
      let fw = 0;
      for (const Fw of Aw) {
        var Bw, zw;
        const ww = null !== (Bw = null === (zw = Fw.at(-1)) || void 0 === zw ? void 0 : zw.text) && void 0 !== Bw ? Bw : "",
          Pw = Zw.test(ww),
          Uw = gw.test(ww),
          Dw = Fw.map((ww => "word" === ww.kind ? dw(ww.text) : 1)),
          nw = Dw.findLastIndex((ww => ww > 0));
        for (const [Zw, gw] of Fw.entries()) {
          const ww = "word" === gw.kind,
            Fw = Dw[Zw];
          gw.delayMs = fw;
          for (let Dw = 0; Qw && Dw < Fw; Dw++) {
            const {
              intonation: uw
            } = Qw;
            let jw = nw > 0 ? -uw.declineSemitones * (Zw / nw) : 0;
            jw += lw(`${Hw(gw.text)}|${Dw}`) * uw.variationSemitones;
            const Ew = Math.min(1, uw.variationSemitones);
            let Ww = Qw.glideSemitones,
              sw = 1;
            Uw && (jw += uw.exclaimLiftSemitones, sw *= pw), Pw && Zw === nw && (jw += uw.questionRiseSemitones * (Fw > 1 ? .5 + .5 * Dw / (Fw - 1) : 1), Dw === Fw - 1 && (Ww = Math.abs(Ww) + uw.questionRiseSemitones / 2)), ww && qw(gw.text) && (jw += Lw * Ew, sw *= ow), Fw > 1 && 0 === Dw && (jw += tw * Ew, sw *= Kw), mw.push({
              atMs: fw + Dw * hw,
              semitones: jw,
              glideSemitones: Ww,
              durationMs: Dw < Fw - 1 ? Math.min(Qw.durationMs, hw * ew) : Qw.durationMs,
              level: sw
            })
          }
          fw += Fw * hw + (Ew.test(gw.text) ? jw : Ww.test(gw.text) ? uw : 0)
        }
      }
      return {
        pieces: nw.map((ww => "space" === ww.kind ? ww : "icon" === ww.kind ? {
          kind: "icon",
          icon: ww.text,
          delayMs: ww.delayMs
        } : {
          kind: "word",
          text: ww.text,
          delayMs: ww.delayMs
        })),
        blips: mw
      }
    }
    var mw = Uw(1527),
      fw = Uw(1577),
      Bw = Uw(2634);

    function zw(ww) {
      if ("string" === typeof ww) return ww;
      const Pw = fw.i.get().getCurrentLanguageCode();
      return (0, mw.v)(Pw, ww.translationKey, (0, mw.u)(ww.params, Bw.b.shown))
    }

    function Yw(ww) {
      const Pw = void 0 === ww.voice ? null : (0, Fw.m)(ww.voice),
        Uw = Pw && (0, Fw.i)(Pw);
      return {
        plan: Mw(zw(ww.line), Uw),
        synth: Uw
      }
    }

    function Sw(ww) {
      const Pw = [];
      let Uw = [];
      for (const [Dw, uw] of ww.entries()) {
        var Fw;
        "space" === uw.kind && (" " !== uw.text || "icon" !== (null === (Fw = ww[Dw + 1]) || void 0 === Fw ? void 0 : Fw.kind)) ? (Uw.length > 0 && Pw.push(Uw), Pw.push([uw]), Uw = []) : Uw.push(uw)
      }
      return Uw.length > 0 && Pw.push(Uw), Pw
    }
  },
  7755: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => sw,
      d: () => gw
    });
    var Fw = Uw(1759),
      Dw = Uw(25);
    var uw = Uw(472);
    var jw = Uw(797);
    var pw = Uw(4302),
      ow = Uw(7761),
      Lw = Uw(7791),
      Kw = Uw(7651);
    class tw {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        this.id = ww, this.type = Pw, this.parameters = Uw, this.tearDownNotification = Fw, this.onDonePromise = Dw, this.resolveRequest = uw
      }
    }
    const ew = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Qw {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        this.id = ww, this.type = Pw, this.parameters = Uw, this.resolveRequest = Fw, this.onDonePromise = Dw, this.tearDownNotification = uw, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const jw = gw[Pw];
        if (!jw) throw console.error(`No QTE implementation registered for type: ${Pw}`), new Error(`No QTE implementation registered for type: ${Pw}`);
        this.implementation = new jw(Uw, (ww => {
          this.isCompleted = !0, this.resolveRequest(ww)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Dw.l.subscribe("QTEMouseState", (ww => {
          let {
            isDown: Pw
          } = ww;
          this.isCompleted || this.implementation.handleMouseInput(Pw)
        })), this.stopInputActions = (0, Lw.i)((ww => {
          this.isCompleted || !ew.has(ww.action) && !(0, Lw.f)(ww) || this.implementation.handleMouseInput(ww.down)
        })), this.tickSub = Dw.l.subscribe("noaTick", (ww => {
          if (this.isCompleted) return;
          const Pw = ww / 1e3;
          this.implementation.handleTick(Pw)
        })), this.stopShellTicks = (0, ow.s)((() => {
          this.isCompleted || this.implementation.handleTick(pw.u / 1e3)
        }))
      }
      cleanup() {
        var ww, Pw;
        this.mouseSub && (Dw.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ww = this.stopInputActions) || void 0 === ww || ww.call(this), this.stopInputActions = null, null === (Pw = this.stopShellTicks) || void 0 === Pw || Pw.call(this), this.stopShellTicks = null, this.tickSub && (Dw.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const hw = new Fw.d,
      Ew = new Map;
    let Zw = null;
    const gw = {
      progressBar: class {
        constructor(ww, Pw, Uw) {
          var Fw, Dw, uw, jw;
          this.resolveRequest = Pw, this.tearDownNotification = Uw, this.progress = 0, this.rU = void 0, this.IU = void 0, this.XU = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const pw = ww;
          this.rU = null !== (Fw = pw.rU) && void 0 !== Fw ? Fw : .075, this.IU = null !== (Dw = pw.IU) && void 0 !== Dw ? Dw : 1, this.progress = null !== (uw = pw.VU) && void 0 !== uw ? uw : 30, this.XU = null !== (jw = pw.XU) && void 0 !== jw && jw, this.parameters = pw
        }
        handleMouseInput(ww) {
          ww && !this.isCompleted && (this.clickCount++, this.progress += this.IU, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.rU, this.XU && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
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
        constructor(ww, Pw, Uw) {
          var Fw;
          this.resolveRequest = Pw, this.tearDownNotification = Uw, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ww, this.timeWindowMs = null !== (Fw = this.parameters.wF) && void 0 !== Fw ? Fw : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ww) {
          if (!ww || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          const ww = Date.now() - this.startTime,
            Pw = Math.max(0, this.timeWindowMs - ww);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Pw,
              wF: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ww, Pw, Uw) {
          var Fw;
          this.resolveRequest = Pw, this.tearDownNotification = Uw, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Dw = ww;
          this.parameters = {
            ...Dw,
            DF: uw.c.clamp(Dw.DF, .05, 1)
          }, this.progress = null !== (Fw = Dw.VU) && void 0 !== Fw ? Fw : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ww) {
          this.isMouseDown = ww
        }
        handleTick(ww) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ww))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ww = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ww * this.parameters.uF * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ww = uw.c.clamp(1 - .7 * this.parameters.jF, 0, 1.4);
          return Math.floor(60 * ww + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.pF : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = uw.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ww = this.parameters.DF / 2,
            Pw = ww,
            Uw = 1 - ww;
          this.catchZonePosition <= Pw ? (this.catchZonePosition = Pw, this.catchZoneVelocity = 0) : this.catchZonePosition >= Uw && (this.catchZonePosition = Uw, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ww = this.parameters.DF / 2;
          return this.moverPosition >= this.catchZonePosition - ww && this.moverPosition <= this.catchZonePosition + ww
        }
        updateProgress(ww) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.oF * ww : this.progress -= this.parameters.LF * ww, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.XU && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              DF: this.parameters.DF,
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
        constructor(ww, Pw, Uw) {
          var Fw, Dw, jw, pw, ow;
          this.resolveRequest = Pw, this.tearDownNotification = Uw, this.startTime = void 0, this.speed = void 0, this.tF = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Lw = ww;
          this.parameters = {
            ...Lw,
            speed: null !== (Fw = Lw.speed) && void 0 !== Fw ? Fw : .5,
            tF: uw.c.clamp(Lw.tF, .05, 1),
            label: null !== (Dw = Lw.label) && void 0 !== Dw ? Dw : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (jw = Lw.icon) && void 0 !== jw ? jw : null,
            scale: null !== (pw = Lw.scale) && void 0 !== pw ? pw : 1,
            rotation: null !== (ow = Lw.rotation) && void 0 !== ow ? ow : 0
          }, this.speed = this.parameters.speed, this.tF = this.parameters.tF, this.startTime = Date.now()
        }
        handleMouseInput(ww) {
          if (ww) {
            this.updateMarkerPosition();
            const ww = Math.abs(this.markerPosition - .5) <= this.tF / 2;
            this.complete(ww)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ww = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ww <= .5 ? 2 * ww : 2 - 2 * ww
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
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
        constructor(ww, Pw, Uw) {
          this.resolveRequest = Pw, this.tearDownNotification = Uw, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ww, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ww) {
          if (!ww || this.isCompleted) return;
          const Pw = this.getOuterCircleProgress();
          if (Pw <= this.parameters.EF && Pw >= -this.parameters.EF) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.QF) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, jw.C)(this.parameters.ZF) && this.misses > this.parameters.ZF ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.EF && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.hF
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              QF: this.parameters.QF,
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

    function Ww() {
      (0, Kw.f)(pw.z.Qte, Zw ? pw.z.Qte : 0), Zw ? Dw.l.Kt("qteStateUpdated", Zw.getState()) : Dw.l.Kt("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class nw {
      constructor(ww, Pw) {
        this.resultPromise = ww, this.tearDownQTE = Pw
      }
      static create(ww, Pw, Uw) {
        const Fw = Promise.race([ww, Pw]);
        return new nw(Fw, Uw)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class sw {
      static queueQTE(ww, Pw, Uw) {
        let Fw, Dw;
        const uw = new Promise((ww => {
            Fw = ww
          })),
          jw = new Promise((ww => {
            Dw = () => {
              ww("qteTornDown")
            }
          })),
          pw = Promise.race([uw, jw]).then((() => {})),
          ow = new tw(ww, Pw, Uw, Dw, pw, Fw);
        return Ew.set(ww, ow), hw.enqueue(ow), Zw || this.processNextQTE(), nw.create(uw, jw, Dw)
      }
      static async processNextQTE() {
        if (Zw || hw.isEmpty()) return void(hw.isEmpty() && Zw && (Zw = null, Ww()));
        const ww = await hw.dequeue();
        if (!Ew.has(ww.id)) return void await this.processNextQTE();
        Ew.delete(ww.id);
        const Pw = new Qw(ww.id, ww.type, ww.parameters, ww.resolveRequest, ww.onDonePromise, ww.tearDownNotification);
        Zw = Pw, Ww();
        try {
          await Pw.waitUntilDone()
        } catch (Uw) {
          console.error("Error while waiting for QTE to resolve:", Uw.stack)
        }
        Zw === Pw && (Zw.cleanup(), Zw = null, Ww()), await this.processNextQTE()
      }
      static cancelQTE(ww) {
        if (Zw && Zw.id === ww) return Zw.tearDown(), Zw = null, Ww(), void this.processNextQTE();
        const Pw = Ew.get(ww);
        Pw && (Ew.delete(ww), Pw.tearDownNotification())
      }
      static getCurrentState() {
        return Zw ? Zw.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Zw && (Zw.tearDown(), Zw = null), Ew.forEach(((ww, Pw) => {
          this.cancelQTE(Pw)
        })), hw.emptyQueue(), Ew.clear(), Ww()
      }
    }
  },
  7811: (ww, Pw, Uw) => {
    function Fw(ww) {
      return `#${[0,1,2].map((Pw=>Math.round(Math.min(255,Math.max(0,ww[Pw]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Dw(ww) {
      return [parseInt(ww.slice(1, 3), 16), parseInt(ww.slice(3, 5), 16), parseInt(ww.slice(5, 7), 16)]
    }
    Uw.d(Pw, {
      e: () => Dw,
      h: () => Fw
    })
  },
  7845: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      d: () => Fw,
      h: () => uw,
      i: () => ow,
      m: () => jw
    });
    const Fw = ["sine", "triangle", "square", "sawtooth"],
      Dw = 55,
      uw = {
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

    function jw(ww) {
      return "string" !== typeof ww ? ww : Object.hasOwn(uw, ww) ? uw[ww] : null
    }

    function pw(ww, Pw, Uw) {
      return Math.min(Uw, Math.max(Pw, ww))
    }

    function ow(ww) {
      const Pw = pw(ww.durationMs, 10, 500),
        Uw = pw(ww.attackMs, 0, Pw),
        {
          intonation: Dw
        } = ww;
      return {
        waveform: Fw.includes(ww.waveform) ? ww.waveform : "sine",
        pitchHz: pw(ww.pitchHz, 20, 4e3),
        glideSemitones: pw(ww.glideSemitones, -24, 24),
        durationMs: Pw,
        attackMs: Uw,
        releaseMs: pw(ww.releaseMs, 0, Pw - Uw),
        lowpassHz: null === ww.lowpassHz ? null : pw(ww.lowpassHz, 20, 2e4),
        volume: pw(ww.volume, 0, 2),
        intonation: {
          variationSemitones: pw(Dw.variationSemitones, 0, 6),
          declineSemitones: pw(Dw.declineSemitones, 0, 12),
          questionRiseSemitones: pw(Dw.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: pw(Dw.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: pw(ww.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);