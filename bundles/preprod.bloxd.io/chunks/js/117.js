export const id = 117;
export const ids = [117];
export const modules = {
  7469: (pp, op, gp) => {
    gp.d(op, {
      e: () => ip,
      g: () => Up
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(1521),
      Dp = gp(7478),
      ap = gp(2552),
      Bp = gp(4239),
      Ip = gp(7482),
      lp = gp(1620);
    const bp = new WeakMap;
    let jp = 0;

    function qp(pp) {
      let op = bp.get(pp);
      return void 0 === op && (op = jp++, bp.set(pp, op)), op
    }

    function Cp(pp) {
      let {
        piece: op
      } = pp;
      return "space" === op.kind ? (0, lp.jsx)(lp.Fragment, {
        children: op.text
      }) : (0, lp.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${op.delayMs}ms`
        },
        children: (0, lp.jsx)(Dp.b, {
          text: "icon" === op.kind ? `[[${op.icon}]]` : op.text
        })
      })
    }

    function ip(pp) {
      let {
        display: op
      } = pp;
      const {
        selectedLanguage: gp
      } = (0, Op.D)(), Zp = (0, zp.useMemo)((() => (0, Ip.b)((0, Ip.d)(op).plan.pieces)), [op, gp.code]);
      return (0, lp.jsxs)("div", {
        className: Tp()("Dialogue", {
          DialogueAnimateIn: !1 !== op.animateIn
        }),
        children: [op.speakerName && (0, lp.jsx)(ap.d, {
          text: op.speakerName,
          className: "DialogueSpeaker"
        }), (0, lp.jsx)("p", {
          className: "DialogueLine",
          children: Zp.map(((pp, op) => 1 === pp.length && "space" === pp[0].kind ? pp[0].text : (0, lp.jsx)("span", {
            className: "DialogueGlue",
            children: pp.map(((pp, op) => (0, lp.jsx)(Cp, {
              piece: pp
            }, op)))
          }, op)))
        })]
      })
    }
    const Up = (0, zp.memo)((function() {
      const pp = (0, Bp.h)("dialogue");
      return (0, lp.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: pp && (0, lp.jsx)(ip, {
          display: pp
        }, qp(pp))
      })
    }))
  },
  7478: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp
    });
    var Zp = gp(64),
      Tp = gp(432),
      zp = gp(2759),
      Op = gp(1620);

    function Dp(pp) {
      let {
        text: op
      } = pp;
      const gp = [];
      let Dp = "";
      return (0, Tp.gc)(op).forEach(((pp, op) => {
        if ("string" === typeof pp || !(0, zp.e)(pp.icon)) return void(Dp += "string" === typeof pp ? pp : pp.icon);
        const Tp = Math.max(0, Dp.trimEnd().search(/\S{1,12}$/));
        gp.push((0, Op.jsxs)(Zp.Fragment, {
          children: [Dp.slice(0, Tp), (0, Op.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Dp.slice(Tp), (0, Op.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": pp.icon,
              children: (0, Op.jsx)(zp.b, {
                itemName: pp.icon,
                amount: 0
              })
            })]
          })]
        }, op)), Dp = ""
      })), gp.push(Dp), (0, Op.jsx)(Op.Fragment, {
        children: gp
      })
    }
  },
  7395: (pp, op, gp) => {
    gp.d(op, {
      f: () => rp,
      d: () => Up
    });
    var Zp = gp(64),
      Tp = gp(1946),
      zp = gp(2552),
      Op = gp(7398),
      Dp = gp(1620);
    const ap = (0, Zp.memo)((function(pp) {
      let {
        initialParameters: op
      } = pp;
      const gp = (0, Zp.useRef)(null),
        Tp = (0, Zp.useRef)(null),
        ap = (0, Zp.useRef)(0),
        Bp = (0, Zp.useRef)(null),
        Ip = op.description,
        lp = op.xg,
        {
          scale: bp,
          rotation: jp
        } = null !== op && void 0 !== op ? op : {},
        qp = (0, Op.d)();
      return (0, Zp.useEffect)((() => {
        const pp = qp.onFrame((() => {
          const pp = qp.getState();
          if (!pp.isActive || !gp.current || !Tp.current) return;
          const op = pp.state;
          if (gp.current.value = op.progress, op.clickCount > ap.current) {
            ap.current = op.clickCount;
            const pp = Tp.current;
            pp.classList.add("pulse"), Bp.current = setTimeout((() => {
              pp.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(Bp.current), pp()
        }
      }), [qp]), (0, Dp.jsx)(Dp.Fragment, {
        children: (0, Dp.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== bp && {
              "--scale": bp
            },
            ...null !== jp && {
              "--rotation": `${jp}deg`
            }
          },
          children: [(0, Dp.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: gp
          }), (0, Dp.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: Tp,
            children: (0, Dp.jsx)(zp.d, {
              text: [{
                icon: lp
              }]
            })
          }), (0, Dp.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, Dp.jsx)(zp.d, {
              text: Ip
            })
          })]
        })
      })
    }));
    var Bp = gp(1396),
      Ip = gp.n(Bp);
    const lp = 2 * Math.PI * 90,
      bp = (0, Zp.memo)((function(pp) {
        let {
          initialParameters: op
        } = pp;
        const gp = (0, Zp.useRef)(null),
          Tp = (0, Zp.useRef)(null),
          ap = (0, Zp.useRef)(null),
          Bp = op.label,
          bp = op.icon,
          jp = op.hg,
          {
            scale: qp,
            rotation: Cp,
            tg: ip
          } = null !== op && void 0 !== op ? op : {},
          Up = (0, Op.d)();
        return (0, Zp.useEffect)((() => {
          const pp = Up.onFrame((() => {
            var pp, op;
            const Zp = Up.getState();
            if (!Zp.isActive || !Tp.current) return;
            const zp = Zp.state,
              Op = null !== (pp = zp.timeRemaining) && void 0 !== pp ? pp : 0,
              Dp = null !== (op = zp.Eg) && void 0 !== op ? op : 1,
              Bp = lp * (1 - Op / Dp);
            Tp.current.style.strokeDashoffset = `${Bp}`, gp.current && (gp.current.style.opacity = Op > 0 ? "1" : "0"), ap.current && jp && (ap.current.textContent = `${(Op/1e3).toFixed(1)}s`)
          }));
          return () => {
            pp()
          }
        }), [Up, jp]), (0, Dp.jsxs)("div", {
          className: "QTETimedClick",
          ref: gp,
          style: {
            ...null !== qp && {
              "--scale": qp
            },
            ...null !== Cp && {
              "--rotation": `${Cp}deg`
            }
          },
          children: [(0, Dp.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, Dp.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, Dp.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, Dp.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: lp,
                ref: Tp
              })]
            }), (0, Dp.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, Dp.jsx)(zp.d, {
                text: [{
                  icon: bp
                }],
                className: Ip()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: ip
                })
              })
            })]
          }), (0, Dp.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, Dp.jsx)(zp.d, {
              text: Bp,
              className: "QTETimedClickLabelText"
            }), jp && (0, Dp.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: ap
            })]
          })]
        })
      })),
      jp = (0, Zp.memo)((function(pp) {
        let {
          initialParameters: op
        } = pp;
        const gp = (0, Zp.useRef)(null),
          Tp = (0, Zp.useRef)(null),
          ap = (0, Zp.useRef)(null),
          Bp = (0, Zp.useRef)(!1),
          Ip = op.description,
          lp = null === op || void 0 === op ? void 0 : op.icon,
          bp = (0, Op.d)();
        return (0, Zp.useEffect)((() => {
          const pp = bp.onFrame((() => {
            const pp = bp.getState();
            if (!pp.isActive) return;
            const op = pp.state;
            if (gp.current) {
              const pp = 100 * (op.catchZonePosition - op.Kg / 2);
              gp.current.style.left = `${pp}%`, gp.current.style.width = 100 * op.Kg + "%", op.isCatching !== Bp.current && (Bp.current = op.isCatching, op.isCatching ? gp.current.classList.add("catching") : gp.current.classList.remove("catching"))
            }
            Tp.current && (Tp.current.style.left = 100 * op.moverPosition + "%"), ap.current && (ap.current.value = op.progress)
          }));
          return () => {
            pp()
          }
        }), [bp]), (0, Dp.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, Dp.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, Dp.jsx)(zp.d, {
              text: Ip
            })
          }), (0, Dp.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: ap
          }), (0, Dp.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, Dp.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: gp
            }), (0, Dp.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: Tp,
              children: (0, Dp.jsx)("span", {
                children: lp && (0, Dp.jsx)(zp.d, {
                  text: [{
                    icon: lp,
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
    var qp = gp(776);
    const Cp = (0, Zp.memo)((function(pp) {
        let {
          initialParameters: op
        } = pp;
        const gp = (0, Zp.useRef)(null),
          Tp = op.label,
          ap = op.zZ,
          {
            icon: Bp,
            scale: Ip,
            rotation: lp
          } = null !== op && void 0 !== op ? op : {},
          bp = 100 * (.5 - ap / 2),
          jp = 100 * ap,
          Cp = (0, Op.d)();
        return (0, Zp.useEffect)((() => {
          const pp = Cp.onFrame((() => {
            const pp = Cp.getState();
            if (!pp.isActive || !gp.current) return;
            const op = pp.state;
            gp.current.style.left = 100 * op.markerPosition + "%"
          }));
          return () => {
            pp()
          }
        }), [Cp]), (0, Dp.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, qp.G)(Ip) && {
              "--scale": Ip
            },
            ...!(0, qp.G)(lp) && {
              "--rotation": `${lp}deg`
            }
          },
          children: [Bp && (0, Dp.jsx)(zp.d, {
            text: [{
              icon: Bp
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, Dp.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, Dp.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${bp}%`,
                width: `${jp}%`
              }
            }), (0, Dp.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: gp
            })]
          }), (0, Dp.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, Dp.jsx)(zp.d, {
              text: Tp
            })
          })]
        })
      })),
      ip = (0, Zp.memo)((function(pp) {
        let {
          initialParameters: op
        } = pp;
        const gp = (0, Zp.useRef)(null),
          [Tp, ap] = (0, Zp.useState)((() => new Array(op.DZ).fill("pending"))),
          [Bp, Ip] = (0, Zp.useState)((() => {
            const pp = op.IZ;
            return (0, qp.G)(pp) || pp <= 0 ? [] : new Array(pp).fill("pending")
          })),
          lp = op.label,
          {
            icon: bp
          } = op,
          jp = (0, Zp.useRef)(0),
          Cp = (0, Zp.useRef)(0),
          ip = (0, Zp.useRef)([]),
          Up = (0, Op.d)();
        return (0, Zp.useEffect)((() => {
          const pp = Up.onFrame((() => {
            const pp = Up.getState();
            if (!pp.isActive || !gp.current) return;
            const op = pp.state,
              Zp = 30 + 60 * op.outerCircleProgress;
            if (gp.current.setAttribute("r", String(Zp)), !0 === op.lastClickResult && op.successes > jp.current) {
              gp.current.classList.remove("QTERhythmClickOuterCircle--miss"), gp.current.classList.add("QTERhythmClickOuterCircle--hit");
              const pp = setTimeout((() => {
                var pp;
                null === (pp = gp.current) || void 0 === pp || pp.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              ip.current.push(pp)
            } else if (!1 === op.lastClickResult && op.misses > Cp.current) {
              gp.current.classList.remove("QTERhythmClickOuterCircle--hit"), gp.current.classList.add("QTERhythmClickOuterCircle--miss");
              const pp = setTimeout((() => {
                var pp;
                null === (pp = gp.current) || void 0 === pp || pp.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              ip.current.push(pp)
            }
            op.successes === jp.current && op.misses === Cp.current || (jp.current = op.successes, Cp.current = op.misses, ap((pp => {
              const gp = [...pp];
              for (let Zp = 0; Zp < op.DZ; Zp++) gp[Zp] = Zp < op.successes ? "success" : "pending";
              return gp
            })), Ip((pp => {
              if (0 === pp.length) return pp;
              const gp = [...pp];
              for (let Zp = 0; Zp < gp.length; Zp++) gp[Zp] = Zp < op.misses ? "miss" : "pending";
              return gp
            })))
          }));
          return () => {
            pp();
            for (const pp of ip.current) clearTimeout(pp);
            ip.current = []
          }
        }), [Up]), (0, Dp.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, Dp.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Tp.map(((pp, op) => (0, Dp.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === pp ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, op)))
          }), (0, Dp.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, Dp.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, Dp.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, Dp.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: gp
              })]
            }), bp && (0, Dp.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, Dp.jsx)(zp.d, {
                text: [{
                  icon: bp
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), Bp.length > 0 && (0, Dp.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Bp.map(((pp, op) => (0, Dp.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === pp ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, op)))
          }), (0, Dp.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, Dp.jsx)(zp.d, {
              text: lp
            })
          })]
        })
      }));

    function Up(pp) {
      let {
        qte: op
      } = pp;
      switch (op.type) {
        case "progressBar":
          return (0, Dp.jsx)(ap, {
            initialParameters: op.parameters
          });
        case "timedClick":
          return (0, Dp.jsx)(bp, {
            initialParameters: op.parameters
          });
        case "gravityBar":
          return (0, Dp.jsx)(jp, {
            initialParameters: op.parameters
          });
        case "precisionBar":
          return (0, Dp.jsx)(Cp, {
            initialParameters: op.parameters
          });
        case "rhythmClick":
          return (0, Dp.jsx)(ip, {
            initialParameters: op.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const rp = (0, Zp.memo)((function() {
      const [pp, op] = (0, Zp.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, Tp.f)("qteStateUpdated", (pp => {
        op(pp)
      })), pp.isActive && pp.type ? (0, Dp.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, Dp.jsx)(Up, {
          qte: pp
        })
      }) : null
    }))
  },
  7398: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp,
      d: () => ap
    });
    var Zp = gp(64),
      Tp = gp(1678),
      zp = gp(7403);
    const Op = {
        getState: () => zp.e.getCurrentState(),
        onFrame: Tp.D
      },
      Dp = (0, Zp.createContext)(Op);

    function ap() {
      return (0, Zp.useContext)(Dp)
    }
  },
  7482: (pp, op, gp) => {
    gp.d(op, {
      b: () => Xp,
      d: () => np
    });
    var Zp = gp(7489),
      Tp = gp(432);
    const zp = 120,
      Op = 260,
      Dp = 1.15,
      ap = 1.2,
      Bp = 2,
      Ip = 1.08,
      lp = .8,
      bp = .95,
      jp = 8,
      qp = "[\"')\\]\u300d\u300f\uff09]*",
      Cp = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${qp}$`),
      ip = new RegExp(`[?\uff1f]${qp}$`),
      Up = new RegExp(`[!\uff01]${qp}$`),
      rp = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      dp = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Vp = new RegExp(`[${dp}]`),
      vp = new RegExp(`[${dp}]|[^${dp}]+`, "g"),
      Sp = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Rp(pp) {
      let op = 2166136261;
      for (let gp = 0; gp < pp.length; gp++) op ^= pp.charCodeAt(gp), op = Math.imul(op, 16777619);
      return (op >>> 0) / 4294967295 * 2 - 1
    }

    function Fp(pp) {
      var op;
      if (Vp.test(pp)) return 1;
      const gp = pp.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Zp = gp.replace(/[^0-9]/g, "");
      if (Zp.length > 0 && !/\p{L}/u.test(gp)) return Math.min(Zp.length, 4);
      const Tp = null !== (op = gp.match(Sp)) && void 0 !== op ? op : [];
      if (0 === Tp.length) {
        var zp, Op;
        const pp = null !== (zp = null === (Op = gp.match(/\p{L}/gu)) || void 0 === Op ? void 0 : Op.length) && void 0 !== zp ? zp : 0;
        return 0 === pp ? 0 : Math.min(Math.max(1, Math.round(pp / 2.5)), jp)
      }
      const Dp = gp.replace(/[^\p{L}]/gu, ""),
        ap = Tp.length > 1 && "e" === Tp.at(-1) && Dp.endsWith("e") && !Dp.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(pp.replace(/[^\p{L}]/gu, ""));
      return Math.min(Tp.length - (ap ? 1 : 0), jp)
    }

    function Ap(pp) {
      return pp.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function yp(pp) {
      const op = pp.replace(/[^\p{L}]/gu, "");
      return op.length >= 2 && op === op.toUpperCase() && op !== op.toLowerCase()
    }

    function sp(pp, op) {
      var gp;
      const jp = op && (0, Zp.m)(op),
        qp = null !== (gp = null === jp || void 0 === jp ? void 0 : jp.syllableMs) && void 0 !== gp ? gp : Zp.e,
        dp = function(pp) {
          const op = [];
          for (const Zp of (0, Tp.gc)(pp))
            if ("string" === typeof Zp)
              for (const pp of Zp.split(/(\s+)/)) {
                if ("" === pp) continue;
                if (/^\s+$/.test(pp)) {
                  op.push({
                    kind: "space",
                    text: pp
                  });
                  continue
                }
                if (!Vp.test(pp)) {
                  op.push({
                    kind: "word",
                    text: pp,
                    delayMs: 0
                  });
                  continue
                }
                let Zp = !0;
                for (const Tp of null !== (gp = pp.match(vp)) && void 0 !== gp ? gp : []) {
                  var gp;
                  const pp = op.at(-1);
                  Zp || "word" !== (null === pp || void 0 === pp ? void 0 : pp.kind) || Vp.test(Tp) || /[\p{L}\p{N}]/u.test(Tp) ? (Zp || op.push({
                    kind: "space",
                    text: "\u200b"
                  }), op.push({
                    kind: "word",
                    text: Tp,
                    delayMs: 0
                  }), Zp = !1) : pp.text += Tp
                }
              } else op.push({
                kind: "icon",
                text: Zp.icon,
                delayMs: 0
              });
          return op
        }(pp),
        Sp = [];
      let sp = [];
      for (const Zp of dp) "space" !== Zp.kind && (sp.push(Zp), Cp.test(Zp.text) && (Sp.push(sp), sp = []));
      Sp.push(sp);
      const Jp = [];
      let Lp = 0;
      for (const Zp of Sp) {
        var kp, Mp;
        const pp = null !== (kp = null === (Mp = Zp.at(-1)) || void 0 === Mp ? void 0 : Mp.text) && void 0 !== kp ? kp : "",
          op = ip.test(pp),
          gp = Up.test(pp),
          Tp = Zp.map((pp => "word" === pp.kind ? Fp(pp.text) : 1)),
          dp = Tp.findLastIndex((pp => pp > 0));
        for (const [ip, Up] of Zp.entries()) {
          const pp = "word" === Up.kind,
            Zp = Tp[ip];
          Up.delayMs = Lp;
          for (let Tp = 0; jp && Tp < Zp; Tp++) {
            const {
              intonation: zp
            } = jp;
            let Op = dp > 0 ? -zp.declineSemitones * (ip / dp) : 0;
            Op += Rp(`${Ap(Up.text)}|${Tp}`) * zp.variationSemitones;
            const Cp = Math.min(1, zp.variationSemitones);
            let rp = jp.glideSemitones,
              Vp = 1;
            gp && (Op += zp.exclaimLiftSemitones, Vp *= Dp), op && ip === dp && (Op += zp.questionRiseSemitones * (Zp > 1 ? .5 + .5 * Tp / (Zp - 1) : 1), Tp === Zp - 1 && (rp = Math.abs(rp) + zp.questionRiseSemitones / 2)), pp && yp(Up.text) && (Op += Bp * Cp, Vp *= ap), Zp > 1 && 0 === Tp && (Op += lp * Cp, Vp *= Ip), Jp.push({
              atMs: Lp + Tp * qp,
              semitones: Op,
              glideSemitones: rp,
              durationMs: Tp < Zp - 1 ? Math.min(jp.durationMs, qp * bp) : jp.durationMs,
              level: Vp
            })
          }
          Lp += Zp * qp + (Cp.test(Up.text) ? Op : rp.test(Up.text) ? zp : 0)
        }
      }
      return {
        pieces: dp.map((pp => "space" === pp.kind ? pp : "icon" === pp.kind ? {
          kind: "icon",
          icon: pp.text,
          delayMs: pp.delayMs
        } : {
          kind: "word",
          text: pp.text,
          delayMs: pp.delayMs
        })),
        blips: Jp
      }
    }
    var Jp = gp(1521),
      Lp = gp(1574),
      kp = gp(2616);

    function Mp(pp) {
      if ("string" === typeof pp) return pp;
      const op = Lp.f.get().getCurrentLanguageCode();
      return (0, Jp.u)(op, pp.translationKey, (0, Jp.r)(pp.params, kp.b.shown))
    }

    function np(pp) {
      const op = void 0 === pp.voice ? null : (0, Zp.q)(pp.voice),
        gp = op && (0, Zp.m)(op);
      return {
        plan: sp(Mp(pp.line), gp),
        synth: gp
      }
    }

    function Xp(pp) {
      const op = [];
      let gp = [];
      for (const [Tp, zp] of pp.entries()) {
        var Zp;
        "space" === zp.kind && (" " !== zp.text || "icon" !== (null === (Zp = pp[Tp + 1]) || void 0 === Zp ? void 0 : Zp.kind)) ? (gp.length > 0 && op.push(gp), op.push([zp]), gp = []) : gp.push(zp)
      }
      return gp.length > 0 && op.push(gp), op
    }
  },
  7403: (pp, op, gp) => {
    gp.d(op, {
      e: () => Vp,
      g: () => Up
    });
    var Zp = gp(1798),
      Tp = gp(20);
    var zp = gp(441);
    var Op = gp(776);
    var Dp = gp(4213),
      ap = gp(7407),
      Bp = gp(7427),
      Ip = gp(7443);
    class lp {
      constructor(pp, op, gp, Zp, Tp, zp) {
        this.id = pp, this.type = op, this.parameters = gp, this.tearDownNotification = Zp, this.onDonePromise = Tp, this.resolveRequest = zp
      }
    }
    const bp = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class jp {
      constructor(pp, op, gp, Zp, Tp, zp) {
        this.id = pp, this.type = op, this.parameters = gp, this.resolveRequest = Zp, this.onDonePromise = Tp, this.tearDownNotification = zp, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Op = Up[op];
        if (!Op) throw console.error(`No QTE implementation registered for type: ${op}`), new Error(`No QTE implementation registered for type: ${op}`);
        this.implementation = new Op(gp, (pp => {
          this.isCompleted = !0, this.resolveRequest(pp)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Tp.e.subscribe("QTEMouseState", (pp => {
          let {
            isDown: op
          } = pp;
          this.isCompleted || this.implementation.handleMouseInput(op)
        })), this.stopInputActions = (0, Bp.f)((pp => {
          this.isCompleted || !bp.has(pp.action) && !(0, Bp.e)(pp) || this.implementation.handleMouseInput(pp.down)
        })), this.tickSub = Tp.e.subscribe("noaTick", (pp => {
          if (this.isCompleted) return;
          const op = pp / 1e3;
          this.implementation.handleTick(op)
        })), this.stopShellTicks = (0, ap.z)((() => {
          this.isCompleted || this.implementation.handleTick(Dp.l / 1e3)
        }))
      }
      cleanup() {
        var pp, op;
        this.mouseSub && (Tp.e.unsubscribe(this.mouseSub), this.mouseSub = null), null === (pp = this.stopInputActions) || void 0 === pp || pp.call(this), this.stopInputActions = null, null === (op = this.stopShellTicks) || void 0 === op || op.call(this), this.stopShellTicks = null, this.tickSub && (Tp.e.unsubscribe(this.tickSub), this.tickSub = null)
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
    const qp = new Zp.d,
      Cp = new Map;
    let ip = null;
    const Up = {
      progressBar: class {
        constructor(pp, op, gp) {
          var Zp, Tp, zp, Op;
          this.resolveRequest = op, this.tearDownNotification = gp, this.progress = 0, this.Hg = void 0, this.ug = void 0, this.Yg = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Dp = pp;
          this.Hg = null !== (Zp = Dp.Hg) && void 0 !== Zp ? Zp : .075, this.ug = null !== (Tp = Dp.ug) && void 0 !== Tp ? Tp : 1, this.progress = null !== (zp = Dp.Pg) && void 0 !== zp ? zp : 30, this.Yg = null !== (Op = Dp.Yg) && void 0 !== Op && Op, this.parameters = Dp
        }
        handleMouseInput(pp) {
          pp && !this.isCompleted && (this.clickCount++, this.progress += this.ug, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Hg, this.Yg && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(pp) {
          this.isCompleted = !0, this.resolveRequest(pp)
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
        constructor(pp, op, gp) {
          var Zp;
          this.resolveRequest = op, this.tearDownNotification = gp, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = pp, this.timeWindowMs = null !== (Zp = this.parameters.Eg) && void 0 !== Zp ? Zp : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(pp) {
          if (!pp || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(pp) {
          this.isCompleted = !0, this.resolveRequest(pp)
        }
        getState() {
          const pp = Date.now() - this.startTime,
            op = Math.max(0, this.timeWindowMs - pp);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: op,
              Eg: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(pp, op, gp) {
          var Zp;
          this.resolveRequest = op, this.tearDownNotification = gp, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Tp = pp;
          this.parameters = {
            ...Tp,
            Kg: zp.d.clamp(Tp.Kg, .05, 1)
          }, this.progress = null !== (Zp = Tp.Pg) && void 0 !== Zp ? Zp : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(pp) {
          this.isMouseDown = pp
        }
        handleTick(pp) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(pp))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const pp = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += pp * this.parameters.Ng * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const pp = zp.d.clamp(1 - .7 * this.parameters.pZ, 0, 1.4);
          return Math.floor(60 * pp + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.oZ : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = zp.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const pp = this.parameters.Kg / 2,
            op = pp,
            gp = 1 - pp;
          this.catchZonePosition <= op ? (this.catchZonePosition = op, this.catchZoneVelocity = 0) : this.catchZonePosition >= gp && (this.catchZonePosition = gp, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const pp = this.parameters.Kg / 2;
          return this.moverPosition >= this.catchZonePosition - pp && this.moverPosition <= this.catchZonePosition + pp
        }
        updateProgress(pp) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.gZ * pp : this.progress -= this.parameters.ZZ * pp, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Yg && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(pp) {
          this.isCompleted = !0, this.resolveRequest(pp)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Kg: this.parameters.Kg,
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
        constructor(pp, op, gp) {
          var Zp, Tp, Op, Dp, ap;
          this.resolveRequest = op, this.tearDownNotification = gp, this.startTime = void 0, this.speed = void 0, this.zZ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Bp = pp;
          this.parameters = {
            ...Bp,
            speed: null !== (Zp = Bp.speed) && void 0 !== Zp ? Zp : .5,
            zZ: zp.d.clamp(Bp.zZ, .05, 1),
            label: null !== (Tp = Bp.label) && void 0 !== Tp ? Tp : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Op = Bp.icon) && void 0 !== Op ? Op : null,
            scale: null !== (Dp = Bp.scale) && void 0 !== Dp ? Dp : 1,
            rotation: null !== (ap = Bp.rotation) && void 0 !== ap ? ap : 0
          }, this.speed = this.parameters.speed, this.zZ = this.parameters.zZ, this.startTime = Date.now()
        }
        handleMouseInput(pp) {
          if (pp) {
            this.updateMarkerPosition();
            const pp = Math.abs(this.markerPosition - .5) <= this.zZ / 2;
            this.complete(pp)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const pp = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = pp <= .5 ? 2 * pp : 2 - 2 * pp
        }
        complete(pp) {
          this.isCompleted = !0, this.resolveRequest(pp)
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
        constructor(pp, op, gp) {
          this.resolveRequest = op, this.tearDownNotification = gp, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = pp, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(pp) {
          if (!pp || this.isCompleted) return;
          const op = this.getOuterCircleProgress();
          if (op <= this.parameters.BZ && op >= -this.parameters.BZ) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.DZ) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Op.G)(this.parameters.IZ) && this.misses > this.parameters.IZ ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.BZ && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.aZ
        }
        complete(pp) {
          this.isCompleted = !0, this.resolveRequest(pp)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              DZ: this.parameters.DZ,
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

    function rp() {
      (0, Ip.k)(Dp.q.Qte, ip ? Dp.q.Qte : 0), ip ? Tp.e.Zl("qteStateUpdated", ip.getState()) : Tp.e.Zl("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class dp {
      constructor(pp, op) {
        this.resultPromise = pp, this.tearDownQTE = op
      }
      static create(pp, op, gp) {
        const Zp = Promise.race([pp, op]);
        return new dp(Zp, gp)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Vp {
      static queueQTE(pp, op, gp) {
        let Zp, Tp;
        const zp = new Promise((pp => {
            Zp = pp
          })),
          Op = new Promise((pp => {
            Tp = () => {
              pp("qteTornDown")
            }
          })),
          Dp = Promise.race([zp, Op]).then((() => {})),
          ap = new lp(pp, op, gp, Tp, Dp, Zp);
        return Cp.set(pp, ap), qp.enqueue(ap), ip || this.processNextQTE(), dp.create(zp, Op, Tp)
      }
      static async processNextQTE() {
        if (ip || qp.isEmpty()) return void(qp.isEmpty() && ip && (ip = null, rp()));
        const pp = await qp.dequeue();
        if (!Cp.has(pp.id)) return void await this.processNextQTE();
        Cp.delete(pp.id);
        const op = new jp(pp.id, pp.type, pp.parameters, pp.resolveRequest, pp.onDonePromise, pp.tearDownNotification);
        ip = op, rp();
        try {
          await op.waitUntilDone()
        } catch (gp) {
          console.error("Error while waiting for QTE to resolve:", gp.stack)
        }
        ip === op && (ip.cleanup(), ip = null, rp()), await this.processNextQTE()
      }
      static cancelQTE(pp) {
        if (ip && ip.id === pp) return ip.tearDown(), ip = null, rp(), void this.processNextQTE();
        const op = Cp.get(pp);
        op && (Cp.delete(pp), op.tearDownNotification())
      }
      static getCurrentState() {
        return ip ? ip.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        ip && (ip.tearDown(), ip = null), Cp.forEach(((pp, op) => {
          this.cancelQTE(op)
        })), qp.emptyQueue(), Cp.clear(), rp()
      }
    }
  },
  7461: (pp, op, gp) => {
    function Zp(pp) {
      return `#${[0,1,2].map((op=>Math.round(Math.min(255,Math.max(0,pp[op]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Tp(pp) {
      return [parseInt(pp.slice(1, 3), 16), parseInt(pp.slice(3, 5), 16), parseInt(pp.slice(5, 7), 16)]
    }
    gp.d(op, {
      d: () => Tp,
      h: () => Zp
    })
  },
  7489: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp,
      i: () => Zp,
      l: () => zp,
      m: () => ap,
      q: () => Op
    });
    const Zp = ["sine", "triangle", "square", "sawtooth"],
      Tp = 55,
      zp = {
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

    function Op(pp) {
      return "string" !== typeof pp ? pp : Object.hasOwn(zp, pp) ? zp[pp] : null
    }

    function Dp(pp, op, gp) {
      return Math.min(gp, Math.max(op, pp))
    }

    function ap(pp) {
      const op = Dp(pp.durationMs, 10, 500),
        gp = Dp(pp.attackMs, 0, op),
        {
          intonation: Tp
        } = pp;
      return {
        waveform: Zp.includes(pp.waveform) ? pp.waveform : "sine",
        pitchHz: Dp(pp.pitchHz, 20, 4e3),
        glideSemitones: Dp(pp.glideSemitones, -24, 24),
        durationMs: op,
        attackMs: gp,
        releaseMs: Dp(pp.releaseMs, 0, op - gp),
        lowpassHz: null === pp.lowpassHz ? null : Dp(pp.lowpassHz, 20, 2e4),
        volume: Dp(pp.volume, 0, 2),
        intonation: {
          variationSemitones: Dp(Tp.variationSemitones, 0, 6),
          declineSemitones: Dp(Tp.declineSemitones, 0, 12),
          questionRiseSemitones: Dp(Tp.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Dp(Tp.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Dp(pp.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);