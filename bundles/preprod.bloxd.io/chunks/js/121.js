export const id = 121;
export const ids = [121];
export const modules = {
  8653: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Pk,
      d: () => xk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(1510),
      ik = Ck(8659),
      Gk = Ck(2721),
      Vk = Ck(4762),
      Yk = Ck(8662),
      dk = Ck(1402);
    const uk = new WeakMap;
    let Kk = 0;

    function Qk(kk) {
      let ek = uk.get(kk);
      return void 0 === ek && (ek = Kk++, uk.set(kk, ek)), ek
    }

    function Jk(kk) {
      let {
        piece: ek
      } = kk;
      return "space" === ek.kind ? (0, dk.jsx)(dk.Fragment, {
        children: ek.text
      }) : (0, dk.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${ek.delayMs}ms`
        },
        children: (0, dk.jsx)(ik.e, {
          text: "icon" === ek.kind ? `[[${ek.icon}]]` : ek.text
        })
      })
    }

    function Pk(kk) {
      let {
        display: ek
      } = kk;
      const {
        selectedLanguage: Ck
      } = (0, wk.D)(), Xk = (0, Tk.useMemo)((() => (0, Yk.e)((0, Yk.i)(ek).plan.pieces)), [ek, Ck.code]);
      return (0, dk.jsxs)("div", {
        className: Sk()("Dialogue", {
          DialogueAnimateIn: !1 !== ek.animateIn
        }),
        children: [ek.speakerName && (0, dk.jsx)(Gk.c, {
          text: ek.speakerName,
          className: "DialogueSpeaker"
        }), (0, dk.jsx)("p", {
          className: "DialogueLine",
          children: Xk.map(((kk, ek) => 1 === kk.length && "space" === kk[0].kind ? kk[0].text : (0, dk.jsx)("span", {
            className: "DialogueGlue",
            children: kk.map(((kk, ek) => (0, dk.jsx)(Jk, {
              piece: kk
            }, ek)))
          }, ek)))
        })]
      })
    }
    const xk = (0, Tk.memo)((function() {
      const kk = (0, Vk.i)("dialogue");
      return (0, dk.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: kk && (0, dk.jsx)(Pk, {
          display: kk
        }, Qk(kk))
      })
    }))
  },
  8659: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik
    });
    var Xk = Ck(62),
      Sk = Ck(447),
      Tk = Ck(2921),
      wk = Ck(1402);

    function ik(kk) {
      let {
        text: ek
      } = kk;
      const Ck = [];
      let ik = "";
      return (0, Sk.Lc)(ek).forEach(((kk, ek) => {
        if ("string" === typeof kk || !(0, Tk.h)(kk.icon)) return void(ik += "string" === typeof kk ? kk : kk.icon);
        const Sk = Math.max(0, ik.trimEnd().search(/\S{1,12}$/));
        Ck.push((0, wk.jsxs)(Xk.Fragment, {
          children: [ik.slice(0, Sk), (0, wk.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [ik.slice(Sk), (0, wk.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": kk.icon,
              children: (0, wk.jsx)(Tk.d, {
                itemName: kk.icon,
                amount: 0
              })
            })]
          })]
        }, ek)), ik = ""
      })), Ck.push(ik), (0, wk.jsx)(wk.Fragment, {
        children: Ck
      })
    }
  },
  8579: (kk, ek, Ck) => {
    Ck.d(ek, {
      f: () => ck,
      e: () => xk
    });
    var Xk = Ck(62),
      Sk = Ck(1994),
      Tk = Ck(2721),
      wk = Ck(8588),
      ik = Ck(1402);
    const Gk = (0, Xk.memo)((function(kk) {
      let {
        initialParameters: ek
      } = kk;
      const Ck = (0, Xk.useRef)(null),
        Sk = (0, Xk.useRef)(null),
        Gk = (0, Xk.useRef)(0),
        Vk = (0, Xk.useRef)(null),
        Yk = ek.description,
        dk = ek.bS,
        {
          scale: uk,
          rotation: Kk
        } = null !== ek && void 0 !== ek ? ek : {},
        Qk = (0, wk.e)();
      return (0, Xk.useEffect)((() => {
        const kk = Qk.onFrame((() => {
          const kk = Qk.getState();
          if (!kk.isActive || !Ck.current || !Sk.current) return;
          const ek = kk.state;
          if (Ck.current.value = ek.progress, ek.clickCount > Gk.current) {
            Gk.current = ek.clickCount;
            const kk = Sk.current;
            kk.classList.add("pulse"), Vk.current = setTimeout((() => {
              kk.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(Vk.current), kk()
        }
      }), [Qk]), (0, ik.jsx)(ik.Fragment, {
        children: (0, ik.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== uk && {
              "--scale": uk
            },
            ...null !== Kk && {
              "--rotation": `${Kk}deg`
            }
          },
          children: [(0, ik.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: Ck
          }), (0, ik.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: Sk,
            children: (0, ik.jsx)(Tk.c, {
              text: [{
                icon: dk
              }]
            })
          }), (0, ik.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, ik.jsx)(Tk.c, {
              text: Yk
            })
          })]
        })
      })
    }));
    var Vk = Ck(1363),
      Yk = Ck.n(Vk);
    const dk = 2 * Math.PI * 90,
      uk = (0, Xk.memo)((function(kk) {
        let {
          initialParameters: ek
        } = kk;
        const Ck = (0, Xk.useRef)(null),
          Sk = (0, Xk.useRef)(null),
          Gk = (0, Xk.useRef)(null),
          Vk = ek.label,
          uk = ek.icon,
          Kk = ek.jS,
          {
            scale: Qk,
            rotation: Jk,
            LS: Pk
          } = null !== ek && void 0 !== ek ? ek : {},
          xk = (0, wk.e)();
        return (0, Xk.useEffect)((() => {
          const kk = xk.onFrame((() => {
            var kk, ek;
            const Xk = xk.getState();
            if (!Xk.isActive || !Sk.current) return;
            const Tk = Xk.state,
              wk = null !== (kk = Tk.timeRemaining) && void 0 !== kk ? kk : 0,
              ik = null !== (ek = Tk.MS) && void 0 !== ek ? ek : 1,
              Vk = dk * (1 - wk / ik);
            Sk.current.style.strokeDashoffset = `${Vk}`, Ck.current && (Ck.current.style.opacity = wk > 0 ? "1" : "0"), Gk.current && Kk && (Gk.current.textContent = `${(wk/1e3).toFixed(1)}s`)
          }));
          return () => {
            kk()
          }
        }), [xk, Kk]), (0, ik.jsxs)("div", {
          className: "QTETimedClick",
          ref: Ck,
          style: {
            ...null !== Qk && {
              "--scale": Qk
            },
            ...null !== Jk && {
              "--rotation": `${Jk}deg`
            }
          },
          children: [(0, ik.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, ik.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, ik.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, ik.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: dk,
                ref: Sk
              })]
            }), (0, ik.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, ik.jsx)(Tk.c, {
                text: [{
                  icon: uk
                }],
                className: Yk()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: Pk
                })
              })
            })]
          }), (0, ik.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, ik.jsx)(Tk.c, {
              text: Vk,
              className: "QTETimedClickLabelText"
            }), Kk && (0, ik.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: Gk
            })]
          })]
        })
      })),
      Kk = (0, Xk.memo)((function(kk) {
        let {
          initialParameters: ek
        } = kk;
        const Ck = (0, Xk.useRef)(null),
          Sk = (0, Xk.useRef)(null),
          Gk = (0, Xk.useRef)(null),
          Vk = (0, Xk.useRef)(!1),
          Yk = ek.description,
          dk = null === ek || void 0 === ek ? void 0 : ek.icon,
          uk = (0, wk.e)();
        return (0, Xk.useEffect)((() => {
          const kk = uk.onFrame((() => {
            const kk = uk.getState();
            if (!kk.isActive) return;
            const ek = kk.state;
            if (Ck.current) {
              const kk = 100 * (ek.catchZonePosition - ek.hS / 2);
              Ck.current.style.left = `${kk}%`, Ck.current.style.width = 100 * ek.hS + "%", ek.isCatching !== Vk.current && (Vk.current = ek.isCatching, ek.isCatching ? Ck.current.classList.add("catching") : Ck.current.classList.remove("catching"))
            }
            Sk.current && (Sk.current.style.left = 100 * ek.moverPosition + "%"), Gk.current && (Gk.current.value = ek.progress)
          }));
          return () => {
            kk()
          }
        }), [uk]), (0, ik.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, ik.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, ik.jsx)(Tk.c, {
              text: Yk
            })
          }), (0, ik.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: Gk
          }), (0, ik.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, ik.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: Ck
            }), (0, ik.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: Sk,
              children: (0, ik.jsx)("span", {
                children: dk && (0, ik.jsx)(Tk.c, {
                  text: [{
                    icon: dk,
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
    var Qk = Ck(435);
    const Jk = (0, Xk.memo)((function(kk) {
        let {
          initialParameters: ek
        } = kk;
        const Ck = (0, Xk.useRef)(null),
          Sk = ek.label,
          Gk = ek.mS,
          {
            icon: Vk,
            scale: Yk,
            rotation: dk
          } = null !== ek && void 0 !== ek ? ek : {},
          uk = 100 * (.5 - Gk / 2),
          Kk = 100 * Gk,
          Jk = (0, wk.e)();
        return (0, Xk.useEffect)((() => {
          const kk = Jk.onFrame((() => {
            const kk = Jk.getState();
            if (!kk.isActive || !Ck.current) return;
            const ek = kk.state;
            Ck.current.style.left = 100 * ek.markerPosition + "%"
          }));
          return () => {
            kk()
          }
        }), [Jk]), (0, ik.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, Qk.L)(Yk) && {
              "--scale": Yk
            },
            ...!(0, Qk.L)(dk) && {
              "--rotation": `${dk}deg`
            }
          },
          children: [Vk && (0, ik.jsx)(Tk.c, {
            text: [{
              icon: Vk
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, ik.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, ik.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${uk}%`,
                width: `${Kk}%`
              }
            }), (0, ik.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: Ck
            })]
          }), (0, ik.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, ik.jsx)(Tk.c, {
              text: Sk
            })
          })]
        })
      })),
      Pk = (0, Xk.memo)((function(kk) {
        let {
          initialParameters: ek
        } = kk;
        const Ck = (0, Xk.useRef)(null),
          [Sk, Gk] = (0, Xk.useState)((() => new Array(ek.gS).fill("pending"))),
          [Vk, Yk] = (0, Xk.useState)((() => {
            const kk = ek.FS;
            return (0, Qk.L)(kk) || kk <= 0 ? [] : new Array(kk).fill("pending")
          })),
          dk = ek.label,
          {
            icon: uk
          } = ek,
          Kk = (0, Xk.useRef)(0),
          Jk = (0, Xk.useRef)(0),
          Pk = (0, Xk.useRef)([]),
          xk = (0, wk.e)();
        return (0, Xk.useEffect)((() => {
          const kk = xk.onFrame((() => {
            const kk = xk.getState();
            if (!kk.isActive || !Ck.current) return;
            const ek = kk.state,
              Xk = 30 + 60 * ek.outerCircleProgress;
            if (Ck.current.setAttribute("r", String(Xk)), !0 === ek.lastClickResult && ek.successes > Kk.current) {
              Ck.current.classList.remove("QTERhythmClickOuterCircle--miss"), Ck.current.classList.add("QTERhythmClickOuterCircle--hit");
              const kk = setTimeout((() => {
                var kk;
                null === (kk = Ck.current) || void 0 === kk || kk.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              Pk.current.push(kk)
            } else if (!1 === ek.lastClickResult && ek.misses > Jk.current) {
              Ck.current.classList.remove("QTERhythmClickOuterCircle--hit"), Ck.current.classList.add("QTERhythmClickOuterCircle--miss");
              const kk = setTimeout((() => {
                var kk;
                null === (kk = Ck.current) || void 0 === kk || kk.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              Pk.current.push(kk)
            }
            ek.successes === Kk.current && ek.misses === Jk.current || (Kk.current = ek.successes, Jk.current = ek.misses, Gk((kk => {
              const Ck = [...kk];
              for (let Xk = 0; Xk < ek.gS; Xk++) Ck[Xk] = Xk < ek.successes ? "success" : "pending";
              return Ck
            })), Yk((kk => {
              if (0 === kk.length) return kk;
              const Ck = [...kk];
              for (let Xk = 0; Xk < Ck.length; Xk++) Ck[Xk] = Xk < ek.misses ? "miss" : "pending";
              return Ck
            })))
          }));
          return () => {
            kk();
            for (const kk of Pk.current) clearTimeout(kk);
            Pk.current = []
          }
        }), [xk]), (0, ik.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, ik.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Sk.map(((kk, ek) => (0, ik.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === kk ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, ek)))
          }), (0, ik.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, ik.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, ik.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, ik.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: Ck
              })]
            }), uk && (0, ik.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, ik.jsx)(Tk.c, {
                text: [{
                  icon: uk
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), Vk.length > 0 && (0, ik.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Vk.map(((kk, ek) => (0, ik.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === kk ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, ek)))
          }), (0, ik.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, ik.jsx)(Tk.c, {
              text: dk
            })
          })]
        })
      }));

    function xk(kk) {
      let {
        qte: ek
      } = kk;
      switch (ek.type) {
        case "progressBar":
          return (0, ik.jsx)(Gk, {
            initialParameters: ek.parameters
          });
        case "timedClick":
          return (0, ik.jsx)(uk, {
            initialParameters: ek.parameters
          });
        case "gravityBar":
          return (0, ik.jsx)(Kk, {
            initialParameters: ek.parameters
          });
        case "precisionBar":
          return (0, ik.jsx)(Jk, {
            initialParameters: ek.parameters
          });
        case "rhythmClick":
          return (0, ik.jsx)(Pk, {
            initialParameters: ek.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const ck = (0, Xk.memo)((function() {
      const [kk, ek] = (0, Xk.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, Sk.h)("qteStateUpdated", (kk => {
        ek(kk)
      })), kk.isActive && kk.type ? (0, ik.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, ik.jsx)(xk, {
          qte: kk
        })
      }) : null
    }))
  },
  8588: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      e: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(1635),
      Tk = Ck(8593);
    const wk = {
        getState: () => Tk.e.getCurrentState(),
        onFrame: Sk.ib
      },
      ik = (0, Xk.createContext)(wk);

    function Gk() {
      return (0, Xk.useContext)(ik)
    }
  },
  8662: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => jk,
      i: () => Mk
    });
    var Xk = Ck(8667),
      Sk = Ck(447);
    const Tk = 120,
      wk = 260,
      ik = 1.15,
      Gk = 1.2,
      Vk = 2,
      Yk = 1.08,
      dk = .8,
      uk = .95,
      Kk = 8,
      Qk = "[\"')\\]\u300d\u300f\uff09]*",
      Jk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Qk}$`),
      Pk = new RegExp(`[?\uff1f]${Qk}$`),
      xk = new RegExp(`[!\uff01]${Qk}$`),
      ck = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Ak = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      yk = new RegExp(`[${Ak}]`),
      Uk = new RegExp(`[${Ak}]|[^${Ak}]+`, "g"),
      Rk = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function lk(kk) {
      let ek = 2166136261;
      for (let Ck = 0; Ck < kk.length; Ck++) ek ^= kk.charCodeAt(Ck), ek = Math.imul(ek, 16777619);
      return (ek >>> 0) / 4294967295 * 2 - 1
    }

    function pk(kk) {
      var ek;
      if (yk.test(kk)) return 1;
      const Ck = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Xk = Ck.replace(/[^0-9]/g, "");
      if (Xk.length > 0 && !/\p{L}/u.test(Ck)) return Math.min(Xk.length, 4);
      const Sk = null !== (ek = Ck.match(Rk)) && void 0 !== ek ? ek : [];
      if (0 === Sk.length) {
        var Tk, wk;
        const kk = null !== (Tk = null === (wk = Ck.match(/\p{L}/gu)) || void 0 === wk ? void 0 : wk.length) && void 0 !== Tk ? Tk : 0;
        return 0 === kk ? 0 : Math.min(Math.max(1, Math.round(kk / 2.5)), Kk)
      }
      const ik = Ck.replace(/[^\p{L}]/gu, ""),
        Gk = Sk.length > 1 && "e" === Sk.at(-1) && ik.endsWith("e") && !ik.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(kk.replace(/[^\p{L}]/gu, ""));
      return Math.min(Sk.length - (Gk ? 1 : 0), Kk)
    }

    function nk(kk) {
      return kk.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function fk(kk) {
      const ek = kk.replace(/[^\p{L}]/gu, "");
      return ek.length >= 2 && ek === ek.toUpperCase() && ek !== ek.toLowerCase()
    }

    function Zk(kk, ek) {
      var Ck;
      const Kk = ek && (0, Xk.j)(ek),
        Qk = null !== (Ck = null === Kk || void 0 === Kk ? void 0 : Kk.syllableMs) && void 0 !== Ck ? Ck : Xk.c,
        Ak = function(kk) {
          const ek = [];
          for (const Xk of (0, Sk.Lc)(kk))
            if ("string" === typeof Xk)
              for (const kk of Xk.split(/(\s+)/)) {
                if ("" === kk) continue;
                if (/^\s+$/.test(kk)) {
                  ek.push({
                    kind: "space",
                    text: kk
                  });
                  continue
                }
                if (!yk.test(kk)) {
                  ek.push({
                    kind: "word",
                    text: kk,
                    delayMs: 0
                  });
                  continue
                }
                let Xk = !0;
                for (const Sk of null !== (Ck = kk.match(Uk)) && void 0 !== Ck ? Ck : []) {
                  var Ck;
                  const kk = ek.at(-1);
                  Xk || "word" !== (null === kk || void 0 === kk ? void 0 : kk.kind) || yk.test(Sk) || /[\p{L}\p{N}]/u.test(Sk) ? (Xk || ek.push({
                    kind: "space",
                    text: "\u200b"
                  }), ek.push({
                    kind: "word",
                    text: Sk,
                    delayMs: 0
                  }), Xk = !1) : kk.text += Sk
                }
              } else ek.push({
                kind: "icon",
                text: Xk.icon,
                delayMs: 0
              });
          return ek
        }(kk),
        Rk = [];
      let Zk = [];
      for (const Xk of Ak) "space" !== Xk.kind && (Zk.push(Xk), Jk.test(Xk.text) && (Rk.push(Zk), Zk = []));
      Rk.push(Zk);
      const ak = [];
      let qk = 0;
      for (const Xk of Rk) {
        var bk, rk;
        const kk = null !== (bk = null === (rk = Xk.at(-1)) || void 0 === rk ? void 0 : rk.text) && void 0 !== bk ? bk : "",
          ek = Pk.test(kk),
          Ck = xk.test(kk),
          Sk = Xk.map((kk => "word" === kk.kind ? pk(kk.text) : 1)),
          Ak = Sk.findLastIndex((kk => kk > 0));
        for (const [Pk, xk] of Xk.entries()) {
          const kk = "word" === xk.kind,
            Xk = Sk[Pk];
          xk.delayMs = qk;
          for (let Sk = 0; Kk && Sk < Xk; Sk++) {
            const {
              intonation: Tk
            } = Kk;
            let wk = Ak > 0 ? -Tk.declineSemitones * (Pk / Ak) : 0;
            wk += lk(`${nk(xk.text)}|${Sk}`) * Tk.variationSemitones;
            const Jk = Math.min(1, Tk.variationSemitones);
            let ck = Kk.glideSemitones,
              yk = 1;
            Ck && (wk += Tk.exclaimLiftSemitones, yk *= ik), ek && Pk === Ak && (wk += Tk.questionRiseSemitones * (Xk > 1 ? .5 + .5 * Sk / (Xk - 1) : 1), Sk === Xk - 1 && (ck = Math.abs(ck) + Tk.questionRiseSemitones / 2)), kk && fk(xk.text) && (wk += Vk * Jk, yk *= Gk), Xk > 1 && 0 === Sk && (wk += dk * Jk, yk *= Yk), ak.push({
              atMs: qk + Sk * Qk,
              semitones: wk,
              glideSemitones: ck,
              durationMs: Sk < Xk - 1 ? Math.min(Kk.durationMs, Qk * uk) : Kk.durationMs,
              level: yk
            })
          }
          qk += Xk * Qk + (Jk.test(xk.text) ? wk : ck.test(xk.text) ? Tk : 0)
        }
      }
      return {
        pieces: Ak.map((kk => "space" === kk.kind ? kk : "icon" === kk.kind ? {
          kind: "icon",
          icon: kk.text,
          delayMs: kk.delayMs
        } : {
          kind: "word",
          text: kk.text,
          delayMs: kk.delayMs
        })),
        blips: ak
      }
    }
    var ak = Ck(1510),
      qk = Ck(1554),
      bk = Ck(2764);

    function rk(kk) {
      if ("string" === typeof kk) return kk;
      const ek = qk.e.get().getCurrentLanguageCode();
      return (0, ak.u)(ek, kk.translationKey, (0, ak.s)(kk.params, bk.e.shown))
    }

    function Mk(kk) {
      const ek = void 0 === kk.voice ? null : (0, Xk.l)(kk.voice),
        Ck = ek && (0, Xk.j)(ek);
      return {
        plan: Zk(rk(kk.line), Ck),
        synth: Ck
      }
    }

    function jk(kk) {
      const ek = [];
      let Ck = [];
      for (const [Sk, Tk] of kk.entries()) {
        var Xk;
        "space" === Tk.kind && (" " !== Tk.text || "icon" !== (null === (Xk = kk[Sk + 1]) || void 0 === Xk ? void 0 : Xk.kind)) ? (Ck.length > 0 && ek.push(Ck), ek.push([Tk]), Ck = []) : Ck.push(Tk)
      }
      return Ck.length > 0 && ek.push(Ck), ek
    }
  },
  8593: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => yk,
      h: () => xk
    });
    var Xk = Ck(1782),
      Sk = Ck(26);
    var Tk = Ck(156);
    var wk = Ck(435);
    var ik = Ck(4728),
      Gk = Ck(8602),
      Vk = Ck(8620),
      Yk = Ck(8398);
    class dk {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        this.id = kk, this.type = ek, this.parameters = Ck, this.tearDownNotification = Xk, this.onDonePromise = Sk, this.resolveRequest = Tk
      }
    }
    const uk = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Kk {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        this.id = kk, this.type = ek, this.parameters = Ck, this.resolveRequest = Xk, this.onDonePromise = Sk, this.tearDownNotification = Tk, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const wk = xk[ek];
        if (!wk) throw console.error(`No QTE implementation registered for type: ${ek}`), new Error(`No QTE implementation registered for type: ${ek}`);
        this.implementation = new wk(Ck, (kk => {
          this.isCompleted = !0, this.resolveRequest(kk)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Sk.k.subscribe("QTEMouseState", (kk => {
          let {
            isDown: ek
          } = kk;
          this.isCompleted || this.implementation.handleMouseInput(ek)
        })), this.stopInputActions = (0, Vk.g)((kk => {
          this.isCompleted || !uk.has(kk.action) && !(0, Vk.f)(kk) || this.implementation.handleMouseInput(kk.down)
        })), this.tickSub = Sk.k.subscribe("noaTick", (kk => {
          if (this.isCompleted) return;
          const ek = kk / 1e3;
          this.implementation.handleTick(ek)
        })), this.stopShellTicks = (0, Gk.w)((() => {
          this.isCompleted || this.implementation.handleTick(ik.t / 1e3)
        }))
      }
      cleanup() {
        var kk, ek;
        this.mouseSub && (Sk.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (kk = this.stopInputActions) || void 0 === kk || kk.call(this), this.stopInputActions = null, null === (ek = this.stopShellTicks) || void 0 === ek || ek.call(this), this.stopShellTicks = null, this.tickSub && (Sk.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Qk = new Xk.b,
      Jk = new Map;
    let Pk = null;
    const xk = {
      progressBar: class {
        constructor(kk, ek, Ck) {
          var Xk, Sk, Tk, wk;
          this.resolveRequest = ek, this.tearDownNotification = Ck, this.progress = 0, this.ZS = void 0, this.aS = void 0, this.qS = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const ik = kk;
          this.ZS = null !== (Xk = ik.ZS) && void 0 !== Xk ? Xk : .075, this.aS = null !== (Sk = ik.aS) && void 0 !== Sk ? Sk : 1, this.progress = null !== (Tk = ik.fS) && void 0 !== Tk ? Tk : 30, this.qS = null !== (wk = ik.qS) && void 0 !== wk && wk, this.parameters = ik
        }
        handleMouseInput(kk) {
          kk && !this.isCompleted && (this.clickCount++, this.progress += this.aS, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.ZS, this.qS && this.progress <= 0) this.complete(!1);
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
        constructor(kk, ek, Ck) {
          var Xk;
          this.resolveRequest = ek, this.tearDownNotification = Ck, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = kk, this.timeWindowMs = null !== (Xk = this.parameters.MS) && void 0 !== Xk ? Xk : 3e3, this.startTime = Date.now()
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
            ek = Math.max(0, this.timeWindowMs - kk);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: ek,
              MS: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(kk, ek, Ck) {
          var Xk;
          this.resolveRequest = ek, this.tearDownNotification = Ck, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Sk = kk;
          this.parameters = {
            ...Sk,
            hS: Tk.e.clamp(Sk.hS, .05, 1)
          }, this.progress = null !== (Xk = Sk.fS) && void 0 !== Xk ? Xk : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += kk * this.parameters.DS * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const kk = Tk.e.clamp(1 - .7 * this.parameters.sS, 0, 1.4);
          return Math.floor(60 * kk + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.tS : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Tk.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const kk = this.parameters.hS / 2,
            ek = kk,
            Ck = 1 - kk;
          this.catchZonePosition <= ek ? (this.catchZonePosition = ek, this.catchZoneVelocity = 0) : this.catchZonePosition >= Ck && (this.catchZonePosition = Ck, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const kk = this.parameters.hS / 2;
          return this.moverPosition >= this.catchZonePosition - kk && this.moverPosition <= this.catchZonePosition + kk
        }
        updateProgress(kk) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.WS * kk : this.progress -= this.parameters.HS * kk, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.qS && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              hS: this.parameters.hS,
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
        constructor(kk, ek, Ck) {
          var Xk, Sk, wk, ik, Gk;
          this.resolveRequest = ek, this.tearDownNotification = Ck, this.startTime = void 0, this.speed = void 0, this.mS = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Vk = kk;
          this.parameters = {
            ...Vk,
            speed: null !== (Xk = Vk.speed) && void 0 !== Xk ? Xk : .5,
            mS: Tk.e.clamp(Vk.mS, .05, 1),
            label: null !== (Sk = Vk.label) && void 0 !== Sk ? Sk : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (wk = Vk.icon) && void 0 !== wk ? wk : null,
            scale: null !== (ik = Vk.scale) && void 0 !== ik ? ik : 1,
            rotation: null !== (Gk = Vk.rotation) && void 0 !== Gk ? Gk : 0
          }, this.speed = this.parameters.speed, this.mS = this.parameters.mS, this.startTime = Date.now()
        }
        handleMouseInput(kk) {
          if (kk) {
            this.updateMarkerPosition();
            const kk = Math.abs(this.markerPosition - .5) <= this.mS / 2;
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
        constructor(kk, ek, Ck) {
          this.resolveRequest = ek, this.tearDownNotification = Ck, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = kk, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(kk) {
          if (!kk || this.isCompleted) return;
          const ek = this.getOuterCircleProgress();
          if (ek <= this.parameters.BS && ek >= -this.parameters.BS) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.gS) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, wk.L)(this.parameters.FS) && this.misses > this.parameters.FS ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.BS && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.NS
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
              gS: this.parameters.gS,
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

    function ck() {
      (0, Yk.h)(ik.x.Qte, Pk ? ik.x.Qte : 0), Pk ? Sk.k.Xd("qteStateUpdated", Pk.getState()) : Sk.k.Xd("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Ak {
      constructor(kk, ek) {
        this.resultPromise = kk, this.tearDownQTE = ek
      }
      static create(kk, ek, Ck) {
        const Xk = Promise.race([kk, ek]);
        return new Ak(Xk, Ck)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class yk {
      static queueQTE(kk, ek, Ck) {
        let Xk, Sk;
        const Tk = new Promise((kk => {
            Xk = kk
          })),
          wk = new Promise((kk => {
            Sk = () => {
              kk("qteTornDown")
            }
          })),
          ik = Promise.race([Tk, wk]).then((() => {})),
          Gk = new dk(kk, ek, Ck, Sk, ik, Xk);
        return Jk.set(kk, Gk), Qk.enqueue(Gk), Pk || this.processNextQTE(), Ak.create(Tk, wk, Sk)
      }
      static async processNextQTE() {
        if (Pk || Qk.isEmpty()) return void(Qk.isEmpty() && Pk && (Pk = null, ck()));
        const kk = await Qk.dequeue();
        if (!Jk.has(kk.id)) return void await this.processNextQTE();
        Jk.delete(kk.id);
        const ek = new Kk(kk.id, kk.type, kk.parameters, kk.resolveRequest, kk.onDonePromise, kk.tearDownNotification);
        Pk = ek, ck();
        try {
          await ek.waitUntilDone()
        } catch (Ck) {
          console.error("Error while waiting for QTE to resolve:", Ck.stack)
        }
        Pk === ek && (Pk.cleanup(), Pk = null, ck()), await this.processNextQTE()
      }
      static cancelQTE(kk) {
        if (Pk && Pk.id === kk) return Pk.tearDown(), Pk = null, ck(), void this.processNextQTE();
        const ek = Jk.get(kk);
        ek && (Jk.delete(kk), ek.tearDownNotification())
      }
      static getCurrentState() {
        return Pk ? Pk.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Pk && (Pk.tearDown(), Pk = null), Jk.forEach(((kk, ek) => {
          this.cancelQTE(ek)
        })), Qk.emptyQueue(), Jk.clear(), ck()
      }
    }
  },
  8667: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      e: () => Xk,
      g: () => Tk,
      j: () => Gk,
      l: () => wk
    });
    const Xk = ["sine", "triangle", "square", "sawtooth"],
      Sk = 55,
      Tk = {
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
      return "string" !== typeof kk ? kk : Object.hasOwn(Tk, kk) ? Tk[kk] : null
    }

    function ik(kk, ek, Ck) {
      return Math.min(Ck, Math.max(ek, kk))
    }

    function Gk(kk) {
      const ek = ik(kk.durationMs, 10, 500),
        Ck = ik(kk.attackMs, 0, ek),
        {
          intonation: Sk
        } = kk;
      return {
        waveform: Xk.includes(kk.waveform) ? kk.waveform : "sine",
        pitchHz: ik(kk.pitchHz, 20, 4e3),
        glideSemitones: ik(kk.glideSemitones, -24, 24),
        durationMs: ek,
        attackMs: Ck,
        releaseMs: ik(kk.releaseMs, 0, ek - Ck),
        lowpassHz: null === kk.lowpassHz ? null : ik(kk.lowpassHz, 20, 2e4),
        volume: ik(kk.volume, 0, 2),
        intonation: {
          variationSemitones: ik(Sk.variationSemitones, 0, 6),
          declineSemitones: ik(Sk.declineSemitones, 0, 12),
          questionRiseSemitones: ik(Sk.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: ik(Sk.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: ik(kk.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);