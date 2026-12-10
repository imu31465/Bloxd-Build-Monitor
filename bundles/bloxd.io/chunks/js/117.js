export const id = 117;
export const ids = [117];
export const modules = {
  7050: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur,
      f: () => zr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(68),
      Zr = or(1329),
      dr = or(7052),
      Rr = or(2286),
      gr = or(3951),
      Xr = or(7058),
      nr = or(1425);
    const Sr = new WeakMap;
    let Er = 0;

    function Br(rr) {
      let Wr = Sr.get(rr);
      return void 0 === Wr && (Wr = Er++, Sr.set(rr, Wr)), Wr
    }

    function Nr(rr) {
      let {
        piece: Wr
      } = rr;
      return "space" === Wr.kind ? (0, nr.jsx)(nr.Fragment, {
        children: Wr.text
      }) : (0, nr.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Wr.delayMs}ms`
        },
        children: (0, nr.jsx)(dr.b, {
          text: "icon" === Wr.kind ? `[[${Wr.icon}]]` : Wr.text
        })
      })
    }

    function Ur(rr) {
      let {
        display: Wr
      } = rr;
      const {
        selectedLanguage: or
      } = (0, Zr.v)(), mr = (0, Vr.useMemo)((() => (0, Xr.b)((0, Xr.d)(Wr).plan.pieces)), [Wr, or.code]);
      return (0, nr.jsxs)("div", {
        className: xr()("Dialogue", {
          DialogueAnimateIn: !1 !== Wr.animateIn
        }),
        children: [Wr.speakerName && (0, nr.jsx)(Rr.d, {
          text: Wr.speakerName,
          className: "DialogueSpeaker"
        }), (0, nr.jsx)("p", {
          className: "DialogueLine",
          children: mr.map(((rr, Wr) => 1 === rr.length && "space" === rr[0].kind ? rr[0].text : (0, nr.jsx)("span", {
            className: "DialogueGlue",
            children: rr.map(((rr, Wr) => (0, nr.jsx)(Nr, {
              piece: rr
            }, Wr)))
          }, Wr)))
        })]
      })
    }
    const zr = (0, Vr.memo)((function() {
      const rr = (0, gr.n)("dialogue");
      return (0, nr.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: rr && (0, nr.jsx)(Ur, {
          display: rr
        }, Br(rr))
      })
    }))
  },
  7052: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr
    });
    var mr = or(68),
      xr = or(412),
      Vr = or(2439),
      Zr = or(1425);

    function dr(rr) {
      let {
        text: Wr
      } = rr;
      const or = [];
      let dr = "";
      return (0, xr._b)(Wr).forEach(((rr, Wr) => {
        if ("string" === typeof rr || !(0, Vr.d)(rr.icon)) return void(dr += "string" === typeof rr ? rr : rr.icon);
        const xr = Math.max(0, dr.trimEnd().search(/\S{1,12}$/));
        or.push((0, Zr.jsxs)(mr.Fragment, {
          children: [dr.slice(0, xr), (0, Zr.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [dr.slice(xr), (0, Zr.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": rr.icon,
              children: (0, Zr.jsx)(Vr.b, {
                itemName: rr.icon,
                amount: 0
              })
            })]
          })]
        }, Wr)), dr = ""
      })), or.push(dr), (0, Zr.jsx)(Zr.Fragment, {
        children: or
      })
    }
  },
  6960: (rr, Wr, or) => {
    or.d(Wr, {
      f: () => Dr,
      d: () => zr
    });
    var mr = or(68),
      xr = or(1725),
      Vr = or(2286),
      Zr = or(6969),
      dr = or(1425);
    const Rr = (0, mr.memo)((function(rr) {
      let {
        initialParameters: Wr
      } = rr;
      const or = (0, mr.useRef)(null),
        xr = (0, mr.useRef)(null),
        Rr = (0, mr.useRef)(0),
        gr = (0, mr.useRef)(null),
        Xr = Wr.description,
        nr = Wr.bx,
        {
          scale: Sr,
          rotation: Er
        } = null !== Wr && void 0 !== Wr ? Wr : {},
        Br = (0, Zr.g)();
      return (0, mr.useEffect)((() => {
        const rr = Br.onFrame((() => {
          const rr = Br.getState();
          if (!rr.isActive || !or.current || !xr.current) return;
          const Wr = rr.state;
          if (or.current.value = Wr.progress, Wr.clickCount > Rr.current) {
            Rr.current = Wr.clickCount;
            const rr = xr.current;
            rr.classList.add("pulse"), gr.current = setTimeout((() => {
              rr.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(gr.current), rr()
        }
      }), [Br]), (0, dr.jsx)(dr.Fragment, {
        children: (0, dr.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== Sr && {
              "--scale": Sr
            },
            ...null !== Er && {
              "--rotation": `${Er}deg`
            }
          },
          children: [(0, dr.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: or
          }), (0, dr.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: xr,
            children: (0, dr.jsx)(Vr.d, {
              text: [{
                icon: nr
              }]
            })
          }), (0, dr.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, dr.jsx)(Vr.d, {
              text: Xr
            })
          })]
        })
      })
    }));
    var gr = or(1247),
      Xr = or.n(gr);
    const nr = 2 * Math.PI * 90,
      Sr = (0, mr.memo)((function(rr) {
        let {
          initialParameters: Wr
        } = rr;
        const or = (0, mr.useRef)(null),
          xr = (0, mr.useRef)(null),
          Rr = (0, mr.useRef)(null),
          gr = Wr.label,
          Sr = Wr.icon,
          Er = Wr.vx,
          {
            scale: Br,
            rotation: Nr,
            Mx: Ur
          } = null !== Wr && void 0 !== Wr ? Wr : {},
          zr = (0, Zr.g)();
        return (0, mr.useEffect)((() => {
          const rr = zr.onFrame((() => {
            var rr, Wr;
            const mr = zr.getState();
            if (!mr.isActive || !xr.current) return;
            const Vr = mr.state,
              Zr = null !== (rr = Vr.timeRemaining) && void 0 !== rr ? rr : 0,
              dr = null !== (Wr = Vr.Ix) && void 0 !== Wr ? Wr : 1,
              gr = nr * (1 - Zr / dr);
            xr.current.style.strokeDashoffset = `${gr}`, or.current && (or.current.style.opacity = Zr > 0 ? "1" : "0"), Rr.current && Er && (Rr.current.textContent = `${(Zr/1e3).toFixed(1)}s`)
          }));
          return () => {
            rr()
          }
        }), [zr, Er]), (0, dr.jsxs)("div", {
          className: "QTETimedClick",
          ref: or,
          style: {
            ...null !== Br && {
              "--scale": Br
            },
            ...null !== Nr && {
              "--rotation": `${Nr}deg`
            }
          },
          children: [(0, dr.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, dr.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, dr.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, dr.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: nr,
                ref: xr
              })]
            }), (0, dr.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, dr.jsx)(Vr.d, {
                text: [{
                  icon: Sr
                }],
                className: Xr()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: Ur
                })
              })
            })]
          }), (0, dr.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, dr.jsx)(Vr.d, {
              text: gr,
              className: "QTETimedClickLabelText"
            }), Er && (0, dr.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: Rr
            })]
          })]
        })
      })),
      Er = (0, mr.memo)((function(rr) {
        let {
          initialParameters: Wr
        } = rr;
        const or = (0, mr.useRef)(null),
          xr = (0, mr.useRef)(null),
          Rr = (0, mr.useRef)(null),
          gr = (0, mr.useRef)(!1),
          Xr = Wr.description,
          nr = null === Wr || void 0 === Wr ? void 0 : Wr.icon,
          Sr = (0, Zr.g)();
        return (0, mr.useEffect)((() => {
          const rr = Sr.onFrame((() => {
            const rr = Sr.getState();
            if (!rr.isActive) return;
            const Wr = rr.state;
            if (or.current) {
              const rr = 100 * (Wr.catchZonePosition - Wr.qx / 2);
              or.current.style.left = `${rr}%`, or.current.style.width = 100 * Wr.qx + "%", Wr.isCatching !== gr.current && (gr.current = Wr.isCatching, Wr.isCatching ? or.current.classList.add("catching") : or.current.classList.remove("catching"))
            }
            xr.current && (xr.current.style.left = 100 * Wr.moverPosition + "%"), Rr.current && (Rr.current.value = Wr.progress)
          }));
          return () => {
            rr()
          }
        }), [Sr]), (0, dr.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, dr.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, dr.jsx)(Vr.d, {
              text: Xr
            })
          }), (0, dr.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: Rr
          }), (0, dr.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, dr.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: or
            }), (0, dr.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: xr,
              children: (0, dr.jsx)("span", {
                children: nr && (0, dr.jsx)(Vr.d, {
                  text: [{
                    icon: nr,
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
    var Br = or(699);
    const Nr = (0, mr.memo)((function(rr) {
        let {
          initialParameters: Wr
        } = rr;
        const or = (0, mr.useRef)(null),
          xr = Wr.label,
          Rr = Wr.Px,
          {
            icon: gr,
            scale: Xr,
            rotation: nr
          } = null !== Wr && void 0 !== Wr ? Wr : {},
          Sr = 100 * (.5 - Rr / 2),
          Er = 100 * Rr,
          Nr = (0, Zr.g)();
        return (0, mr.useEffect)((() => {
          const rr = Nr.onFrame((() => {
            const rr = Nr.getState();
            if (!rr.isActive || !or.current) return;
            const Wr = rr.state;
            or.current.style.left = 100 * Wr.markerPosition + "%"
          }));
          return () => {
            rr()
          }
        }), [Nr]), (0, dr.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, Br.E)(Xr) && {
              "--scale": Xr
            },
            ...!(0, Br.E)(nr) && {
              "--rotation": `${nr}deg`
            }
          },
          children: [gr && (0, dr.jsx)(Vr.d, {
            text: [{
              icon: gr
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, dr.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, dr.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${Sr}%`,
                width: `${Er}%`
              }
            }), (0, dr.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: or
            })]
          }), (0, dr.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, dr.jsx)(Vr.d, {
              text: xr
            })
          })]
        })
      })),
      Ur = (0, mr.memo)((function(rr) {
        let {
          initialParameters: Wr
        } = rr;
        const or = (0, mr.useRef)(null),
          [xr, Rr] = (0, mr.useState)((() => new Array(Wr.rV).fill("pending"))),
          [gr, Xr] = (0, mr.useState)((() => {
            const rr = Wr.mV;
            return (0, Br.E)(rr) || rr <= 0 ? [] : new Array(rr).fill("pending")
          })),
          nr = Wr.label,
          {
            icon: Sr
          } = Wr,
          Er = (0, mr.useRef)(0),
          Nr = (0, mr.useRef)(0),
          Ur = (0, mr.useRef)([]),
          zr = (0, Zr.g)();
        return (0, mr.useEffect)((() => {
          const rr = zr.onFrame((() => {
            const rr = zr.getState();
            if (!rr.isActive || !or.current) return;
            const Wr = rr.state,
              mr = 30 + 60 * Wr.outerCircleProgress;
            if (or.current.setAttribute("r", String(mr)), !0 === Wr.lastClickResult && Wr.successes > Er.current) {
              or.current.classList.remove("QTERhythmClickOuterCircle--miss"), or.current.classList.add("QTERhythmClickOuterCircle--hit");
              const rr = setTimeout((() => {
                var rr;
                null === (rr = or.current) || void 0 === rr || rr.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              Ur.current.push(rr)
            } else if (!1 === Wr.lastClickResult && Wr.misses > Nr.current) {
              or.current.classList.remove("QTERhythmClickOuterCircle--hit"), or.current.classList.add("QTERhythmClickOuterCircle--miss");
              const rr = setTimeout((() => {
                var rr;
                null === (rr = or.current) || void 0 === rr || rr.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              Ur.current.push(rr)
            }
            Wr.successes === Er.current && Wr.misses === Nr.current || (Er.current = Wr.successes, Nr.current = Wr.misses, Rr((rr => {
              const or = [...rr];
              for (let mr = 0; mr < Wr.rV; mr++) or[mr] = mr < Wr.successes ? "success" : "pending";
              return or
            })), Xr((rr => {
              if (0 === rr.length) return rr;
              const or = [...rr];
              for (let mr = 0; mr < or.length; mr++) or[mr] = mr < Wr.misses ? "miss" : "pending";
              return or
            })))
          }));
          return () => {
            rr();
            for (const rr of Ur.current) clearTimeout(rr);
            Ur.current = []
          }
        }), [zr]), (0, dr.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, dr.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: xr.map(((rr, Wr) => (0, dr.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === rr ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, Wr)))
          }), (0, dr.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, dr.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, dr.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, dr.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: or
              })]
            }), Sr && (0, dr.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, dr.jsx)(Vr.d, {
                text: [{
                  icon: Sr
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), gr.length > 0 && (0, dr.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: gr.map(((rr, Wr) => (0, dr.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === rr ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, Wr)))
          }), (0, dr.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, dr.jsx)(Vr.d, {
              text: nr
            })
          })]
        })
      }));

    function zr(rr) {
      let {
        qte: Wr
      } = rr;
      switch (Wr.type) {
        case "progressBar":
          return (0, dr.jsx)(Rr, {
            initialParameters: Wr.parameters
          });
        case "timedClick":
          return (0, dr.jsx)(Sr, {
            initialParameters: Wr.parameters
          });
        case "gravityBar":
          return (0, dr.jsx)(Er, {
            initialParameters: Wr.parameters
          });
        case "precisionBar":
          return (0, dr.jsx)(Nr, {
            initialParameters: Wr.parameters
          });
        case "rhythmClick":
          return (0, dr.jsx)(Ur, {
            initialParameters: Wr.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const Dr = (0, mr.memo)((function() {
      const [rr, Wr] = (0, mr.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, xr.e)("qteStateUpdated", (rr => {
        Wr(rr)
      })), rr.isActive && rr.type ? (0, dr.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, dr.jsx)(zr, {
          qte: rr
        })
      }) : null
    }))
  },
  6969: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      g: () => Rr
    });
    var mr = or(68),
      xr = or(1443),
      Vr = or(6977);
    const Zr = {
        getState: () => Vr.b.getCurrentState(),
        onFrame: xr.Q
      },
      dr = (0, mr.createContext)(Zr);

    function Rr() {
      return (0, mr.useContext)(dr)
    }
  },
  7058: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => cr,
      d: () => hr
    });
    var mr = or(7061),
      xr = or(412);
    const Vr = 120,
      Zr = 260,
      dr = 1.15,
      Rr = 1.2,
      gr = 2,
      Xr = 1.08,
      nr = .8,
      Sr = .95,
      Er = 8,
      Br = "[\"')\\]\u300d\u300f\uff09]*",
      Nr = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Br}$`),
      Ur = new RegExp(`[?\uff1f]${Br}$`),
      zr = new RegExp(`[!\uff01]${Br}$`),
      Dr = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      pr = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Kr = new RegExp(`[${pr}]`),
      Lr = new RegExp(`[${pr}]|[^${pr}]+`, "g"),
      lr = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Qr(rr) {
      let Wr = 2166136261;
      for (let or = 0; or < rr.length; or++) Wr ^= rr.charCodeAt(or), Wr = Math.imul(Wr, 16777619);
      return (Wr >>> 0) / 4294967295 * 2 - 1
    }

    function Fr(rr) {
      var Wr;
      if (Kr.test(rr)) return 1;
      const or = rr.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        mr = or.replace(/[^0-9]/g, "");
      if (mr.length > 0 && !/\p{L}/u.test(or)) return Math.min(mr.length, 4);
      const xr = null !== (Wr = or.match(lr)) && void 0 !== Wr ? Wr : [];
      if (0 === xr.length) {
        var Vr, Zr;
        const rr = null !== (Vr = null === (Zr = or.match(/\p{L}/gu)) || void 0 === Zr ? void 0 : Zr.length) && void 0 !== Vr ? Vr : 0;
        return 0 === rr ? 0 : Math.min(Math.max(1, Math.round(rr / 2.5)), Er)
      }
      const dr = or.replace(/[^\p{L}]/gu, ""),
        Rr = xr.length > 1 && "e" === xr.at(-1) && dr.endsWith("e") && !dr.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(rr.replace(/[^\p{L}]/gu, ""));
      return Math.min(xr.length - (Rr ? 1 : 0), Er)
    }

    function ar(rr) {
      return rr.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Cr(rr) {
      const Wr = rr.replace(/[^\p{L}]/gu, "");
      return Wr.length >= 2 && Wr === Wr.toUpperCase() && Wr !== Wr.toLowerCase()
    }

    function Ar(rr, Wr) {
      var or;
      const Er = Wr && (0, mr.m)(Wr),
        Br = null !== (or = null === Er || void 0 === Er ? void 0 : Er.syllableMs) && void 0 !== or ? or : mr.d,
        pr = function(rr) {
          const Wr = [];
          for (const mr of (0, xr._b)(rr))
            if ("string" === typeof mr)
              for (const rr of mr.split(/(\s+)/)) {
                if ("" === rr) continue;
                if (/^\s+$/.test(rr)) {
                  Wr.push({
                    kind: "space",
                    text: rr
                  });
                  continue
                }
                if (!Kr.test(rr)) {
                  Wr.push({
                    kind: "word",
                    text: rr,
                    delayMs: 0
                  });
                  continue
                }
                let mr = !0;
                for (const xr of null !== (or = rr.match(Lr)) && void 0 !== or ? or : []) {
                  var or;
                  const rr = Wr.at(-1);
                  mr || "word" !== (null === rr || void 0 === rr ? void 0 : rr.kind) || Kr.test(xr) || /[\p{L}\p{N}]/u.test(xr) ? (mr || Wr.push({
                    kind: "space",
                    text: "\u200b"
                  }), Wr.push({
                    kind: "word",
                    text: xr,
                    delayMs: 0
                  }), mr = !1) : rr.text += xr
                }
              } else Wr.push({
                kind: "icon",
                text: mr.icon,
                delayMs: 0
              });
          return Wr
        }(rr),
        lr = [];
      let Ar = [];
      for (const mr of pr) "space" !== mr.kind && (Ar.push(mr), Nr.test(mr.text) && (lr.push(Ar), Ar = []));
      lr.push(Ar);
      const fr = [];
      let wr = 0;
      for (const mr of lr) {
        var Or, kr;
        const rr = null !== (Or = null === (kr = mr.at(-1)) || void 0 === kr ? void 0 : kr.text) && void 0 !== Or ? Or : "",
          Wr = Ur.test(rr),
          or = zr.test(rr),
          xr = mr.map((rr => "word" === rr.kind ? Fr(rr.text) : 1)),
          pr = xr.findLastIndex((rr => rr > 0));
        for (const [Ur, zr] of mr.entries()) {
          const rr = "word" === zr.kind,
            mr = xr[Ur];
          zr.delayMs = wr;
          for (let xr = 0; Er && xr < mr; xr++) {
            const {
              intonation: Vr
            } = Er;
            let Zr = pr > 0 ? -Vr.declineSemitones * (Ur / pr) : 0;
            Zr += Qr(`${ar(zr.text)}|${xr}`) * Vr.variationSemitones;
            const Nr = Math.min(1, Vr.variationSemitones);
            let Dr = Er.glideSemitones,
              Kr = 1;
            or && (Zr += Vr.exclaimLiftSemitones, Kr *= dr), Wr && Ur === pr && (Zr += Vr.questionRiseSemitones * (mr > 1 ? .5 + .5 * xr / (mr - 1) : 1), xr === mr - 1 && (Dr = Math.abs(Dr) + Vr.questionRiseSemitones / 2)), rr && Cr(zr.text) && (Zr += gr * Nr, Kr *= Rr), mr > 1 && 0 === xr && (Zr += nr * Nr, Kr *= Xr), fr.push({
              atMs: wr + xr * Br,
              semitones: Zr,
              glideSemitones: Dr,
              durationMs: xr < mr - 1 ? Math.min(Er.durationMs, Br * Sr) : Er.durationMs,
              level: Kr
            })
          }
          wr += mr * Br + (Nr.test(zr.text) ? Zr : Dr.test(zr.text) ? Vr : 0)
        }
      }
      return {
        pieces: pr.map((rr => "space" === rr.kind ? rr : "icon" === rr.kind ? {
          kind: "icon",
          icon: rr.text,
          delayMs: rr.delayMs
        } : {
          kind: "word",
          text: rr.text,
          delayMs: rr.delayMs
        })),
        blips: fr
      }
    }
    var fr = or(1329),
      wr = or(1383),
      Or = or(2330);

    function kr(rr) {
      if ("string" === typeof rr) return rr;
      const Wr = wr.h.get().getCurrentLanguageCode();
      return (0, fr.p)(Wr, rr.translationKey, (0, fr.n)(rr.params, Or.c.shown))
    }

    function hr(rr) {
      const Wr = void 0 === rr.voice ? null : (0, mr.p)(rr.voice),
        or = Wr && (0, mr.m)(Wr);
      return {
        plan: Ar(kr(rr.line), or),
        synth: or
      }
    }

    function cr(rr) {
      const Wr = [];
      let or = [];
      for (const [xr, Vr] of rr.entries()) {
        var mr;
        "space" === Vr.kind && (" " !== Vr.text || "icon" !== (null === (mr = rr[xr + 1]) || void 0 === mr ? void 0 : mr.kind)) ? (or.length > 0 && Wr.push(or), Wr.push([Vr]), or = []) : or.push(Vr)
      }
      return or.length > 0 && Wr.push(or), Wr
    }
  },
  6977: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Kr,
      e: () => zr
    });
    var mr = or(1565),
      xr = or(25);
    var Vr = or(423);
    var Zr = or(699);
    var dr = or(3903),
      Rr = or(6985),
      gr = or(7008),
      Xr = or(7020);
    class nr {
      constructor(rr, Wr, or, mr, xr, Vr) {
        this.id = rr, this.type = Wr, this.parameters = or, this.tearDownNotification = mr, this.onDonePromise = xr, this.resolveRequest = Vr
      }
    }
    const Sr = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Er {
      constructor(rr, Wr, or, mr, xr, Vr) {
        this.id = rr, this.type = Wr, this.parameters = or, this.resolveRequest = mr, this.onDonePromise = xr, this.tearDownNotification = Vr, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Zr = zr[Wr];
        if (!Zr) throw console.error(`No QTE implementation registered for type: ${Wr}`), new Error(`No QTE implementation registered for type: ${Wr}`);
        this.implementation = new Zr(or, (rr => {
          this.isCompleted = !0, this.resolveRequest(rr)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = xr.l.subscribe("QTEMouseState", (rr => {
          let {
            isDown: Wr
          } = rr;
          this.isCompleted || this.implementation.handleMouseInput(Wr)
        })), this.stopInputActions = (0, gr.j)((rr => {
          this.isCompleted || !Sr.has(rr.action) && !(0, gr.f)(rr) || this.implementation.handleMouseInput(rr.down)
        })), this.tickSub = xr.l.subscribe("noaTick", (rr => {
          if (this.isCompleted) return;
          const Wr = rr / 1e3;
          this.implementation.handleTick(Wr)
        })), this.stopShellTicks = (0, Rr.E)((() => {
          this.isCompleted || this.implementation.handleTick(dr.r / 1e3)
        }))
      }
      cleanup() {
        var rr, Wr;
        this.mouseSub && (xr.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (rr = this.stopInputActions) || void 0 === rr || rr.call(this), this.stopInputActions = null, null === (Wr = this.stopShellTicks) || void 0 === Wr || Wr.call(this), this.stopShellTicks = null, this.tickSub && (xr.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Br = new mr.b,
      Nr = new Map;
    let Ur = null;
    const zr = {
      progressBar: class {
        constructor(rr, Wr, or) {
          var mr, xr, Vr, Zr;
          this.resolveRequest = Wr, this.tearDownNotification = or, this.progress = 0, this.Ox = void 0, this.kx = void 0, this.hx = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const dr = rr;
          this.Ox = null !== (mr = dr.Ox) && void 0 !== mr ? mr : .075, this.kx = null !== (xr = dr.kx) && void 0 !== xr ? xr : 1, this.progress = null !== (Vr = dr.wx) && void 0 !== Vr ? Vr : 30, this.hx = null !== (Zr = dr.hx) && void 0 !== Zr && Zr, this.parameters = dr
        }
        handleMouseInput(rr) {
          rr && !this.isCompleted && (this.clickCount++, this.progress += this.kx, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Ox, this.hx && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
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
        constructor(rr, Wr, or) {
          var mr;
          this.resolveRequest = Wr, this.tearDownNotification = or, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = rr, this.timeWindowMs = null !== (mr = this.parameters.Ix) && void 0 !== mr ? mr : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(rr) {
          if (!rr || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
        }
        getState() {
          const rr = Date.now() - this.startTime,
            Wr = Math.max(0, this.timeWindowMs - rr);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Wr,
              Ix: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(rr, Wr, or) {
          var mr;
          this.resolveRequest = Wr, this.tearDownNotification = or, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const xr = rr;
          this.parameters = {
            ...xr,
            qx: Vr.c.clamp(xr.qx, .05, 1)
          }, this.progress = null !== (mr = xr.wx) && void 0 !== mr ? mr : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(rr) {
          this.isMouseDown = rr
        }
        handleTick(rr) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(rr))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const rr = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += rr * this.parameters.Hx * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const rr = Vr.c.clamp(1 - .7 * this.parameters.ux, 0, 1.4);
          return Math.floor(60 * rr + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Tx : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Vr.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const rr = this.parameters.qx / 2,
            Wr = rr,
            or = 1 - rr;
          this.catchZonePosition <= Wr ? (this.catchZonePosition = Wr, this.catchZoneVelocity = 0) : this.catchZonePosition >= or && (this.catchZonePosition = or, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const rr = this.parameters.qx / 2;
          return this.moverPosition >= this.catchZonePosition - rr && this.moverPosition <= this.catchZonePosition + rr
        }
        updateProgress(rr) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Yx * rr : this.progress -= this.parameters.yx * rr, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.hx && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              qx: this.parameters.qx,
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
        constructor(rr, Wr, or) {
          var mr, xr, Zr, dr, Rr;
          this.resolveRequest = Wr, this.tearDownNotification = or, this.startTime = void 0, this.speed = void 0, this.Px = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const gr = rr;
          this.parameters = {
            ...gr,
            speed: null !== (mr = gr.speed) && void 0 !== mr ? mr : .5,
            Px: Vr.c.clamp(gr.Px, .05, 1),
            label: null !== (xr = gr.label) && void 0 !== xr ? xr : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Zr = gr.icon) && void 0 !== Zr ? Zr : null,
            scale: null !== (dr = gr.scale) && void 0 !== dr ? dr : 1,
            rotation: null !== (Rr = gr.rotation) && void 0 !== Rr ? Rr : 0
          }, this.speed = this.parameters.speed, this.Px = this.parameters.Px, this.startTime = Date.now()
        }
        handleMouseInput(rr) {
          if (rr) {
            this.updateMarkerPosition();
            const rr = Math.abs(this.markerPosition - .5) <= this.Px / 2;
            this.complete(rr)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const rr = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = rr <= .5 ? 2 * rr : 2 - 2 * rr
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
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
        constructor(rr, Wr, or) {
          this.resolveRequest = Wr, this.tearDownNotification = or, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = rr, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(rr) {
          if (!rr || this.isCompleted) return;
          const Wr = this.getOuterCircleProgress();
          if (Wr <= this.parameters.oV && Wr >= -this.parameters.oV) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.rV) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Zr.E)(this.parameters.mV) && this.misses > this.parameters.mV ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.oV && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.WV
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              rV: this.parameters.rV,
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

    function Dr() {
      (0, Xr.h)(dr.y.Qte, Ur ? dr.y.Qte : 0), Ur ? xr.l.Un("qteStateUpdated", Ur.getState()) : xr.l.Un("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class pr {
      constructor(rr, Wr) {
        this.resultPromise = rr, this.tearDownQTE = Wr
      }
      static create(rr, Wr, or) {
        const mr = Promise.race([rr, Wr]);
        return new pr(mr, or)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Kr {
      static queueQTE(rr, Wr, or) {
        let mr, xr;
        const Vr = new Promise((rr => {
            mr = rr
          })),
          Zr = new Promise((rr => {
            xr = () => {
              rr("qteTornDown")
            }
          })),
          dr = Promise.race([Vr, Zr]).then((() => {})),
          Rr = new nr(rr, Wr, or, xr, dr, mr);
        return Nr.set(rr, Rr), Br.enqueue(Rr), Ur || this.processNextQTE(), pr.create(Vr, Zr, xr)
      }
      static async processNextQTE() {
        if (Ur || Br.Mn()) return void(Br.Mn() && Ur && (Ur = null, Dr()));
        const rr = await Br.dequeue();
        if (!Nr.has(rr.id)) return void await this.processNextQTE();
        Nr.delete(rr.id);
        const Wr = new Er(rr.id, rr.type, rr.parameters, rr.resolveRequest, rr.onDonePromise, rr.tearDownNotification);
        Ur = Wr, Dr();
        try {
          await Wr.waitUntilDone()
        } catch (or) {
          console.error("Error while waiting for QTE to resolve:", or.stack)
        }
        Ur === Wr && (Ur.cleanup(), Ur = null, Dr()), await this.processNextQTE()
      }
      static cancelQTE(rr) {
        if (Ur && Ur.id === rr) return Ur.tearDown(), Ur = null, Dr(), void this.processNextQTE();
        const Wr = Nr.get(rr);
        Wr && (Nr.delete(rr), Wr.tearDownNotification())
      }
      static getCurrentState() {
        return Ur ? Ur.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Ur && (Ur.tearDown(), Ur = null), Nr.forEach(((rr, Wr) => {
          this.cancelQTE(Wr)
        })), Br.emptyQueue(), Nr.clear(), Dr()
      }
    }
  },
  7040: (rr, Wr, or) => {
    function mr(rr) {
      return `#${[0,1,2].map((Wr=>Math.round(Math.min(255,Math.max(0,rr[Wr]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function xr(rr) {
      return [parseInt(rr.slice(1, 3), 16), parseInt(rr.slice(3, 5), 16), parseInt(rr.slice(5, 7), 16)]
    }
    or.d(Wr, {
      b: () => xr,
      e: () => mr
    })
  },
  7061: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      h: () => mr,
      k: () => Vr,
      m: () => Rr,
      p: () => Zr
    });
    const mr = ["sine", "triangle", "square", "sawtooth"],
      xr = 55,
      Vr = {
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

    function Zr(rr) {
      return "string" !== typeof rr ? rr : Object.hasOwn(Vr, rr) ? Vr[rr] : null
    }

    function dr(rr, Wr, or) {
      return Math.min(or, Math.max(Wr, rr))
    }

    function Rr(rr) {
      const Wr = dr(rr.durationMs, 10, 500),
        or = dr(rr.attackMs, 0, Wr),
        {
          intonation: xr
        } = rr;
      return {
        waveform: mr.includes(rr.waveform) ? rr.waveform : "sine",
        pitchHz: dr(rr.pitchHz, 20, 4e3),
        glideSemitones: dr(rr.glideSemitones, -24, 24),
        durationMs: Wr,
        attackMs: or,
        releaseMs: dr(rr.releaseMs, 0, Wr - or),
        lowpassHz: null === rr.lowpassHz ? null : dr(rr.lowpassHz, 20, 2e4),
        volume: dr(rr.volume, 0, 2),
        intonation: {
          variationSemitones: dr(xr.variationSemitones, 0, 6),
          declineSemitones: dr(xr.declineSemitones, 0, 12),
          questionRiseSemitones: dr(xr.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: dr(xr.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: dr(rr.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);