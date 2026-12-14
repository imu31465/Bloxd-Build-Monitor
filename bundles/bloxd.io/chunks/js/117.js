export const id = 117;
export const ids = [117];
export const modules = {
  7507: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => xY,
      d: () => KY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(1517),
      BY = bY(7515),
      VY = bY(2503),
      yY = bY(4158),
      pY = bY(7523),
      ZY = bY(1418);
    const fY = new WeakMap;
    let CY = 0;

    function oY(YY) {
      let QY = fY.get(YY);
      return void 0 === QY && (QY = CY++, fY.set(YY, QY)), QY
    }

    function FY(YY) {
      let {
        piece: QY
      } = YY;
      return "space" === QY.kind ? (0, ZY.jsx)(ZY.Fragment, {
        children: QY.text
      }) : (0, ZY.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${QY.delayMs}ms`
        },
        children: (0, ZY.jsx)(BY.b, {
          text: "icon" === QY.kind ? `[[${QY.icon}]]` : QY.text
        })
      })
    }

    function xY(YY) {
      let {
        display: QY
      } = YY;
      const {
        selectedLanguage: bY
      } = (0, qY.B)(), lY = (0, vY.useMemo)((() => (0, pY.d)((0, pY.g)(QY).plan.pieces)), [QY, bY.code]);
      return (0, ZY.jsxs)("div", {
        className: HY()("Dialogue", {
          DialogueAnimateIn: !1 !== QY.animateIn
        }),
        children: [QY.speakerName && (0, ZY.jsx)(VY.b, {
          text: QY.speakerName,
          className: "DialogueSpeaker"
        }), (0, ZY.jsx)("p", {
          className: "DialogueLine",
          children: lY.map(((YY, QY) => 1 === YY.length && "space" === YY[0].kind ? YY[0].text : (0, ZY.jsx)("span", {
            className: "DialogueGlue",
            children: YY.map(((YY, QY) => (0, ZY.jsx)(FY, {
              piece: YY
            }, QY)))
          }, QY)))
        })]
      })
    }
    const KY = (0, vY.memo)((function() {
      const YY = (0, yY.k)("dialogue");
      return (0, ZY.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: YY && (0, ZY.jsx)(xY, {
          display: YY
        }, oY(YY))
      })
    }))
  },
  7515: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY
    });
    var lY = bY(64),
      HY = bY(438),
      vY = bY(2676),
      qY = bY(1418);

    function BY(YY) {
      let {
        text: QY
      } = YY;
      const bY = [];
      let BY = "";
      return (0, HY.pc)(QY).forEach(((YY, QY) => {
        if ("string" === typeof YY || !(0, vY.f)(YY.icon)) return void(BY += "string" === typeof YY ? YY : YY.icon);
        const HY = Math.max(0, BY.trimEnd().search(/\S{1,12}$/));
        bY.push((0, qY.jsxs)(lY.Fragment, {
          children: [BY.slice(0, HY), (0, qY.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [BY.slice(HY), (0, qY.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": YY.icon,
              children: (0, qY.jsx)(vY.d, {
                itemName: YY.icon,
                amount: 0
              })
            })]
          })]
        }, QY)), BY = ""
      })), bY.push(BY), (0, qY.jsx)(qY.Fragment, {
        children: bY
      })
    }
  },
  7435: (YY, QY, bY) => {
    bY.d(QY, {
      h: () => eY,
      e: () => KY
    });
    var lY = bY(64),
      HY = bY(1897),
      vY = bY(2503),
      qY = bY(7437),
      BY = bY(1418);
    const VY = (0, lY.memo)((function(YY) {
      let {
        initialParameters: QY
      } = YY;
      const bY = (0, lY.useRef)(null),
        HY = (0, lY.useRef)(null),
        VY = (0, lY.useRef)(0),
        yY = (0, lY.useRef)(null),
        pY = QY.description,
        ZY = QY.zb,
        {
          scale: fY,
          rotation: CY
        } = null !== QY && void 0 !== QY ? QY : {},
        oY = (0, qY.d)();
      return (0, lY.useEffect)((() => {
        const YY = oY.onFrame((() => {
          const YY = oY.getState();
          if (!YY.isActive || !bY.current || !HY.current) return;
          const QY = YY.state;
          if (bY.current.value = QY.progress, QY.clickCount > VY.current) {
            VY.current = QY.clickCount;
            const YY = HY.current;
            YY.classList.add("pulse"), yY.current = setTimeout((() => {
              YY.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(yY.current), YY()
        }
      }), [oY]), (0, BY.jsx)(BY.Fragment, {
        children: (0, BY.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== fY && {
              "--scale": fY
            },
            ...null !== CY && {
              "--rotation": `${CY}deg`
            }
          },
          children: [(0, BY.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: bY
          }), (0, BY.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: HY,
            children: (0, BY.jsx)(vY.b, {
              text: [{
                icon: ZY
              }]
            })
          }), (0, BY.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, BY.jsx)(vY.b, {
              text: pY
            })
          })]
        })
      })
    }));
    var yY = bY(1391),
      pY = bY.n(yY);
    const ZY = 2 * Math.PI * 90,
      fY = (0, lY.memo)((function(YY) {
        let {
          initialParameters: QY
        } = YY;
        const bY = (0, lY.useRef)(null),
          HY = (0, lY.useRef)(null),
          VY = (0, lY.useRef)(null),
          yY = QY.label,
          fY = QY.icon,
          CY = QY.Ob,
          {
            scale: oY,
            rotation: FY,
            Wb: xY
          } = null !== QY && void 0 !== QY ? QY : {},
          KY = (0, qY.d)();
        return (0, lY.useEffect)((() => {
          const YY = KY.onFrame((() => {
            var YY, QY;
            const lY = KY.getState();
            if (!lY.isActive || !HY.current) return;
            const vY = lY.state,
              qY = null !== (YY = vY.timeRemaining) && void 0 !== YY ? YY : 0,
              BY = null !== (QY = vY.ub) && void 0 !== QY ? QY : 1,
              yY = ZY * (1 - qY / BY);
            HY.current.style.strokeDashoffset = `${yY}`, bY.current && (bY.current.style.opacity = qY > 0 ? "1" : "0"), VY.current && CY && (VY.current.textContent = `${(qY/1e3).toFixed(1)}s`)
          }));
          return () => {
            YY()
          }
        }), [KY, CY]), (0, BY.jsxs)("div", {
          className: "QTETimedClick",
          ref: bY,
          style: {
            ...null !== oY && {
              "--scale": oY
            },
            ...null !== FY && {
              "--rotation": `${FY}deg`
            }
          },
          children: [(0, BY.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, BY.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, BY.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, BY.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: ZY,
                ref: HY
              })]
            }), (0, BY.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, BY.jsx)(vY.b, {
                text: [{
                  icon: fY
                }],
                className: pY()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: xY
                })
              })
            })]
          }), (0, BY.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, BY.jsx)(vY.b, {
              text: yY,
              className: "QTETimedClickLabelText"
            }), CY && (0, BY.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: VY
            })]
          })]
        })
      })),
      CY = (0, lY.memo)((function(YY) {
        let {
          initialParameters: QY
        } = YY;
        const bY = (0, lY.useRef)(null),
          HY = (0, lY.useRef)(null),
          VY = (0, lY.useRef)(null),
          yY = (0, lY.useRef)(!1),
          pY = QY.description,
          ZY = null === QY || void 0 === QY ? void 0 : QY.icon,
          fY = (0, qY.d)();
        return (0, lY.useEffect)((() => {
          const YY = fY.onFrame((() => {
            const YY = fY.getState();
            if (!YY.isActive) return;
            const QY = YY.state;
            if (bY.current) {
              const YY = 100 * (QY.catchZonePosition - QY.Eb / 2);
              bY.current.style.left = `${YY}%`, bY.current.style.width = 100 * QY.Eb + "%", QY.isCatching !== yY.current && (yY.current = QY.isCatching, QY.isCatching ? bY.current.classList.add("catching") : bY.current.classList.remove("catching"))
            }
            HY.current && (HY.current.style.left = 100 * QY.moverPosition + "%"), VY.current && (VY.current.value = QY.progress)
          }));
          return () => {
            YY()
          }
        }), [fY]), (0, BY.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, BY.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, BY.jsx)(vY.b, {
              text: pY
            })
          }), (0, BY.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: VY
          }), (0, BY.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, BY.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: bY
            }), (0, BY.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: HY,
              children: (0, BY.jsx)("span", {
                children: ZY && (0, BY.jsx)(vY.b, {
                  text: [{
                    icon: ZY,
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
    var oY = bY(739);
    const FY = (0, lY.memo)((function(YY) {
        let {
          initialParameters: QY
        } = YY;
        const bY = (0, lY.useRef)(null),
          HY = QY.label,
          VY = QY.ab,
          {
            icon: yY,
            scale: pY,
            rotation: ZY
          } = null !== QY && void 0 !== QY ? QY : {},
          fY = 100 * (.5 - VY / 2),
          CY = 100 * VY,
          FY = (0, qY.d)();
        return (0, lY.useEffect)((() => {
          const YY = FY.onFrame((() => {
            const YY = FY.getState();
            if (!YY.isActive || !bY.current) return;
            const QY = YY.state;
            bY.current.style.left = 100 * QY.markerPosition + "%"
          }));
          return () => {
            YY()
          }
        }), [FY]), (0, BY.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, oY.E)(pY) && {
              "--scale": pY
            },
            ...!(0, oY.E)(ZY) && {
              "--rotation": `${ZY}deg`
            }
          },
          children: [yY && (0, BY.jsx)(vY.b, {
            text: [{
              icon: yY
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, BY.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, BY.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${fY}%`,
                width: `${CY}%`
              }
            }), (0, BY.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: bY
            })]
          }), (0, BY.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, BY.jsx)(vY.b, {
              text: HY
            })
          })]
        })
      })),
      xY = (0, lY.memo)((function(YY) {
        let {
          initialParameters: QY
        } = YY;
        const bY = (0, lY.useRef)(null),
          [HY, VY] = (0, lY.useState)((() => new Array(QY.Tb).fill("pending"))),
          [yY, pY] = (0, lY.useState)((() => {
            const YY = QY.Jb;
            return (0, oY.E)(YY) || YY <= 0 ? [] : new Array(YY).fill("pending")
          })),
          ZY = QY.label,
          {
            icon: fY
          } = QY,
          CY = (0, lY.useRef)(0),
          FY = (0, lY.useRef)(0),
          xY = (0, lY.useRef)([]),
          KY = (0, qY.d)();
        return (0, lY.useEffect)((() => {
          const YY = KY.onFrame((() => {
            const YY = KY.getState();
            if (!YY.isActive || !bY.current) return;
            const QY = YY.state,
              lY = 30 + 60 * QY.outerCircleProgress;
            if (bY.current.setAttribute("r", String(lY)), !0 === QY.lastClickResult && QY.successes > CY.current) {
              bY.current.classList.remove("QTERhythmClickOuterCircle--miss"), bY.current.classList.add("QTERhythmClickOuterCircle--hit");
              const YY = setTimeout((() => {
                var YY;
                null === (YY = bY.current) || void 0 === YY || YY.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              xY.current.push(YY)
            } else if (!1 === QY.lastClickResult && QY.misses > FY.current) {
              bY.current.classList.remove("QTERhythmClickOuterCircle--hit"), bY.current.classList.add("QTERhythmClickOuterCircle--miss");
              const YY = setTimeout((() => {
                var YY;
                null === (YY = bY.current) || void 0 === YY || YY.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              xY.current.push(YY)
            }
            QY.successes === CY.current && QY.misses === FY.current || (CY.current = QY.successes, FY.current = QY.misses, VY((YY => {
              const bY = [...YY];
              for (let lY = 0; lY < QY.Tb; lY++) bY[lY] = lY < QY.successes ? "success" : "pending";
              return bY
            })), pY((YY => {
              if (0 === YY.length) return YY;
              const bY = [...YY];
              for (let lY = 0; lY < bY.length; lY++) bY[lY] = lY < QY.misses ? "miss" : "pending";
              return bY
            })))
          }));
          return () => {
            YY();
            for (const YY of xY.current) clearTimeout(YY);
            xY.current = []
          }
        }), [KY]), (0, BY.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, BY.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: HY.map(((YY, QY) => (0, BY.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === YY ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, QY)))
          }), (0, BY.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, BY.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, BY.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, BY.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: bY
              })]
            }), fY && (0, BY.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, BY.jsx)(vY.b, {
                text: [{
                  icon: fY
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), yY.length > 0 && (0, BY.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: yY.map(((YY, QY) => (0, BY.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === YY ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, QY)))
          }), (0, BY.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, BY.jsx)(vY.b, {
              text: ZY
            })
          })]
        })
      }));

    function KY(YY) {
      let {
        qte: QY
      } = YY;
      switch (QY.type) {
        case "progressBar":
          return (0, BY.jsx)(VY, {
            initialParameters: QY.parameters
          });
        case "timedClick":
          return (0, BY.jsx)(fY, {
            initialParameters: QY.parameters
          });
        case "gravityBar":
          return (0, BY.jsx)(CY, {
            initialParameters: QY.parameters
          });
        case "precisionBar":
          return (0, BY.jsx)(FY, {
            initialParameters: QY.parameters
          });
        case "rhythmClick":
          return (0, BY.jsx)(xY, {
            initialParameters: QY.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const eY = (0, lY.memo)((function() {
      const [YY, QY] = (0, lY.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, HY.e)("qteStateUpdated", (YY => {
        QY(YY)
      })), YY.isActive && YY.type ? (0, BY.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, BY.jsx)(KY, {
          qte: YY
        })
      }) : null
    }))
  },
  7437: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => VY
    });
    var lY = bY(64),
      HY = bY(1636),
      vY = bY(7440);
    const qY = {
        getState: () => vY.d.getCurrentState(),
        onFrame: HY.O
      },
      BY = (0, lY.createContext)(qY);

    function VY() {
      return (0, lY.useContext)(BY)
    }
  },
  7523: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => iY,
      g: () => zY
    });
    var lY = bY(7531),
      HY = bY(438);
    const vY = 120,
      qY = 260,
      BY = 1.15,
      VY = 1.2,
      yY = 2,
      pY = 1.08,
      ZY = .8,
      fY = .95,
      CY = 8,
      oY = "[\"')\\]\u300d\u300f\uff09]*",
      FY = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${oY}$`),
      xY = new RegExp(`[?\uff1f]${oY}$`),
      KY = new RegExp(`[!\uff01]${oY}$`),
      eY = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      DY = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      GY = new RegExp(`[${DY}]`),
      AY = new RegExp(`[${DY}]|[^${DY}]+`, "g"),
      LY = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function mY(YY) {
      let QY = 2166136261;
      for (let bY = 0; bY < YY.length; bY++) QY ^= YY.charCodeAt(bY), QY = Math.imul(QY, 16777619);
      return (QY >>> 0) / 4294967295 * 2 - 1
    }

    function PY(YY) {
      var QY;
      if (GY.test(YY)) return 1;
      const bY = YY.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        lY = bY.replace(/[^0-9]/g, "");
      if (lY.length > 0 && !/\p{L}/u.test(bY)) return Math.min(lY.length, 4);
      const HY = null !== (QY = bY.match(LY)) && void 0 !== QY ? QY : [];
      if (0 === HY.length) {
        var vY, qY;
        const YY = null !== (vY = null === (qY = bY.match(/\p{L}/gu)) || void 0 === qY ? void 0 : qY.length) && void 0 !== vY ? vY : 0;
        return 0 === YY ? 0 : Math.min(Math.max(1, Math.round(YY / 2.5)), CY)
      }
      const BY = bY.replace(/[^\p{L}]/gu, ""),
        VY = HY.length > 1 && "e" === HY.at(-1) && BY.endsWith("e") && !BY.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(YY.replace(/[^\p{L}]/gu, ""));
      return Math.min(HY.length - (VY ? 1 : 0), CY)
    }

    function rY(YY) {
      return YY.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function jY(YY) {
      const QY = YY.replace(/[^\p{L}]/gu, "");
      return QY.length >= 2 && QY === QY.toUpperCase() && QY !== QY.toLowerCase()
    }

    function cY(YY, QY) {
      var bY;
      const CY = QY && (0, lY.h)(QY),
        oY = null !== (bY = null === CY || void 0 === CY ? void 0 : CY.syllableMs) && void 0 !== bY ? bY : lY.b,
        DY = function(YY) {
          const QY = [];
          for (const lY of (0, HY.pc)(YY))
            if ("string" === typeof lY)
              for (const YY of lY.split(/(\s+)/)) {
                if ("" === YY) continue;
                if (/^\s+$/.test(YY)) {
                  QY.push({
                    kind: "space",
                    text: YY
                  });
                  continue
                }
                if (!GY.test(YY)) {
                  QY.push({
                    kind: "word",
                    text: YY,
                    delayMs: 0
                  });
                  continue
                }
                let lY = !0;
                for (const HY of null !== (bY = YY.match(AY)) && void 0 !== bY ? bY : []) {
                  var bY;
                  const YY = QY.at(-1);
                  lY || "word" !== (null === YY || void 0 === YY ? void 0 : YY.kind) || GY.test(HY) || /[\p{L}\p{N}]/u.test(HY) ? (lY || QY.push({
                    kind: "space",
                    text: "\u200b"
                  }), QY.push({
                    kind: "word",
                    text: HY,
                    delayMs: 0
                  }), lY = !1) : YY.text += HY
                }
              } else QY.push({
                kind: "icon",
                text: lY.icon,
                delayMs: 0
              });
          return QY
        }(YY),
        LY = [];
      let cY = [];
      for (const lY of DY) "space" !== lY.kind && (cY.push(lY), FY.test(lY.text) && (LY.push(cY), cY = []));
      LY.push(cY);
      const hY = [];
      let wY = 0;
      for (const lY of LY) {
        var dY, gY;
        const YY = null !== (dY = null === (gY = lY.at(-1)) || void 0 === gY ? void 0 : gY.text) && void 0 !== dY ? dY : "",
          QY = xY.test(YY),
          bY = KY.test(YY),
          HY = lY.map((YY => "word" === YY.kind ? PY(YY.text) : 1)),
          DY = HY.findLastIndex((YY => YY > 0));
        for (const [xY, KY] of lY.entries()) {
          const YY = "word" === KY.kind,
            lY = HY[xY];
          KY.delayMs = wY;
          for (let HY = 0; CY && HY < lY; HY++) {
            const {
              intonation: vY
            } = CY;
            let qY = DY > 0 ? -vY.declineSemitones * (xY / DY) : 0;
            qY += mY(`${rY(KY.text)}|${HY}`) * vY.variationSemitones;
            const FY = Math.min(1, vY.variationSemitones);
            let eY = CY.glideSemitones,
              GY = 1;
            bY && (qY += vY.exclaimLiftSemitones, GY *= BY), QY && xY === DY && (qY += vY.questionRiseSemitones * (lY > 1 ? .5 + .5 * HY / (lY - 1) : 1), HY === lY - 1 && (eY = Math.abs(eY) + vY.questionRiseSemitones / 2)), YY && jY(KY.text) && (qY += yY * FY, GY *= VY), lY > 1 && 0 === HY && (qY += ZY * FY, GY *= pY), hY.push({
              atMs: wY + HY * oY,
              semitones: qY,
              glideSemitones: eY,
              durationMs: HY < lY - 1 ? Math.min(CY.durationMs, oY * fY) : CY.durationMs,
              level: GY
            })
          }
          wY += lY * oY + (FY.test(KY.text) ? qY : eY.test(KY.text) ? vY : 0)
        }
      }
      return {
        pieces: DY.map((YY => "space" === YY.kind ? YY : "icon" === YY.kind ? {
          kind: "icon",
          icon: YY.text,
          delayMs: YY.delayMs
        } : {
          kind: "word",
          text: YY.text,
          delayMs: YY.delayMs
        })),
        blips: hY
      }
    }
    var hY = bY(1517),
      wY = bY(1561),
      dY = bY(2553);

    function gY(YY) {
      if ("string" === typeof YY) return YY;
      const QY = wY.g.get().getCurrentLanguageCode();
      return (0, hY.r)(QY, YY.translationKey, (0, hY.q)(YY.params, dY.d.shown))
    }

    function zY(YY) {
      const QY = void 0 === YY.voice ? null : (0, lY.k)(YY.voice),
        bY = QY && (0, lY.h)(QY);
      return {
        plan: cY(gY(YY.line), bY),
        synth: bY
      }
    }

    function iY(YY) {
      const QY = [];
      let bY = [];
      for (const [HY, vY] of YY.entries()) {
        var lY;
        "space" === vY.kind && (" " !== vY.text || "icon" !== (null === (lY = YY[HY + 1]) || void 0 === lY ? void 0 : lY.kind)) ? (bY.length > 0 && QY.push(bY), QY.push([vY]), bY = []) : bY.push(vY)
      }
      return bY.length > 0 && QY.push(bY), QY
    }
  },
  7440: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => GY,
      e: () => KY
    });
    var lY = bY(1755),
      HY = bY(18);
    var vY = bY(446);
    var qY = bY(739);
    var BY = bY(4127),
      VY = bY(7443),
      yY = bY(7471),
      pY = bY(7484);
    class ZY {
      constructor(YY, QY, bY, lY, HY, vY) {
        this.id = YY, this.type = QY, this.parameters = bY, this.tearDownNotification = lY, this.onDonePromise = HY, this.resolveRequest = vY
      }
    }
    const fY = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class CY {
      constructor(YY, QY, bY, lY, HY, vY) {
        this.id = YY, this.type = QY, this.parameters = bY, this.resolveRequest = lY, this.onDonePromise = HY, this.tearDownNotification = vY, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const qY = KY[QY];
        if (!qY) throw console.error(`No QTE implementation registered for type: ${QY}`), new Error(`No QTE implementation registered for type: ${QY}`);
        this.implementation = new qY(bY, (YY => {
          this.isCompleted = !0, this.resolveRequest(YY)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = HY.n.subscribe("QTEMouseState", (YY => {
          let {
            isDown: QY
          } = YY;
          this.isCompleted || this.implementation.handleMouseInput(QY)
        })), this.stopInputActions = (0, yY.h)((YY => {
          this.isCompleted || !fY.has(YY.action) && !(0, yY.e)(YY) || this.implementation.handleMouseInput(YY.down)
        })), this.tickSub = HY.n.subscribe("noaTick", (YY => {
          if (this.isCompleted) return;
          const QY = YY / 1e3;
          this.implementation.handleTick(QY)
        })), this.stopShellTicks = (0, VY.x)((() => {
          this.isCompleted || this.implementation.handleTick(BY.s / 1e3)
        }))
      }
      cleanup() {
        var YY, QY;
        this.mouseSub && (HY.n.unsubscribe(this.mouseSub), this.mouseSub = null), null === (YY = this.stopInputActions) || void 0 === YY || YY.call(this), this.stopInputActions = null, null === (QY = this.stopShellTicks) || void 0 === QY || QY.call(this), this.stopShellTicks = null, this.tickSub && (HY.n.unsubscribe(this.tickSub), this.tickSub = null)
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
    const oY = new lY.c,
      FY = new Map;
    let xY = null;
    const KY = {
      progressBar: class {
        constructor(YY, QY, bY) {
          var lY, HY, vY, qY;
          this.resolveRequest = QY, this.tearDownNotification = bY, this.progress = 0, this.hb = void 0, this.wb = void 0, this.gb = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const BY = YY;
          this.hb = null !== (lY = BY.hb) && void 0 !== lY ? lY : .075, this.wb = null !== (HY = BY.wb) && void 0 !== HY ? HY : 1, this.progress = null !== (vY = BY.cb) && void 0 !== vY ? vY : 30, this.gb = null !== (qY = BY.gb) && void 0 !== qY && qY, this.parameters = BY
        }
        handleMouseInput(YY) {
          YY && !this.isCompleted && (this.clickCount++, this.progress += this.wb, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.hb, this.gb && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(YY) {
          this.isCompleted = !0, this.resolveRequest(YY)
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
        constructor(YY, QY, bY) {
          var lY;
          this.resolveRequest = QY, this.tearDownNotification = bY, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = YY, this.timeWindowMs = null !== (lY = this.parameters.ub) && void 0 !== lY ? lY : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(YY) {
          if (!YY || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(YY) {
          this.isCompleted = !0, this.resolveRequest(YY)
        }
        getState() {
          const YY = Date.now() - this.startTime,
            QY = Math.max(0, this.timeWindowMs - YY);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: QY,
              ub: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(YY, QY, bY) {
          var lY;
          this.resolveRequest = QY, this.tearDownNotification = bY, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const HY = YY;
          this.parameters = {
            ...HY,
            Eb: vY.d.clamp(HY.Eb, .05, 1)
          }, this.progress = null !== (lY = HY.cb) && void 0 !== lY ? lY : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(YY) {
          this.isMouseDown = YY
        }
        handleTick(YY) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(YY))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const YY = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += YY * this.parameters.Ub * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const YY = vY.d.clamp(1 - .7 * this.parameters.Nb, 0, 1.4);
          return Math.floor(60 * YY + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Ib : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = vY.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const YY = this.parameters.Eb / 2,
            QY = YY,
            bY = 1 - YY;
          this.catchZonePosition <= QY ? (this.catchZonePosition = QY, this.catchZoneVelocity = 0) : this.catchZonePosition >= bY && (this.catchZonePosition = bY, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const YY = this.parameters.Eb / 2;
          return this.moverPosition >= this.catchZonePosition - YY && this.moverPosition <= this.catchZonePosition + YY
        }
        updateProgress(YY) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.sb * YY : this.progress -= this.parameters.nb * YY, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.gb && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(YY) {
          this.isCompleted = !0, this.resolveRequest(YY)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Eb: this.parameters.Eb,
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
        constructor(YY, QY, bY) {
          var lY, HY, qY, BY, VY;
          this.resolveRequest = QY, this.tearDownNotification = bY, this.startTime = void 0, this.speed = void 0, this.ab = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const yY = YY;
          this.parameters = {
            ...yY,
            speed: null !== (lY = yY.speed) && void 0 !== lY ? lY : .5,
            ab: vY.d.clamp(yY.ab, .05, 1),
            label: null !== (HY = yY.label) && void 0 !== HY ? HY : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (qY = yY.icon) && void 0 !== qY ? qY : null,
            scale: null !== (BY = yY.scale) && void 0 !== BY ? BY : 1,
            rotation: null !== (VY = yY.rotation) && void 0 !== VY ? VY : 0
          }, this.speed = this.parameters.speed, this.ab = this.parameters.ab, this.startTime = Date.now()
        }
        handleMouseInput(YY) {
          if (YY) {
            this.updateMarkerPosition();
            const YY = Math.abs(this.markerPosition - .5) <= this.ab / 2;
            this.complete(YY)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const YY = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = YY <= .5 ? 2 * YY : 2 - 2 * YY
        }
        complete(YY) {
          this.isCompleted = !0, this.resolveRequest(YY)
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
        constructor(YY, QY, bY) {
          this.resolveRequest = QY, this.tearDownNotification = bY, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = YY, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(YY) {
          if (!YY || this.isCompleted) return;
          const QY = this.getOuterCircleProgress();
          if (QY <= this.parameters.Sb && QY >= -this.parameters.Sb) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Tb) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, qY.E)(this.parameters.Jb) && this.misses > this.parameters.Jb ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Sb && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Rb
        }
        complete(YY) {
          this.isCompleted = !0, this.resolveRequest(YY)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Tb: this.parameters.Tb,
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

    function eY() {
      (0, pY.f)(BY.x.Qte, xY ? BY.x.Qte : 0), xY ? HY.n.Rp("qteStateUpdated", xY.getState()) : HY.n.Rp("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class DY {
      constructor(YY, QY) {
        this.resultPromise = YY, this.tearDownQTE = QY
      }
      static create(YY, QY, bY) {
        const lY = Promise.race([YY, QY]);
        return new DY(lY, bY)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class GY {
      static queueQTE(YY, QY, bY) {
        let lY, HY;
        const vY = new Promise((YY => {
            lY = YY
          })),
          qY = new Promise((YY => {
            HY = () => {
              YY("qteTornDown")
            }
          })),
          BY = Promise.race([vY, qY]).then((() => {})),
          VY = new ZY(YY, QY, bY, HY, BY, lY);
        return FY.set(YY, VY), oY.enqueue(VY), xY || this.processNextQTE(), DY.create(vY, qY, HY)
      }
      static async processNextQTE() {
        if (xY || oY.isEmpty()) return void(oY.isEmpty() && xY && (xY = null, eY()));
        const YY = await oY.dequeue();
        if (!FY.has(YY.id)) return void await this.processNextQTE();
        FY.delete(YY.id);
        const QY = new CY(YY.id, YY.type, YY.parameters, YY.resolveRequest, YY.onDonePromise, YY.tearDownNotification);
        xY = QY, eY();
        try {
          await QY.waitUntilDone()
        } catch (bY) {
          console.error("Error while waiting for QTE to resolve:", bY.stack)
        }
        xY === QY && (xY.cleanup(), xY = null, eY()), await this.processNextQTE()
      }
      static cancelQTE(YY) {
        if (xY && xY.id === YY) return xY.tearDown(), xY = null, eY(), void this.processNextQTE();
        const QY = FY.get(YY);
        QY && (FY.delete(YY), QY.tearDownNotification())
      }
      static getCurrentState() {
        return xY ? xY.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        xY && (xY.tearDown(), xY = null), FY.forEach(((YY, QY) => {
          this.cancelQTE(QY)
        })), oY.emptyQueue(), FY.clear(), eY()
      }
    }
  },
  7498: (YY, QY, bY) => {
    function lY(YY) {
      return `#${[0,1,2].map((QY=>Math.round(Math.min(255,Math.max(0,YY[QY]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function HY(YY) {
      return [parseInt(YY.slice(1, 3), 16), parseInt(YY.slice(3, 5), 16), parseInt(YY.slice(5, 7), 16)]
    }
    bY.d(QY, {
      c: () => HY,
      g: () => lY
    })
  },
  7531: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY,
      e: () => lY,
      g: () => vY,
      h: () => VY,
      k: () => qY
    });
    const lY = ["sine", "triangle", "square", "sawtooth"],
      HY = 55,
      vY = {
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

    function qY(YY) {
      return "string" !== typeof YY ? YY : Object.hasOwn(vY, YY) ? vY[YY] : null
    }

    function BY(YY, QY, bY) {
      return Math.min(bY, Math.max(QY, YY))
    }

    function VY(YY) {
      const QY = BY(YY.durationMs, 10, 500),
        bY = BY(YY.attackMs, 0, QY),
        {
          intonation: HY
        } = YY;
      return {
        waveform: lY.includes(YY.waveform) ? YY.waveform : "sine",
        pitchHz: BY(YY.pitchHz, 20, 4e3),
        glideSemitones: BY(YY.glideSemitones, -24, 24),
        durationMs: QY,
        attackMs: bY,
        releaseMs: BY(YY.releaseMs, 0, QY - bY),
        lowpassHz: null === YY.lowpassHz ? null : BY(YY.lowpassHz, 20, 2e4),
        volume: BY(YY.volume, 0, 2),
        intonation: {
          variationSemitones: BY(HY.variationSemitones, 0, 6),
          declineSemitones: BY(HY.declineSemitones, 0, 12),
          questionRiseSemitones: BY(HY.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: BY(HY.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: BY(YY.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);