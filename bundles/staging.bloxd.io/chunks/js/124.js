export const id = 124;
export const ids = [124];
export const modules = {
  7847: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Dk,
      e: () => bk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(1528),
      Tk = jk(7851),
      ck = jk(2571),
      yk = jk(4311),
      Uk = jk(7853),
      Ak = jk(1413);
    const Ck = new WeakMap;
    let Ek = 0;

    function Gk(kk) {
      let Rk = Ck.get(kk);
      return void 0 === Rk && (Rk = Ek++, Ck.set(kk, Rk)), Rk
    }

    function Lk(kk) {
      let {
        piece: Rk
      } = kk;
      return "space" === Rk.kind ? (0, Ak.jsx)(Ak.Fragment, {
        children: Rk.text
      }) : (0, Ak.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Rk.delayMs}ms`
        },
        children: (0, Ak.jsx)(Tk.d, {
          text: "icon" === Rk.kind ? `[[${Rk.icon}]]` : Rk.text
        })
      })
    }

    function Dk(kk) {
      let {
        display: Rk
      } = kk;
      const {
        selectedLanguage: jk
      } = (0, wk.D)(), rk = (0, Qk.useMemo)((() => (0, Uk.d)((0, Uk.e)(Rk).plan.pieces)), [Rk, jk.code]);
      return (0, Ak.jsxs)("div", {
        className: Yk()("Dialogue", {
          DialogueAnimateIn: !1 !== Rk.animateIn
        }),
        children: [Rk.speakerName && (0, Ak.jsx)(ck.e, {
          text: Rk.speakerName,
          className: "DialogueSpeaker"
        }), (0, Ak.jsx)("p", {
          className: "DialogueLine",
          children: rk.map(((kk, Rk) => 1 === kk.length && "space" === kk[0].kind ? kk[0].text : (0, Ak.jsx)("span", {
            className: "DialogueGlue",
            children: kk.map(((kk, Rk) => (0, Ak.jsx)(Lk, {
              piece: kk
            }, Rk)))
          }, Rk)))
        })]
      })
    }
    const bk = (0, Qk.memo)((function() {
      const kk = (0, yk.i)("dialogue");
      return (0, Ak.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: kk && (0, Ak.jsx)(Dk, {
          display: kk
        }, Gk(kk))
      })
    }))
  },
  7851: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk
    });
    var rk = jk(76),
      Yk = jk(460),
      Qk = jk(2757),
      wk = jk(1413);

    function Tk(kk) {
      let {
        text: Rk
      } = kk;
      const jk = [];
      let Tk = "";
      return (0, Yk.sc)(Rk).forEach(((kk, Rk) => {
        if ("string" === typeof kk || !(0, Qk.g)(kk.icon)) return void(Tk += "string" === typeof kk ? kk : kk.icon);
        const Yk = Math.max(0, Tk.trimEnd().search(/\S{1,12}$/));
        jk.push((0, wk.jsxs)(rk.Fragment, {
          children: [Tk.slice(0, Yk), (0, wk.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Tk.slice(Yk), (0, wk.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": kk.icon,
              children: (0, wk.jsx)(Qk.c, {
                itemName: kk.icon,
                amount: 0
              })
            })]
          })]
        }, Rk)), Tk = ""
      })), jk.push(Tk), (0, wk.jsx)(wk.Fragment, {
        children: jk
      })
    }
  },
  7774: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Bk,
      b: () => bk
    });
    var rk = jk(76),
      Yk = jk(1963),
      Qk = jk(2571),
      wk = jk(7779),
      Tk = jk(1413);
    const ck = (0, rk.memo)((function(kk) {
      let {
        initialParameters: Rk
      } = kk;
      const jk = (0, rk.useRef)(null),
        Yk = (0, rk.useRef)(null),
        ck = (0, rk.useRef)(0),
        yk = (0, rk.useRef)(null),
        Uk = Rk.description,
        Ak = Rk.yQ,
        {
          scale: Ck,
          rotation: Ek
        } = null !== Rk && void 0 !== Rk ? Rk : {},
        Gk = (0, wk.d)();
      return (0, rk.useEffect)((() => {
        const kk = Gk.onFrame((() => {
          const kk = Gk.getState();
          if (!kk.isActive || !jk.current || !Yk.current) return;
          const Rk = kk.state;
          if (jk.current.value = Rk.progress, Rk.clickCount > ck.current) {
            ck.current = Rk.clickCount;
            const kk = Yk.current;
            kk.classList.add("pulse"), yk.current = setTimeout((() => {
              kk.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(yk.current), kk()
        }
      }), [Gk]), (0, Tk.jsx)(Tk.Fragment, {
        children: (0, Tk.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== Ck && {
              "--scale": Ck
            },
            ...null !== Ek && {
              "--rotation": `${Ek}deg`
            }
          },
          children: [(0, Tk.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: jk
          }), (0, Tk.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: Yk,
            children: (0, Tk.jsx)(Qk.e, {
              text: [{
                icon: Ak
              }]
            })
          }), (0, Tk.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, Tk.jsx)(Qk.e, {
              text: Uk
            })
          })]
        })
      })
    }));
    var yk = jk(1383),
      Uk = jk.n(yk);
    const Ak = 2 * Math.PI * 90,
      Ck = (0, rk.memo)((function(kk) {
        let {
          initialParameters: Rk
        } = kk;
        const jk = (0, rk.useRef)(null),
          Yk = (0, rk.useRef)(null),
          ck = (0, rk.useRef)(null),
          yk = Rk.label,
          Ck = Rk.icon,
          Ek = Rk.CQ,
          {
            scale: Gk,
            rotation: Lk,
            EQ: Dk
          } = null !== Rk && void 0 !== Rk ? Rk : {},
          bk = (0, wk.d)();
        return (0, rk.useEffect)((() => {
          const kk = bk.onFrame((() => {
            var kk, Rk;
            const rk = bk.getState();
            if (!rk.isActive || !Yk.current) return;
            const Qk = rk.state,
              wk = null !== (kk = Qk.timeRemaining) && void 0 !== kk ? kk : 0,
              Tk = null !== (Rk = Qk.AQ) && void 0 !== Rk ? Rk : 1,
              yk = Ak * (1 - wk / Tk);
            Yk.current.style.strokeDashoffset = `${yk}`, jk.current && (jk.current.style.opacity = wk > 0 ? "1" : "0"), ck.current && Ek && (ck.current.textContent = `${(wk/1e3).toFixed(1)}s`)
          }));
          return () => {
            kk()
          }
        }), [bk, Ek]), (0, Tk.jsxs)("div", {
          className: "QTETimedClick",
          ref: jk,
          style: {
            ...null !== Gk && {
              "--scale": Gk
            },
            ...null !== Lk && {
              "--rotation": `${Lk}deg`
            }
          },
          children: [(0, Tk.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, Tk.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, Tk.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, Tk.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: Ak,
                ref: Yk
              })]
            }), (0, Tk.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, Tk.jsx)(Qk.e, {
                text: [{
                  icon: Ck
                }],
                className: Uk()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: Dk
                })
              })
            })]
          }), (0, Tk.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, Tk.jsx)(Qk.e, {
              text: yk,
              className: "QTETimedClickLabelText"
            }), Ek && (0, Tk.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: ck
            })]
          })]
        })
      })),
      Ek = (0, rk.memo)((function(kk) {
        let {
          initialParameters: Rk
        } = kk;
        const jk = (0, rk.useRef)(null),
          Yk = (0, rk.useRef)(null),
          ck = (0, rk.useRef)(null),
          yk = (0, rk.useRef)(!1),
          Uk = Rk.description,
          Ak = null === Rk || void 0 === Rk ? void 0 : Rk.icon,
          Ck = (0, wk.d)();
        return (0, rk.useEffect)((() => {
          const kk = Ck.onFrame((() => {
            const kk = Ck.getState();
            if (!kk.isActive) return;
            const Rk = kk.state;
            if (jk.current) {
              const kk = 100 * (Rk.catchZonePosition - Rk.LQ / 2);
              jk.current.style.left = `${kk}%`, jk.current.style.width = 100 * Rk.LQ + "%", Rk.isCatching !== yk.current && (yk.current = Rk.isCatching, Rk.isCatching ? jk.current.classList.add("catching") : jk.current.classList.remove("catching"))
            }
            Yk.current && (Yk.current.style.left = 100 * Rk.moverPosition + "%"), ck.current && (ck.current.value = Rk.progress)
          }));
          return () => {
            kk()
          }
        }), [Ck]), (0, Tk.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, Tk.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, Tk.jsx)(Qk.e, {
              text: Uk
            })
          }), (0, Tk.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: ck
          }), (0, Tk.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, Tk.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: jk
            }), (0, Tk.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: Yk,
              children: (0, Tk.jsx)("span", {
                children: Ak && (0, Tk.jsx)(Qk.e, {
                  text: [{
                    icon: Ak,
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
    var Gk = jk(776);
    const Lk = (0, rk.memo)((function(kk) {
        let {
          initialParameters: Rk
        } = kk;
        const jk = (0, rk.useRef)(null),
          Yk = Rk.label,
          ck = Rk.SQ,
          {
            icon: yk,
            scale: Uk,
            rotation: Ak
          } = null !== Rk && void 0 !== Rk ? Rk : {},
          Ck = 100 * (.5 - ck / 2),
          Ek = 100 * ck,
          Lk = (0, wk.d)();
        return (0, rk.useEffect)((() => {
          const kk = Lk.onFrame((() => {
            const kk = Lk.getState();
            if (!kk.isActive || !jk.current) return;
            const Rk = kk.state;
            jk.current.style.left = 100 * Rk.markerPosition + "%"
          }));
          return () => {
            kk()
          }
        }), [Lk]), (0, Tk.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, Gk.B)(Uk) && {
              "--scale": Uk
            },
            ...!(0, Gk.B)(Ak) && {
              "--rotation": `${Ak}deg`
            }
          },
          children: [yk && (0, Tk.jsx)(Qk.e, {
            text: [{
              icon: yk
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, Tk.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, Tk.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${Ck}%`,
                width: `${Ek}%`
              }
            }), (0, Tk.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: jk
            })]
          }), (0, Tk.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, Tk.jsx)(Qk.e, {
              text: Yk
            })
          })]
        })
      })),
      Dk = (0, rk.memo)((function(kk) {
        let {
          initialParameters: Rk
        } = kk;
        const jk = (0, rk.useRef)(null),
          [Yk, ck] = (0, rk.useState)((() => new Array(Rk.nQ).fill("pending"))),
          [yk, Uk] = (0, rk.useState)((() => {
            const kk = Rk.pQ;
            return (0, Gk.B)(kk) || kk <= 0 ? [] : new Array(kk).fill("pending")
          })),
          Ak = Rk.label,
          {
            icon: Ck
          } = Rk,
          Ek = (0, rk.useRef)(0),
          Lk = (0, rk.useRef)(0),
          Dk = (0, rk.useRef)([]),
          bk = (0, wk.d)();
        return (0, rk.useEffect)((() => {
          const kk = bk.onFrame((() => {
            const kk = bk.getState();
            if (!kk.isActive || !jk.current) return;
            const Rk = kk.state,
              rk = 30 + 60 * Rk.outerCircleProgress;
            if (jk.current.setAttribute("r", String(rk)), !0 === Rk.lastClickResult && Rk.successes > Ek.current) {
              jk.current.classList.remove("QTERhythmClickOuterCircle--miss"), jk.current.classList.add("QTERhythmClickOuterCircle--hit");
              const kk = setTimeout((() => {
                var kk;
                null === (kk = jk.current) || void 0 === kk || kk.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              Dk.current.push(kk)
            } else if (!1 === Rk.lastClickResult && Rk.misses > Lk.current) {
              jk.current.classList.remove("QTERhythmClickOuterCircle--hit"), jk.current.classList.add("QTERhythmClickOuterCircle--miss");
              const kk = setTimeout((() => {
                var kk;
                null === (kk = jk.current) || void 0 === kk || kk.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              Dk.current.push(kk)
            }
            Rk.successes === Ek.current && Rk.misses === Lk.current || (Ek.current = Rk.successes, Lk.current = Rk.misses, ck((kk => {
              const jk = [...kk];
              for (let rk = 0; rk < Rk.nQ; rk++) jk[rk] = rk < Rk.successes ? "success" : "pending";
              return jk
            })), Uk((kk => {
              if (0 === kk.length) return kk;
              const jk = [...kk];
              for (let rk = 0; rk < jk.length; rk++) jk[rk] = rk < Rk.misses ? "miss" : "pending";
              return jk
            })))
          }));
          return () => {
            kk();
            for (const kk of Dk.current) clearTimeout(kk);
            Dk.current = []
          }
        }), [bk]), (0, Tk.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, Tk.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Yk.map(((kk, Rk) => (0, Tk.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === kk ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, Rk)))
          }), (0, Tk.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, Tk.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, Tk.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, Tk.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: jk
              })]
            }), Ck && (0, Tk.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, Tk.jsx)(Qk.e, {
                text: [{
                  icon: Ck
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), yk.length > 0 && (0, Tk.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: yk.map(((kk, Rk) => (0, Tk.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === kk ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, Rk)))
          }), (0, Tk.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, Tk.jsx)(Qk.e, {
              text: Ak
            })
          })]
        })
      }));

    function bk(kk) {
      let {
        qte: Rk
      } = kk;
      switch (Rk.type) {
        case "progressBar":
          return (0, Tk.jsx)(ck, {
            initialParameters: Rk.parameters
          });
        case "timedClick":
          return (0, Tk.jsx)(Ck, {
            initialParameters: Rk.parameters
          });
        case "gravityBar":
          return (0, Tk.jsx)(Ek, {
            initialParameters: Rk.parameters
          });
        case "precisionBar":
          return (0, Tk.jsx)(Lk, {
            initialParameters: Rk.parameters
          });
        case "rhythmClick":
          return (0, Tk.jsx)(Dk, {
            initialParameters: Rk.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const Bk = (0, rk.memo)((function() {
      const [kk, Rk] = (0, rk.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, Yk.e)("qteStateUpdated", (kk => {
        Rk(kk)
      })), kk.isActive && kk.type ? (0, Tk.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, Tk.jsx)(bk, {
          qte: kk
        })
      }) : null
    }))
  },
  7779: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      d: () => ck
    });
    var rk = jk(76),
      Yk = jk(1663),
      Qk = jk(7784);
    const wk = {
        getState: () => Qk.d.getCurrentState(),
        onFrame: Yk.X
      },
      Tk = (0, rk.createContext)(wk);

    function ck() {
      return (0, rk.useContext)(Tk)
    }
  },
  7853: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Xk,
      e: () => tk
    });
    var rk = jk(7862),
      Yk = jk(460);
    const Qk = 120,
      wk = 260,
      Tk = 1.15,
      ck = 1.2,
      yk = 2,
      Uk = 1.08,
      Ak = .8,
      Ck = .95,
      Ek = 8,
      Gk = "[\"')\\]\u300d\u300f\uff09]*",
      Lk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Gk}$`),
      Dk = new RegExp(`[?\uff1f]${Gk}$`),
      bk = new RegExp(`[!\uff01]${Gk}$`),
      Bk = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Ik = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      dk = new RegExp(`[${Ik}]`),
      lk = new RegExp(`[${Ik}]|[^${Ik}]+`, "g"),
      Sk = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function qk(kk) {
      let Rk = 2166136261;
      for (let jk = 0; jk < kk.length; jk++) Rk ^= kk.charCodeAt(jk), Rk = Math.imul(Rk, 16777619);
      return (Rk >>> 0) / 4294967295 * 2 - 1
    }

    function nk(kk) {
      var Rk;
      if (dk.test(kk)) return 1;
      const jk = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        rk = jk.replace(/[^0-9]/g, "");
      if (rk.length > 0 && !/\p{L}/u.test(jk)) return Math.min(rk.length, 4);
      const Yk = null !== (Rk = jk.match(Sk)) && void 0 !== Rk ? Rk : [];
      if (0 === Yk.length) {
        var Qk, wk;
        const kk = null !== (Qk = null === (wk = jk.match(/\p{L}/gu)) || void 0 === wk ? void 0 : wk.length) && void 0 !== Qk ? Qk : 0;
        return 0 === kk ? 0 : Math.min(Math.max(1, Math.round(kk / 2.5)), Ek)
      }
      const Tk = jk.replace(/[^\p{L}]/gu, ""),
        ck = Yk.length > 1 && "e" === Yk.at(-1) && Tk.endsWith("e") && !Tk.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(kk.replace(/[^\p{L}]/gu, ""));
      return Math.min(Yk.length - (ck ? 1 : 0), Ek)
    }

    function Kk(kk) {
      return kk.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ak(kk) {
      const Rk = kk.replace(/[^\p{L}]/gu, "");
      return Rk.length >= 2 && Rk === Rk.toUpperCase() && Rk !== Rk.toLowerCase()
    }

    function pk(kk, Rk) {
      var jk;
      const Ek = Rk && (0, rk.j)(Rk),
        Gk = null !== (jk = null === Ek || void 0 === Ek ? void 0 : Ek.syllableMs) && void 0 !== jk ? jk : rk.b,
        Ik = function(kk) {
          const Rk = [];
          for (const rk of (0, Yk.sc)(kk))
            if ("string" === typeof rk)
              for (const kk of rk.split(/(\s+)/)) {
                if ("" === kk) continue;
                if (/^\s+$/.test(kk)) {
                  Rk.push({
                    kind: "space",
                    text: kk
                  });
                  continue
                }
                if (!dk.test(kk)) {
                  Rk.push({
                    kind: "word",
                    text: kk,
                    delayMs: 0
                  });
                  continue
                }
                let rk = !0;
                for (const Yk of null !== (jk = kk.match(lk)) && void 0 !== jk ? jk : []) {
                  var jk;
                  const kk = Rk.at(-1);
                  rk || "word" !== (null === kk || void 0 === kk ? void 0 : kk.kind) || dk.test(Yk) || /[\p{L}\p{N}]/u.test(Yk) ? (rk || Rk.push({
                    kind: "space",
                    text: "\u200b"
                  }), Rk.push({
                    kind: "word",
                    text: Yk,
                    delayMs: 0
                  }), rk = !1) : kk.text += Yk
                }
              } else Rk.push({
                kind: "icon",
                text: rk.icon,
                delayMs: 0
              });
          return Rk
        }(kk),
        Sk = [];
      let pk = [];
      for (const rk of Ik) "space" !== rk.kind && (pk.push(rk), Lk.test(rk.text) && (Sk.push(pk), pk = []));
      Sk.push(pk);
      const zk = [];
      let Fk = 0;
      for (const rk of Sk) {
        var Hk, Zk;
        const kk = null !== (Hk = null === (Zk = rk.at(-1)) || void 0 === Zk ? void 0 : Zk.text) && void 0 !== Hk ? Hk : "",
          Rk = Dk.test(kk),
          jk = bk.test(kk),
          Yk = rk.map((kk => "word" === kk.kind ? nk(kk.text) : 1)),
          Ik = Yk.findLastIndex((kk => kk > 0));
        for (const [Dk, bk] of rk.entries()) {
          const kk = "word" === bk.kind,
            rk = Yk[Dk];
          bk.delayMs = Fk;
          for (let Yk = 0; Ek && Yk < rk; Yk++) {
            const {
              intonation: Qk
            } = Ek;
            let wk = Ik > 0 ? -Qk.declineSemitones * (Dk / Ik) : 0;
            wk += qk(`${Kk(bk.text)}|${Yk}`) * Qk.variationSemitones;
            const Lk = Math.min(1, Qk.variationSemitones);
            let Bk = Ek.glideSemitones,
              dk = 1;
            jk && (wk += Qk.exclaimLiftSemitones, dk *= Tk), Rk && Dk === Ik && (wk += Qk.questionRiseSemitones * (rk > 1 ? .5 + .5 * Yk / (rk - 1) : 1), Yk === rk - 1 && (Bk = Math.abs(Bk) + Qk.questionRiseSemitones / 2)), kk && ak(bk.text) && (wk += yk * Lk, dk *= ck), rk > 1 && 0 === Yk && (wk += Ak * Lk, dk *= Uk), zk.push({
              atMs: Fk + Yk * Gk,
              semitones: wk,
              glideSemitones: Bk,
              durationMs: Yk < rk - 1 ? Math.min(Ek.durationMs, Gk * Ck) : Ek.durationMs,
              level: dk
            })
          }
          Fk += rk * Gk + (Lk.test(bk.text) ? wk : Bk.test(bk.text) ? Qk : 0)
        }
      }
      return {
        pieces: Ik.map((kk => "space" === kk.kind ? kk : "icon" === kk.kind ? {
          kind: "icon",
          icon: kk.text,
          delayMs: kk.delayMs
        } : {
          kind: "word",
          text: kk.text,
          delayMs: kk.delayMs
        })),
        blips: zk
      }
    }
    var zk = jk(1528),
      Fk = jk(1583),
      Hk = jk(2613);

    function Zk(kk) {
      if ("string" === typeof kk) return kk;
      const Rk = Fk.i.get().getCurrentLanguageCode();
      return (0, zk.r)(Rk, kk.translationKey, (0, zk.o)(kk.params, Hk.e.shown))
    }

    function tk(kk) {
      const Rk = void 0 === kk.voice ? null : (0, rk.l)(kk.voice),
        jk = Rk && (0, rk.j)(Rk);
      return {
        plan: pk(Zk(kk.line), jk),
        synth: jk
      }
    }

    function Xk(kk) {
      const Rk = [];
      let jk = [];
      for (const [Yk, Qk] of kk.entries()) {
        var rk;
        "space" === Qk.kind && (" " !== Qk.text || "icon" !== (null === (rk = kk[Yk + 1]) || void 0 === rk ? void 0 : rk.kind)) ? (jk.length > 0 && Rk.push(jk), Rk.push([Qk]), jk = []) : jk.push(Qk)
      }
      return jk.length > 0 && Rk.push(jk), Rk
    }
  },
  7784: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => dk,
      h: () => bk
    });
    var rk = jk(1779),
      Yk = jk(29);
    var Qk = jk(472);
    var wk = jk(776);
    var Tk = jk(4281),
      ck = jk(7786),
      yk = jk(7809),
      Uk = jk(7683);
    class Ak {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        this.id = kk, this.type = Rk, this.parameters = jk, this.tearDownNotification = rk, this.onDonePromise = Yk, this.resolveRequest = Qk
      }
    }
    const Ck = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Ek {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        this.id = kk, this.type = Rk, this.parameters = jk, this.resolveRequest = rk, this.onDonePromise = Yk, this.tearDownNotification = Qk, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const wk = bk[Rk];
        if (!wk) throw console.error(`No QTE implementation registered for type: ${Rk}`), new Error(`No QTE implementation registered for type: ${Rk}`);
        this.implementation = new wk(jk, (kk => {
          this.isCompleted = !0, this.resolveRequest(kk)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Yk.l.subscribe("QTEMouseState", (kk => {
          let {
            isDown: Rk
          } = kk;
          this.isCompleted || this.implementation.handleMouseInput(Rk)
        })), this.stopInputActions = (0, yk.j)((kk => {
          this.isCompleted || !Ck.has(kk.action) && !(0, yk.f)(kk) || this.implementation.handleMouseInput(kk.down)
        })), this.tickSub = Yk.l.subscribe("noaTick", (kk => {
          if (this.isCompleted) return;
          const Rk = kk / 1e3;
          this.implementation.handleTick(Rk)
        })), this.stopShellTicks = (0, ck.v)((() => {
          this.isCompleted || this.implementation.handleTick(Tk.r / 1e3)
        }))
      }
      cleanup() {
        var kk, Rk;
        this.mouseSub && (Yk.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (kk = this.stopInputActions) || void 0 === kk || kk.call(this), this.stopInputActions = null, null === (Rk = this.stopShellTicks) || void 0 === Rk || Rk.call(this), this.stopShellTicks = null, this.tickSub && (Yk.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Gk = new rk.d,
      Lk = new Map;
    let Dk = null;
    const bk = {
      progressBar: class {
        constructor(kk, Rk, jk) {
          var rk, Yk, Qk, wk;
          this.resolveRequest = Rk, this.tearDownNotification = jk, this.progress = 0, this.wQ = void 0, this.TQ = void 0, this.cQ = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Tk = kk;
          this.wQ = null !== (rk = Tk.wQ) && void 0 !== rk ? rk : .075, this.TQ = null !== (Yk = Tk.TQ) && void 0 !== Yk ? Yk : 1, this.progress = null !== (Qk = Tk.QQ) && void 0 !== Qk ? Qk : 30, this.cQ = null !== (wk = Tk.cQ) && void 0 !== wk && wk, this.parameters = Tk
        }
        handleMouseInput(kk) {
          kk && !this.isCompleted && (this.clickCount++, this.progress += this.TQ, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.wQ, this.cQ && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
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
        constructor(kk, Rk, jk) {
          var rk;
          this.resolveRequest = Rk, this.tearDownNotification = jk, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = kk, this.timeWindowMs = null !== (rk = this.parameters.AQ) && void 0 !== rk ? rk : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(kk) {
          if (!kk || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          const kk = Date.now() - this.startTime,
            Rk = Math.max(0, this.timeWindowMs - kk);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Rk,
              AQ: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(kk, Rk, jk) {
          var rk;
          this.resolveRequest = Rk, this.tearDownNotification = jk, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Yk = kk;
          this.parameters = {
            ...Yk,
            LQ: Qk.e.clamp(Yk.LQ, .05, 1)
          }, this.progress = null !== (rk = Yk.QQ) && void 0 !== rk ? rk : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(kk) {
          this.isMouseDown = kk
        }
        handleTick(kk) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(kk))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const kk = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += kk * this.parameters.DQ * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const kk = Qk.e.clamp(1 - .7 * this.parameters.bQ, 0, 1.4);
          return Math.floor(60 * kk + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.BQ : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Qk.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const kk = this.parameters.LQ / 2,
            Rk = kk,
            jk = 1 - kk;
          this.catchZonePosition <= Rk ? (this.catchZonePosition = Rk, this.catchZoneVelocity = 0) : this.catchZonePosition >= jk && (this.catchZonePosition = jk, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const kk = this.parameters.LQ / 2;
          return this.moverPosition >= this.catchZonePosition - kk && this.moverPosition <= this.catchZonePosition + kk
        }
        updateProgress(kk) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.IQ * kk : this.progress -= this.parameters.dQ * kk, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.cQ && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              LQ: this.parameters.LQ,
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
        constructor(kk, Rk, jk) {
          var rk, Yk, wk, Tk, ck;
          this.resolveRequest = Rk, this.tearDownNotification = jk, this.startTime = void 0, this.speed = void 0, this.SQ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const yk = kk;
          this.parameters = {
            ...yk,
            speed: null !== (rk = yk.speed) && void 0 !== rk ? rk : .5,
            SQ: Qk.e.clamp(yk.SQ, .05, 1),
            label: null !== (Yk = yk.label) && void 0 !== Yk ? Yk : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (wk = yk.icon) && void 0 !== wk ? wk : null,
            scale: null !== (Tk = yk.scale) && void 0 !== Tk ? Tk : 1,
            rotation: null !== (ck = yk.rotation) && void 0 !== ck ? ck : 0
          }, this.speed = this.parameters.speed, this.SQ = this.parameters.SQ, this.startTime = Date.now()
        }
        handleMouseInput(kk) {
          if (kk) {
            this.updateMarkerPosition();
            const kk = Math.abs(this.markerPosition - .5) <= this.SQ / 2;
            this.complete(kk)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const kk = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = kk <= .5 ? 2 * kk : 2 - 2 * kk
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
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
        constructor(kk, Rk, jk) {
          this.resolveRequest = Rk, this.tearDownNotification = jk, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = kk, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(kk) {
          if (!kk || this.isCompleted) return;
          const Rk = this.getOuterCircleProgress();
          if (Rk <= this.parameters.aQ && Rk >= -this.parameters.aQ) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.nQ) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, wk.B)(this.parameters.pQ) && this.misses > this.parameters.pQ ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.aQ && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.KQ
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              nQ: this.parameters.nQ,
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

    function Bk() {
      (0, Uk.e)(Tk.w.Qte, Dk ? Tk.w.Qte : 0), Dk ? Yk.l.EA("qteStateUpdated", Dk.getState()) : Yk.l.EA("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Ik {
      constructor(kk, Rk) {
        this.resultPromise = kk, this.tearDownQTE = Rk
      }
      static create(kk, Rk, jk) {
        const rk = Promise.race([kk, Rk]);
        return new Ik(rk, jk)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class dk {
      static queueQTE(kk, Rk, jk) {
        let rk, Yk;
        const Qk = new Promise((kk => {
            rk = kk
          })),
          wk = new Promise((kk => {
            Yk = () => {
              kk("qteTornDown")
            }
          })),
          Tk = Promise.race([Qk, wk]).then((() => {})),
          ck = new Ak(kk, Rk, jk, Yk, Tk, rk);
        return Lk.set(kk, ck), Gk.enqueue(ck), Dk || this.processNextQTE(), Ik.create(Qk, wk, Yk)
      }
      static async processNextQTE() {
        if (Dk || Gk.isEmpty()) return void(Gk.isEmpty() && Dk && (Dk = null, Bk()));
        const kk = await Gk.dequeue();
        if (!Lk.has(kk.id)) return void await this.processNextQTE();
        Lk.delete(kk.id);
        const Rk = new Ek(kk.id, kk.type, kk.parameters, kk.resolveRequest, kk.onDonePromise, kk.tearDownNotification);
        Dk = Rk, Bk();
        try {
          await Rk.waitUntilDone()
        } catch (jk) {
          console.error("Error while waiting for QTE to resolve:", jk.stack)
        }
        Dk === Rk && (Dk.cleanup(), Dk = null, Bk()), await this.processNextQTE()
      }
      static cancelQTE(kk) {
        if (Dk && Dk.id === kk) return Dk.tearDown(), Dk = null, Bk(), void this.processNextQTE();
        const Rk = Lk.get(kk);
        Rk && (Lk.delete(kk), Rk.tearDownNotification())
      }
      static getCurrentState() {
        return Dk ? Dk.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Dk && (Dk.tearDown(), Dk = null), Lk.forEach(((kk, Rk) => {
          this.cancelQTE(Rk)
        })), Gk.emptyQueue(), Lk.clear(), Bk()
      }
    }
  },
  7836: (kk, Rk, jk) => {
    function rk(kk) {
      return `#${[0,1,2].map((Rk=>Math.round(Math.min(255,Math.max(0,kk[Rk]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Yk(kk) {
      return [parseInt(kk.slice(1, 3), 16), parseInt(kk.slice(3, 5), 16), parseInt(kk.slice(5, 7), 16)]
    }
    jk.d(Rk, {
      b: () => Yk,
      e: () => rk
    })
  },
  7862: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      f: () => rk,
      i: () => Qk,
      j: () => ck,
      l: () => wk
    });
    const rk = ["sine", "triangle", "square", "sawtooth"],
      Yk = 55,
      Qk = {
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

    function wk(kk) {
      return "string" !== typeof kk ? kk : Object.hasOwn(Qk, kk) ? Qk[kk] : null
    }

    function Tk(kk, Rk, jk) {
      return Math.min(jk, Math.max(Rk, kk))
    }

    function ck(kk) {
      const Rk = Tk(kk.durationMs, 10, 500),
        jk = Tk(kk.attackMs, 0, Rk),
        {
          intonation: Yk
        } = kk;
      return {
        waveform: rk.includes(kk.waveform) ? kk.waveform : "sine",
        pitchHz: Tk(kk.pitchHz, 20, 4e3),
        glideSemitones: Tk(kk.glideSemitones, -24, 24),
        durationMs: Rk,
        attackMs: jk,
        releaseMs: Tk(kk.releaseMs, 0, Rk - jk),
        lowpassHz: null === kk.lowpassHz ? null : Tk(kk.lowpassHz, 20, 2e4),
        volume: Tk(kk.volume, 0, 2),
        intonation: {
          variationSemitones: Tk(Yk.variationSemitones, 0, 6),
          declineSemitones: Tk(Yk.declineSemitones, 0, 12),
          questionRiseSemitones: Tk(Yk.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Tk(Yk.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Tk(kk.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);