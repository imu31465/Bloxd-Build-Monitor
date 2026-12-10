export const id = 117;
export const ids = [117];
export const modules = {
  6998: (ff, tf, If) => {
    If.d(tf, {
      d: () => Cf,
      h: () => wf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(77),
      nf = If(1379),
      Ef = If(7007),
      af = If(2373),
      df = If(3952),
      sf = If(7015),
      Df = If(1474);
    const zf = new WeakMap;
    let uf = 0;

    function Xf(ff) {
      let tf = zf.get(ff);
      return void 0 === tf && (tf = uf++, zf.set(ff, tf)), tf
    }

    function of(ff) {
      let {
        piece: tf
      } = ff;
      return "space" === tf.kind ? (0, Df.jsx)(Df.Fragment, {
        children: tf.text
      }) : (0, Df.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${tf.delayMs}ms`
        },
        children: (0, Df.jsx)(Ef.c, {
          text: "icon" === tf.kind ? `[[${tf.icon}]]` : tf.text
        })
      })
    }

    function Cf(ff) {
      let {
        display: tf
      } = ff;
      const {
        selectedLanguage: If
      } = (0, nf.B)(), bf = (0, Lf.useMemo)((() => (0, sf.e)((0, sf.f)(tf).plan.pieces)), [tf, If.code]);
      return (0, Df.jsxs)("div", {
        className: ef()("Dialogue", {
          DialogueAnimateIn: !1 !== tf.animateIn
        }),
        children: [tf.speakerName && (0, Df.jsx)(af.d, {
          text: tf.speakerName,
          className: "DialogueSpeaker"
        }), (0, Df.jsx)("p", {
          className: "DialogueLine",
          children: bf.map(((ff, tf) => 1 === ff.length && "space" === ff[0].kind ? ff[0].text : (0, Df.jsx)("span", {
            className: "DialogueGlue",
            children: ff.map(((ff, tf) => (0, Df.jsx)(of, {
              piece: ff
            }, tf)))
          }, tf)))
        })]
      })
    }
    const wf = (0, Lf.memo)((function() {
      const ff = (0, df.j)("dialogue");
      return (0, Df.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ff && (0, Df.jsx)(Cf, {
          display: ff
        }, Xf(ff))
      })
    }))
  },
  7007: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef
    });
    var bf = If(77),
      ef = If(440),
      Lf = If(2535),
      nf = If(1474);

    function Ef(ff) {
      let {
        text: tf
      } = ff;
      const If = [];
      let Ef = "";
      return (0, ef.rc)(tf).forEach(((ff, tf) => {
        if ("string" === typeof ff || !(0, Lf.g)(ff.icon)) return void(Ef += "string" === typeof ff ? ff : ff.icon);
        const ef = Math.max(0, Ef.trimEnd().search(/\S{1,12}$/));
        If.push((0, nf.jsxs)(bf.Fragment, {
          children: [Ef.slice(0, ef), (0, nf.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Ef.slice(ef), (0, nf.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ff.icon,
              children: (0, nf.jsx)(Lf.c, {
                itemName: ff.icon,
                amount: 0
              })
            })]
          })]
        }, tf)), Ef = ""
      })), If.push(Ef), (0, nf.jsx)(nf.Fragment, {
        children: If
      })
    }
  },
  6937: (ff, tf, If) => {
    If.d(tf, {
      h: () => Uf,
      e: () => wf
    });
    var bf = If(77),
      ef = If(1761),
      Lf = If(2373),
      nf = If(6941),
      Ef = If(1474);
    const af = (0, bf.memo)((function(ff) {
      let {
        initialParameters: tf
      } = ff;
      const If = (0, bf.useRef)(null),
        ef = (0, bf.useRef)(null),
        af = (0, bf.useRef)(0),
        df = (0, bf.useRef)(null),
        sf = tf.description,
        Df = tf.ke,
        {
          scale: zf,
          rotation: uf
        } = null !== tf && void 0 !== tf ? tf : {},
        Xf = (0, nf.e)();
      return (0, bf.useEffect)((() => {
        const ff = Xf.onFrame((() => {
          const ff = Xf.getState();
          if (!ff.isActive || !If.current || !ef.current) return;
          const tf = ff.state;
          if (If.current.value = tf.progress, tf.clickCount > af.current) {
            af.current = tf.clickCount;
            const ff = ef.current;
            ff.classList.add("pulse"), df.current = setTimeout((() => {
              ff.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(df.current), ff()
        }
      }), [Xf]), (0, Ef.jsx)(Ef.Fragment, {
        children: (0, Ef.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== zf && {
              "--scale": zf
            },
            ...null !== uf && {
              "--rotation": `${uf}deg`
            }
          },
          children: [(0, Ef.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: If
          }), (0, Ef.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: ef,
            children: (0, Ef.jsx)(Lf.d, {
              text: [{
                icon: Df
              }]
            })
          }), (0, Ef.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, Ef.jsx)(Lf.d, {
              text: sf
            })
          })]
        })
      })
    }));
    var df = If(1293),
      sf = If.n(df);
    const Df = 2 * Math.PI * 90,
      zf = (0, bf.memo)((function(ff) {
        let {
          initialParameters: tf
        } = ff;
        const If = (0, bf.useRef)(null),
          ef = (0, bf.useRef)(null),
          af = (0, bf.useRef)(null),
          df = tf.label,
          zf = tf.icon,
          uf = tf.Qe,
          {
            scale: Xf,
            rotation: of,
            Ye: Cf
          } = null !== tf && void 0 !== tf ? tf : {},
          wf = (0, nf.e)();
        return (0, bf.useEffect)((() => {
          const ff = wf.onFrame((() => {
            var ff, tf;
            const bf = wf.getState();
            if (!bf.isActive || !ef.current) return;
            const Lf = bf.state,
              nf = null !== (ff = Lf.timeRemaining) && void 0 !== ff ? ff : 0,
              Ef = null !== (tf = Lf.Be) && void 0 !== tf ? tf : 1,
              df = Df * (1 - nf / Ef);
            ef.current.style.strokeDashoffset = `${df}`, If.current && (If.current.style.opacity = nf > 0 ? "1" : "0"), af.current && uf && (af.current.textContent = `${(nf/1e3).toFixed(1)}s`)
          }));
          return () => {
            ff()
          }
        }), [wf, uf]), (0, Ef.jsxs)("div", {
          className: "QTETimedClick",
          ref: If,
          style: {
            ...null !== Xf && {
              "--scale": Xf
            },
            ...null !== of && {
              "--rotation": `${of}deg`
            }
          },
          children: [(0, Ef.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, Ef.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, Ef.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, Ef.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: Df,
                ref: ef
              })]
            }), (0, Ef.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, Ef.jsx)(Lf.d, {
                text: [{
                  icon: zf
                }],
                className: sf()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: Cf
                })
              })
            })]
          }), (0, Ef.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, Ef.jsx)(Lf.d, {
              text: df,
              className: "QTETimedClickLabelText"
            }), uf && (0, Ef.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: af
            })]
          })]
        })
      })),
      uf = (0, bf.memo)((function(ff) {
        let {
          initialParameters: tf
        } = ff;
        const If = (0, bf.useRef)(null),
          ef = (0, bf.useRef)(null),
          af = (0, bf.useRef)(null),
          df = (0, bf.useRef)(!1),
          sf = tf.description,
          Df = null === tf || void 0 === tf ? void 0 : tf.icon,
          zf = (0, nf.e)();
        return (0, bf.useEffect)((() => {
          const ff = zf.onFrame((() => {
            const ff = zf.getState();
            if (!ff.isActive) return;
            const tf = ff.state;
            if (If.current) {
              const ff = 100 * (tf.catchZonePosition - tf.Se / 2);
              If.current.style.left = `${ff}%`, If.current.style.width = 100 * tf.Se + "%", tf.isCatching !== df.current && (df.current = tf.isCatching, tf.isCatching ? If.current.classList.add("catching") : If.current.classList.remove("catching"))
            }
            ef.current && (ef.current.style.left = 100 * tf.moverPosition + "%"), af.current && (af.current.value = tf.progress)
          }));
          return () => {
            ff()
          }
        }), [zf]), (0, Ef.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, Ef.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, Ef.jsx)(Lf.d, {
              text: sf
            })
          }), (0, Ef.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: af
          }), (0, Ef.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, Ef.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: If
            }), (0, Ef.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: ef,
              children: (0, Ef.jsx)("span", {
                children: Df && (0, Ef.jsx)(Lf.d, {
                  text: [{
                    icon: Df,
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
    var Xf = If(730);
    const of = (0, bf.memo)((function(ff) {
      let {
        initialParameters: tf
      } = ff;
      const If = (0, bf.useRef)(null),
        ef = tf.label,
        af = tf.Ne,
        {
          icon: df,
          scale: sf,
          rotation: Df
        } = null !== tf && void 0 !== tf ? tf : {},
        zf = 100 * (.5 - af / 2),
        uf = 100 * af,
        of = (0, nf.e)();
      return (0, bf.useEffect)((() => {
        const ff = of.onFrame((() => {
          const ff = of.getState();
          if (!ff.isActive || !If.current) return;
          const tf = ff.state;
          If.current.style.left = 100 * tf.markerPosition + "%"
        }));
        return () => {
          ff()
        }
      }), [of]), (0, Ef.jsxs)("div", {
        className: "QTEPrecisionBarWrapper",
        style: {
          ...!(0, Xf.D)(sf) && {
            "--scale": sf
          },
          ...!(0, Xf.D)(Df) && {
            "--rotation": `${Df}deg`
          }
        },
        children: [df && (0, Ef.jsx)(Lf.d, {
          text: [{
            icon: df
          }],
          className: "QTEPrecisionBarIcon"
        }), (0, Ef.jsxs)("div", {
          className: "QTEPrecisionBarTrack",
          children: [(0, Ef.jsx)("div", {
            className: "QTEPrecisionBarSuccessZone",
            style: {
              left: `${zf}%`,
              width: `${uf}%`
            }
          }), (0, Ef.jsx)("div", {
            className: "QTEPrecisionBarMarker",
            ref: If
          })]
        }), (0, Ef.jsx)("div", {
          className: "QTEPrecisionBarLabel",
          children: (0, Ef.jsx)(Lf.d, {
            text: ef
          })
        })]
      })
    })), Cf = (0, bf.memo)((function(ff) {
      let {
        initialParameters: tf
      } = ff;
      const If = (0, bf.useRef)(null),
        [ef, af] = (0, bf.useState)((() => new Array(tf.Ze).fill("pending"))),
        [df, sf] = (0, bf.useState)((() => {
          const ff = tf.Me;
          return (0, Xf.D)(ff) || ff <= 0 ? [] : new Array(ff).fill("pending")
        })),
        Df = tf.label,
        {
          icon: zf
        } = tf,
        uf = (0, bf.useRef)(0),
        of = (0, bf.useRef)(0),
        Cf = (0, bf.useRef)([]),
        wf = (0, nf.e)();
      return (0, bf.useEffect)((() => {
        const ff = wf.onFrame((() => {
          const ff = wf.getState();
          if (!ff.isActive || !If.current) return;
          const tf = ff.state,
            bf = 30 + 60 * tf.outerCircleProgress;
          if (If.current.setAttribute("r", String(bf)), !0 === tf.lastClickResult && tf.successes > uf.current) {
            If.current.classList.remove("QTERhythmClickOuterCircle--miss"), If.current.classList.add("QTERhythmClickOuterCircle--hit");
            const ff = setTimeout((() => {
              var ff;
              null === (ff = If.current) || void 0 === ff || ff.classList.remove("QTERhythmClickOuterCircle--hit")
            }), 200);
            Cf.current.push(ff)
          } else if (!1 === tf.lastClickResult && tf.misses > of.current) {
            If.current.classList.remove("QTERhythmClickOuterCircle--hit"), If.current.classList.add("QTERhythmClickOuterCircle--miss");
            const ff = setTimeout((() => {
              var ff;
              null === (ff = If.current) || void 0 === ff || ff.classList.remove("QTERhythmClickOuterCircle--miss")
            }), 200);
            Cf.current.push(ff)
          }
          tf.successes === uf.current && tf.misses === of.current || (uf.current = tf.successes, of.current = tf.misses, af((ff => {
            const If = [...ff];
            for (let bf = 0; bf < tf.Ze; bf++) If[bf] = bf < tf.successes ? "success" : "pending";
            return If
          })), sf((ff => {
            if (0 === ff.length) return ff;
            const If = [...ff];
            for (let bf = 0; bf < If.length; bf++) If[bf] = bf < tf.misses ? "miss" : "pending";
            return If
          })))
        }));
        return () => {
          ff();
          for (const ff of Cf.current) clearTimeout(ff);
          Cf.current = []
        }
      }), [wf]), (0, Ef.jsxs)("div", {
        className: "QTERhythmClickWrapper",
        children: [(0, Ef.jsx)("div", {
          className: "QTERhythmClickProgress",
          children: ef.map(((ff, tf) => (0, Ef.jsx)("div", {
            className: "QTERhythmClickDot" + ("success" === ff ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
          }, tf)))
        }), (0, Ef.jsxs)("div", {
          className: "QTERhythmClickCircleContainer",
          children: [(0, Ef.jsxs)("svg", {
            className: "QTERhythmClickSvg",
            viewBox: "0 0 200 200",
            children: [(0, Ef.jsx)("circle", {
              className: "QTERhythmClickInnerCircle",
              cx: "100",
              cy: "100",
              r: 30
            }), (0, Ef.jsx)("circle", {
              className: "QTERhythmClickOuterCircle",
              cx: "100",
              cy: "100",
              r: 90,
              ref: If
            })]
          }), zf && (0, Ef.jsx)("div", {
            className: "QTERhythmClickCenterContent",
            children: (0, Ef.jsx)(Lf.d, {
              text: [{
                icon: zf
              }],
              className: "QTERhythmClickIcon"
            })
          })]
        }), df.length > 0 && (0, Ef.jsx)("div", {
          className: "QTERhythmClickProgress",
          children: df.map(((ff, tf) => (0, Ef.jsx)("div", {
            className: "QTERhythmClickDot" + ("miss" === ff ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
          }, tf)))
        }), (0, Ef.jsx)("div", {
          className: "QTERhythmClickLabel",
          children: (0, Ef.jsx)(Lf.d, {
            text: Df
          })
        })]
      })
    }));

    function wf(ff) {
      let {
        qte: tf
      } = ff;
      switch (tf.type) {
        case "progressBar":
          return (0, Ef.jsx)(af, {
            initialParameters: tf.parameters
          });
        case "timedClick":
          return (0, Ef.jsx)(zf, {
            initialParameters: tf.parameters
          });
        case "gravityBar":
          return (0, Ef.jsx)(uf, {
            initialParameters: tf.parameters
          });
        case "precisionBar":
          return (0, Ef.jsx)(of, {
            initialParameters: tf.parameters
          });
        case "rhythmClick":
          return (0, Ef.jsx)(Cf, {
            initialParameters: tf.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const Uf = (0, bf.memo)((function() {
      const [ff, tf] = (0, bf.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, ef.e)("qteStateUpdated", (ff => {
        tf(ff)
      })), ff.isActive && ff.type ? (0, Ef.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, Ef.jsx)(wf, {
          qte: ff
        })
      }) : null
    }))
  },
  6941: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      e: () => af
    });
    var bf = If(77),
      ef = If(1490),
      Lf = If(6950);
    const nf = {
        getState: () => Lf.d.getCurrentState(),
        onFrame: ef.H
      },
      Ef = (0, bf.createContext)(nf);

    function af() {
      return (0, bf.useContext)(Ef)
    }
  },
  7015: (ff, tf, If) => {
    If.d(tf, {
      e: () => Rf,
      f: () => jf
    });
    var bf = If(7019),
      ef = If(440);
    const Lf = 120,
      nf = 260,
      Ef = 1.15,
      af = 1.2,
      df = 2,
      sf = 1.08,
      Df = .8,
      zf = .95,
      uf = 8,
      Xf = "[\"')\\]\u300d\u300f\uff09]*",
      of = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Xf}$`),
      Cf = new RegExp(`[?\uff1f]${Xf}$`),
      wf = new RegExp(`[!\uff01]${Xf}$`),
      Uf = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Jf = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      rf = new RegExp(`[${Jf}]`),
      Tf = new RegExp(`[${Jf}]|[^${Jf}]+`, "g"),
      Of = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function kf(ff) {
      let tf = 2166136261;
      for (let If = 0; If < ff.length; If++) tf ^= ff.charCodeAt(If), tf = Math.imul(tf, 16777619);
      return (tf >>> 0) / 4294967295 * 2 - 1
    }

    function Kf(ff) {
      var tf;
      if (rf.test(ff)) return 1;
      const If = ff.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        bf = If.replace(/[^0-9]/g, "");
      if (bf.length > 0 && !/\p{L}/u.test(If)) return Math.min(bf.length, 4);
      const ef = null !== (tf = If.match(Of)) && void 0 !== tf ? tf : [];
      if (0 === ef.length) {
        var Lf, nf;
        const ff = null !== (Lf = null === (nf = If.match(/\p{L}/gu)) || void 0 === nf ? void 0 : nf.length) && void 0 !== Lf ? Lf : 0;
        return 0 === ff ? 0 : Math.min(Math.max(1, Math.round(ff / 2.5)), uf)
      }
      const Ef = If.replace(/[^\p{L}]/gu, ""),
        af = ef.length > 1 && "e" === ef.at(-1) && Ef.endsWith("e") && !Ef.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ff.replace(/[^\p{L}]/gu, ""));
      return Math.min(ef.length - (af ? 1 : 0), uf)
    }

    function lf(ff) {
      return ff.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Bf(ff) {
      const tf = ff.replace(/[^\p{L}]/gu, "");
      return tf.length >= 2 && tf === tf.toUpperCase() && tf !== tf.toLowerCase()
    }

    function Qf(ff, tf) {
      var If;
      const uf = tf && (0, bf.h)(tf),
        Xf = null !== (If = null === uf || void 0 === uf ? void 0 : uf.syllableMs) && void 0 !== If ? If : bf.b,
        Jf = function(ff) {
          const tf = [];
          for (const bf of (0, ef.rc)(ff))
            if ("string" === typeof bf)
              for (const ff of bf.split(/(\s+)/)) {
                if ("" === ff) continue;
                if (/^\s+$/.test(ff)) {
                  tf.push({
                    kind: "space",
                    text: ff
                  });
                  continue
                }
                if (!rf.test(ff)) {
                  tf.push({
                    kind: "word",
                    text: ff,
                    delayMs: 0
                  });
                  continue
                }
                let bf = !0;
                for (const ef of null !== (If = ff.match(Tf)) && void 0 !== If ? If : []) {
                  var If;
                  const ff = tf.at(-1);
                  bf || "word" !== (null === ff || void 0 === ff ? void 0 : ff.kind) || rf.test(ef) || /[\p{L}\p{N}]/u.test(ef) ? (bf || tf.push({
                    kind: "space",
                    text: "\u200b"
                  }), tf.push({
                    kind: "word",
                    text: ef,
                    delayMs: 0
                  }), bf = !1) : ff.text += ef
                }
              } else tf.push({
                kind: "icon",
                text: bf.icon,
                delayMs: 0
              });
          return tf
        }(ff),
        Of = [];
      let Qf = [];
      for (const bf of Jf) "space" !== bf.kind && (Qf.push(bf), of.test(bf.text) && (Of.push(Qf), Qf = []));
      Of.push(Qf);
      const Yf = [];
      let Af = 0;
      for (const bf of Of) {
        var Sf, Vf;
        const ff = null !== (Sf = null === (Vf = bf.at(-1)) || void 0 === Vf ? void 0 : Vf.text) && void 0 !== Sf ? Sf : "",
          tf = Cf.test(ff),
          If = wf.test(ff),
          ef = bf.map((ff => "word" === ff.kind ? Kf(ff.text) : 1)),
          Jf = ef.findLastIndex((ff => ff > 0));
        for (const [Cf, wf] of bf.entries()) {
          const ff = "word" === wf.kind,
            bf = ef[Cf];
          wf.delayMs = Af;
          for (let ef = 0; uf && ef < bf; ef++) {
            const {
              intonation: Lf
            } = uf;
            let nf = Jf > 0 ? -Lf.declineSemitones * (Cf / Jf) : 0;
            nf += kf(`${lf(wf.text)}|${ef}`) * Lf.variationSemitones;
            const of = Math.min(1, Lf.variationSemitones);
            let Uf = uf.glideSemitones,
              rf = 1;
            If && (nf += Lf.exclaimLiftSemitones, rf *= Ef), tf && Cf === Jf && (nf += Lf.questionRiseSemitones * (bf > 1 ? .5 + .5 * ef / (bf - 1) : 1), ef === bf - 1 && (Uf = Math.abs(Uf) + Lf.questionRiseSemitones / 2)), ff && Bf(wf.text) && (nf += df * of, rf *= af), bf > 1 && 0 === ef && (nf += Df * of, rf *= sf), Yf.push({
              atMs: Af + ef * Xf,
              semitones: nf,
              glideSemitones: Uf,
              durationMs: ef < bf - 1 ? Math.min(uf.durationMs, Xf * zf) : uf.durationMs,
              level: rf
            })
          }
          Af += bf * Xf + (of.test(wf.text) ? nf : Uf.test(wf.text) ? Lf : 0)
        }
      }
      return {
        pieces: Jf.map((ff => "space" === ff.kind ? ff : "icon" === ff.kind ? {
          kind: "icon",
          icon: ff.text,
          delayMs: ff.delayMs
        } : {
          kind: "word",
          text: ff.text,
          delayMs: ff.delayMs
        })),
        blips: Yf
      }
    }
    var Yf = If(1379),
      Af = If(1431),
      Sf = If(2421);

    function Vf(ff) {
      if ("string" === typeof ff) return ff;
      const tf = Af.f.get().getCurrentLanguageCode();
      return (0, Yf.s)(tf, ff.translationKey, (0, Yf.r)(ff.params, Sf.c.shown))
    }

    function jf(ff) {
      const tf = void 0 === ff.voice ? null : (0, bf.i)(ff.voice),
        If = tf && (0, bf.h)(tf);
      return {
        plan: Qf(Vf(ff.line), If),
        synth: If
      }
    }

    function Rf(ff) {
      const tf = [];
      let If = [];
      for (const [ef, Lf] of ff.entries()) {
        var bf;
        "space" === Lf.kind && (" " !== Lf.text || "icon" !== (null === (bf = ff[ef + 1]) || void 0 === bf ? void 0 : bf.kind)) ? (If.length > 0 && tf.push(If), tf.push([Lf]), If = []) : If.push(Lf)
      }
      return If.length > 0 && tf.push(If), tf
    }
  },
  6950: (ff, tf, If) => {
    If.d(tf, {
      d: () => rf,
      f: () => wf
    });
    var bf = If(1614),
      ef = If(28);
    var Lf = If(452);
    var nf = If(730);
    var Ef = If(3924),
      af = If(6953),
      df = If(6968),
      sf = If(6974);
    class Df {
      constructor(ff, tf, If, bf, ef, Lf) {
        this.id = ff, this.type = tf, this.parameters = If, this.tearDownNotification = bf, this.onDonePromise = ef, this.resolveRequest = Lf
      }
    }
    const zf = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class uf {
      constructor(ff, tf, If, bf, ef, Lf) {
        this.id = ff, this.type = tf, this.parameters = If, this.resolveRequest = bf, this.onDonePromise = ef, this.tearDownNotification = Lf, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const nf = wf[tf];
        if (!nf) throw console.error(`No QTE implementation registered for type: ${tf}`), new Error(`No QTE implementation registered for type: ${tf}`);
        this.implementation = new nf(If, (ff => {
          this.isCompleted = !0, this.resolveRequest(ff)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = ef.f.subscribe("QTEMouseState", (ff => {
          let {
            isDown: tf
          } = ff;
          this.isCompleted || this.implementation.handleMouseInput(tf)
        })), this.stopInputActions = (0, df.e)((ff => {
          this.isCompleted || !zf.has(ff.action) && !(0, df.c)(ff) || this.implementation.handleMouseInput(ff.down)
        })), this.tickSub = ef.f.subscribe("noaTick", (ff => {
          if (this.isCompleted) return;
          const tf = ff / 1e3;
          this.implementation.handleTick(tf)
        })), this.stopShellTicks = (0, af.t)((() => {
          this.isCompleted || this.implementation.handleTick(Ef.t / 1e3)
        }))
      }
      cleanup() {
        var ff, tf;
        this.mouseSub && (ef.f.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ff = this.stopInputActions) || void 0 === ff || ff.call(this), this.stopInputActions = null, null === (tf = this.stopShellTicks) || void 0 === tf || tf.call(this), this.stopShellTicks = null, this.tickSub && (ef.f.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Xf = new bf.d,
      of = new Map;
    let Cf = null;
    const wf = {
      progressBar: class {
        constructor(ff, tf, If) {
          var bf, ef, Lf, nf;
          this.resolveRequest = tf, this.tearDownNotification = If, this.progress = 0, this.Je = void 0, this.Te = void 0, this.Oe = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Ef = ff;
          this.Je = null !== (bf = Ef.Je) && void 0 !== bf ? bf : .075, this.Te = null !== (ef = Ef.Te) && void 0 !== ef ? ef : 1, this.progress = null !== (Lf = Ef.Ue) && void 0 !== Lf ? Lf : 30, this.Oe = null !== (nf = Ef.Oe) && void 0 !== nf && nf, this.parameters = Ef
        }
        handleMouseInput(ff) {
          ff && !this.isCompleted && (this.clickCount++, this.progress += this.Te, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Je, this.Oe && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ff) {
          this.isCompleted = !0, this.resolveRequest(ff)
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
        constructor(ff, tf, If) {
          var bf;
          this.resolveRequest = tf, this.tearDownNotification = If, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ff, this.timeWindowMs = null !== (bf = this.parameters.Be) && void 0 !== bf ? bf : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ff) {
          if (!ff || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ff) {
          this.isCompleted = !0, this.resolveRequest(ff)
        }
        getState() {
          const ff = Date.now() - this.startTime,
            tf = Math.max(0, this.timeWindowMs - ff);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: tf,
              Be: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ff, tf, If) {
          var bf;
          this.resolveRequest = tf, this.tearDownNotification = If, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const ef = ff;
          this.parameters = {
            ...ef,
            Se: Lf.d.clamp(ef.Se, .05, 1)
          }, this.progress = null !== (bf = ef.Ue) && void 0 !== bf ? bf : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ff) {
          this.isMouseDown = ff
        }
        handleTick(ff) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ff))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ff = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ff * this.parameters.Ve * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ff = Lf.d.clamp(1 - .7 * this.parameters.je, 0, 1.4);
          return Math.floor(60 * ff + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Re : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Lf.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ff = this.parameters.Se / 2,
            tf = ff,
            If = 1 - ff;
          this.catchZonePosition <= tf ? (this.catchZonePosition = tf, this.catchZoneVelocity = 0) : this.catchZonePosition >= If && (this.catchZonePosition = If, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ff = this.parameters.Se / 2;
          return this.moverPosition >= this.catchZonePosition - ff && this.moverPosition <= this.catchZonePosition + ff
        }
        updateProgress(ff) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Pe * ff : this.progress -= this.parameters.ye * ff, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Oe && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ff) {
          this.isCompleted = !0, this.resolveRequest(ff)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Se: this.parameters.Se,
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
        constructor(ff, tf, If) {
          var bf, ef, nf, Ef, af;
          this.resolveRequest = tf, this.tearDownNotification = If, this.startTime = void 0, this.speed = void 0, this.Ne = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const df = ff;
          this.parameters = {
            ...df,
            speed: null !== (bf = df.speed) && void 0 !== bf ? bf : .5,
            Ne: Lf.d.clamp(df.Ne, .05, 1),
            label: null !== (ef = df.label) && void 0 !== ef ? ef : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (nf = df.icon) && void 0 !== nf ? nf : null,
            scale: null !== (Ef = df.scale) && void 0 !== Ef ? Ef : 1,
            rotation: null !== (af = df.rotation) && void 0 !== af ? af : 0
          }, this.speed = this.parameters.speed, this.Ne = this.parameters.Ne, this.startTime = Date.now()
        }
        handleMouseInput(ff) {
          if (ff) {
            this.updateMarkerPosition();
            const ff = Math.abs(this.markerPosition - .5) <= this.Ne / 2;
            this.complete(ff)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ff = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ff <= .5 ? 2 * ff : 2 - 2 * ff
        }
        complete(ff) {
          this.isCompleted = !0, this.resolveRequest(ff)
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
        constructor(ff, tf, If) {
          this.resolveRequest = tf, this.tearDownNotification = If, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ff, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ff) {
          if (!ff || this.isCompleted) return;
          const tf = this.getOuterCircleProgress();
          if (tf <= this.parameters.ie && tf >= -this.parameters.ie) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Ze) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, nf.D)(this.parameters.Me) && this.misses > this.parameters.Me ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.ie && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.xe
        }
        complete(ff) {
          this.isCompleted = !0, this.resolveRequest(ff)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Ze: this.parameters.Ze,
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

    function Uf() {
      (0, sf.h)(Ef.x.Qte, Cf ? Ef.x.Qte : 0), Cf ? ef.f.Os("qteStateUpdated", Cf.getState()) : ef.f.Os("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Jf {
      constructor(ff, tf) {
        this.resultPromise = ff, this.tearDownQTE = tf
      }
      static create(ff, tf, If) {
        const bf = Promise.race([ff, tf]);
        return new Jf(bf, If)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class rf {
      static queueQTE(ff, tf, If) {
        let bf, ef;
        const Lf = new Promise((ff => {
            bf = ff
          })),
          nf = new Promise((ff => {
            ef = () => {
              ff("qteTornDown")
            }
          })),
          Ef = Promise.race([Lf, nf]).then((() => {})),
          af = new Df(ff, tf, If, ef, Ef, bf);
        return of.set(ff, af), Xf.enqueue(af), Cf || this.processNextQTE(), Jf.create(Lf, nf, ef)
      }
      static async processNextQTE() {
        if (Cf || Xf.Ms()) return void(Xf.Ms() && Cf && (Cf = null, Uf()));
        const ff = await Xf.dequeue();
        if (!of.has(ff.id)) return void await this.processNextQTE();
        of.delete(ff.id);
        const tf = new uf(ff.id, ff.type, ff.parameters, ff.resolveRequest, ff.onDonePromise, ff.tearDownNotification);
        Cf = tf, Uf();
        try {
          await tf.waitUntilDone()
        } catch (If) {
          console.error("Error while waiting for QTE to resolve:", If.stack)
        }
        Cf === tf && (Cf.cleanup(), Cf = null, Uf()), await this.processNextQTE()
      }
      static cancelQTE(ff) {
        if (Cf && Cf.id === ff) return Cf.tearDown(), Cf = null, Uf(), void this.processNextQTE();
        const tf = of.get(ff);
        tf && (of.delete(ff), tf.tearDownNotification())
      }
      static getCurrentState() {
        return Cf ? Cf.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Cf && (Cf.tearDown(), Cf = null), of.forEach(((ff, tf) => {
          this.cancelQTE(tf)
        })), Xf.emptyQueue(), of.clear(), Uf()
      }
    }
  },
  6989: (ff, tf, If) => {
    function bf(ff) {
      return `#${[0,1,2].map((tf=>Math.round(Math.min(255,Math.max(0,ff[tf]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function ef(ff) {
      return [parseInt(ff.slice(1, 3), 16), parseInt(ff.slice(3, 5), 16), parseInt(ff.slice(5, 7), 16)]
    }
    If.d(tf, {
      e: () => ef,
      f: () => bf
    })
  },
  7019: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      d: () => bf,
      f: () => Lf,
      h: () => af,
      i: () => nf
    });
    const bf = ["sine", "triangle", "square", "sawtooth"],
      ef = 55,
      Lf = {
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

    function nf(ff) {
      return "string" !== typeof ff ? ff : Object.hasOwn(Lf, ff) ? Lf[ff] : null
    }

    function Ef(ff, tf, If) {
      return Math.min(If, Math.max(tf, ff))
    }

    function af(ff) {
      const tf = Ef(ff.durationMs, 10, 500),
        If = Ef(ff.attackMs, 0, tf),
        {
          intonation: ef
        } = ff;
      return {
        waveform: bf.includes(ff.waveform) ? ff.waveform : "sine",
        pitchHz: Ef(ff.pitchHz, 20, 4e3),
        glideSemitones: Ef(ff.glideSemitones, -24, 24),
        durationMs: tf,
        attackMs: If,
        releaseMs: Ef(ff.releaseMs, 0, tf - If),
        lowpassHz: null === ff.lowpassHz ? null : Ef(ff.lowpassHz, 20, 2e4),
        volume: Ef(ff.volume, 0, 2),
        intonation: {
          variationSemitones: Ef(ef.variationSemitones, 0, 6),
          declineSemitones: Ef(ef.declineSemitones, 0, 12),
          questionRiseSemitones: Ef(ef.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Ef(ef.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Ef(ff.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);