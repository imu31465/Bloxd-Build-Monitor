export const id = 124;
export const ids = [124];
export const modules = {
  7774: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => xO,
      g: () => XO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(1489),
      uO = MO(7778),
      kO = MO(2558),
      aO = MO(4238),
      QO = MO(7782),
      LO = MO(1386);
    const gO = new WeakMap;
    let zO = 0;

    function EO(OO) {
      let DO = gO.get(OO);
      return void 0 === DO && (DO = zO++, gO.set(OO, DO)), DO
    }

    function PO(OO) {
      let {
        piece: DO
      } = OO;
      return "space" === DO.kind ? (0, LO.jsx)(LO.Fragment, {
        children: DO.text
      }) : (0, LO.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${DO.delayMs}ms`
        },
        children: (0, LO.jsx)(uO.e, {
          text: "icon" === DO.kind ? `[[${DO.icon}]]` : DO.text
        })
      })
    }

    function xO(OO) {
      let {
        display: DO
      } = OO;
      const {
        selectedLanguage: MO
      } = (0, IO.E)(), TO = (0, HO.useMemo)((() => (0, QO.b)((0, QO.f)(DO).plan.pieces)), [DO, MO.code]);
      return (0, LO.jsxs)("div", {
        className: SO()("Dialogue", {
          DialogueAnimateIn: !1 !== DO.animateIn
        }),
        children: [DO.speakerName && (0, LO.jsx)(kO.d, {
          text: DO.speakerName,
          className: "DialogueSpeaker"
        }), (0, LO.jsx)("p", {
          className: "DialogueLine",
          children: TO.map(((OO, DO) => 1 === OO.length && "space" === OO[0].kind ? OO[0].text : (0, LO.jsx)("span", {
            className: "DialogueGlue",
            children: OO.map(((OO, DO) => (0, LO.jsx)(PO, {
              piece: OO
            }, DO)))
          }, DO)))
        })]
      })
    }
    const XO = (0, HO.memo)((function() {
      const OO = (0, aO.i)("dialogue");
      return (0, LO.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: OO && (0, LO.jsx)(xO, {
          display: OO
        }, EO(OO))
      })
    }))
  },
  7778: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO
    });
    var TO = MO(63),
      SO = MO(383),
      HO = MO(2743),
      IO = MO(1386);

    function uO(OO) {
      let {
        text: DO
      } = OO;
      const MO = [];
      let uO = "";
      return (0, SO.zc)(DO).forEach(((OO, DO) => {
        if ("string" === typeof OO || !(0, HO.i)(OO.icon)) return void(uO += "string" === typeof OO ? OO : OO.icon);
        const SO = Math.max(0, uO.trimEnd().search(/\S{1,12}$/));
        MO.push((0, IO.jsxs)(TO.Fragment, {
          children: [uO.slice(0, SO), (0, IO.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [uO.slice(SO), (0, IO.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": OO.icon,
              children: (0, IO.jsx)(HO.e, {
                itemName: OO.icon,
                amount: 0
              })
            })]
          })]
        }, DO)), uO = ""
      })), MO.push(uO), (0, IO.jsx)(IO.Fragment, {
        children: MO
      })
    }
  },
  7705: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => pO,
      d: () => XO
    });
    var TO = MO(63),
      SO = MO(1926),
      HO = MO(2558),
      IO = MO(7714),
      uO = MO(1386);
    const kO = (0, TO.memo)((function(OO) {
      let {
        initialParameters: DO
      } = OO;
      const MO = (0, TO.useRef)(null),
        SO = (0, TO.useRef)(null),
        kO = (0, TO.useRef)(0),
        aO = (0, TO.useRef)(null),
        QO = DO.description,
        LO = DO.kM,
        {
          scale: gO,
          rotation: zO
        } = null !== DO && void 0 !== DO ? DO : {},
        EO = (0, IO.h)();
      return (0, TO.useEffect)((() => {
        const OO = EO.onFrame((() => {
          const OO = EO.getState();
          if (!OO.isActive || !MO.current || !SO.current) return;
          const DO = OO.state;
          if (MO.current.value = DO.progress, DO.clickCount > kO.current) {
            kO.current = DO.clickCount;
            const OO = SO.current;
            OO.classList.add("pulse"), aO.current = setTimeout((() => {
              OO.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(aO.current), OO()
        }
      }), [EO]), (0, uO.jsx)(uO.Fragment, {
        children: (0, uO.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== gO && {
              "--scale": gO
            },
            ...null !== zO && {
              "--rotation": `${zO}deg`
            }
          },
          children: [(0, uO.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: MO
          }), (0, uO.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: SO,
            children: (0, uO.jsx)(HO.d, {
              text: [{
                icon: LO
              }]
            })
          }), (0, uO.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, uO.jsx)(HO.d, {
              text: QO
            })
          })]
        })
      })
    }));
    var aO = MO(1348),
      QO = MO.n(aO);
    const LO = 2 * Math.PI * 90,
      gO = (0, TO.memo)((function(OO) {
        let {
          initialParameters: DO
        } = OO;
        const MO = (0, TO.useRef)(null),
          SO = (0, TO.useRef)(null),
          kO = (0, TO.useRef)(null),
          aO = DO.label,
          gO = DO.icon,
          zO = DO.LM,
          {
            scale: EO,
            rotation: PO,
            gM: xO
          } = null !== DO && void 0 !== DO ? DO : {},
          XO = (0, IO.h)();
        return (0, TO.useEffect)((() => {
          const OO = XO.onFrame((() => {
            var OO, DO;
            const TO = XO.getState();
            if (!TO.isActive || !SO.current) return;
            const HO = TO.state,
              IO = null !== (OO = HO.timeRemaining) && void 0 !== OO ? OO : 0,
              uO = null !== (DO = HO.QM) && void 0 !== DO ? DO : 1,
              aO = LO * (1 - IO / uO);
            SO.current.style.strokeDashoffset = `${aO}`, MO.current && (MO.current.style.opacity = IO > 0 ? "1" : "0"), kO.current && zO && (kO.current.textContent = `${(IO/1e3).toFixed(1)}s`)
          }));
          return () => {
            OO()
          }
        }), [XO, zO]), (0, uO.jsxs)("div", {
          className: "QTETimedClick",
          ref: MO,
          style: {
            ...null !== EO && {
              "--scale": EO
            },
            ...null !== PO && {
              "--rotation": `${PO}deg`
            }
          },
          children: [(0, uO.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, uO.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, uO.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, uO.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: LO,
                ref: SO
              })]
            }), (0, uO.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, uO.jsx)(HO.d, {
                text: [{
                  icon: gO
                }],
                className: QO()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: xO
                })
              })
            })]
          }), (0, uO.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, uO.jsx)(HO.d, {
              text: aO,
              className: "QTETimedClickLabelText"
            }), zO && (0, uO.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: kO
            })]
          })]
        })
      })),
      zO = (0, TO.memo)((function(OO) {
        let {
          initialParameters: DO
        } = OO;
        const MO = (0, TO.useRef)(null),
          SO = (0, TO.useRef)(null),
          kO = (0, TO.useRef)(null),
          aO = (0, TO.useRef)(!1),
          QO = DO.description,
          LO = null === DO || void 0 === DO ? void 0 : DO.icon,
          gO = (0, IO.h)();
        return (0, TO.useEffect)((() => {
          const OO = gO.onFrame((() => {
            const OO = gO.getState();
            if (!OO.isActive) return;
            const DO = OO.state;
            if (MO.current) {
              const OO = 100 * (DO.catchZonePosition - DO.EM / 2);
              MO.current.style.left = `${OO}%`, MO.current.style.width = 100 * DO.EM + "%", DO.isCatching !== aO.current && (aO.current = DO.isCatching, DO.isCatching ? MO.current.classList.add("catching") : MO.current.classList.remove("catching"))
            }
            SO.current && (SO.current.style.left = 100 * DO.moverPosition + "%"), kO.current && (kO.current.value = DO.progress)
          }));
          return () => {
            OO()
          }
        }), [gO]), (0, uO.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, uO.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, uO.jsx)(HO.d, {
              text: QO
            })
          }), (0, uO.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: kO
          }), (0, uO.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, uO.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: MO
            }), (0, uO.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: SO,
              children: (0, uO.jsx)("span", {
                children: LO && (0, uO.jsx)(HO.d, {
                  text: [{
                    icon: LO,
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
    var EO = MO(675);
    const PO = (0, TO.memo)((function(OO) {
        let {
          initialParameters: DO
        } = OO;
        const MO = (0, TO.useRef)(null),
          SO = DO.label,
          kO = DO.ZM,
          {
            icon: aO,
            scale: QO,
            rotation: LO
          } = null !== DO && void 0 !== DO ? DO : {},
          gO = 100 * (.5 - kO / 2),
          zO = 100 * kO,
          PO = (0, IO.h)();
        return (0, TO.useEffect)((() => {
          const OO = PO.onFrame((() => {
            const OO = PO.getState();
            if (!OO.isActive || !MO.current) return;
            const DO = OO.state;
            MO.current.style.left = 100 * DO.markerPosition + "%"
          }));
          return () => {
            OO()
          }
        }), [PO]), (0, uO.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, EO.B)(QO) && {
              "--scale": QO
            },
            ...!(0, EO.B)(LO) && {
              "--rotation": `${LO}deg`
            }
          },
          children: [aO && (0, uO.jsx)(HO.d, {
            text: [{
              icon: aO
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, uO.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, uO.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${gO}%`,
                width: `${zO}%`
              }
            }), (0, uO.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: MO
            })]
          }), (0, uO.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, uO.jsx)(HO.d, {
              text: SO
            })
          })]
        })
      })),
      xO = (0, TO.memo)((function(OO) {
        let {
          initialParameters: DO
        } = OO;
        const MO = (0, TO.useRef)(null),
          [SO, kO] = (0, TO.useState)((() => new Array(DO.UM).fill("pending"))),
          [aO, QO] = (0, TO.useState)((() => {
            const OO = DO.RM;
            return (0, EO.B)(OO) || OO <= 0 ? [] : new Array(OO).fill("pending")
          })),
          LO = DO.label,
          {
            icon: gO
          } = DO,
          zO = (0, TO.useRef)(0),
          PO = (0, TO.useRef)(0),
          xO = (0, TO.useRef)([]),
          XO = (0, IO.h)();
        return (0, TO.useEffect)((() => {
          const OO = XO.onFrame((() => {
            const OO = XO.getState();
            if (!OO.isActive || !MO.current) return;
            const DO = OO.state,
              TO = 30 + 60 * DO.outerCircleProgress;
            if (MO.current.setAttribute("r", String(TO)), !0 === DO.lastClickResult && DO.successes > zO.current) {
              MO.current.classList.remove("QTERhythmClickOuterCircle--miss"), MO.current.classList.add("QTERhythmClickOuterCircle--hit");
              const OO = setTimeout((() => {
                var OO;
                null === (OO = MO.current) || void 0 === OO || OO.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              xO.current.push(OO)
            } else if (!1 === DO.lastClickResult && DO.misses > PO.current) {
              MO.current.classList.remove("QTERhythmClickOuterCircle--hit"), MO.current.classList.add("QTERhythmClickOuterCircle--miss");
              const OO = setTimeout((() => {
                var OO;
                null === (OO = MO.current) || void 0 === OO || OO.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              xO.current.push(OO)
            }
            DO.successes === zO.current && DO.misses === PO.current || (zO.current = DO.successes, PO.current = DO.misses, kO((OO => {
              const MO = [...OO];
              for (let TO = 0; TO < DO.UM; TO++) MO[TO] = TO < DO.successes ? "success" : "pending";
              return MO
            })), QO((OO => {
              if (0 === OO.length) return OO;
              const MO = [...OO];
              for (let TO = 0; TO < MO.length; TO++) MO[TO] = TO < DO.misses ? "miss" : "pending";
              return MO
            })))
          }));
          return () => {
            OO();
            for (const OO of xO.current) clearTimeout(OO);
            xO.current = []
          }
        }), [XO]), (0, uO.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, uO.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: SO.map(((OO, DO) => (0, uO.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === OO ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, DO)))
          }), (0, uO.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, uO.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, uO.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, uO.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: MO
              })]
            }), gO && (0, uO.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, uO.jsx)(HO.d, {
                text: [{
                  icon: gO
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), aO.length > 0 && (0, uO.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: aO.map(((OO, DO) => (0, uO.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === OO ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, DO)))
          }), (0, uO.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, uO.jsx)(HO.d, {
              text: LO
            })
          })]
        })
      }));

    function XO(OO) {
      let {
        qte: DO
      } = OO;
      switch (DO.type) {
        case "progressBar":
          return (0, uO.jsx)(kO, {
            initialParameters: DO.parameters
          });
        case "timedClick":
          return (0, uO.jsx)(gO, {
            initialParameters: DO.parameters
          });
        case "gravityBar":
          return (0, uO.jsx)(zO, {
            initialParameters: DO.parameters
          });
        case "precisionBar":
          return (0, uO.jsx)(PO, {
            initialParameters: DO.parameters
          });
        case "rhythmClick":
          return (0, uO.jsx)(xO, {
            initialParameters: DO.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const pO = (0, TO.memo)((function() {
      const [OO, DO] = (0, TO.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, SO.f)("qteStateUpdated", (OO => {
        DO(OO)
      })), OO.isActive && OO.type ? (0, uO.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, uO.jsx)(XO, {
          qte: OO
        })
      }) : null
    }))
  },
  7714: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      h: () => kO
    });
    var TO = MO(63),
      SO = MO(1624),
      HO = MO(7722);
    const IO = {
        getState: () => HO.b.getCurrentState(),
        onFrame: SO.U
      },
      uO = (0, TO.createContext)(IO);

    function kO() {
      return (0, TO.useContext)(uO)
    }
  },
  7782: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => fO,
      f: () => WO
    });
    var TO = MO(7786),
      SO = MO(383);
    const HO = 120,
      IO = 260,
      uO = 1.15,
      kO = 1.2,
      aO = 2,
      QO = 1.08,
      LO = .8,
      gO = .95,
      zO = 8,
      EO = "[\"')\\]\u300d\u300f\uff09]*",
      PO = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${EO}$`),
      xO = new RegExp(`[?\uff1f]${EO}$`),
      XO = new RegExp(`[!\uff01]${EO}$`),
      pO = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      wO = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      CO = new RegExp(`[${wO}]`),
      ZO = new RegExp(`[${wO}]|[^${wO}]+`, "g"),
      KO = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function UO(OO) {
      let DO = 2166136261;
      for (let MO = 0; MO < OO.length; MO++) DO ^= OO.charCodeAt(MO), DO = Math.imul(DO, 16777619);
      return (DO >>> 0) / 4294967295 * 2 - 1
    }

    function sO(OO) {
      var DO;
      if (CO.test(OO)) return 1;
      const MO = OO.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        TO = MO.replace(/[^0-9]/g, "");
      if (TO.length > 0 && !/\p{L}/u.test(MO)) return Math.min(TO.length, 4);
      const SO = null !== (DO = MO.match(KO)) && void 0 !== DO ? DO : [];
      if (0 === SO.length) {
        var HO, IO;
        const OO = null !== (HO = null === (IO = MO.match(/\p{L}/gu)) || void 0 === IO ? void 0 : IO.length) && void 0 !== HO ? HO : 0;
        return 0 === OO ? 0 : Math.min(Math.max(1, Math.round(OO / 2.5)), zO)
      }
      const uO = MO.replace(/[^\p{L}]/gu, ""),
        kO = SO.length > 1 && "e" === SO.at(-1) && uO.endsWith("e") && !uO.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(OO.replace(/[^\p{L}]/gu, ""));
      return Math.min(SO.length - (kO ? 1 : 0), zO)
    }

    function AO(OO) {
      return OO.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function RO(OO) {
      const DO = OO.replace(/[^\p{L}]/gu, "");
      return DO.length >= 2 && DO === DO.toUpperCase() && DO !== DO.toLowerCase()
    }

    function jO(OO, DO) {
      var MO;
      const zO = DO && (0, TO.i)(DO),
        EO = null !== (MO = null === zO || void 0 === zO ? void 0 : zO.syllableMs) && void 0 !== MO ? MO : TO.d,
        wO = function(OO) {
          const DO = [];
          for (const TO of (0, SO.zc)(OO))
            if ("string" === typeof TO)
              for (const OO of TO.split(/(\s+)/)) {
                if ("" === OO) continue;
                if (/^\s+$/.test(OO)) {
                  DO.push({
                    kind: "space",
                    text: OO
                  });
                  continue
                }
                if (!CO.test(OO)) {
                  DO.push({
                    kind: "word",
                    text: OO,
                    delayMs: 0
                  });
                  continue
                }
                let TO = !0;
                for (const SO of null !== (MO = OO.match(ZO)) && void 0 !== MO ? MO : []) {
                  var MO;
                  const OO = DO.at(-1);
                  TO || "word" !== (null === OO || void 0 === OO ? void 0 : OO.kind) || CO.test(SO) || /[\p{L}\p{N}]/u.test(SO) ? (TO || DO.push({
                    kind: "space",
                    text: "\u200b"
                  }), DO.push({
                    kind: "word",
                    text: SO,
                    delayMs: 0
                  }), TO = !1) : OO.text += SO
                }
              } else DO.push({
                kind: "icon",
                text: TO.icon,
                delayMs: 0
              });
          return DO
        }(OO),
        KO = [];
      let jO = [];
      for (const TO of wO) "space" !== TO.kind && (jO.push(TO), PO.test(TO.text) && (KO.push(jO), jO = []));
      KO.push(jO);
      const eO = [];
      let yO = 0;
      for (const TO of KO) {
        var iO, YO;
        const OO = null !== (iO = null === (YO = TO.at(-1)) || void 0 === YO ? void 0 : YO.text) && void 0 !== iO ? iO : "",
          DO = xO.test(OO),
          MO = XO.test(OO),
          SO = TO.map((OO => "word" === OO.kind ? sO(OO.text) : 1)),
          wO = SO.findLastIndex((OO => OO > 0));
        for (const [xO, XO] of TO.entries()) {
          const OO = "word" === XO.kind,
            TO = SO[xO];
          XO.delayMs = yO;
          for (let SO = 0; zO && SO < TO; SO++) {
            const {
              intonation: HO
            } = zO;
            let IO = wO > 0 ? -HO.declineSemitones * (xO / wO) : 0;
            IO += UO(`${AO(XO.text)}|${SO}`) * HO.variationSemitones;
            const PO = Math.min(1, HO.variationSemitones);
            let pO = zO.glideSemitones,
              CO = 1;
            MO && (IO += HO.exclaimLiftSemitones, CO *= uO), DO && xO === wO && (IO += HO.questionRiseSemitones * (TO > 1 ? .5 + .5 * SO / (TO - 1) : 1), SO === TO - 1 && (pO = Math.abs(pO) + HO.questionRiseSemitones / 2)), OO && RO(XO.text) && (IO += aO * PO, CO *= kO), TO > 1 && 0 === SO && (IO += LO * PO, CO *= QO), eO.push({
              atMs: yO + SO * EO,
              semitones: IO,
              glideSemitones: pO,
              durationMs: SO < TO - 1 ? Math.min(zO.durationMs, EO * gO) : zO.durationMs,
              level: CO
            })
          }
          yO += TO * EO + (PO.test(XO.text) ? IO : pO.test(XO.text) ? HO : 0)
        }
      }
      return {
        pieces: wO.map((OO => "space" === OO.kind ? OO : "icon" === OO.kind ? {
          kind: "icon",
          icon: OO.text,
          delayMs: OO.delayMs
        } : {
          kind: "word",
          text: OO.text,
          delayMs: OO.delayMs
        })),
        blips: eO
      }
    }
    var eO = MO(1489),
      yO = MO(1540),
      iO = MO(2605);

    function YO(OO) {
      if ("string" === typeof OO) return OO;
      const DO = yO.d.get().getCurrentLanguageCode();
      return (0, eO.s)(DO, OO.translationKey, (0, eO.r)(OO.params, iO.d.shown))
    }

    function WO(OO) {
      const DO = void 0 === OO.voice ? null : (0, TO.k)(OO.voice),
        MO = DO && (0, TO.i)(DO);
      return {
        plan: jO(YO(OO.line), MO),
        synth: MO
      }
    }

    function fO(OO) {
      const DO = [];
      let MO = [];
      for (const [SO, HO] of OO.entries()) {
        var TO;
        "space" === HO.kind && (" " !== HO.text || "icon" !== (null === (TO = OO[SO + 1]) || void 0 === TO ? void 0 : TO.kind)) ? (MO.length > 0 && DO.push(MO), DO.push([HO]), MO = []) : MO.push(HO)
      }
      return MO.length > 0 && DO.push(MO), DO
    }
  },
  7722: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => CO,
      d: () => XO
    });
    var TO = MO(1765),
      SO = MO(18);
    var HO = MO(390);
    var IO = MO(675);
    var uO = MO(4205),
      kO = MO(7725),
      aO = MO(7744),
      QO = MO(7615);
    class LO {
      constructor(OO, DO, MO, TO, SO, HO) {
        this.id = OO, this.type = DO, this.parameters = MO, this.tearDownNotification = TO, this.onDonePromise = SO, this.resolveRequest = HO
      }
    }
    const gO = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class zO {
      constructor(OO, DO, MO, TO, SO, HO) {
        this.id = OO, this.type = DO, this.parameters = MO, this.resolveRequest = TO, this.onDonePromise = SO, this.tearDownNotification = HO, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const IO = XO[DO];
        if (!IO) throw console.error(`No QTE implementation registered for type: ${DO}`), new Error(`No QTE implementation registered for type: ${DO}`);
        this.implementation = new IO(MO, (OO => {
          this.isCompleted = !0, this.resolveRequest(OO)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = SO.k.subscribe("QTEMouseState", (OO => {
          let {
            isDown: DO
          } = OO;
          this.isCompleted || this.implementation.handleMouseInput(DO)
        })), this.stopInputActions = (0, aO.g)((OO => {
          this.isCompleted || !gO.has(OO.action) && !(0, aO.e)(OO) || this.implementation.handleMouseInput(OO.down)
        })), this.tickSub = SO.k.subscribe("noaTick", (OO => {
          if (this.isCompleted) return;
          const DO = OO / 1e3;
          this.implementation.handleTick(DO)
        })), this.stopShellTicks = (0, kO.r)((() => {
          this.isCompleted || this.implementation.handleTick(uO.s / 1e3)
        }))
      }
      cleanup() {
        var OO, DO;
        this.mouseSub && (SO.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (OO = this.stopInputActions) || void 0 === OO || OO.call(this), this.stopInputActions = null, null === (DO = this.stopShellTicks) || void 0 === DO || DO.call(this), this.stopShellTicks = null, this.tickSub && (SO.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const EO = new TO.b,
      PO = new Map;
    let xO = null;
    const XO = {
      progressBar: class {
        constructor(OO, DO, MO) {
          var TO, SO, HO, IO;
          this.resolveRequest = DO, this.tearDownNotification = MO, this.progress = 0, this.HM = void 0, this.IM = void 0, this.uM = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const uO = OO;
          this.HM = null !== (TO = uO.HM) && void 0 !== TO ? TO : .075, this.IM = null !== (SO = uO.IM) && void 0 !== SO ? SO : 1, this.progress = null !== (HO = uO.SM) && void 0 !== HO ? HO : 30, this.uM = null !== (IO = uO.uM) && void 0 !== IO && IO, this.parameters = uO
        }
        handleMouseInput(OO) {
          OO && !this.isCompleted && (this.clickCount++, this.progress += this.IM, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.HM, this.uM && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(OO) {
          this.isCompleted = !0, this.resolveRequest(OO)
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
        constructor(OO, DO, MO) {
          var TO;
          this.resolveRequest = DO, this.tearDownNotification = MO, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = OO, this.timeWindowMs = null !== (TO = this.parameters.QM) && void 0 !== TO ? TO : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(OO) {
          if (!OO || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(OO) {
          this.isCompleted = !0, this.resolveRequest(OO)
        }
        getState() {
          const OO = Date.now() - this.startTime,
            DO = Math.max(0, this.timeWindowMs - OO);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: DO,
              QM: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(OO, DO, MO) {
          var TO;
          this.resolveRequest = DO, this.tearDownNotification = MO, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const SO = OO;
          this.parameters = {
            ...SO,
            EM: HO.e.clamp(SO.EM, .05, 1)
          }, this.progress = null !== (TO = SO.SM) && void 0 !== TO ? TO : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(OO) {
          this.isMouseDown = OO
        }
        handleTick(OO) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(OO))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const OO = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += OO * this.parameters.PM * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const OO = HO.e.clamp(1 - .7 * this.parameters.xM, 0, 1.4);
          return Math.floor(60 * OO + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.XM : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = HO.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const OO = this.parameters.EM / 2,
            DO = OO,
            MO = 1 - OO;
          this.catchZonePosition <= DO ? (this.catchZonePosition = DO, this.catchZoneVelocity = 0) : this.catchZonePosition >= MO && (this.catchZonePosition = MO, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const OO = this.parameters.EM / 2;
          return this.moverPosition >= this.catchZonePosition - OO && this.moverPosition <= this.catchZonePosition + OO
        }
        updateProgress(OO) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.pM * OO : this.progress -= this.parameters.wM * OO, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.uM && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(OO) {
          this.isCompleted = !0, this.resolveRequest(OO)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              EM: this.parameters.EM,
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
        constructor(OO, DO, MO) {
          var TO, SO, IO, uO, kO;
          this.resolveRequest = DO, this.tearDownNotification = MO, this.startTime = void 0, this.speed = void 0, this.ZM = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const aO = OO;
          this.parameters = {
            ...aO,
            speed: null !== (TO = aO.speed) && void 0 !== TO ? TO : .5,
            ZM: HO.e.clamp(aO.ZM, .05, 1),
            label: null !== (SO = aO.label) && void 0 !== SO ? SO : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (IO = aO.icon) && void 0 !== IO ? IO : null,
            scale: null !== (uO = aO.scale) && void 0 !== uO ? uO : 1,
            rotation: null !== (kO = aO.rotation) && void 0 !== kO ? kO : 0
          }, this.speed = this.parameters.speed, this.ZM = this.parameters.ZM, this.startTime = Date.now()
        }
        handleMouseInput(OO) {
          if (OO) {
            this.updateMarkerPosition();
            const OO = Math.abs(this.markerPosition - .5) <= this.ZM / 2;
            this.complete(OO)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const OO = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = OO <= .5 ? 2 * OO : 2 - 2 * OO
        }
        complete(OO) {
          this.isCompleted = !0, this.resolveRequest(OO)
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
        constructor(OO, DO, MO) {
          this.resolveRequest = DO, this.tearDownNotification = MO, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = OO, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(OO) {
          if (!OO || this.isCompleted) return;
          const DO = this.getOuterCircleProgress();
          if (DO <= this.parameters.AM && DO >= -this.parameters.AM) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.UM) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, IO.B)(this.parameters.RM) && this.misses > this.parameters.RM ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.AM && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.sM
        }
        complete(OO) {
          this.isCompleted = !0, this.resolveRequest(OO)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              UM: this.parameters.UM,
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

    function pO() {
      (0, QO.k)(uO.w.Qte, xO ? uO.w.Qte : 0), xO ? SO.k.kL("qteStateUpdated", xO.getState()) : SO.k.kL("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class wO {
      constructor(OO, DO) {
        this.resultPromise = OO, this.tearDownQTE = DO
      }
      static create(OO, DO, MO) {
        const TO = Promise.race([OO, DO]);
        return new wO(TO, MO)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class CO {
      static queueQTE(OO, DO, MO) {
        let TO, SO;
        const HO = new Promise((OO => {
            TO = OO
          })),
          IO = new Promise((OO => {
            SO = () => {
              OO("qteTornDown")
            }
          })),
          uO = Promise.race([HO, IO]).then((() => {})),
          kO = new LO(OO, DO, MO, SO, uO, TO);
        return PO.set(OO, kO), EO.enqueue(kO), xO || this.processNextQTE(), wO.create(HO, IO, SO)
      }
      static async processNextQTE() {
        if (xO || EO.isEmpty()) return void(EO.isEmpty() && xO && (xO = null, pO()));
        const OO = await EO.dequeue();
        if (!PO.has(OO.id)) return void await this.processNextQTE();
        PO.delete(OO.id);
        const DO = new zO(OO.id, OO.type, OO.parameters, OO.resolveRequest, OO.onDonePromise, OO.tearDownNotification);
        xO = DO, pO();
        try {
          await DO.waitUntilDone()
        } catch (MO) {
          console.error("Error while waiting for QTE to resolve:", MO.stack)
        }
        xO === DO && (xO.cleanup(), xO = null, pO()), await this.processNextQTE()
      }
      static cancelQTE(OO) {
        if (xO && xO.id === OO) return xO.tearDown(), xO = null, pO(), void this.processNextQTE();
        const DO = PO.get(OO);
        DO && (PO.delete(OO), DO.tearDownNotification())
      }
      static getCurrentState() {
        return xO ? xO.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        xO && (xO.tearDown(), xO = null), PO.forEach(((OO, DO) => {
          this.cancelQTE(DO)
        })), EO.emptyQueue(), PO.clear(), pO()
      }
    }
  },
  7765: (OO, DO, MO) => {
    function TO(OO) {
      return `#${[0,1,2].map((DO=>Math.round(Math.min(255,Math.max(0,OO[DO]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function SO(OO) {
      return [parseInt(OO.slice(1, 3), 16), parseInt(OO.slice(3, 5), 16), parseInt(OO.slice(5, 7), 16)]
    }
    MO.d(DO, {
      b: () => SO,
      d: () => TO
    })
  },
  7786: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      f: () => TO,
      g: () => HO,
      i: () => kO,
      k: () => IO
    });
    const TO = ["sine", "triangle", "square", "sawtooth"],
      SO = 55,
      HO = {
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

    function IO(OO) {
      return "string" !== typeof OO ? OO : Object.hasOwn(HO, OO) ? HO[OO] : null
    }

    function uO(OO, DO, MO) {
      return Math.min(MO, Math.max(DO, OO))
    }

    function kO(OO) {
      const DO = uO(OO.durationMs, 10, 500),
        MO = uO(OO.attackMs, 0, DO),
        {
          intonation: SO
        } = OO;
      return {
        waveform: TO.includes(OO.waveform) ? OO.waveform : "sine",
        pitchHz: uO(OO.pitchHz, 20, 4e3),
        glideSemitones: uO(OO.glideSemitones, -24, 24),
        durationMs: DO,
        attackMs: MO,
        releaseMs: uO(OO.releaseMs, 0, DO - MO),
        lowpassHz: null === OO.lowpassHz ? null : uO(OO.lowpassHz, 20, 2e4),
        volume: uO(OO.volume, 0, 2),
        intonation: {
          variationSemitones: uO(SO.variationSemitones, 0, 6),
          declineSemitones: uO(SO.declineSemitones, 0, 12),
          questionRiseSemitones: uO(SO.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: uO(SO.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: uO(OO.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);