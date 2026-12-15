export const id = 117;
export const ids = [117];
export const modules = {
  7316: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => bO,
      h: () => DO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(1358),
      dO = EO(7318),
      BO = EO(2391),
      HO = EO(4082),
      QO = EO(7324),
      hO = EO(1265);
    const VO = new WeakMap;
    let tO = 0;

    function gO(OO) {
      let yO = VO.get(OO);
      return void 0 === yO && (yO = tO++, VO.set(OO, yO)), yO
    }

    function wO(OO) {
      let {
        piece: yO
      } = OO;
      return "space" === yO.kind ? (0, hO.jsx)(hO.Fragment, {
        children: yO.text
      }) : (0, hO.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${yO.delayMs}ms`
        },
        children: (0, hO.jsx)(dO.c, {
          text: "icon" === yO.kind ? `[[${yO.icon}]]` : yO.text
        })
      })
    }

    function bO(OO) {
      let {
        display: yO
      } = OO;
      const {
        selectedLanguage: EO
      } = (0, nO.B)(), kO = (0, zO.useMemo)((() => (0, QO.d)((0, QO.h)(yO).plan.pieces)), [yO, EO.code]);
      return (0, hO.jsxs)("div", {
        className: LO()("Dialogue", {
          DialogueAnimateIn: !1 !== yO.animateIn
        }),
        children: [yO.speakerName && (0, hO.jsx)(BO.b, {
          text: yO.speakerName,
          className: "DialogueSpeaker"
        }), (0, hO.jsx)("p", {
          className: "DialogueLine",
          children: kO.map(((OO, yO) => 1 === OO.length && "space" === OO[0].kind ? OO[0].text : (0, hO.jsx)("span", {
            className: "DialogueGlue",
            children: OO.map(((OO, yO) => (0, hO.jsx)(wO, {
              piece: OO
            }, yO)))
          }, yO)))
        })]
      })
    }
    const DO = (0, zO.memo)((function() {
      const OO = (0, HO.k)("dialogue");
      return (0, hO.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: OO && (0, hO.jsx)(bO, {
          display: OO
        }, gO(OO))
      })
    }))
  },
  7318: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(58),
      LO = EO(399),
      zO = EO(2574),
      nO = EO(1265);

    function dO(OO) {
      let {
        text: yO
      } = OO;
      const EO = [];
      let dO = "";
      return (0, LO.Rb)(yO).forEach(((OO, yO) => {
        if ("string" === typeof OO || !(0, zO.g)(OO.icon)) return void(dO += "string" === typeof OO ? OO : OO.icon);
        const LO = Math.max(0, dO.trimEnd().search(/\S{1,12}$/));
        EO.push((0, nO.jsxs)(kO.Fragment, {
          children: [dO.slice(0, LO), (0, nO.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [dO.slice(LO), (0, nO.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": OO.icon,
              children: (0, nO.jsx)(zO.c, {
                itemName: OO.icon,
                amount: 0
              })
            })]
          })]
        }, yO)), dO = ""
      })), EO.push(dO), (0, nO.jsx)(nO.Fragment, {
        children: EO
      })
    }
  },
  7238: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => UO,
      c: () => DO
    });
    var kO = EO(58),
      LO = EO(1759),
      zO = EO(2391),
      nO = EO(7242),
      dO = EO(1265);
    const BO = (0, kO.memo)((function(OO) {
      let {
        initialParameters: yO
      } = OO;
      const EO = (0, kO.useRef)(null),
        LO = (0, kO.useRef)(null),
        BO = (0, kO.useRef)(0),
        HO = (0, kO.useRef)(null),
        QO = yO.description,
        hO = yO.xE,
        {
          scale: VO,
          rotation: tO
        } = null !== yO && void 0 !== yO ? yO : {},
        gO = (0, nO.f)();
      return (0, kO.useEffect)((() => {
        const OO = gO.onFrame((() => {
          const OO = gO.getState();
          if (!OO.isActive || !EO.current || !LO.current) return;
          const yO = OO.state;
          if (EO.current.value = yO.progress, yO.clickCount > BO.current) {
            BO.current = yO.clickCount;
            const OO = LO.current;
            OO.classList.add("pulse"), HO.current = setTimeout((() => {
              OO.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(HO.current), OO()
        }
      }), [gO]), (0, dO.jsx)(dO.Fragment, {
        children: (0, dO.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== VO && {
              "--scale": VO
            },
            ...null !== tO && {
              "--rotation": `${tO}deg`
            }
          },
          children: [(0, dO.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: EO
          }), (0, dO.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: LO,
            children: (0, dO.jsx)(zO.b, {
              text: [{
                icon: hO
              }]
            })
          }), (0, dO.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, dO.jsx)(zO.b, {
              text: QO
            })
          })]
        })
      })
    }));
    var HO = EO(1230),
      QO = EO.n(HO);
    const hO = 2 * Math.PI * 90,
      VO = (0, kO.memo)((function(OO) {
        let {
          initialParameters: yO
        } = OO;
        const EO = (0, kO.useRef)(null),
          LO = (0, kO.useRef)(null),
          BO = (0, kO.useRef)(null),
          HO = yO.label,
          VO = yO.icon,
          tO = yO.YE,
          {
            scale: gO,
            rotation: wO,
            XE: bO
          } = null !== yO && void 0 !== yO ? yO : {},
          DO = (0, nO.f)();
        return (0, kO.useEffect)((() => {
          const OO = DO.onFrame((() => {
            var OO, yO;
            const kO = DO.getState();
            if (!kO.isActive || !LO.current) return;
            const zO = kO.state,
              nO = null !== (OO = zO.timeRemaining) && void 0 !== OO ? OO : 0,
              dO = null !== (yO = zO.IE) && void 0 !== yO ? yO : 1,
              HO = hO * (1 - nO / dO);
            LO.current.style.strokeDashoffset = `${HO}`, EO.current && (EO.current.style.opacity = nO > 0 ? "1" : "0"), BO.current && tO && (BO.current.textContent = `${(nO/1e3).toFixed(1)}s`)
          }));
          return () => {
            OO()
          }
        }), [DO, tO]), (0, dO.jsxs)("div", {
          className: "QTETimedClick",
          ref: EO,
          style: {
            ...null !== gO && {
              "--scale": gO
            },
            ...null !== wO && {
              "--rotation": `${wO}deg`
            }
          },
          children: [(0, dO.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, dO.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, dO.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, dO.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: hO,
                ref: LO
              })]
            }), (0, dO.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, dO.jsx)(zO.b, {
                text: [{
                  icon: VO
                }],
                className: QO()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: bO
                })
              })
            })]
          }), (0, dO.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, dO.jsx)(zO.b, {
              text: HO,
              className: "QTETimedClickLabelText"
            }), tO && (0, dO.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: BO
            })]
          })]
        })
      })),
      tO = (0, kO.memo)((function(OO) {
        let {
          initialParameters: yO
        } = OO;
        const EO = (0, kO.useRef)(null),
          LO = (0, kO.useRef)(null),
          BO = (0, kO.useRef)(null),
          HO = (0, kO.useRef)(!1),
          QO = yO.description,
          hO = null === yO || void 0 === yO ? void 0 : yO.icon,
          VO = (0, nO.f)();
        return (0, kO.useEffect)((() => {
          const OO = VO.onFrame((() => {
            const OO = VO.getState();
            if (!OO.isActive) return;
            const yO = OO.state;
            if (EO.current) {
              const OO = 100 * (yO.catchZonePosition - yO.CE / 2);
              EO.current.style.left = `${OO}%`, EO.current.style.width = 100 * yO.CE + "%", yO.isCatching !== HO.current && (HO.current = yO.isCatching, yO.isCatching ? EO.current.classList.add("catching") : EO.current.classList.remove("catching"))
            }
            LO.current && (LO.current.style.left = 100 * yO.moverPosition + "%"), BO.current && (BO.current.value = yO.progress)
          }));
          return () => {
            OO()
          }
        }), [VO]), (0, dO.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, dO.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, dO.jsx)(zO.b, {
              text: QO
            })
          }), (0, dO.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: BO
          }), (0, dO.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, dO.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: EO
            }), (0, dO.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: LO,
              children: (0, dO.jsx)("span", {
                children: hO && (0, dO.jsx)(zO.b, {
                  text: [{
                    icon: hO,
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
    var gO = EO(692);
    const wO = (0, kO.memo)((function(OO) {
        let {
          initialParameters: yO
        } = OO;
        const EO = (0, kO.useRef)(null),
          LO = yO.label,
          BO = yO.ME,
          {
            icon: HO,
            scale: QO,
            rotation: hO
          } = null !== yO && void 0 !== yO ? yO : {},
          VO = 100 * (.5 - BO / 2),
          tO = 100 * BO,
          wO = (0, nO.f)();
        return (0, kO.useEffect)((() => {
          const OO = wO.onFrame((() => {
            const OO = wO.getState();
            if (!OO.isActive || !EO.current) return;
            const yO = OO.state;
            EO.current.style.left = 100 * yO.markerPosition + "%"
          }));
          return () => {
            OO()
          }
        }), [wO]), (0, dO.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, gO.C)(QO) && {
              "--scale": QO
            },
            ...!(0, gO.C)(hO) && {
              "--rotation": `${hO}deg`
            }
          },
          children: [HO && (0, dO.jsx)(zO.b, {
            text: [{
              icon: HO
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, dO.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, dO.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${VO}%`,
                width: `${tO}%`
              }
            }), (0, dO.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: EO
            })]
          }), (0, dO.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, dO.jsx)(zO.b, {
              text: LO
            })
          })]
        })
      })),
      bO = (0, kO.memo)((function(OO) {
        let {
          initialParameters: yO
        } = OO;
        const EO = (0, kO.useRef)(null),
          [LO, BO] = (0, kO.useState)((() => new Array(yO.yk).fill("pending"))),
          [HO, QO] = (0, kO.useState)((() => {
            const OO = yO.Lk;
            return (0, gO.C)(OO) || OO <= 0 ? [] : new Array(OO).fill("pending")
          })),
          hO = yO.label,
          {
            icon: VO
          } = yO,
          tO = (0, kO.useRef)(0),
          wO = (0, kO.useRef)(0),
          bO = (0, kO.useRef)([]),
          DO = (0, nO.f)();
        return (0, kO.useEffect)((() => {
          const OO = DO.onFrame((() => {
            const OO = DO.getState();
            if (!OO.isActive || !EO.current) return;
            const yO = OO.state,
              kO = 30 + 60 * yO.outerCircleProgress;
            if (EO.current.setAttribute("r", String(kO)), !0 === yO.lastClickResult && yO.successes > tO.current) {
              EO.current.classList.remove("QTERhythmClickOuterCircle--miss"), EO.current.classList.add("QTERhythmClickOuterCircle--hit");
              const OO = setTimeout((() => {
                var OO;
                null === (OO = EO.current) || void 0 === OO || OO.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              bO.current.push(OO)
            } else if (!1 === yO.lastClickResult && yO.misses > wO.current) {
              EO.current.classList.remove("QTERhythmClickOuterCircle--hit"), EO.current.classList.add("QTERhythmClickOuterCircle--miss");
              const OO = setTimeout((() => {
                var OO;
                null === (OO = EO.current) || void 0 === OO || OO.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              bO.current.push(OO)
            }
            yO.successes === tO.current && yO.misses === wO.current || (tO.current = yO.successes, wO.current = yO.misses, BO((OO => {
              const EO = [...OO];
              for (let kO = 0; kO < yO.yk; kO++) EO[kO] = kO < yO.successes ? "success" : "pending";
              return EO
            })), QO((OO => {
              if (0 === OO.length) return OO;
              const EO = [...OO];
              for (let kO = 0; kO < EO.length; kO++) EO[kO] = kO < yO.misses ? "miss" : "pending";
              return EO
            })))
          }));
          return () => {
            OO();
            for (const OO of bO.current) clearTimeout(OO);
            bO.current = []
          }
        }), [DO]), (0, dO.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, dO.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: LO.map(((OO, yO) => (0, dO.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === OO ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, yO)))
          }), (0, dO.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, dO.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, dO.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, dO.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: EO
              })]
            }), VO && (0, dO.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, dO.jsx)(zO.b, {
                text: [{
                  icon: VO
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), HO.length > 0 && (0, dO.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: HO.map(((OO, yO) => (0, dO.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === OO ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, yO)))
          }), (0, dO.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, dO.jsx)(zO.b, {
              text: hO
            })
          })]
        })
      }));

    function DO(OO) {
      let {
        qte: yO
      } = OO;
      switch (yO.type) {
        case "progressBar":
          return (0, dO.jsx)(BO, {
            initialParameters: yO.parameters
          });
        case "timedClick":
          return (0, dO.jsx)(VO, {
            initialParameters: yO.parameters
          });
        case "gravityBar":
          return (0, dO.jsx)(tO, {
            initialParameters: yO.parameters
          });
        case "precisionBar":
          return (0, dO.jsx)(wO, {
            initialParameters: yO.parameters
          });
        case "rhythmClick":
          return (0, dO.jsx)(bO, {
            initialParameters: yO.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const UO = (0, kO.memo)((function() {
      const [OO, yO] = (0, kO.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, LO.g)("qteStateUpdated", (OO => {
        yO(OO)
      })), OO.isActive && OO.type ? (0, dO.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, dO.jsx)(DO, {
          qte: OO
        })
      }) : null
    }))
  },
  7242: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      f: () => BO
    });
    var kO = EO(58),
      LO = EO(1478),
      zO = EO(7249);
    const nO = {
        getState: () => zO.c.getCurrentState(),
        onFrame: LO.L
      },
      dO = (0, kO.createContext)(nO);

    function BO() {
      return (0, kO.useContext)(dO)
    }
  },
  7324: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => iO,
      h: () => oO
    });
    var kO = EO(7329),
      LO = EO(399);
    const zO = 120,
      nO = 260,
      dO = 1.15,
      BO = 1.2,
      HO = 2,
      QO = 1.08,
      hO = .8,
      VO = .95,
      tO = 8,
      gO = "[\"')\\]\u300d\u300f\uff09]*",
      wO = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${gO}$`),
      bO = new RegExp(`[?\uff1f]${gO}$`),
      DO = new RegExp(`[!\uff01]${gO}$`),
      UO = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      RO = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      KO = new RegExp(`[${RO}]`),
      cO = new RegExp(`[${RO}]|[^${RO}]+`, "g"),
      FO = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function fO(OO) {
      let yO = 2166136261;
      for (let EO = 0; EO < OO.length; EO++) yO ^= OO.charCodeAt(EO), yO = Math.imul(yO, 16777619);
      return (yO >>> 0) / 4294967295 * 2 - 1
    }

    function GO(OO) {
      var yO;
      if (KO.test(OO)) return 1;
      const EO = OO.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        kO = EO.replace(/[^0-9]/g, "");
      if (kO.length > 0 && !/\p{L}/u.test(EO)) return Math.min(kO.length, 4);
      const LO = null !== (yO = EO.match(FO)) && void 0 !== yO ? yO : [];
      if (0 === LO.length) {
        var zO, nO;
        const OO = null !== (zO = null === (nO = EO.match(/\p{L}/gu)) || void 0 === nO ? void 0 : nO.length) && void 0 !== zO ? zO : 0;
        return 0 === OO ? 0 : Math.min(Math.max(1, Math.round(OO / 2.5)), tO)
      }
      const dO = EO.replace(/[^\p{L}]/gu, ""),
        BO = LO.length > 1 && "e" === LO.at(-1) && dO.endsWith("e") && !dO.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(OO.replace(/[^\p{L}]/gu, ""));
      return Math.min(LO.length - (BO ? 1 : 0), tO)
    }

    function ZO(OO) {
      return OO.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function vO(OO) {
      const yO = OO.replace(/[^\p{L}]/gu, "");
      return yO.length >= 2 && yO === yO.toUpperCase() && yO !== yO.toLowerCase()
    }

    function JO(OO, yO) {
      var EO;
      const tO = yO && (0, kO.j)(yO),
        gO = null !== (EO = null === tO || void 0 === tO ? void 0 : tO.syllableMs) && void 0 !== EO ? EO : kO.d,
        RO = function(OO) {
          const yO = [];
          for (const kO of (0, LO.Rb)(OO))
            if ("string" === typeof kO)
              for (const OO of kO.split(/(\s+)/)) {
                if ("" === OO) continue;
                if (/^\s+$/.test(OO)) {
                  yO.push({
                    kind: "space",
                    text: OO
                  });
                  continue
                }
                if (!KO.test(OO)) {
                  yO.push({
                    kind: "word",
                    text: OO,
                    delayMs: 0
                  });
                  continue
                }
                let kO = !0;
                for (const LO of null !== (EO = OO.match(cO)) && void 0 !== EO ? EO : []) {
                  var EO;
                  const OO = yO.at(-1);
                  kO || "word" !== (null === OO || void 0 === OO ? void 0 : OO.kind) || KO.test(LO) || /[\p{L}\p{N}]/u.test(LO) ? (kO || yO.push({
                    kind: "space",
                    text: "\u200b"
                  }), yO.push({
                    kind: "word",
                    text: LO,
                    delayMs: 0
                  }), kO = !1) : OO.text += LO
                }
              } else yO.push({
                kind: "icon",
                text: kO.icon,
                delayMs: 0
              });
          return yO
        }(OO),
        FO = [];
      let JO = [];
      for (const kO of RO) "space" !== kO.kind && (JO.push(kO), wO.test(kO.text) && (FO.push(JO), JO = []));
      FO.push(JO);
      const pO = [];
      let mO = 0;
      for (const kO of FO) {
        var jO, sO;
        const OO = null !== (jO = null === (sO = kO.at(-1)) || void 0 === sO ? void 0 : sO.text) && void 0 !== jO ? jO : "",
          yO = bO.test(OO),
          EO = DO.test(OO),
          LO = kO.map((OO => "word" === OO.kind ? GO(OO.text) : 1)),
          RO = LO.findLastIndex((OO => OO > 0));
        for (const [bO, DO] of kO.entries()) {
          const OO = "word" === DO.kind,
            kO = LO[bO];
          DO.delayMs = mO;
          for (let LO = 0; tO && LO < kO; LO++) {
            const {
              intonation: zO
            } = tO;
            let nO = RO > 0 ? -zO.declineSemitones * (bO / RO) : 0;
            nO += fO(`${ZO(DO.text)}|${LO}`) * zO.variationSemitones;
            const wO = Math.min(1, zO.variationSemitones);
            let UO = tO.glideSemitones,
              KO = 1;
            EO && (nO += zO.exclaimLiftSemitones, KO *= dO), yO && bO === RO && (nO += zO.questionRiseSemitones * (kO > 1 ? .5 + .5 * LO / (kO - 1) : 1), LO === kO - 1 && (UO = Math.abs(UO) + zO.questionRiseSemitones / 2)), OO && vO(DO.text) && (nO += HO * wO, KO *= BO), kO > 1 && 0 === LO && (nO += hO * wO, KO *= QO), pO.push({
              atMs: mO + LO * gO,
              semitones: nO,
              glideSemitones: UO,
              durationMs: LO < kO - 1 ? Math.min(tO.durationMs, gO * VO) : tO.durationMs,
              level: KO
            })
          }
          mO += kO * gO + (wO.test(DO.text) ? nO : UO.test(DO.text) ? zO : 0)
        }
      }
      return {
        pieces: RO.map((OO => "space" === OO.kind ? OO : "icon" === OO.kind ? {
          kind: "icon",
          icon: OO.text,
          delayMs: OO.delayMs
        } : {
          kind: "word",
          text: OO.text,
          delayMs: OO.delayMs
        })),
        blips: pO
      }
    }
    var pO = EO(1358),
      mO = EO(1400),
      jO = EO(2441);

    function sO(OO) {
      if ("string" === typeof OO) return OO;
      const yO = mO.d.get().getCurrentLanguageCode();
      return (0, pO.s)(yO, OO.translationKey, (0, pO.r)(OO.params, jO.c.shown))
    }

    function oO(OO) {
      const yO = void 0 === OO.voice ? null : (0, kO.m)(OO.voice),
        EO = yO && (0, kO.j)(yO);
      return {
        plan: JO(sO(OO.line), EO),
        synth: EO
      }
    }

    function iO(OO) {
      const yO = [];
      let EO = [];
      for (const [LO, zO] of OO.entries()) {
        var kO;
        "space" === zO.kind && (" " !== zO.text || "icon" !== (null === (kO = OO[LO + 1]) || void 0 === kO ? void 0 : kO.kind)) ? (EO.length > 0 && yO.push(EO), yO.push([zO]), EO = []) : EO.push(zO)
      }
      return EO.length > 0 && yO.push(EO), yO
    }
  },
  7249: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => KO,
      g: () => DO
    });
    var kO = EO(1594),
      LO = EO(24);
    var zO = EO(404);
    var nO = EO(692);
    var dO = EO(4041),
      BO = EO(7253),
      HO = EO(7275),
      QO = EO(7286);
    class hO {
      constructor(OO, yO, EO, kO, LO, zO) {
        this.id = OO, this.type = yO, this.parameters = EO, this.tearDownNotification = kO, this.onDonePromise = LO, this.resolveRequest = zO
      }
    }
    const VO = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class tO {
      constructor(OO, yO, EO, kO, LO, zO) {
        this.id = OO, this.type = yO, this.parameters = EO, this.resolveRequest = kO, this.onDonePromise = LO, this.tearDownNotification = zO, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const nO = DO[yO];
        if (!nO) throw console.error(`No QTE implementation registered for type: ${yO}`), new Error(`No QTE implementation registered for type: ${yO}`);
        this.implementation = new nO(EO, (OO => {
          this.isCompleted = !0, this.resolveRequest(OO)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = LO.l.subscribe("QTEMouseState", (OO => {
          let {
            isDown: yO
          } = OO;
          this.isCompleted || this.implementation.handleMouseInput(yO)
        })), this.stopInputActions = (0, HO.f)((OO => {
          this.isCompleted || !VO.has(OO.action) && !(0, HO.c)(OO) || this.implementation.handleMouseInput(OO.down)
        })), this.tickSub = LO.l.subscribe("noaTick", (OO => {
          if (this.isCompleted) return;
          const yO = OO / 1e3;
          this.implementation.handleTick(yO)
        })), this.stopShellTicks = (0, BO.C)((() => {
          this.isCompleted || this.implementation.handleTick(dO.w / 1e3)
        }))
      }
      cleanup() {
        var OO, yO;
        this.mouseSub && (LO.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (OO = this.stopInputActions) || void 0 === OO || OO.call(this), this.stopInputActions = null, null === (yO = this.stopShellTicks) || void 0 === yO || yO.call(this), this.stopShellTicks = null, this.tickSub && (LO.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const gO = new kO.e,
      wO = new Map;
    let bO = null;
    const DO = {
      progressBar: class {
        constructor(OO, yO, EO) {
          var kO, LO, zO, nO;
          this.resolveRequest = yO, this.tearDownNotification = EO, this.progress = 0, this.TE = void 0, this.uE = void 0, this.qE = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const dO = OO;
          this.TE = null !== (kO = dO.TE) && void 0 !== kO ? kO : .075, this.uE = null !== (LO = dO.uE) && void 0 !== LO ? LO : 1, this.progress = null !== (zO = dO.lE) && void 0 !== zO ? zO : 30, this.qE = null !== (nO = dO.qE) && void 0 !== nO && nO, this.parameters = dO
        }
        handleMouseInput(OO) {
          OO && !this.isCompleted && (this.clickCount++, this.progress += this.uE, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.TE, this.qE && this.progress <= 0) this.complete(!1);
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
        constructor(OO, yO, EO) {
          var kO;
          this.resolveRequest = yO, this.tearDownNotification = EO, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = OO, this.timeWindowMs = null !== (kO = this.parameters.IE) && void 0 !== kO ? kO : 3e3, this.startTime = Date.now()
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
            yO = Math.max(0, this.timeWindowMs - OO);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: yO,
              IE: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(OO, yO, EO) {
          var kO;
          this.resolveRequest = yO, this.tearDownNotification = EO, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const LO = OO;
          this.parameters = {
            ...LO,
            CE: zO.c.clamp(LO.CE, .05, 1)
          }, this.progress = null !== (kO = LO.lE) && void 0 !== kO ? kO : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += OO * this.parameters.PE * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const OO = zO.c.clamp(1 - .7 * this.parameters.rE, 0, 1.4);
          return Math.floor(60 * OO + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.WE : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = zO.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const OO = this.parameters.CE / 2,
            yO = OO,
            EO = 1 - OO;
          this.catchZonePosition <= yO ? (this.catchZonePosition = yO, this.catchZoneVelocity = 0) : this.catchZonePosition >= EO && (this.catchZonePosition = EO, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const OO = this.parameters.CE / 2;
          return this.moverPosition >= this.catchZonePosition - OO && this.moverPosition <= this.catchZonePosition + OO
        }
        updateProgress(OO) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.AE * OO : this.progress -= this.parameters.eE * OO, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.qE && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              CE: this.parameters.CE,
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
        constructor(OO, yO, EO) {
          var kO, LO, nO, dO, BO;
          this.resolveRequest = yO, this.tearDownNotification = EO, this.startTime = void 0, this.speed = void 0, this.ME = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const HO = OO;
          this.parameters = {
            ...HO,
            speed: null !== (kO = HO.speed) && void 0 !== kO ? kO : .5,
            ME: zO.c.clamp(HO.ME, .05, 1),
            label: null !== (LO = HO.label) && void 0 !== LO ? LO : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (nO = HO.icon) && void 0 !== nO ? nO : null,
            scale: null !== (dO = HO.scale) && void 0 !== dO ? dO : 1,
            rotation: null !== (BO = HO.rotation) && void 0 !== BO ? BO : 0
          }, this.speed = this.parameters.speed, this.ME = this.parameters.ME, this.startTime = Date.now()
        }
        handleMouseInput(OO) {
          if (OO) {
            this.updateMarkerPosition();
            const OO = Math.abs(this.markerPosition - .5) <= this.ME / 2;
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
        constructor(OO, yO, EO) {
          this.resolveRequest = yO, this.tearDownNotification = EO, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = OO, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(OO) {
          if (!OO || this.isCompleted) return;
          const yO = this.getOuterCircleProgress();
          if (yO <= this.parameters.kk && yO >= -this.parameters.kk) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.yk) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, nO.C)(this.parameters.Lk) && this.misses > this.parameters.Lk ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.kk && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Ek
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
              yk: this.parameters.yk,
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

    function UO() {
      (0, QO.f)(dO.z.Qte, bO ? dO.z.Qte : 0), bO ? LO.l.Bh("qteStateUpdated", bO.getState()) : LO.l.Bh("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class RO {
      constructor(OO, yO) {
        this.resultPromise = OO, this.tearDownQTE = yO
      }
      static create(OO, yO, EO) {
        const kO = Promise.race([OO, yO]);
        return new RO(kO, EO)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class KO {
      static queueQTE(OO, yO, EO) {
        let kO, LO;
        const zO = new Promise((OO => {
            kO = OO
          })),
          nO = new Promise((OO => {
            LO = () => {
              OO("qteTornDown")
            }
          })),
          dO = Promise.race([zO, nO]).then((() => {})),
          BO = new hO(OO, yO, EO, LO, dO, kO);
        return wO.set(OO, BO), gO.enqueue(BO), bO || this.processNextQTE(), RO.create(zO, nO, LO)
      }
      static async processNextQTE() {
        if (bO || gO.isEmpty()) return void(gO.isEmpty() && bO && (bO = null, UO()));
        const OO = await gO.dequeue();
        if (!wO.has(OO.id)) return void await this.processNextQTE();
        wO.delete(OO.id);
        const yO = new tO(OO.id, OO.type, OO.parameters, OO.resolveRequest, OO.onDonePromise, OO.tearDownNotification);
        bO = yO, UO();
        try {
          await yO.waitUntilDone()
        } catch (EO) {
          console.error("Error while waiting for QTE to resolve:", EO.stack)
        }
        bO === yO && (bO.cleanup(), bO = null, UO()), await this.processNextQTE()
      }
      static cancelQTE(OO) {
        if (bO && bO.id === OO) return bO.tearDown(), bO = null, UO(), void this.processNextQTE();
        const yO = wO.get(OO);
        yO && (wO.delete(OO), yO.tearDownNotification())
      }
      static getCurrentState() {
        return bO ? bO.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        bO && (bO.tearDown(), bO = null), wO.forEach(((OO, yO) => {
          this.cancelQTE(yO)
        })), gO.emptyQueue(), wO.clear(), UO()
      }
    }
  },
  7302: (OO, yO, EO) => {
    function kO(OO) {
      return `#${[0,1,2].map((yO=>Math.round(Math.min(255,Math.max(0,OO[yO]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function LO(OO) {
      return [parseInt(OO.slice(1, 3), 16), parseInt(OO.slice(3, 5), 16), parseInt(OO.slice(5, 7), 16)]
    }
    EO.d(yO, {
      b: () => LO,
      f: () => kO
    })
  },
  7329: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      g: () => kO,
      h: () => zO,
      j: () => BO,
      m: () => nO
    });
    const kO = ["sine", "triangle", "square", "sawtooth"],
      LO = 55,
      zO = {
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

    function nO(OO) {
      return "string" !== typeof OO ? OO : Object.hasOwn(zO, OO) ? zO[OO] : null
    }

    function dO(OO, yO, EO) {
      return Math.min(EO, Math.max(yO, OO))
    }

    function BO(OO) {
      const yO = dO(OO.durationMs, 10, 500),
        EO = dO(OO.attackMs, 0, yO),
        {
          intonation: LO
        } = OO;
      return {
        waveform: kO.includes(OO.waveform) ? OO.waveform : "sine",
        pitchHz: dO(OO.pitchHz, 20, 4e3),
        glideSemitones: dO(OO.glideSemitones, -24, 24),
        durationMs: yO,
        attackMs: EO,
        releaseMs: dO(OO.releaseMs, 0, yO - EO),
        lowpassHz: null === OO.lowpassHz ? null : dO(OO.lowpassHz, 20, 2e4),
        volume: dO(OO.volume, 0, 2),
        intonation: {
          variationSemitones: dO(LO.variationSemitones, 0, 6),
          declineSemitones: dO(LO.declineSemitones, 0, 12),
          questionRiseSemitones: dO(LO.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: dO(LO.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: dO(OO.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);