export const id = 117;
export const ids = [117];
export const modules = {
  7283: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => RT,
      f: () => ST
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(1414),
      YT = NT(7285),
      GT = NT(2445),
      oT = NT(4081),
      VT = NT(7290),
      hT = NT(1513);
    const mT = new WeakMap;
    let WT = 0;

    function BT(TT) {
      let wT = mT.get(TT);
      return void 0 === wT && (wT = WT++, mT.set(TT, wT)), wT
    }

    function FT(TT) {
      let {
        piece: wT
      } = TT;
      return "space" === wT.kind ? (0, hT.jsx)(hT.Fragment, {
        children: wT.text
      }) : (0, hT.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${wT.delayMs}ms`
        },
        children: (0, hT.jsx)(YT.c, {
          text: "icon" === wT.kind ? `[[${wT.icon}]]` : wT.text
        })
      })
    }

    function RT(TT) {
      let {
        display: wT
      } = TT;
      const {
        selectedLanguage: NT
      } = (0, xT.G)(), dT = (0, rT.useMemo)((() => (0, VT.c)((0, VT.e)(wT).plan.pieces)), [wT, NT.code]);
      return (0, hT.jsxs)("div", {
        className: yT()("Dialogue", {
          DialogueAnimateIn: !1 !== wT.animateIn
        }),
        children: [wT.speakerName && (0, hT.jsx)(GT.d, {
          text: wT.speakerName,
          className: "DialogueSpeaker"
        }), (0, hT.jsx)("p", {
          className: "DialogueLine",
          children: dT.map(((TT, wT) => 1 === TT.length && "space" === TT[0].kind ? TT[0].text : (0, hT.jsx)("span", {
            className: "DialogueGlue",
            children: TT.map(((TT, wT) => (0, hT.jsx)(FT, {
              piece: TT
            }, wT)))
          }, wT)))
        })]
      })
    }
    const ST = (0, rT.memo)((function() {
      const TT = (0, oT.l)("dialogue");
      return (0, hT.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: TT && (0, hT.jsx)(RT, {
          display: TT
        }, BT(TT))
      })
    }))
  },
  7285: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT
    });
    var dT = NT(78),
      yT = NT(425),
      rT = NT(2628),
      xT = NT(1513);

    function YT(TT) {
      let {
        text: wT
      } = TT;
      const NT = [];
      let YT = "";
      return (0, yT.ec)(wT).forEach(((TT, wT) => {
        if ("string" === typeof TT || !(0, rT.d)(TT.icon)) return void(YT += "string" === typeof TT ? TT : TT.icon);
        const yT = Math.max(0, YT.trimEnd().search(/\S{1,12}$/));
        NT.push((0, xT.jsxs)(dT.Fragment, {
          children: [YT.slice(0, yT), (0, xT.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [YT.slice(yT), (0, xT.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": TT.icon,
              children: (0, xT.jsx)(rT.b, {
                itemName: TT.icon,
                amount: 0
              })
            })]
          })]
        }, wT)), YT = ""
      })), NT.push(YT), (0, xT.jsx)(xT.Fragment, {
        children: NT
      })
    }
  },
  7217: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => AT,
      c: () => ST
    });
    var dT = NT(78),
      yT = NT(1826),
      rT = NT(2445),
      xT = NT(7225),
      YT = NT(1513);
    const GT = (0, dT.memo)((function(TT) {
      let {
        initialParameters: wT
      } = TT;
      const NT = (0, dT.useRef)(null),
        yT = (0, dT.useRef)(null),
        GT = (0, dT.useRef)(0),
        oT = (0, dT.useRef)(null),
        VT = wT.description,
        hT = wT.yr,
        {
          scale: mT,
          rotation: WT
        } = null !== wT && void 0 !== wT ? wT : {},
        BT = (0, xT.g)();
      return (0, dT.useEffect)((() => {
        const TT = BT.onFrame((() => {
          const TT = BT.getState();
          if (!TT.isActive || !NT.current || !yT.current) return;
          const wT = TT.state;
          if (NT.current.value = wT.progress, wT.clickCount > GT.current) {
            GT.current = wT.clickCount;
            const TT = yT.current;
            TT.classList.add("pulse"), oT.current = setTimeout((() => {
              TT.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(oT.current), TT()
        }
      }), [BT]), (0, YT.jsx)(YT.Fragment, {
        children: (0, YT.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== mT && {
              "--scale": mT
            },
            ...null !== WT && {
              "--rotation": `${WT}deg`
            }
          },
          children: [(0, YT.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: NT
          }), (0, YT.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: yT,
            children: (0, YT.jsx)(rT.d, {
              text: [{
                icon: hT
              }]
            })
          }), (0, YT.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, YT.jsx)(rT.d, {
              text: VT
            })
          })]
        })
      })
    }));
    var oT = NT(1318),
      VT = NT.n(oT);
    const hT = 2 * Math.PI * 90,
      mT = (0, dT.memo)((function(TT) {
        let {
          initialParameters: wT
        } = TT;
        const NT = (0, dT.useRef)(null),
          yT = (0, dT.useRef)(null),
          GT = (0, dT.useRef)(null),
          oT = wT.label,
          mT = wT.icon,
          WT = wT.Gr,
          {
            scale: BT,
            rotation: FT,
            Vr: RT
          } = null !== wT && void 0 !== wT ? wT : {},
          ST = (0, xT.g)();
        return (0, dT.useEffect)((() => {
          const TT = ST.onFrame((() => {
            var TT, wT;
            const dT = ST.getState();
            if (!dT.isActive || !yT.current) return;
            const rT = dT.state,
              xT = null !== (TT = rT.timeRemaining) && void 0 !== TT ? TT : 0,
              YT = null !== (wT = rT.Yr) && void 0 !== wT ? wT : 1,
              oT = hT * (1 - xT / YT);
            yT.current.style.strokeDashoffset = `${oT}`, NT.current && (NT.current.style.opacity = xT > 0 ? "1" : "0"), GT.current && WT && (GT.current.textContent = `${(xT/1e3).toFixed(1)}s`)
          }));
          return () => {
            TT()
          }
        }), [ST, WT]), (0, YT.jsxs)("div", {
          className: "QTETimedClick",
          ref: NT,
          style: {
            ...null !== BT && {
              "--scale": BT
            },
            ...null !== FT && {
              "--rotation": `${FT}deg`
            }
          },
          children: [(0, YT.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, YT.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, YT.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, YT.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: hT,
                ref: yT
              })]
            }), (0, YT.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, YT.jsx)(rT.d, {
                text: [{
                  icon: mT
                }],
                className: VT()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: RT
                })
              })
            })]
          }), (0, YT.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, YT.jsx)(rT.d, {
              text: oT,
              className: "QTETimedClickLabelText"
            }), WT && (0, YT.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: GT
            })]
          })]
        })
      })),
      WT = (0, dT.memo)((function(TT) {
        let {
          initialParameters: wT
        } = TT;
        const NT = (0, dT.useRef)(null),
          yT = (0, dT.useRef)(null),
          GT = (0, dT.useRef)(null),
          oT = (0, dT.useRef)(!1),
          VT = wT.description,
          hT = null === wT || void 0 === wT ? void 0 : wT.icon,
          mT = (0, xT.g)();
        return (0, dT.useEffect)((() => {
          const TT = mT.onFrame((() => {
            const TT = mT.getState();
            if (!TT.isActive) return;
            const wT = TT.state;
            if (NT.current) {
              const TT = 100 * (wT.catchZonePosition - wT.mr / 2);
              NT.current.style.left = `${TT}%`, NT.current.style.width = 100 * wT.mr + "%", wT.isCatching !== oT.current && (oT.current = wT.isCatching, wT.isCatching ? NT.current.classList.add("catching") : NT.current.classList.remove("catching"))
            }
            yT.current && (yT.current.style.left = 100 * wT.moverPosition + "%"), GT.current && (GT.current.value = wT.progress)
          }));
          return () => {
            TT()
          }
        }), [mT]), (0, YT.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, YT.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, YT.jsx)(rT.d, {
              text: VT
            })
          }), (0, YT.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: GT
          }), (0, YT.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, YT.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: NT
            }), (0, YT.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: yT,
              children: (0, YT.jsx)("span", {
                children: hT && (0, YT.jsx)(rT.d, {
                  text: [{
                    icon: hT,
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
    var BT = NT(727);
    const FT = (0, dT.memo)((function(TT) {
        let {
          initialParameters: wT
        } = TT;
        const NT = (0, dT.useRef)(null),
          yT = wT.label,
          GT = wT.Dr,
          {
            icon: oT,
            scale: VT,
            rotation: hT
          } = null !== wT && void 0 !== wT ? wT : {},
          mT = 100 * (.5 - GT / 2),
          WT = 100 * GT,
          FT = (0, xT.g)();
        return (0, dT.useEffect)((() => {
          const TT = FT.onFrame((() => {
            const TT = FT.getState();
            if (!TT.isActive || !NT.current) return;
            const wT = TT.state;
            NT.current.style.left = 100 * wT.markerPosition + "%"
          }));
          return () => {
            TT()
          }
        }), [FT]), (0, YT.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, BT.s)(VT) && {
              "--scale": VT
            },
            ...!(0, BT.s)(hT) && {
              "--rotation": `${hT}deg`
            }
          },
          children: [oT && (0, YT.jsx)(rT.d, {
            text: [{
              icon: oT
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, YT.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, YT.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${mT}%`,
                width: `${WT}%`
              }
            }), (0, YT.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: NT
            })]
          }), (0, YT.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, YT.jsx)(rT.d, {
              text: yT
            })
          })]
        })
      })),
      RT = (0, dT.memo)((function(TT) {
        let {
          initialParameters: wT
        } = TT;
        const NT = (0, dT.useRef)(null),
          [yT, GT] = (0, dT.useState)((() => new Array(wT.ur).fill("pending"))),
          [oT, VT] = (0, dT.useState)((() => {
            const TT = wT.Ur;
            return (0, BT.s)(TT) || TT <= 0 ? [] : new Array(TT).fill("pending")
          })),
          hT = wT.label,
          {
            icon: mT
          } = wT,
          WT = (0, dT.useRef)(0),
          FT = (0, dT.useRef)(0),
          RT = (0, dT.useRef)([]),
          ST = (0, xT.g)();
        return (0, dT.useEffect)((() => {
          const TT = ST.onFrame((() => {
            const TT = ST.getState();
            if (!TT.isActive || !NT.current) return;
            const wT = TT.state,
              dT = 30 + 60 * wT.outerCircleProgress;
            if (NT.current.setAttribute("r", String(dT)), !0 === wT.lastClickResult && wT.successes > WT.current) {
              NT.current.classList.remove("QTERhythmClickOuterCircle--miss"), NT.current.classList.add("QTERhythmClickOuterCircle--hit");
              const TT = setTimeout((() => {
                var TT;
                null === (TT = NT.current) || void 0 === TT || TT.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              RT.current.push(TT)
            } else if (!1 === wT.lastClickResult && wT.misses > FT.current) {
              NT.current.classList.remove("QTERhythmClickOuterCircle--hit"), NT.current.classList.add("QTERhythmClickOuterCircle--miss");
              const TT = setTimeout((() => {
                var TT;
                null === (TT = NT.current) || void 0 === TT || TT.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              RT.current.push(TT)
            }
            wT.successes === WT.current && wT.misses === FT.current || (WT.current = wT.successes, FT.current = wT.misses, GT((TT => {
              const NT = [...TT];
              for (let dT = 0; dT < wT.ur; dT++) NT[dT] = dT < wT.successes ? "success" : "pending";
              return NT
            })), VT((TT => {
              if (0 === TT.length) return TT;
              const NT = [...TT];
              for (let dT = 0; dT < NT.length; dT++) NT[dT] = dT < wT.misses ? "miss" : "pending";
              return NT
            })))
          }));
          return () => {
            TT();
            for (const TT of RT.current) clearTimeout(TT);
            RT.current = []
          }
        }), [ST]), (0, YT.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, YT.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: yT.map(((TT, wT) => (0, YT.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === TT ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, wT)))
          }), (0, YT.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, YT.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, YT.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, YT.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: NT
              })]
            }), mT && (0, YT.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, YT.jsx)(rT.d, {
                text: [{
                  icon: mT
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), oT.length > 0 && (0, YT.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: oT.map(((TT, wT) => (0, YT.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === TT ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, wT)))
          }), (0, YT.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, YT.jsx)(rT.d, {
              text: hT
            })
          })]
        })
      }));

    function ST(TT) {
      let {
        qte: wT
      } = TT;
      switch (wT.type) {
        case "progressBar":
          return (0, YT.jsx)(GT, {
            initialParameters: wT.parameters
          });
        case "timedClick":
          return (0, YT.jsx)(mT, {
            initialParameters: wT.parameters
          });
        case "gravityBar":
          return (0, YT.jsx)(WT, {
            initialParameters: wT.parameters
          });
        case "precisionBar":
          return (0, YT.jsx)(FT, {
            initialParameters: wT.parameters
          });
        case "rhythmClick":
          return (0, YT.jsx)(RT, {
            initialParameters: wT.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const AT = (0, dT.memo)((function() {
      const [TT, wT] = (0, dT.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, yT.i)("qteStateUpdated", (TT => {
        wT(TT)
      })), TT.isActive && TT.type ? (0, YT.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, YT.jsx)(ST, {
          qte: TT
        })
      }) : null
    }))
  },
  7225: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      g: () => GT
    });
    var dT = NT(78),
      yT = NT(1553),
      rT = NT(7230);
    const xT = {
        getState: () => rT.d.getCurrentState(),
        onFrame: yT.Q
      },
      YT = (0, dT.createContext)(xT);

    function GT() {
      return (0, dT.useContext)(YT)
    }
  },
  7290: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => cT,
      e: () => iT
    });
    var dT = NT(7299),
      yT = NT(425);
    const rT = 120,
      xT = 260,
      YT = 1.15,
      GT = 1.2,
      oT = 2,
      VT = 1.08,
      hT = .8,
      mT = .95,
      WT = 8,
      BT = "[\"')\\]\u300d\u300f\uff09]*",
      FT = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${BT}$`),
      RT = new RegExp(`[?\uff1f]${BT}$`),
      ST = new RegExp(`[!\uff01]${BT}$`),
      AT = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      DT = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      MT = new RegExp(`[${DT}]`),
      uT = new RegExp(`[${DT}]|[^${DT}]+`, "g"),
      fT = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function kT(TT) {
      let wT = 2166136261;
      for (let NT = 0; NT < TT.length; NT++) wT ^= TT.charCodeAt(NT), wT = Math.imul(wT, 16777619);
      return (wT >>> 0) / 4294967295 * 2 - 1
    }

    function XT(TT) {
      var wT;
      if (MT.test(TT)) return 1;
      const NT = TT.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        dT = NT.replace(/[^0-9]/g, "");
      if (dT.length > 0 && !/\p{L}/u.test(NT)) return Math.min(dT.length, 4);
      const yT = null !== (wT = NT.match(fT)) && void 0 !== wT ? wT : [];
      if (0 === yT.length) {
        var rT, xT;
        const TT = null !== (rT = null === (xT = NT.match(/\p{L}/gu)) || void 0 === xT ? void 0 : xT.length) && void 0 !== rT ? rT : 0;
        return 0 === TT ? 0 : Math.min(Math.max(1, Math.round(TT / 2.5)), WT)
      }
      const YT = NT.replace(/[^\p{L}]/gu, ""),
        GT = yT.length > 1 && "e" === yT.at(-1) && YT.endsWith("e") && !YT.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(TT.replace(/[^\p{L}]/gu, ""));
      return Math.min(yT.length - (GT ? 1 : 0), WT)
    }

    function UT(TT) {
      return TT.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function lT(TT) {
      const wT = TT.replace(/[^\p{L}]/gu, "");
      return wT.length >= 2 && wT === wT.toUpperCase() && wT !== wT.toLowerCase()
    }

    function bT(TT, wT) {
      var NT;
      const WT = wT && (0, dT.j)(wT),
        BT = null !== (NT = null === WT || void 0 === WT ? void 0 : WT.syllableMs) && void 0 !== NT ? NT : dT.b,
        DT = function(TT) {
          const wT = [];
          for (const dT of (0, yT.ec)(TT))
            if ("string" === typeof dT)
              for (const TT of dT.split(/(\s+)/)) {
                if ("" === TT) continue;
                if (/^\s+$/.test(TT)) {
                  wT.push({
                    kind: "space",
                    text: TT
                  });
                  continue
                }
                if (!MT.test(TT)) {
                  wT.push({
                    kind: "word",
                    text: TT,
                    delayMs: 0
                  });
                  continue
                }
                let dT = !0;
                for (const yT of null !== (NT = TT.match(uT)) && void 0 !== NT ? NT : []) {
                  var NT;
                  const TT = wT.at(-1);
                  dT || "word" !== (null === TT || void 0 === TT ? void 0 : TT.kind) || MT.test(yT) || /[\p{L}\p{N}]/u.test(yT) ? (dT || wT.push({
                    kind: "space",
                    text: "\u200b"
                  }), wT.push({
                    kind: "word",
                    text: yT,
                    delayMs: 0
                  }), dT = !1) : TT.text += yT
                }
              } else wT.push({
                kind: "icon",
                text: dT.icon,
                delayMs: 0
              });
          return wT
        }(TT),
        fT = [];
      let bT = [];
      for (const dT of DT) "space" !== dT.kind && (bT.push(dT), FT.test(dT.text) && (fT.push(bT), bT = []));
      fT.push(bT);
      const gT = [];
      let eT = 0;
      for (const dT of fT) {
        var LT, ET;
        const TT = null !== (LT = null === (ET = dT.at(-1)) || void 0 === ET ? void 0 : ET.text) && void 0 !== LT ? LT : "",
          wT = RT.test(TT),
          NT = ST.test(TT),
          yT = dT.map((TT => "word" === TT.kind ? XT(TT.text) : 1)),
          DT = yT.findLastIndex((TT => TT > 0));
        for (const [RT, ST] of dT.entries()) {
          const TT = "word" === ST.kind,
            dT = yT[RT];
          ST.delayMs = eT;
          for (let yT = 0; WT && yT < dT; yT++) {
            const {
              intonation: rT
            } = WT;
            let xT = DT > 0 ? -rT.declineSemitones * (RT / DT) : 0;
            xT += kT(`${UT(ST.text)}|${yT}`) * rT.variationSemitones;
            const FT = Math.min(1, rT.variationSemitones);
            let AT = WT.glideSemitones,
              MT = 1;
            NT && (xT += rT.exclaimLiftSemitones, MT *= YT), wT && RT === DT && (xT += rT.questionRiseSemitones * (dT > 1 ? .5 + .5 * yT / (dT - 1) : 1), yT === dT - 1 && (AT = Math.abs(AT) + rT.questionRiseSemitones / 2)), TT && lT(ST.text) && (xT += oT * FT, MT *= GT), dT > 1 && 0 === yT && (xT += hT * FT, MT *= VT), gT.push({
              atMs: eT + yT * BT,
              semitones: xT,
              glideSemitones: AT,
              durationMs: yT < dT - 1 ? Math.min(WT.durationMs, BT * mT) : WT.durationMs,
              level: MT
            })
          }
          eT += dT * BT + (FT.test(ST.text) ? xT : AT.test(ST.text) ? rT : 0)
        }
      }
      return {
        pieces: DT.map((TT => "space" === TT.kind ? TT : "icon" === TT.kind ? {
          kind: "icon",
          icon: TT.text,
          delayMs: TT.delayMs
        } : {
          kind: "word",
          text: TT.text,
          delayMs: TT.delayMs
        })),
        blips: gT
      }
    }
    var gT = NT(1414),
      eT = NT(1475),
      LT = NT(2499);

    function ET(TT) {
      if ("string" === typeof TT) return TT;
      const wT = eT.f.get().getCurrentLanguageCode();
      return (0, gT.u)(wT, TT.translationKey, (0, gT.s)(TT.params, LT.c.shown))
    }

    function iT(TT) {
      const wT = void 0 === TT.voice ? null : (0, dT.n)(TT.voice),
        NT = wT && (0, dT.j)(wT);
      return {
        plan: bT(ET(TT.line), NT),
        synth: NT
      }
    }

    function cT(TT) {
      const wT = [];
      let NT = [];
      for (const [yT, rT] of TT.entries()) {
        var dT;
        "space" === rT.kind && (" " !== rT.text || "icon" !== (null === (dT = TT[yT + 1]) || void 0 === dT ? void 0 : dT.kind)) ? (NT.length > 0 && wT.push(NT), wT.push([rT]), NT = []) : NT.push(rT)
      }
      return NT.length > 0 && wT.push(NT), wT
    }
  },
  7230: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => MT,
      e: () => ST
    });
    var dT = NT(1687),
      yT = NT(32);
    var rT = NT(433);
    var xT = NT(727);
    var YT = NT(4046),
      GT = NT(7235),
      oT = NT(7255),
      VT = NT(7264);
    class hT {
      constructor(TT, wT, NT, dT, yT, rT) {
        this.id = TT, this.type = wT, this.parameters = NT, this.tearDownNotification = dT, this.onDonePromise = yT, this.resolveRequest = rT
      }
    }
    const mT = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class WT {
      constructor(TT, wT, NT, dT, yT, rT) {
        this.id = TT, this.type = wT, this.parameters = NT, this.resolveRequest = dT, this.onDonePromise = yT, this.tearDownNotification = rT, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const xT = ST[wT];
        if (!xT) throw console.error(`No QTE implementation registered for type: ${wT}`), new Error(`No QTE implementation registered for type: ${wT}`);
        this.implementation = new xT(NT, (TT => {
          this.isCompleted = !0, this.resolveRequest(TT)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = yT.h.subscribe("QTEMouseState", (TT => {
          let {
            isDown: wT
          } = TT;
          this.isCompleted || this.implementation.handleMouseInput(wT)
        })), this.stopInputActions = (0, oT.g)((TT => {
          this.isCompleted || !mT.has(TT.action) && !(0, oT.f)(TT) || this.implementation.handleMouseInput(TT.down)
        })), this.tickSub = yT.h.subscribe("noaTick", (TT => {
          if (this.isCompleted) return;
          const wT = TT / 1e3;
          this.implementation.handleTick(wT)
        })), this.stopShellTicks = (0, GT.v)((() => {
          this.isCompleted || this.implementation.handleTick(YT.q / 1e3)
        }))
      }
      cleanup() {
        var TT, wT;
        this.mouseSub && (yT.h.unsubscribe(this.mouseSub), this.mouseSub = null), null === (TT = this.stopInputActions) || void 0 === TT || TT.call(this), this.stopInputActions = null, null === (wT = this.stopShellTicks) || void 0 === wT || wT.call(this), this.stopShellTicks = null, this.tickSub && (yT.h.unsubscribe(this.tickSub), this.tickSub = null)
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
    const BT = new dT.d,
      FT = new Map;
    let RT = null;
    const ST = {
      progressBar: class {
        constructor(TT, wT, NT) {
          var dT, yT, rT, xT;
          this.resolveRequest = wT, this.tearDownNotification = NT, this.progress = 0, this.wr = void 0, this.Nr = void 0, this.dr = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const YT = TT;
          this.wr = null !== (dT = YT.wr) && void 0 !== dT ? dT : .075, this.Nr = null !== (yT = YT.Nr) && void 0 !== yT ? yT : 1, this.progress = null !== (rT = YT.Tr) && void 0 !== rT ? rT : 30, this.dr = null !== (xT = YT.dr) && void 0 !== xT && xT, this.parameters = YT
        }
        handleMouseInput(TT) {
          TT && !this.isCompleted && (this.clickCount++, this.progress += this.Nr, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.wr, this.dr && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(TT) {
          this.isCompleted = !0, this.resolveRequest(TT)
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
        constructor(TT, wT, NT) {
          var dT;
          this.resolveRequest = wT, this.tearDownNotification = NT, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = TT, this.timeWindowMs = null !== (dT = this.parameters.Yr) && void 0 !== dT ? dT : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(TT) {
          if (!TT || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(TT) {
          this.isCompleted = !0, this.resolveRequest(TT)
        }
        getState() {
          const TT = Date.now() - this.startTime,
            wT = Math.max(0, this.timeWindowMs - TT);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: wT,
              Yr: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(TT, wT, NT) {
          var dT;
          this.resolveRequest = wT, this.tearDownNotification = NT, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const yT = TT;
          this.parameters = {
            ...yT,
            mr: rT.d.clamp(yT.mr, .05, 1)
          }, this.progress = null !== (dT = yT.Tr) && void 0 !== dT ? dT : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(TT) {
          this.isMouseDown = TT
        }
        handleTick(TT) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(TT))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const TT = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += TT * this.parameters.Wr * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const TT = rT.d.clamp(1 - .7 * this.parameters.Br, 0, 1.4);
          return Math.floor(60 * TT + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Fr : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = rT.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const TT = this.parameters.mr / 2,
            wT = TT,
            NT = 1 - TT;
          this.catchZonePosition <= wT ? (this.catchZonePosition = wT, this.catchZoneVelocity = 0) : this.catchZonePosition >= NT && (this.catchZonePosition = NT, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const TT = this.parameters.mr / 2;
          return this.moverPosition >= this.catchZonePosition - TT && this.moverPosition <= this.catchZonePosition + TT
        }
        updateProgress(TT) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Rr * TT : this.progress -= this.parameters.Sr * TT, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.dr && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(TT) {
          this.isCompleted = !0, this.resolveRequest(TT)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              mr: this.parameters.mr,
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
        constructor(TT, wT, NT) {
          var dT, yT, xT, YT, GT;
          this.resolveRequest = wT, this.tearDownNotification = NT, this.startTime = void 0, this.speed = void 0, this.Dr = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const oT = TT;
          this.parameters = {
            ...oT,
            speed: null !== (dT = oT.speed) && void 0 !== dT ? dT : .5,
            Dr: rT.d.clamp(oT.Dr, .05, 1),
            label: null !== (yT = oT.label) && void 0 !== yT ? yT : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (xT = oT.icon) && void 0 !== xT ? xT : null,
            scale: null !== (YT = oT.scale) && void 0 !== YT ? YT : 1,
            rotation: null !== (GT = oT.rotation) && void 0 !== GT ? GT : 0
          }, this.speed = this.parameters.speed, this.Dr = this.parameters.Dr, this.startTime = Date.now()
        }
        handleMouseInput(TT) {
          if (TT) {
            this.updateMarkerPosition();
            const TT = Math.abs(this.markerPosition - .5) <= this.Dr / 2;
            this.complete(TT)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const TT = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = TT <= .5 ? 2 * TT : 2 - 2 * TT
        }
        complete(TT) {
          this.isCompleted = !0, this.resolveRequest(TT)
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
        constructor(TT, wT, NT) {
          this.resolveRequest = wT, this.tearDownNotification = NT, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = TT, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(TT) {
          if (!TT || this.isCompleted) return;
          const wT = this.getOuterCircleProgress();
          if (wT <= this.parameters.Xr && wT >= -this.parameters.Xr) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.ur) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, xT.s)(this.parameters.Ur) && this.misses > this.parameters.Ur ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Xr && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.kr
        }
        complete(TT) {
          this.isCompleted = !0, this.resolveRequest(TT)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              ur: this.parameters.ur,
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

    function AT() {
      (0, VT.i)(YT.t.Qte, RT ? YT.t.Qte : 0), RT ? yT.h.Xh("qteStateUpdated", RT.getState()) : yT.h.Xh("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class DT {
      constructor(TT, wT) {
        this.resultPromise = TT, this.tearDownQTE = wT
      }
      static create(TT, wT, NT) {
        const dT = Promise.race([TT, wT]);
        return new DT(dT, NT)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class MT {
      static queueQTE(TT, wT, NT) {
        let dT, yT;
        const rT = new Promise((TT => {
            dT = TT
          })),
          xT = new Promise((TT => {
            yT = () => {
              TT("qteTornDown")
            }
          })),
          YT = Promise.race([rT, xT]).then((() => {})),
          GT = new hT(TT, wT, NT, yT, YT, dT);
        return FT.set(TT, GT), BT.enqueue(GT), RT || this.processNextQTE(), DT.create(rT, xT, yT)
      }
      static async processNextQTE() {
        if (RT || BT.isEmpty()) return void(BT.isEmpty() && RT && (RT = null, AT()));
        const TT = await BT.dequeue();
        if (!FT.has(TT.id)) return void await this.processNextQTE();
        FT.delete(TT.id);
        const wT = new WT(TT.id, TT.type, TT.parameters, TT.resolveRequest, TT.onDonePromise, TT.tearDownNotification);
        RT = wT, AT();
        try {
          await wT.waitUntilDone()
        } catch (NT) {
          console.error("Error while waiting for QTE to resolve:", NT.stack)
        }
        RT === wT && (RT.cleanup(), RT = null, AT()), await this.processNextQTE()
      }
      static cancelQTE(TT) {
        if (RT && RT.id === TT) return RT.tearDown(), RT = null, AT(), void this.processNextQTE();
        const wT = FT.get(TT);
        wT && (FT.delete(TT), wT.tearDownNotification())
      }
      static getCurrentState() {
        return RT ? RT.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        RT && (RT.tearDown(), RT = null), FT.forEach(((TT, wT) => {
          this.cancelQTE(wT)
        })), BT.emptyQueue(), FT.clear(), AT()
      }
    }
  },
  7272: (TT, wT, NT) => {
    function dT(TT) {
      return `#${[0,1,2].map((wT=>Math.round(Math.min(255,Math.max(0,TT[wT]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function yT(TT) {
      return [parseInt(TT.slice(1, 3), 16), parseInt(TT.slice(3, 5), 16), parseInt(TT.slice(5, 7), 16)]
    }
    NT.d(wT, {
      b: () => yT,
      c: () => dT
    })
  },
  7299: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      f: () => dT,
      i: () => rT,
      j: () => GT,
      n: () => xT
    });
    const dT = ["sine", "triangle", "square", "sawtooth"],
      yT = 55,
      rT = {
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

    function xT(TT) {
      return "string" !== typeof TT ? TT : Object.hasOwn(rT, TT) ? rT[TT] : null
    }

    function YT(TT, wT, NT) {
      return Math.min(NT, Math.max(wT, TT))
    }

    function GT(TT) {
      const wT = YT(TT.durationMs, 10, 500),
        NT = YT(TT.attackMs, 0, wT),
        {
          intonation: yT
        } = TT;
      return {
        waveform: dT.includes(TT.waveform) ? TT.waveform : "sine",
        pitchHz: YT(TT.pitchHz, 20, 4e3),
        glideSemitones: YT(TT.glideSemitones, -24, 24),
        durationMs: wT,
        attackMs: NT,
        releaseMs: YT(TT.releaseMs, 0, wT - NT),
        lowpassHz: null === TT.lowpassHz ? null : YT(TT.lowpassHz, 20, 2e4),
        volume: YT(TT.volume, 0, 2),
        intonation: {
          variationSemitones: YT(yT.variationSemitones, 0, 6),
          declineSemitones: YT(yT.declineSemitones, 0, 12),
          questionRiseSemitones: YT(yT.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: YT(yT.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: YT(TT.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);