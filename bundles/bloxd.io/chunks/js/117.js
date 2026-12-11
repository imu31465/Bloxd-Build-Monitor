export const id = 117;
export const ids = [117];
export const modules = {
  7198: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Yx,
      g: () => Sx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(76),
      Bx = Hx(1391),
      ox = Hx(7205),
      fx = Hx(2395),
      cx = Hx(4028),
      Tx = Hx(7210),
      px = Hx(1482);
    const hx = new WeakMap;
    let Px = 0;

    function Zx(xx) {
      let Ex = hx.get(xx);
      return void 0 === Ex && (Ex = Px++, hx.set(xx, Ex)), Ex
    }

    function jx(xx) {
      let {
        piece: Ex
      } = xx;
      return "space" === Ex.kind ? (0, px.jsx)(px.Fragment, {
        children: Ex.text
      }) : (0, px.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Ex.delayMs}ms`
        },
        children: (0, px.jsx)(ox.c, {
          text: "icon" === Ex.kind ? `[[${Ex.icon}]]` : Ex.text
        })
      })
    }

    function Yx(xx) {
      let {
        display: Ex
      } = xx;
      const {
        selectedLanguage: Hx
      } = (0, Bx.J)(), Kx = (0, vx.useMemo)((() => (0, Tx.e)((0, Tx.f)(Ex).plan.pieces)), [Ex, Hx.code]);
      return (0, px.jsxs)("div", {
        className: rx()("Dialogue", {
          DialogueAnimateIn: !1 !== Ex.animateIn
        }),
        children: [Ex.speakerName && (0, px.jsx)(fx.c, {
          text: Ex.speakerName,
          className: "DialogueSpeaker"
        }), (0, px.jsx)("p", {
          className: "DialogueLine",
          children: Kx.map(((xx, Ex) => 1 === xx.length && "space" === xx[0].kind ? xx[0].text : (0, px.jsx)("span", {
            className: "DialogueGlue",
            children: xx.map(((xx, Ex) => (0, px.jsx)(jx, {
              piece: xx
            }, Ex)))
          }, Ex)))
        })]
      })
    }
    const Sx = (0, vx.memo)((function() {
      const xx = (0, cx.l)("dialogue");
      return (0, px.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: xx && (0, px.jsx)(Yx, {
          display: xx
        }, Zx(xx))
      })
    }))
  },
  7205: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox
    });
    var Kx = Hx(76),
      rx = Hx(452),
      vx = Hx(2557),
      Bx = Hx(1482);

    function ox(xx) {
      let {
        text: Ex
      } = xx;
      const Hx = [];
      let ox = "";
      return (0, rx.hc)(Ex).forEach(((xx, Ex) => {
        if ("string" === typeof xx || !(0, vx.i)(xx.icon)) return void(ox += "string" === typeof xx ? xx : xx.icon);
        const rx = Math.max(0, ox.trimEnd().search(/\S{1,12}$/));
        Hx.push((0, Bx.jsxs)(Kx.Fragment, {
          children: [ox.slice(0, rx), (0, Bx.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [ox.slice(rx), (0, Bx.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": xx.icon,
              children: (0, Bx.jsx)(vx.e, {
                itemName: xx.icon,
                amount: 0
              })
            })]
          })]
        }, Ex)), ox = ""
      })), Hx.push(ox), (0, Bx.jsx)(Bx.Fragment, {
        children: Hx
      })
    }
  },
  7129: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => dx,
      c: () => Sx
    });
    var Kx = Hx(76),
      rx = Hx(1766),
      vx = Hx(2395),
      Bx = Hx(7132),
      ox = Hx(1482);
    const fx = (0, Kx.memo)((function(xx) {
      let {
        initialParameters: Ex
      } = xx;
      const Hx = (0, Kx.useRef)(null),
        rx = (0, Kx.useRef)(null),
        fx = (0, Kx.useRef)(0),
        cx = (0, Kx.useRef)(null),
        Tx = Ex.description,
        px = Ex.rv,
        {
          scale: hx,
          rotation: Px
        } = null !== Ex && void 0 !== Ex ? Ex : {},
        Zx = (0, Bx.e)();
      return (0, Kx.useEffect)((() => {
        const xx = Zx.onFrame((() => {
          const xx = Zx.getState();
          if (!xx.isActive || !Hx.current || !rx.current) return;
          const Ex = xx.state;
          if (Hx.current.value = Ex.progress, Ex.clickCount > fx.current) {
            fx.current = Ex.clickCount;
            const xx = rx.current;
            xx.classList.add("pulse"), cx.current = setTimeout((() => {
              xx.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(cx.current), xx()
        }
      }), [Zx]), (0, ox.jsx)(ox.Fragment, {
        children: (0, ox.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== hx && {
              "--scale": hx
            },
            ...null !== Px && {
              "--rotation": `${Px}deg`
            }
          },
          children: [(0, ox.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: Hx
          }), (0, ox.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: rx,
            children: (0, ox.jsx)(vx.c, {
              text: [{
                icon: px
              }]
            })
          }), (0, ox.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, ox.jsx)(vx.c, {
              text: Tx
            })
          })]
        })
      })
    }));
    var cx = Hx(1311),
      Tx = Hx.n(cx);
    const px = 2 * Math.PI * 90,
      hx = (0, Kx.memo)((function(xx) {
        let {
          initialParameters: Ex
        } = xx;
        const Hx = (0, Kx.useRef)(null),
          rx = (0, Kx.useRef)(null),
          fx = (0, Kx.useRef)(null),
          cx = Ex.label,
          hx = Ex.icon,
          Px = Ex.ov,
          {
            scale: Zx,
            rotation: jx,
            fv: Yx
          } = null !== Ex && void 0 !== Ex ? Ex : {},
          Sx = (0, Bx.e)();
        return (0, Kx.useEffect)((() => {
          const xx = Sx.onFrame((() => {
            var xx, Ex;
            const Kx = Sx.getState();
            if (!Kx.isActive || !rx.current) return;
            const vx = Kx.state,
              Bx = null !== (xx = vx.timeRemaining) && void 0 !== xx ? xx : 0,
              ox = null !== (Ex = vx.Bv) && void 0 !== Ex ? Ex : 1,
              cx = px * (1 - Bx / ox);
            rx.current.style.strokeDashoffset = `${cx}`, Hx.current && (Hx.current.style.opacity = Bx > 0 ? "1" : "0"), fx.current && Px && (fx.current.textContent = `${(Bx/1e3).toFixed(1)}s`)
          }));
          return () => {
            xx()
          }
        }), [Sx, Px]), (0, ox.jsxs)("div", {
          className: "QTETimedClick",
          ref: Hx,
          style: {
            ...null !== Zx && {
              "--scale": Zx
            },
            ...null !== jx && {
              "--rotation": `${jx}deg`
            }
          },
          children: [(0, ox.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, ox.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, ox.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, ox.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: px,
                ref: rx
              })]
            }), (0, ox.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, ox.jsx)(vx.c, {
                text: [{
                  icon: hx
                }],
                className: Tx()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: Yx
                })
              })
            })]
          }), (0, ox.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, ox.jsx)(vx.c, {
              text: cx,
              className: "QTETimedClickLabelText"
            }), Px && (0, ox.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: fx
            })]
          })]
        })
      })),
      Px = (0, Kx.memo)((function(xx) {
        let {
          initialParameters: Ex
        } = xx;
        const Hx = (0, Kx.useRef)(null),
          rx = (0, Kx.useRef)(null),
          fx = (0, Kx.useRef)(null),
          cx = (0, Kx.useRef)(!1),
          Tx = Ex.description,
          px = null === Ex || void 0 === Ex ? void 0 : Ex.icon,
          hx = (0, Bx.e)();
        return (0, Kx.useEffect)((() => {
          const xx = hx.onFrame((() => {
            const xx = hx.getState();
            if (!xx.isActive) return;
            const Ex = xx.state;
            if (Hx.current) {
              const xx = 100 * (Ex.catchZonePosition - Ex.Tv / 2);
              Hx.current.style.left = `${xx}%`, Hx.current.style.width = 100 * Ex.Tv + "%", Ex.isCatching !== cx.current && (cx.current = Ex.isCatching, Ex.isCatching ? Hx.current.classList.add("catching") : Hx.current.classList.remove("catching"))
            }
            rx.current && (rx.current.style.left = 100 * Ex.moverPosition + "%"), fx.current && (fx.current.value = Ex.progress)
          }));
          return () => {
            xx()
          }
        }), [hx]), (0, ox.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, ox.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, ox.jsx)(vx.c, {
              text: Tx
            })
          }), (0, ox.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: fx
          }), (0, ox.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, ox.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: Hx
            }), (0, ox.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: rx,
              children: (0, ox.jsx)("span", {
                children: px && (0, ox.jsx)(vx.c, {
                  text: [{
                    icon: px,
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
    var Zx = Hx(735);
    const jx = (0, Kx.memo)((function(xx) {
        let {
          initialParameters: Ex
        } = xx;
        const Hx = (0, Kx.useRef)(null),
          rx = Ex.label,
          fx = Ex.Sv,
          {
            icon: cx,
            scale: Tx,
            rotation: px
          } = null !== Ex && void 0 !== Ex ? Ex : {},
          hx = 100 * (.5 - fx / 2),
          Px = 100 * fx,
          jx = (0, Bx.e)();
        return (0, Kx.useEffect)((() => {
          const xx = jx.onFrame((() => {
            const xx = jx.getState();
            if (!xx.isActive || !Hx.current) return;
            const Ex = xx.state;
            Hx.current.style.left = 100 * Ex.markerPosition + "%"
          }));
          return () => {
            xx()
          }
        }), [jx]), (0, ox.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, Zx.F)(Tx) && {
              "--scale": Tx
            },
            ...!(0, Zx.F)(px) && {
              "--rotation": `${px}deg`
            }
          },
          children: [cx && (0, ox.jsx)(vx.c, {
            text: [{
              icon: cx
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, ox.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, ox.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${hx}%`,
                width: `${Px}%`
              }
            }), (0, ox.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: Hx
            })]
          }), (0, ox.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, ox.jsx)(vx.c, {
              text: rx
            })
          })]
        })
      })),
      Yx = (0, Kx.memo)((function(xx) {
        let {
          initialParameters: Ex
        } = xx;
        const Hx = (0, Kx.useRef)(null),
          [rx, fx] = (0, Kx.useState)((() => new Array(Ex.Gv).fill("pending"))),
          [cx, Tx] = (0, Kx.useState)((() => {
            const xx = Ex.Rv;
            return (0, Zx.F)(xx) || xx <= 0 ? [] : new Array(xx).fill("pending")
          })),
          px = Ex.label,
          {
            icon: hx
          } = Ex,
          Px = (0, Kx.useRef)(0),
          jx = (0, Kx.useRef)(0),
          Yx = (0, Kx.useRef)([]),
          Sx = (0, Bx.e)();
        return (0, Kx.useEffect)((() => {
          const xx = Sx.onFrame((() => {
            const xx = Sx.getState();
            if (!xx.isActive || !Hx.current) return;
            const Ex = xx.state,
              Kx = 30 + 60 * Ex.outerCircleProgress;
            if (Hx.current.setAttribute("r", String(Kx)), !0 === Ex.lastClickResult && Ex.successes > Px.current) {
              Hx.current.classList.remove("QTERhythmClickOuterCircle--miss"), Hx.current.classList.add("QTERhythmClickOuterCircle--hit");
              const xx = setTimeout((() => {
                var xx;
                null === (xx = Hx.current) || void 0 === xx || xx.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              Yx.current.push(xx)
            } else if (!1 === Ex.lastClickResult && Ex.misses > jx.current) {
              Hx.current.classList.remove("QTERhythmClickOuterCircle--hit"), Hx.current.classList.add("QTERhythmClickOuterCircle--miss");
              const xx = setTimeout((() => {
                var xx;
                null === (xx = Hx.current) || void 0 === xx || xx.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              Yx.current.push(xx)
            }
            Ex.successes === Px.current && Ex.misses === jx.current || (Px.current = Ex.successes, jx.current = Ex.misses, fx((xx => {
              const Hx = [...xx];
              for (let Kx = 0; Kx < Ex.Gv; Kx++) Hx[Kx] = Kx < Ex.successes ? "success" : "pending";
              return Hx
            })), Tx((xx => {
              if (0 === xx.length) return xx;
              const Hx = [...xx];
              for (let Kx = 0; Kx < Hx.length; Kx++) Hx[Kx] = Kx < Ex.misses ? "miss" : "pending";
              return Hx
            })))
          }));
          return () => {
            xx();
            for (const xx of Yx.current) clearTimeout(xx);
            Yx.current = []
          }
        }), [Sx]), (0, ox.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, ox.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: rx.map(((xx, Ex) => (0, ox.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === xx ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, Ex)))
          }), (0, ox.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, ox.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, ox.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, ox.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: Hx
              })]
            }), hx && (0, ox.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, ox.jsx)(vx.c, {
                text: [{
                  icon: hx
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), cx.length > 0 && (0, ox.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: cx.map(((xx, Ex) => (0, ox.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === xx ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, Ex)))
          }), (0, ox.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, ox.jsx)(vx.c, {
              text: px
            })
          })]
        })
      }));

    function Sx(xx) {
      let {
        qte: Ex
      } = xx;
      switch (Ex.type) {
        case "progressBar":
          return (0, ox.jsx)(fx, {
            initialParameters: Ex.parameters
          });
        case "timedClick":
          return (0, ox.jsx)(hx, {
            initialParameters: Ex.parameters
          });
        case "gravityBar":
          return (0, ox.jsx)(Px, {
            initialParameters: Ex.parameters
          });
        case "precisionBar":
          return (0, ox.jsx)(jx, {
            initialParameters: Ex.parameters
          });
        case "rhythmClick":
          return (0, ox.jsx)(Yx, {
            initialParameters: Ex.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const dx = (0, Kx.memo)((function() {
      const [xx, Ex] = (0, Kx.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, rx.g)("qteStateUpdated", (xx => {
        Ex(xx)
      })), xx.isActive && xx.type ? (0, ox.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, ox.jsx)(Sx, {
          qte: xx
        })
      }) : null
    }))
  },
  7132: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      e: () => fx
    });
    var Kx = Hx(76),
      rx = Hx(1520),
      vx = Hx(7136);
    const Bx = {
        getState: () => vx.e.getCurrentState(),
        onFrame: rx.K
      },
      ox = (0, Kx.createContext)(Bx);

    function fx() {
      return (0, Kx.useContext)(ox)
    }
  },
  7210: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => gx,
      f: () => qx
    });
    var Kx = Hx(7218),
      rx = Hx(452);
    const vx = 120,
      Bx = 260,
      ox = 1.15,
      fx = 1.2,
      cx = 2,
      Tx = 1.08,
      px = .8,
      hx = .95,
      Px = 8,
      Zx = "[\"')\\]\u300d\u300f\uff09]*",
      jx = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Zx}$`),
      Yx = new RegExp(`[?\uff1f]${Zx}$`),
      Sx = new RegExp(`[!\uff01]${Zx}$`),
      dx = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Gx = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      ux = new RegExp(`[${Gx}]`),
      ax = new RegExp(`[${Gx}]|[^${Gx}]+`, "g"),
      Rx = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function tx(xx) {
      let Ex = 2166136261;
      for (let Hx = 0; Hx < xx.length; Hx++) Ex ^= xx.charCodeAt(Hx), Ex = Math.imul(Ex, 16777619);
      return (Ex >>> 0) / 4294967295 * 2 - 1
    }

    function Ax(xx) {
      var Ex;
      if (ux.test(xx)) return 1;
      const Hx = xx.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Kx = Hx.replace(/[^0-9]/g, "");
      if (Kx.length > 0 && !/\p{L}/u.test(Hx)) return Math.min(Kx.length, 4);
      const rx = null !== (Ex = Hx.match(Rx)) && void 0 !== Ex ? Ex : [];
      if (0 === rx.length) {
        var vx, Bx;
        const xx = null !== (vx = null === (Bx = Hx.match(/\p{L}/gu)) || void 0 === Bx ? void 0 : Bx.length) && void 0 !== vx ? vx : 0;
        return 0 === xx ? 0 : Math.min(Math.max(1, Math.round(xx / 2.5)), Px)
      }
      const ox = Hx.replace(/[^\p{L}]/gu, ""),
        fx = rx.length > 1 && "e" === rx.at(-1) && ox.endsWith("e") && !ox.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(xx.replace(/[^\p{L}]/gu, ""));
      return Math.min(rx.length - (fx ? 1 : 0), Px)
    }

    function bx(xx) {
      return xx.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Qx(xx) {
      const Ex = xx.replace(/[^\p{L}]/gu, "");
      return Ex.length >= 2 && Ex === Ex.toUpperCase() && Ex !== Ex.toLowerCase()
    }

    function nx(xx, Ex) {
      var Hx;
      const Px = Ex && (0, Kx.j)(Ex),
        Zx = null !== (Hx = null === Px || void 0 === Px ? void 0 : Px.syllableMs) && void 0 !== Hx ? Hx : Kx.c,
        Gx = function(xx) {
          const Ex = [];
          for (const Kx of (0, rx.hc)(xx))
            if ("string" === typeof Kx)
              for (const xx of Kx.split(/(\s+)/)) {
                if ("" === xx) continue;
                if (/^\s+$/.test(xx)) {
                  Ex.push({
                    kind: "space",
                    text: xx
                  });
                  continue
                }
                if (!ux.test(xx)) {
                  Ex.push({
                    kind: "word",
                    text: xx,
                    delayMs: 0
                  });
                  continue
                }
                let Kx = !0;
                for (const rx of null !== (Hx = xx.match(ax)) && void 0 !== Hx ? Hx : []) {
                  var Hx;
                  const xx = Ex.at(-1);
                  Kx || "word" !== (null === xx || void 0 === xx ? void 0 : xx.kind) || ux.test(rx) || /[\p{L}\p{N}]/u.test(rx) ? (Kx || Ex.push({
                    kind: "space",
                    text: "\u200b"
                  }), Ex.push({
                    kind: "word",
                    text: rx,
                    delayMs: 0
                  }), Kx = !1) : xx.text += rx
                }
              } else Ex.push({
                kind: "icon",
                text: Kx.icon,
                delayMs: 0
              });
          return Ex
        }(xx),
        Rx = [];
      let nx = [];
      for (const Kx of Gx) "space" !== Kx.kind && (nx.push(Kx), jx.test(Kx.text) && (Rx.push(nx), nx = []));
      Rx.push(nx);
      const wx = [];
      let Dx = 0;
      for (const Kx of Rx) {
        var Fx, Xx;
        const xx = null !== (Fx = null === (Xx = Kx.at(-1)) || void 0 === Xx ? void 0 : Xx.text) && void 0 !== Fx ? Fx : "",
          Ex = Yx.test(xx),
          Hx = Sx.test(xx),
          rx = Kx.map((xx => "word" === xx.kind ? Ax(xx.text) : 1)),
          Gx = rx.findLastIndex((xx => xx > 0));
        for (const [Yx, Sx] of Kx.entries()) {
          const xx = "word" === Sx.kind,
            Kx = rx[Yx];
          Sx.delayMs = Dx;
          for (let rx = 0; Px && rx < Kx; rx++) {
            const {
              intonation: vx
            } = Px;
            let Bx = Gx > 0 ? -vx.declineSemitones * (Yx / Gx) : 0;
            Bx += tx(`${bx(Sx.text)}|${rx}`) * vx.variationSemitones;
            const jx = Math.min(1, vx.variationSemitones);
            let dx = Px.glideSemitones,
              ux = 1;
            Hx && (Bx += vx.exclaimLiftSemitones, ux *= ox), Ex && Yx === Gx && (Bx += vx.questionRiseSemitones * (Kx > 1 ? .5 + .5 * rx / (Kx - 1) : 1), rx === Kx - 1 && (dx = Math.abs(dx) + vx.questionRiseSemitones / 2)), xx && Qx(Sx.text) && (Bx += cx * jx, ux *= fx), Kx > 1 && 0 === rx && (Bx += px * jx, ux *= Tx), wx.push({
              atMs: Dx + rx * Zx,
              semitones: Bx,
              glideSemitones: dx,
              durationMs: rx < Kx - 1 ? Math.min(Px.durationMs, Zx * hx) : Px.durationMs,
              level: ux
            })
          }
          Dx += Kx * Zx + (jx.test(Sx.text) ? Bx : dx.test(Sx.text) ? vx : 0)
        }
      }
      return {
        pieces: Gx.map((xx => "space" === xx.kind ? xx : "icon" === xx.kind ? {
          kind: "icon",
          icon: xx.text,
          delayMs: xx.delayMs
        } : {
          kind: "word",
          text: xx.text,
          delayMs: xx.delayMs
        })),
        blips: wx
      }
    }
    var wx = Hx(1391),
      Dx = Hx(1435),
      Fx = Hx(2440);

    function Xx(xx) {
      if ("string" === typeof xx) return xx;
      const Ex = Dx.c.get().getCurrentLanguageCode();
      return (0, wx.z)(Ex, xx.translationKey, (0, wx.v)(xx.params, Fx.c.shown))
    }

    function qx(xx) {
      const Ex = void 0 === xx.voice ? null : (0, Kx.m)(xx.voice),
        Hx = Ex && (0, Kx.j)(Ex);
      return {
        plan: nx(Xx(xx.line), Hx),
        synth: Hx
      }
    }

    function gx(xx) {
      const Ex = [];
      let Hx = [];
      for (const [rx, vx] of xx.entries()) {
        var Kx;
        "space" === vx.kind && (" " !== vx.text || "icon" !== (null === (Kx = xx[rx + 1]) || void 0 === Kx ? void 0 : Kx.kind)) ? (Hx.length > 0 && Ex.push(Hx), Ex.push([vx]), Hx = []) : Hx.push(vx)
      }
      return Hx.length > 0 && Ex.push(Hx), Ex
    }
  },
  7136: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ux,
      h: () => Sx
    });
    var Kx = Hx(1624),
      rx = Hx(30);
    var vx = Hx(468);
    var Bx = Hx(735);
    var ox = Hx(3998),
      fx = Hx(7143),
      cx = Hx(7160),
      Tx = Hx(7166);
    class px {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        this.id = xx, this.type = Ex, this.parameters = Hx, this.tearDownNotification = Kx, this.onDonePromise = rx, this.resolveRequest = vx
      }
    }
    const hx = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Px {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        this.id = xx, this.type = Ex, this.parameters = Hx, this.resolveRequest = Kx, this.onDonePromise = rx, this.tearDownNotification = vx, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Bx = Sx[Ex];
        if (!Bx) throw console.error(`No QTE implementation registered for type: ${Ex}`), new Error(`No QTE implementation registered for type: ${Ex}`);
        this.implementation = new Bx(Hx, (xx => {
          this.isCompleted = !0, this.resolveRequest(xx)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = rx.l.subscribe("QTEMouseState", (xx => {
          let {
            isDown: Ex
          } = xx;
          this.isCompleted || this.implementation.handleMouseInput(Ex)
        })), this.stopInputActions = (0, cx.f)((xx => {
          this.isCompleted || !hx.has(xx.action) && !(0, cx.d)(xx) || this.implementation.handleMouseInput(xx.down)
        })), this.tickSub = rx.l.subscribe("noaTick", (xx => {
          if (this.isCompleted) return;
          const Ex = xx / 1e3;
          this.implementation.handleTick(Ex)
        })), this.stopShellTicks = (0, fx.z)((() => {
          this.isCompleted || this.implementation.handleTick(ox.v / 1e3)
        }))
      }
      cleanup() {
        var xx, Ex;
        this.mouseSub && (rx.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (xx = this.stopInputActions) || void 0 === xx || xx.call(this), this.stopInputActions = null, null === (Ex = this.stopShellTicks) || void 0 === Ex || Ex.call(this), this.stopShellTicks = null, this.tickSub && (rx.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Zx = new Kx.b,
      jx = new Map;
    let Yx = null;
    const Sx = {
      progressBar: class {
        constructor(xx, Ex, Hx) {
          var Kx, rx, vx, Bx;
          this.resolveRequest = Ex, this.tearDownNotification = Hx, this.progress = 0, this.Ev = void 0, this.Hv = void 0, this.Kv = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const ox = xx;
          this.Ev = null !== (Kx = ox.Ev) && void 0 !== Kx ? Kx : .075, this.Hv = null !== (rx = ox.Hv) && void 0 !== rx ? rx : 1, this.progress = null !== (vx = ox.xv) && void 0 !== vx ? vx : 30, this.Kv = null !== (Bx = ox.Kv) && void 0 !== Bx && Bx, this.parameters = ox
        }
        handleMouseInput(xx) {
          xx && !this.isCompleted && (this.clickCount++, this.progress += this.Hv, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Ev, this.Kv && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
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
        constructor(xx, Ex, Hx) {
          var Kx;
          this.resolveRequest = Ex, this.tearDownNotification = Hx, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = xx, this.timeWindowMs = null !== (Kx = this.parameters.Bv) && void 0 !== Kx ? Kx : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(xx) {
          if (!xx || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
        }
        getState() {
          const xx = Date.now() - this.startTime,
            Ex = Math.max(0, this.timeWindowMs - xx);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Ex,
              Bv: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(xx, Ex, Hx) {
          var Kx;
          this.resolveRequest = Ex, this.tearDownNotification = Hx, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const rx = xx;
          this.parameters = {
            ...rx,
            Tv: vx.e.clamp(rx.Tv, .05, 1)
          }, this.progress = null !== (Kx = rx.xv) && void 0 !== Kx ? Kx : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(xx) {
          this.isMouseDown = xx
        }
        handleTick(xx) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(xx))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const xx = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += xx * this.parameters.pv * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const xx = vx.e.clamp(1 - .7 * this.parameters.hv, 0, 1.4);
          return Math.floor(60 * xx + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Pv : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = vx.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const xx = this.parameters.Tv / 2,
            Ex = xx,
            Hx = 1 - xx;
          this.catchZonePosition <= Ex ? (this.catchZonePosition = Ex, this.catchZoneVelocity = 0) : this.catchZonePosition >= Hx && (this.catchZonePosition = Hx, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const xx = this.parameters.Tv / 2;
          return this.moverPosition >= this.catchZonePosition - xx && this.moverPosition <= this.catchZonePosition + xx
        }
        updateProgress(xx) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Zv * xx : this.progress -= this.parameters.jv * xx, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Kv && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Tv: this.parameters.Tv,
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
        constructor(xx, Ex, Hx) {
          var Kx, rx, Bx, ox, fx;
          this.resolveRequest = Ex, this.tearDownNotification = Hx, this.startTime = void 0, this.speed = void 0, this.Sv = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const cx = xx;
          this.parameters = {
            ...cx,
            speed: null !== (Kx = cx.speed) && void 0 !== Kx ? Kx : .5,
            Sv: vx.e.clamp(cx.Sv, .05, 1),
            label: null !== (rx = cx.label) && void 0 !== rx ? rx : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Bx = cx.icon) && void 0 !== Bx ? Bx : null,
            scale: null !== (ox = cx.scale) && void 0 !== ox ? ox : 1,
            rotation: null !== (fx = cx.rotation) && void 0 !== fx ? fx : 0
          }, this.speed = this.parameters.speed, this.Sv = this.parameters.Sv, this.startTime = Date.now()
        }
        handleMouseInput(xx) {
          if (xx) {
            this.updateMarkerPosition();
            const xx = Math.abs(this.markerPosition - .5) <= this.Sv / 2;
            this.complete(xx)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const xx = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = xx <= .5 ? 2 * xx : 2 - 2 * xx
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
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
        constructor(xx, Ex, Hx) {
          this.resolveRequest = Ex, this.tearDownNotification = Hx, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = xx, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(xx) {
          if (!xx || this.isCompleted) return;
          const Ex = this.getOuterCircleProgress();
          if (Ex <= this.parameters.av && Ex >= -this.parameters.av) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Gv) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Bx.F)(this.parameters.Rv) && this.misses > this.parameters.Rv ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.av && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.uv
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Gv: this.parameters.Gv,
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

    function dx() {
      (0, Tx.f)(ox.B.Qte, Yx ? ox.B.Qte : 0), Yx ? rx.l.ap("qteStateUpdated", Yx.getState()) : rx.l.ap("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Gx {
      constructor(xx, Ex) {
        this.resultPromise = xx, this.tearDownQTE = Ex
      }
      static create(xx, Ex, Hx) {
        const Kx = Promise.race([xx, Ex]);
        return new Gx(Kx, Hx)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class ux {
      static queueQTE(xx, Ex, Hx) {
        let Kx, rx;
        const vx = new Promise((xx => {
            Kx = xx
          })),
          Bx = new Promise((xx => {
            rx = () => {
              xx("qteTornDown")
            }
          })),
          ox = Promise.race([vx, Bx]).then((() => {})),
          fx = new px(xx, Ex, Hx, rx, ox, Kx);
        return jx.set(xx, fx), Zx.enqueue(fx), Yx || this.processNextQTE(), Gx.create(vx, Bx, rx)
      }
      static async processNextQTE() {
        if (Yx || Zx.kp()) return void(Zx.kp() && Yx && (Yx = null, dx()));
        const xx = await Zx.dequeue();
        if (!jx.has(xx.id)) return void await this.processNextQTE();
        jx.delete(xx.id);
        const Ex = new Px(xx.id, xx.type, xx.parameters, xx.resolveRequest, xx.onDonePromise, xx.tearDownNotification);
        Yx = Ex, dx();
        try {
          await Ex.waitUntilDone()
        } catch (Hx) {
          console.error("Error while waiting for QTE to resolve:", Hx.stack)
        }
        Yx === Ex && (Yx.cleanup(), Yx = null, dx()), await this.processNextQTE()
      }
      static cancelQTE(xx) {
        if (Yx && Yx.id === xx) return Yx.tearDown(), Yx = null, dx(), void this.processNextQTE();
        const Ex = jx.get(xx);
        Ex && (jx.delete(xx), Ex.tearDownNotification())
      }
      static getCurrentState() {
        return Yx ? Yx.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Yx && (Yx.tearDown(), Yx = null), jx.forEach(((xx, Ex) => {
          this.cancelQTE(Ex)
        })), Zx.emptyQueue(), jx.clear(), dx()
      }
    }
  },
  7190: (xx, Ex, Hx) => {
    function Kx(xx) {
      return `#${[0,1,2].map((Ex=>Math.round(Math.min(255,Math.max(0,xx[Ex]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function rx(xx) {
      return [parseInt(xx.slice(1, 3), 16), parseInt(xx.slice(3, 5), 16), parseInt(xx.slice(5, 7), 16)]
    }
    Hx.d(Ex, {
      c: () => rx,
      g: () => Kx
    })
  },
  7218: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      e: () => Kx,
      i: () => vx,
      j: () => fx,
      m: () => Bx
    });
    const Kx = ["sine", "triangle", "square", "sawtooth"],
      rx = 55,
      vx = {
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

    function Bx(xx) {
      return "string" !== typeof xx ? xx : Object.hasOwn(vx, xx) ? vx[xx] : null
    }

    function ox(xx, Ex, Hx) {
      return Math.min(Hx, Math.max(Ex, xx))
    }

    function fx(xx) {
      const Ex = ox(xx.durationMs, 10, 500),
        Hx = ox(xx.attackMs, 0, Ex),
        {
          intonation: rx
        } = xx;
      return {
        waveform: Kx.includes(xx.waveform) ? xx.waveform : "sine",
        pitchHz: ox(xx.pitchHz, 20, 4e3),
        glideSemitones: ox(xx.glideSemitones, -24, 24),
        durationMs: Ex,
        attackMs: Hx,
        releaseMs: ox(xx.releaseMs, 0, Ex - Hx),
        lowpassHz: null === xx.lowpassHz ? null : ox(xx.lowpassHz, 20, 2e4),
        volume: ox(xx.volume, 0, 2),
        intonation: {
          variationSemitones: ox(rx.variationSemitones, 0, 6),
          declineSemitones: ox(rx.declineSemitones, 0, 12),
          questionRiseSemitones: ox(rx.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: ox(rx.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: ox(xx.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);