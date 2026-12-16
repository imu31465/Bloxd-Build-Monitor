export const id = 124;
export const ids = [124];
export const modules = {
  7900: (II, JI, iI) => {
    iI.d(JI, {
      d: () => LI,
      e: () => XI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(1566),
      gI = iI(7909),
      wI = iI(2640),
      MI = iI(4376),
      uI = iI(7915),
      xI = iI(1453);
    const kI = new WeakMap;
    let eI = 0;

    function PI(II) {
      let JI = kI.get(II);
      return void 0 === JI && (JI = eI++, kI.set(II, JI)), JI
    }

    function DI(II) {
      let {
        piece: JI
      } = II;
      return "space" === JI.kind ? (0, xI.jsx)(xI.Fragment, {
        children: JI.text
      }) : (0, xI.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${JI.delayMs}ms`
        },
        children: (0, xI.jsx)(gI.e, {
          text: "icon" === JI.kind ? `[[${JI.icon}]]` : JI.text
        })
      })
    }

    function LI(II) {
      let {
        display: JI
      } = II;
      const {
        selectedLanguage: iI
      } = (0, EI.D)(), pI = (0, mI.useMemo)((() => (0, uI.c)((0, uI.e)(JI).plan.pieces)), [JI, iI.code]);
      return (0, xI.jsxs)("div", {
        className: rI()("Dialogue", {
          DialogueAnimateIn: !1 !== JI.animateIn
        }),
        children: [JI.speakerName && (0, xI.jsx)(wI.c, {
          text: JI.speakerName,
          className: "DialogueSpeaker"
        }), (0, xI.jsx)("p", {
          className: "DialogueLine",
          children: pI.map(((II, JI) => 1 === II.length && "space" === II[0].kind ? II[0].text : (0, xI.jsx)("span", {
            className: "DialogueGlue",
            children: II.map(((II, JI) => (0, xI.jsx)(DI, {
              piece: II
            }, JI)))
          }, JI)))
        })]
      })
    }
    const XI = (0, mI.memo)((function() {
      const II = (0, MI.m)("dialogue");
      return (0, xI.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: II && (0, xI.jsx)(LI, {
          display: II
        }, PI(II))
      })
    }))
  },
  7909: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI
    });
    var pI = iI(66),
      rI = iI(453),
      mI = iI(2821),
      EI = iI(1453);

    function gI(II) {
      let {
        text: JI
      } = II;
      const iI = [];
      let gI = "";
      return (0, rI.Jc)(JI).forEach(((II, JI) => {
        if ("string" === typeof II || !(0, mI.f)(II.icon)) return void(gI += "string" === typeof II ? II : II.icon);
        const rI = Math.max(0, gI.trimEnd().search(/\S{1,12}$/));
        iI.push((0, EI.jsxs)(pI.Fragment, {
          children: [gI.slice(0, rI), (0, EI.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [gI.slice(rI), (0, EI.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": II.icon,
              children: (0, EI.jsx)(mI.e, {
                itemName: II.icon,
                amount: 0
              })
            })]
          })]
        }, JI)), gI = ""
      })), iI.push(gI), (0, EI.jsx)(EI.Fragment, {
        children: iI
      })
    }
  },
  7822: (II, JI, iI) => {
    iI.d(JI, {
      d: () => HI,
      c: () => XI
    });
    var pI = iI(66),
      rI = iI(2002),
      mI = iI(2640),
      EI = iI(7830),
      gI = iI(1453);
    const wI = (0, pI.memo)((function(II) {
      let {
        initialParameters: JI
      } = II;
      const iI = (0, pI.useRef)(null),
        rI = (0, pI.useRef)(null),
        wI = (0, pI.useRef)(0),
        MI = (0, pI.useRef)(null),
        uI = JI.description,
        xI = JI.Bi,
        {
          scale: kI,
          rotation: eI
        } = null !== JI && void 0 !== JI ? JI : {},
        PI = (0, EI.h)();
      return (0, pI.useEffect)((() => {
        const II = PI.onFrame((() => {
          const II = PI.getState();
          if (!II.isActive || !iI.current || !rI.current) return;
          const JI = II.state;
          if (iI.current.value = JI.progress, JI.clickCount > wI.current) {
            wI.current = JI.clickCount;
            const II = rI.current;
            II.classList.add("pulse"), MI.current = setTimeout((() => {
              II.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(MI.current), II()
        }
      }), [PI]), (0, gI.jsx)(gI.Fragment, {
        children: (0, gI.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== kI && {
              "--scale": kI
            },
            ...null !== eI && {
              "--rotation": `${eI}deg`
            }
          },
          children: [(0, gI.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: iI
          }), (0, gI.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: rI,
            children: (0, gI.jsx)(mI.c, {
              text: [{
                icon: xI
              }]
            })
          }), (0, gI.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, gI.jsx)(mI.c, {
              text: uI
            })
          })]
        })
      })
    }));
    var MI = iI(1427),
      uI = iI.n(MI);
    const xI = 2 * Math.PI * 90,
      kI = (0, pI.memo)((function(II) {
        let {
          initialParameters: JI
        } = II;
        const iI = (0, pI.useRef)(null),
          rI = (0, pI.useRef)(null),
          wI = (0, pI.useRef)(null),
          MI = JI.label,
          kI = JI.icon,
          eI = JI.pp,
          {
            scale: PI,
            rotation: DI,
            rp: LI
          } = null !== JI && void 0 !== JI ? JI : {},
          XI = (0, EI.h)();
        return (0, pI.useEffect)((() => {
          const II = XI.onFrame((() => {
            var II, JI;
            const pI = XI.getState();
            if (!pI.isActive || !rI.current) return;
            const mI = pI.state,
              EI = null !== (II = mI.timeRemaining) && void 0 !== II ? II : 0,
              gI = null !== (JI = mI.Jp) && void 0 !== JI ? JI : 1,
              MI = xI * (1 - EI / gI);
            rI.current.style.strokeDashoffset = `${MI}`, iI.current && (iI.current.style.opacity = EI > 0 ? "1" : "0"), wI.current && eI && (wI.current.textContent = `${(EI/1e3).toFixed(1)}s`)
          }));
          return () => {
            II()
          }
        }), [XI, eI]), (0, gI.jsxs)("div", {
          className: "QTETimedClick",
          ref: iI,
          style: {
            ...null !== PI && {
              "--scale": PI
            },
            ...null !== DI && {
              "--rotation": `${DI}deg`
            }
          },
          children: [(0, gI.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, gI.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, gI.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, gI.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: xI,
                ref: rI
              })]
            }), (0, gI.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, gI.jsx)(mI.c, {
                text: [{
                  icon: kI
                }],
                className: uI()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: LI
                })
              })
            })]
          }), (0, gI.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, gI.jsx)(mI.c, {
              text: MI,
              className: "QTETimedClickLabelText"
            }), eI && (0, gI.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: wI
            })]
          })]
        })
      })),
      eI = (0, pI.memo)((function(II) {
        let {
          initialParameters: JI
        } = II;
        const iI = (0, pI.useRef)(null),
          rI = (0, pI.useRef)(null),
          wI = (0, pI.useRef)(null),
          MI = (0, pI.useRef)(!1),
          uI = JI.description,
          xI = null === JI || void 0 === JI ? void 0 : JI.icon,
          kI = (0, EI.h)();
        return (0, pI.useEffect)((() => {
          const II = kI.onFrame((() => {
            const II = kI.getState();
            if (!II.isActive) return;
            const JI = II.state;
            if (iI.current) {
              const II = 100 * (JI.catchZonePosition - JI.Ep / 2);
              iI.current.style.left = `${II}%`, iI.current.style.width = 100 * JI.Ep + "%", JI.isCatching !== MI.current && (MI.current = JI.isCatching, JI.isCatching ? iI.current.classList.add("catching") : iI.current.classList.remove("catching"))
            }
            rI.current && (rI.current.style.left = 100 * JI.moverPosition + "%"), wI.current && (wI.current.value = JI.progress)
          }));
          return () => {
            II()
          }
        }), [kI]), (0, gI.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, gI.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, gI.jsx)(mI.c, {
              text: uI
            })
          }), (0, gI.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: wI
          }), (0, gI.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, gI.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: iI
            }), (0, gI.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: rI,
              children: (0, gI.jsx)("span", {
                children: xI && (0, gI.jsx)(mI.c, {
                  text: [{
                    icon: xI,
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
    var PI = iI(784);
    const DI = (0, pI.memo)((function(II) {
        let {
          initialParameters: JI
        } = II;
        const iI = (0, pI.useRef)(null),
          rI = JI.label,
          wI = JI.Pp,
          {
            icon: MI,
            scale: uI,
            rotation: xI
          } = null !== JI && void 0 !== JI ? JI : {},
          kI = 100 * (.5 - wI / 2),
          eI = 100 * wI,
          DI = (0, EI.h)();
        return (0, pI.useEffect)((() => {
          const II = DI.onFrame((() => {
            const II = DI.getState();
            if (!II.isActive || !iI.current) return;
            const JI = II.state;
            iI.current.style.left = 100 * JI.markerPosition + "%"
          }));
          return () => {
            II()
          }
        }), [DI]), (0, gI.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, PI.G)(uI) && {
              "--scale": uI
            },
            ...!(0, PI.G)(xI) && {
              "--rotation": `${xI}deg`
            }
          },
          children: [MI && (0, gI.jsx)(mI.c, {
            text: [{
              icon: MI
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, gI.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, gI.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${kI}%`,
                width: `${eI}%`
              }
            }), (0, gI.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: iI
            })]
          }), (0, gI.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, gI.jsx)(mI.c, {
              text: rI
            })
          })]
        })
      })),
      LI = (0, pI.memo)((function(II) {
        let {
          initialParameters: JI
        } = II;
        const iI = (0, pI.useRef)(null),
          [rI, wI] = (0, pI.useState)((() => new Array(JI.Lp).fill("pending"))),
          [MI, uI] = (0, pI.useState)((() => {
            const II = JI.qp;
            return (0, PI.G)(II) || II <= 0 ? [] : new Array(II).fill("pending")
          })),
          xI = JI.label,
          {
            icon: kI
          } = JI,
          eI = (0, pI.useRef)(0),
          DI = (0, pI.useRef)(0),
          LI = (0, pI.useRef)([]),
          XI = (0, EI.h)();
        return (0, pI.useEffect)((() => {
          const II = XI.onFrame((() => {
            const II = XI.getState();
            if (!II.isActive || !iI.current) return;
            const JI = II.state,
              pI = 30 + 60 * JI.outerCircleProgress;
            if (iI.current.setAttribute("r", String(pI)), !0 === JI.lastClickResult && JI.successes > eI.current) {
              iI.current.classList.remove("QTERhythmClickOuterCircle--miss"), iI.current.classList.add("QTERhythmClickOuterCircle--hit");
              const II = setTimeout((() => {
                var II;
                null === (II = iI.current) || void 0 === II || II.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              LI.current.push(II)
            } else if (!1 === JI.lastClickResult && JI.misses > DI.current) {
              iI.current.classList.remove("QTERhythmClickOuterCircle--hit"), iI.current.classList.add("QTERhythmClickOuterCircle--miss");
              const II = setTimeout((() => {
                var II;
                null === (II = iI.current) || void 0 === II || II.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              LI.current.push(II)
            }
            JI.successes === eI.current && JI.misses === DI.current || (eI.current = JI.successes, DI.current = JI.misses, wI((II => {
              const iI = [...II];
              for (let pI = 0; pI < JI.Lp; pI++) iI[pI] = pI < JI.successes ? "success" : "pending";
              return iI
            })), uI((II => {
              if (0 === II.length) return II;
              const iI = [...II];
              for (let pI = 0; pI < iI.length; pI++) iI[pI] = pI < JI.misses ? "miss" : "pending";
              return iI
            })))
          }));
          return () => {
            II();
            for (const II of LI.current) clearTimeout(II);
            LI.current = []
          }
        }), [XI]), (0, gI.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, gI.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: rI.map(((II, JI) => (0, gI.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === II ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, JI)))
          }), (0, gI.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, gI.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, gI.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, gI.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: iI
              })]
            }), kI && (0, gI.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, gI.jsx)(mI.c, {
                text: [{
                  icon: kI
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), MI.length > 0 && (0, gI.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: MI.map(((II, JI) => (0, gI.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === II ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, JI)))
          }), (0, gI.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, gI.jsx)(mI.c, {
              text: xI
            })
          })]
        })
      }));

    function XI(II) {
      let {
        qte: JI
      } = II;
      switch (JI.type) {
        case "progressBar":
          return (0, gI.jsx)(wI, {
            initialParameters: JI.parameters
          });
        case "timedClick":
          return (0, gI.jsx)(kI, {
            initialParameters: JI.parameters
          });
        case "gravityBar":
          return (0, gI.jsx)(eI, {
            initialParameters: JI.parameters
          });
        case "precisionBar":
          return (0, gI.jsx)(DI, {
            initialParameters: JI.parameters
          });
        case "rhythmClick":
          return (0, gI.jsx)(LI, {
            initialParameters: JI.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const HI = (0, pI.memo)((function() {
      const [II, JI] = (0, pI.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, rI.d)("qteStateUpdated", (II => {
        JI(II)
      })), II.isActive && II.type ? (0, gI.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, gI.jsx)(XI, {
          qte: II
        })
      }) : null
    }))
  },
  7830: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      h: () => wI
    });
    var pI = iI(66),
      rI = iI(1689),
      mI = iI(7835);
    const EI = {
        getState: () => mI.d.getCurrentState(),
        onFrame: rI.N
      },
      gI = (0, pI.createContext)(EI);

    function wI() {
      return (0, pI.useContext)(gI)
    }
  },
  7915: (II, JI, iI) => {
    iI.d(JI, {
      c: () => GI,
      e: () => WI
    });
    var pI = iI(7921),
      rI = iI(453);
    const mI = 120,
      EI = 260,
      gI = 1.15,
      wI = 1.2,
      MI = 2,
      uI = 1.08,
      xI = .8,
      kI = .95,
      eI = 8,
      PI = "[\"')\\]\u300d\u300f\uff09]*",
      DI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${PI}$`),
      LI = new RegExp(`[?\uff1f]${PI}$`),
      XI = new RegExp(`[!\uff01]${PI}$`),
      HI = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      qI = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      hI = new RegExp(`[${qI}]`),
      ZI = new RegExp(`[${qI}]|[^${qI}]+`, "g"),
      KI = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function yI(II) {
      let JI = 2166136261;
      for (let iI = 0; iI < II.length; iI++) JI ^= II.charCodeAt(iI), JI = Math.imul(JI, 16777619);
      return (JI >>> 0) / 4294967295 * 2 - 1
    }

    function cI(II) {
      var JI;
      if (hI.test(II)) return 1;
      const iI = II.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        pI = iI.replace(/[^0-9]/g, "");
      if (pI.length > 0 && !/\p{L}/u.test(iI)) return Math.min(pI.length, 4);
      const rI = null !== (JI = iI.match(KI)) && void 0 !== JI ? JI : [];
      if (0 === rI.length) {
        var mI, EI;
        const II = null !== (mI = null === (EI = iI.match(/\p{L}/gu)) || void 0 === EI ? void 0 : EI.length) && void 0 !== mI ? mI : 0;
        return 0 === II ? 0 : Math.min(Math.max(1, Math.round(II / 2.5)), eI)
      }
      const gI = iI.replace(/[^\p{L}]/gu, ""),
        wI = rI.length > 1 && "e" === rI.at(-1) && gI.endsWith("e") && !gI.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(II.replace(/[^\p{L}]/gu, ""));
      return Math.min(rI.length - (wI ? 1 : 0), eI)
    }

    function nI(II) {
      return II.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function CI(II) {
      const JI = II.replace(/[^\p{L}]/gu, "");
      return JI.length >= 2 && JI === JI.toUpperCase() && JI !== JI.toLowerCase()
    }

    function FI(II, JI) {
      var iI;
      const eI = JI && (0, pI.i)(JI),
        PI = null !== (iI = null === eI || void 0 === eI ? void 0 : eI.syllableMs) && void 0 !== iI ? iI : pI.c,
        qI = function(II) {
          const JI = [];
          for (const pI of (0, rI.Jc)(II))
            if ("string" === typeof pI)
              for (const II of pI.split(/(\s+)/)) {
                if ("" === II) continue;
                if (/^\s+$/.test(II)) {
                  JI.push({
                    kind: "space",
                    text: II
                  });
                  continue
                }
                if (!hI.test(II)) {
                  JI.push({
                    kind: "word",
                    text: II,
                    delayMs: 0
                  });
                  continue
                }
                let pI = !0;
                for (const rI of null !== (iI = II.match(ZI)) && void 0 !== iI ? iI : []) {
                  var iI;
                  const II = JI.at(-1);
                  pI || "word" !== (null === II || void 0 === II ? void 0 : II.kind) || hI.test(rI) || /[\p{L}\p{N}]/u.test(rI) ? (pI || JI.push({
                    kind: "space",
                    text: "\u200b"
                  }), JI.push({
                    kind: "word",
                    text: rI,
                    delayMs: 0
                  }), pI = !1) : II.text += rI
                }
              } else JI.push({
                kind: "icon",
                text: pI.icon,
                delayMs: 0
              });
          return JI
        }(II),
        KI = [];
      let FI = [];
      for (const pI of qI) "space" !== pI.kind && (FI.push(pI), DI.test(pI.text) && (KI.push(FI), FI = []));
      KI.push(FI);
      const NI = [];
      let AI = 0;
      for (const pI of KI) {
        var VI, bI;
        const II = null !== (VI = null === (bI = pI.at(-1)) || void 0 === bI ? void 0 : bI.text) && void 0 !== VI ? VI : "",
          JI = LI.test(II),
          iI = XI.test(II),
          rI = pI.map((II => "word" === II.kind ? cI(II.text) : 1)),
          qI = rI.findLastIndex((II => II > 0));
        for (const [LI, XI] of pI.entries()) {
          const II = "word" === XI.kind,
            pI = rI[LI];
          XI.delayMs = AI;
          for (let rI = 0; eI && rI < pI; rI++) {
            const {
              intonation: mI
            } = eI;
            let EI = qI > 0 ? -mI.declineSemitones * (LI / qI) : 0;
            EI += yI(`${nI(XI.text)}|${rI}`) * mI.variationSemitones;
            const DI = Math.min(1, mI.variationSemitones);
            let HI = eI.glideSemitones,
              hI = 1;
            iI && (EI += mI.exclaimLiftSemitones, hI *= gI), JI && LI === qI && (EI += mI.questionRiseSemitones * (pI > 1 ? .5 + .5 * rI / (pI - 1) : 1), rI === pI - 1 && (HI = Math.abs(HI) + mI.questionRiseSemitones / 2)), II && CI(XI.text) && (EI += MI * DI, hI *= wI), pI > 1 && 0 === rI && (EI += xI * DI, hI *= uI), NI.push({
              atMs: AI + rI * PI,
              semitones: EI,
              glideSemitones: HI,
              durationMs: rI < pI - 1 ? Math.min(eI.durationMs, PI * kI) : eI.durationMs,
              level: hI
            })
          }
          AI += pI * PI + (DI.test(XI.text) ? EI : HI.test(XI.text) ? mI : 0)
        }
      }
      return {
        pieces: qI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
          kind: "icon",
          icon: II.text,
          delayMs: II.delayMs
        } : {
          kind: "word",
          text: II.text,
          delayMs: II.delayMs
        })),
        blips: NI
      }
    }
    var NI = iI(1566),
      AI = iI(1612),
      VI = iI(2687);

    function bI(II) {
      if ("string" === typeof II) return II;
      const JI = AI.i.get().getCurrentLanguageCode();
      return (0, NI.s)(JI, II.translationKey, (0, NI.o)(II.params, VI.b.shown))
    }

    function WI(II) {
      const JI = void 0 === II.voice ? null : (0, pI.k)(II.voice),
        iI = JI && (0, pI.i)(JI);
      return {
        plan: FI(bI(II.line), iI),
        synth: iI
      }
    }

    function GI(II) {
      const JI = [];
      let iI = [];
      for (const [rI, mI] of II.entries()) {
        var pI;
        "space" === mI.kind && (" " !== mI.text || "icon" !== (null === (pI = II[rI + 1]) || void 0 === pI ? void 0 : pI.kind)) ? (iI.length > 0 && JI.push(iI), JI.push([mI]), iI = []) : iI.push(mI)
      }
      return iI.length > 0 && JI.push(iI), JI
    }
  },
  7835: (II, JI, iI) => {
    iI.d(JI, {
      d: () => hI,
      h: () => XI
    });
    var pI = iI(1813),
      rI = iI(19);
    var mI = iI(468);
    var EI = iI(784);
    var gI = iI(4343),
      wI = iI(7844),
      MI = iI(7869),
      uI = iI(7724);
    class xI {
      constructor(II, JI, iI, pI, rI, mI) {
        this.id = II, this.type = JI, this.parameters = iI, this.tearDownNotification = pI, this.onDonePromise = rI, this.resolveRequest = mI
      }
    }
    const kI = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class eI {
      constructor(II, JI, iI, pI, rI, mI) {
        this.id = II, this.type = JI, this.parameters = iI, this.resolveRequest = pI, this.onDonePromise = rI, this.tearDownNotification = mI, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const EI = XI[JI];
        if (!EI) throw console.error(`No QTE implementation registered for type: ${JI}`), new Error(`No QTE implementation registered for type: ${JI}`);
        this.implementation = new EI(iI, (II => {
          this.isCompleted = !0, this.resolveRequest(II)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = rI.p.subscribe("QTEMouseState", (II => {
          let {
            isDown: JI
          } = II;
          this.isCompleted || this.implementation.handleMouseInput(JI)
        })), this.stopInputActions = (0, MI.f)((II => {
          this.isCompleted || !kI.has(II.action) && !(0, MI.e)(II) || this.implementation.handleMouseInput(II.down)
        })), this.tickSub = rI.p.subscribe("noaTick", (II => {
          if (this.isCompleted) return;
          const JI = II / 1e3;
          this.implementation.handleTick(JI)
        })), this.stopShellTicks = (0, wI.x)((() => {
          this.isCompleted || this.implementation.handleTick(gI.n / 1e3)
        }))
      }
      cleanup() {
        var II, JI;
        this.mouseSub && (rI.p.unsubscribe(this.mouseSub), this.mouseSub = null), null === (II = this.stopInputActions) || void 0 === II || II.call(this), this.stopInputActions = null, null === (JI = this.stopShellTicks) || void 0 === JI || JI.call(this), this.stopShellTicks = null, this.tickSub && (rI.p.unsubscribe(this.tickSub), this.tickSub = null)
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
    const PI = new pI.e,
      DI = new Map;
    let LI = null;
    const XI = {
      progressBar: class {
        constructor(II, JI, iI) {
          var pI, rI, mI, EI;
          this.resolveRequest = JI, this.tearDownNotification = iI, this.progress = 0, this.Ui = void 0, this.li = void 0, this.zi = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const gI = II;
          this.Ui = null !== (pI = gI.Ui) && void 0 !== pI ? pI : .075, this.li = null !== (rI = gI.li) && void 0 !== rI ? rI : 1, this.progress = null !== (mI = gI.Qi) && void 0 !== mI ? mI : 30, this.zi = null !== (EI = gI.zi) && void 0 !== EI && EI, this.parameters = gI
        }
        handleMouseInput(II) {
          II && !this.isCompleted && (this.clickCount++, this.progress += this.li, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Ui, this.zi && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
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
        constructor(II, JI, iI) {
          var pI;
          this.resolveRequest = JI, this.tearDownNotification = iI, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = II, this.timeWindowMs = null !== (pI = this.parameters.Jp) && void 0 !== pI ? pI : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(II) {
          if (!II || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          const II = Date.now() - this.startTime,
            JI = Math.max(0, this.timeWindowMs - II);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: JI,
              Jp: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(II, JI, iI) {
          var pI;
          this.resolveRequest = JI, this.tearDownNotification = iI, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const rI = II;
          this.parameters = {
            ...rI,
            Ep: mI.d.clamp(rI.Ep, .05, 1)
          }, this.progress = null !== (pI = rI.Qi) && void 0 !== pI ? pI : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(II) {
          this.isMouseDown = II
        }
        handleTick(II) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(II))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const II = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += II * this.parameters.gp * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const II = mI.d.clamp(1 - .7 * this.parameters.wp, 0, 1.4);
          return Math.floor(60 * II + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Mp : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = mI.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const II = this.parameters.Ep / 2,
            JI = II,
            iI = 1 - II;
          this.catchZonePosition <= JI ? (this.catchZonePosition = JI, this.catchZoneVelocity = 0) : this.catchZonePosition >= iI && (this.catchZonePosition = iI, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const II = this.parameters.Ep / 2;
          return this.moverPosition >= this.catchZonePosition - II && this.moverPosition <= this.catchZonePosition + II
        }
        updateProgress(II) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.xp * II : this.progress -= this.parameters.kp * II, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.zi && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Ep: this.parameters.Ep,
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
        constructor(II, JI, iI) {
          var pI, rI, EI, gI, wI;
          this.resolveRequest = JI, this.tearDownNotification = iI, this.startTime = void 0, this.speed = void 0, this.Pp = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const MI = II;
          this.parameters = {
            ...MI,
            speed: null !== (pI = MI.speed) && void 0 !== pI ? pI : .5,
            Pp: mI.d.clamp(MI.Pp, .05, 1),
            label: null !== (rI = MI.label) && void 0 !== rI ? rI : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (EI = MI.icon) && void 0 !== EI ? EI : null,
            scale: null !== (gI = MI.scale) && void 0 !== gI ? gI : 1,
            rotation: null !== (wI = MI.rotation) && void 0 !== wI ? wI : 0
          }, this.speed = this.parameters.speed, this.Pp = this.parameters.Pp, this.startTime = Date.now()
        }
        handleMouseInput(II) {
          if (II) {
            this.updateMarkerPosition();
            const II = Math.abs(this.markerPosition - .5) <= this.Pp / 2;
            this.complete(II)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const II = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = II <= .5 ? 2 * II : 2 - 2 * II
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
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
        constructor(II, JI, iI) {
          this.resolveRequest = JI, this.tearDownNotification = iI, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = II, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(II) {
          if (!II || this.isCompleted) return;
          const JI = this.getOuterCircleProgress();
          if (JI <= this.parameters.Hp && JI >= -this.parameters.Hp) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Lp) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, EI.G)(this.parameters.qp) && this.misses > this.parameters.qp ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Hp && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Xp
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Lp: this.parameters.Lp,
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

    function HI() {
      (0, uI.i)(gI.t.Qte, LI ? gI.t.Qte : 0), LI ? rI.p.Mx("qteStateUpdated", LI.getState()) : rI.p.Mx("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class qI {
      constructor(II, JI) {
        this.resultPromise = II, this.tearDownQTE = JI
      }
      static create(II, JI, iI) {
        const pI = Promise.race([II, JI]);
        return new qI(pI, iI)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class hI {
      static queueQTE(II, JI, iI) {
        let pI, rI;
        const mI = new Promise((II => {
            pI = II
          })),
          EI = new Promise((II => {
            rI = () => {
              II("qteTornDown")
            }
          })),
          gI = Promise.race([mI, EI]).then((() => {})),
          wI = new xI(II, JI, iI, rI, gI, pI);
        return DI.set(II, wI), PI.enqueue(wI), LI || this.processNextQTE(), qI.create(mI, EI, rI)
      }
      static async processNextQTE() {
        if (LI || PI.isEmpty()) return void(PI.isEmpty() && LI && (LI = null, HI()));
        const II = await PI.dequeue();
        if (!DI.has(II.id)) return void await this.processNextQTE();
        DI.delete(II.id);
        const JI = new eI(II.id, II.type, II.parameters, II.resolveRequest, II.onDonePromise, II.tearDownNotification);
        LI = JI, HI();
        try {
          await JI.waitUntilDone()
        } catch (iI) {
          console.error("Error while waiting for QTE to resolve:", iI.stack)
        }
        LI === JI && (LI.cleanup(), LI = null, HI()), await this.processNextQTE()
      }
      static cancelQTE(II) {
        if (LI && LI.id === II) return LI.tearDown(), LI = null, HI(), void this.processNextQTE();
        const JI = DI.get(II);
        JI && (DI.delete(II), JI.tearDownNotification())
      }
      static getCurrentState() {
        return LI ? LI.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        LI && (LI.tearDown(), LI = null), DI.forEach(((II, JI) => {
          this.cancelQTE(JI)
        })), PI.emptyQueue(), DI.clear(), HI()
      }
    }
  },
  7886: (II, JI, iI) => {
    function pI(II) {
      return `#${[0,1,2].map((JI=>Math.round(Math.min(255,Math.max(0,II[JI]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function rI(II) {
      return [parseInt(II.slice(1, 3), 16), parseInt(II.slice(3, 5), 16), parseInt(II.slice(5, 7), 16)]
    }
    iI.d(JI, {
      b: () => rI,
      c: () => pI
    })
  },
  7921: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      e: () => pI,
      g: () => mI,
      i: () => wI,
      k: () => EI
    });
    const pI = ["sine", "triangle", "square", "sawtooth"],
      rI = 55,
      mI = {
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

    function EI(II) {
      return "string" !== typeof II ? II : Object.hasOwn(mI, II) ? mI[II] : null
    }

    function gI(II, JI, iI) {
      return Math.min(iI, Math.max(JI, II))
    }

    function wI(II) {
      const JI = gI(II.durationMs, 10, 500),
        iI = gI(II.attackMs, 0, JI),
        {
          intonation: rI
        } = II;
      return {
        waveform: pI.includes(II.waveform) ? II.waveform : "sine",
        pitchHz: gI(II.pitchHz, 20, 4e3),
        glideSemitones: gI(II.glideSemitones, -24, 24),
        durationMs: JI,
        attackMs: iI,
        releaseMs: gI(II.releaseMs, 0, JI - iI),
        lowpassHz: null === II.lowpassHz ? null : gI(II.lowpassHz, 20, 2e4),
        volume: gI(II.volume, 0, 2),
        intonation: {
          variationSemitones: gI(rI.variationSemitones, 0, 6),
          declineSemitones: gI(rI.declineSemitones, 0, 12),
          questionRiseSemitones: gI(rI.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: gI(rI.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: gI(II.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);