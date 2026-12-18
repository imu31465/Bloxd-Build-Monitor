export const id = 124;
export const ids = [124];
export const modules = {
  7889: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ue,
      e: () => He
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(1535),
      te = Ne(7895),
      le = Ne(2610),
      se = Ne(4262),
      Qe = Ne(7899),
      xe = Ne(1411);
    const Re = new WeakMap;
    let Le = 0;

    function me(ee) {
      let Pe = Re.get(ee);
      return void 0 === Pe && (Pe = Le++, Re.set(ee, Pe)), Pe
    }

    function he(ee) {
      let {
        piece: Pe
      } = ee;
      return "space" === Pe.kind ? (0, xe.jsx)(xe.Fragment, {
        children: Pe.text
      }) : (0, xe.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Pe.delayMs}ms`
        },
        children: (0, xe.jsx)(te.c, {
          text: "icon" === Pe.kind ? `[[${Pe.icon}]]` : Pe.text
        })
      })
    }

    function ue(ee) {
      let {
        display: Pe
      } = ee;
      const {
        selectedLanguage: Ne
      } = (0, Ye.D)(), Me = (0, ye.useMemo)((() => (0, Qe.d)((0, Qe.h)(Pe).plan.pieces)), [Pe, Ne.code]);
      return (0, xe.jsxs)("div", {
        className: qe()("Dialogue", {
          DialogueAnimateIn: !1 !== Pe.animateIn
        }),
        children: [Pe.speakerName && (0, xe.jsx)(le.b, {
          text: Pe.speakerName,
          className: "DialogueSpeaker"
        }), (0, xe.jsx)("p", {
          className: "DialogueLine",
          children: Me.map(((ee, Pe) => 1 === ee.length && "space" === ee[0].kind ? ee[0].text : (0, xe.jsx)("span", {
            className: "DialogueGlue",
            children: ee.map(((ee, Pe) => (0, xe.jsx)(he, {
              piece: ee
            }, Pe)))
          }, Pe)))
        })]
      })
    }
    const He = (0, ye.memo)((function() {
      const ee = (0, se.j)("dialogue");
      return (0, xe.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ee && (0, xe.jsx)(ue, {
          display: ee
        }, me(ee))
      })
    }))
  },
  7895: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te
    });
    var Me = Ne(64),
      qe = Ne(449),
      ye = Ne(2814),
      Ye = Ne(1411);

    function te(ee) {
      let {
        text: Pe
      } = ee;
      const Ne = [];
      let te = "";
      return (0, qe.dc)(Pe).forEach(((ee, Pe) => {
        if ("string" === typeof ee || !(0, ye.e)(ee.icon)) return void(te += "string" === typeof ee ? ee : ee.icon);
        const qe = Math.max(0, te.trimEnd().search(/\S{1,12}$/));
        Ne.push((0, Ye.jsxs)(Me.Fragment, {
          children: [te.slice(0, qe), (0, Ye.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [te.slice(qe), (0, Ye.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ee.icon,
              children: (0, Ye.jsx)(ye.c, {
                itemName: ee.icon,
                amount: 0
              })
            })]
          })]
        }, Pe)), te = ""
      })), Ne.push(te), (0, Ye.jsx)(Ye.Fragment, {
        children: Ne
      })
    }
  },
  7819: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Xe,
      b: () => He
    });
    var Me = Ne(64),
      qe = Ne(1966),
      ye = Ne(2610),
      Ye = Ne(7822),
      te = Ne(1411);
    const le = (0, Me.memo)((function(ee) {
      let {
        initialParameters: Pe
      } = ee;
      const Ne = (0, Me.useRef)(null),
        qe = (0, Me.useRef)(null),
        le = (0, Me.useRef)(0),
        se = (0, Me.useRef)(null),
        Qe = Pe.description,
        xe = Pe.Ly,
        {
          scale: Re,
          rotation: Le
        } = null !== Pe && void 0 !== Pe ? Pe : {},
        me = (0, Ye.h)();
      return (0, Me.useEffect)((() => {
        const ee = me.onFrame((() => {
          const ee = me.getState();
          if (!ee.isActive || !Ne.current || !qe.current) return;
          const Pe = ee.state;
          if (Ne.current.value = Pe.progress, Pe.clickCount > le.current) {
            le.current = Pe.clickCount;
            const ee = qe.current;
            ee.classList.add("pulse"), se.current = setTimeout((() => {
              ee.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(se.current), ee()
        }
      }), [me]), (0, te.jsx)(te.Fragment, {
        children: (0, te.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== Re && {
              "--scale": Re
            },
            ...null !== Le && {
              "--rotation": `${Le}deg`
            }
          },
          children: [(0, te.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: Ne
          }), (0, te.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: qe,
            children: (0, te.jsx)(ye.b, {
              text: [{
                icon: xe
              }]
            })
          }), (0, te.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, te.jsx)(ye.b, {
              text: Qe
            })
          })]
        })
      })
    }));
    var se = Ne(1373),
      Qe = Ne.n(se);
    const xe = 2 * Math.PI * 90,
      Re = (0, Me.memo)((function(ee) {
        let {
          initialParameters: Pe
        } = ee;
        const Ne = (0, Me.useRef)(null),
          qe = (0, Me.useRef)(null),
          le = (0, Me.useRef)(null),
          se = Pe.label,
          Re = Pe.icon,
          Le = Pe.uy,
          {
            scale: me,
            rotation: he,
            Hy: ue
          } = null !== Pe && void 0 !== Pe ? Pe : {},
          He = (0, Ye.h)();
        return (0, Me.useEffect)((() => {
          const ee = He.onFrame((() => {
            var ee, Pe;
            const Me = He.getState();
            if (!Me.isActive || !qe.current) return;
            const ye = Me.state,
              Ye = null !== (ee = ye.timeRemaining) && void 0 !== ee ? ee : 0,
              te = null !== (Pe = ye.hy) && void 0 !== Pe ? Pe : 1,
              se = xe * (1 - Ye / te);
            qe.current.style.strokeDashoffset = `${se}`, Ne.current && (Ne.current.style.opacity = Ye > 0 ? "1" : "0"), le.current && Le && (le.current.textContent = `${(Ye/1e3).toFixed(1)}s`)
          }));
          return () => {
            ee()
          }
        }), [He, Le]), (0, te.jsxs)("div", {
          className: "QTETimedClick",
          ref: Ne,
          style: {
            ...null !== me && {
              "--scale": me
            },
            ...null !== he && {
              "--rotation": `${he}deg`
            }
          },
          children: [(0, te.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, te.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, te.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, te.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: xe,
                ref: qe
              })]
            }), (0, te.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, te.jsx)(ye.b, {
                text: [{
                  icon: Re
                }],
                className: Qe()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: ue
                })
              })
            })]
          }), (0, te.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, te.jsx)(ye.b, {
              text: se,
              className: "QTETimedClickLabelText"
            }), Le && (0, te.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: le
            })]
          })]
        })
      })),
      Le = (0, Me.memo)((function(ee) {
        let {
          initialParameters: Pe
        } = ee;
        const Ne = (0, Me.useRef)(null),
          qe = (0, Me.useRef)(null),
          le = (0, Me.useRef)(null),
          se = (0, Me.useRef)(!1),
          Qe = Pe.description,
          xe = null === Pe || void 0 === Pe ? void 0 : Pe.icon,
          Re = (0, Ye.h)();
        return (0, Me.useEffect)((() => {
          const ee = Re.onFrame((() => {
            const ee = Re.getState();
            if (!ee.isActive) return;
            const Pe = ee.state;
            if (Ne.current) {
              const ee = 100 * (Pe.catchZonePosition - Pe.Vy / 2);
              Ne.current.style.left = `${ee}%`, Ne.current.style.width = 100 * Pe.Vy + "%", Pe.isCatching !== se.current && (se.current = Pe.isCatching, Pe.isCatching ? Ne.current.classList.add("catching") : Ne.current.classList.remove("catching"))
            }
            qe.current && (qe.current.style.left = 100 * Pe.moverPosition + "%"), le.current && (le.current.value = Pe.progress)
          }));
          return () => {
            ee()
          }
        }), [Re]), (0, te.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, te.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, te.jsx)(ye.b, {
              text: Qe
            })
          }), (0, te.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: le
          }), (0, te.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, te.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: Ne
            }), (0, te.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: qe,
              children: (0, te.jsx)("span", {
                children: xe && (0, te.jsx)(ye.b, {
                  text: [{
                    icon: xe,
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
    var me = Ne(755);
    const he = (0, Me.memo)((function(ee) {
        let {
          initialParameters: Pe
        } = ee;
        const Ne = (0, Me.useRef)(null),
          qe = Pe.label,
          le = Pe.Wy,
          {
            icon: se,
            scale: Qe,
            rotation: xe
          } = null !== Pe && void 0 !== Pe ? Pe : {},
          Re = 100 * (.5 - le / 2),
          Le = 100 * le,
          he = (0, Ye.h)();
        return (0, Me.useEffect)((() => {
          const ee = he.onFrame((() => {
            const ee = he.getState();
            if (!ee.isActive || !Ne.current) return;
            const Pe = ee.state;
            Ne.current.style.left = 100 * Pe.markerPosition + "%"
          }));
          return () => {
            ee()
          }
        }), [he]), (0, te.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, me.B)(Qe) && {
              "--scale": Qe
            },
            ...!(0, me.B)(xe) && {
              "--rotation": `${xe}deg`
            }
          },
          children: [se && (0, te.jsx)(ye.b, {
            text: [{
              icon: se
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, te.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, te.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${Re}%`,
                width: `${Le}%`
              }
            }), (0, te.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: Ne
            })]
          }), (0, te.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, te.jsx)(ye.b, {
              text: qe
            })
          })]
        })
      })),
      ue = (0, Me.memo)((function(ee) {
        let {
          initialParameters: Pe
        } = ee;
        const Ne = (0, Me.useRef)(null),
          [qe, le] = (0, Me.useState)((() => new Array(Pe.Dy).fill("pending"))),
          [se, Qe] = (0, Me.useState)((() => {
            const ee = Pe.py;
            return (0, me.B)(ee) || ee <= 0 ? [] : new Array(ee).fill("pending")
          })),
          xe = Pe.label,
          {
            icon: Re
          } = Pe,
          Le = (0, Me.useRef)(0),
          he = (0, Me.useRef)(0),
          ue = (0, Me.useRef)([]),
          He = (0, Ye.h)();
        return (0, Me.useEffect)((() => {
          const ee = He.onFrame((() => {
            const ee = He.getState();
            if (!ee.isActive || !Ne.current) return;
            const Pe = ee.state,
              Me = 30 + 60 * Pe.outerCircleProgress;
            if (Ne.current.setAttribute("r", String(Me)), !0 === Pe.lastClickResult && Pe.successes > Le.current) {
              Ne.current.classList.remove("QTERhythmClickOuterCircle--miss"), Ne.current.classList.add("QTERhythmClickOuterCircle--hit");
              const ee = setTimeout((() => {
                var ee;
                null === (ee = Ne.current) || void 0 === ee || ee.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              ue.current.push(ee)
            } else if (!1 === Pe.lastClickResult && Pe.misses > he.current) {
              Ne.current.classList.remove("QTERhythmClickOuterCircle--hit"), Ne.current.classList.add("QTERhythmClickOuterCircle--miss");
              const ee = setTimeout((() => {
                var ee;
                null === (ee = Ne.current) || void 0 === ee || ee.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              ue.current.push(ee)
            }
            Pe.successes === Le.current && Pe.misses === he.current || (Le.current = Pe.successes, he.current = Pe.misses, le((ee => {
              const Ne = [...ee];
              for (let Me = 0; Me < Pe.Dy; Me++) Ne[Me] = Me < Pe.successes ? "success" : "pending";
              return Ne
            })), Qe((ee => {
              if (0 === ee.length) return ee;
              const Ne = [...ee];
              for (let Me = 0; Me < Ne.length; Me++) Ne[Me] = Me < Pe.misses ? "miss" : "pending";
              return Ne
            })))
          }));
          return () => {
            ee();
            for (const ee of ue.current) clearTimeout(ee);
            ue.current = []
          }
        }), [He]), (0, te.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, te.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: qe.map(((ee, Pe) => (0, te.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === ee ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, Pe)))
          }), (0, te.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, te.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, te.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, te.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: Ne
              })]
            }), Re && (0, te.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, te.jsx)(ye.b, {
                text: [{
                  icon: Re
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), se.length > 0 && (0, te.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: se.map(((ee, Pe) => (0, te.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === ee ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, Pe)))
          }), (0, te.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, te.jsx)(ye.b, {
              text: xe
            })
          })]
        })
      }));

    function He(ee) {
      let {
        qte: Pe
      } = ee;
      switch (Pe.type) {
        case "progressBar":
          return (0, te.jsx)(le, {
            initialParameters: Pe.parameters
          });
        case "timedClick":
          return (0, te.jsx)(Re, {
            initialParameters: Pe.parameters
          });
        case "gravityBar":
          return (0, te.jsx)(Le, {
            initialParameters: Pe.parameters
          });
        case "precisionBar":
          return (0, te.jsx)(he, {
            initialParameters: Pe.parameters
          });
        case "rhythmClick":
          return (0, te.jsx)(ue, {
            initialParameters: Pe.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const Xe = (0, Me.memo)((function() {
      const [ee, Pe] = (0, Me.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, qe.i)("qteStateUpdated", (ee => {
        Pe(ee)
      })), ee.isActive && ee.type ? (0, te.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, te.jsx)(He, {
          qte: ee
        })
      }) : null
    }))
  },
  7822: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      h: () => le
    });
    var Me = Ne(64),
      qe = Ne(1668),
      ye = Ne(7828);
    const Ye = {
        getState: () => ye.d.getCurrentState(),
        onFrame: qe.X
      },
      te = (0, Me.createContext)(Ye);

    function le() {
      return (0, Me.useContext)(te)
    }
  },
  7899: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ae,
      h: () => pe
    });
    var Me = Ne(7907),
      qe = Ne(449);
    const ye = 120,
      Ye = 260,
      te = 1.15,
      le = 1.2,
      se = 2,
      Qe = 1.08,
      xe = .8,
      Re = .95,
      Le = 8,
      me = "[\"')\\]\u300d\u300f\uff09]*",
      he = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${me}$`),
      ue = new RegExp(`[?\uff1f]${me}$`),
      He = new RegExp(`[!\uff01]${me}$`),
      Xe = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      de = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Ve = new RegExp(`[${de}]`),
      Fe = new RegExp(`[${de}]|[^${de}]+`, "g"),
      Se = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Ze(ee) {
      let Pe = 2166136261;
      for (let Ne = 0; Ne < ee.length; Ne++) Pe ^= ee.charCodeAt(Ne), Pe = Math.imul(Pe, 16777619);
      return (Pe >>> 0) / 4294967295 * 2 - 1
    }

    function je(ee) {
      var Pe;
      if (Ve.test(ee)) return 1;
      const Ne = ee.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Me = Ne.replace(/[^0-9]/g, "");
      if (Me.length > 0 && !/\p{L}/u.test(Ne)) return Math.min(Me.length, 4);
      const qe = null !== (Pe = Ne.match(Se)) && void 0 !== Pe ? Pe : [];
      if (0 === qe.length) {
        var ye, Ye;
        const ee = null !== (ye = null === (Ye = Ne.match(/\p{L}/gu)) || void 0 === Ye ? void 0 : Ye.length) && void 0 !== ye ? ye : 0;
        return 0 === ee ? 0 : Math.min(Math.max(1, Math.round(ee / 2.5)), Le)
      }
      const te = Ne.replace(/[^\p{L}]/gu, ""),
        le = qe.length > 1 && "e" === qe.at(-1) && te.endsWith("e") && !te.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ee.replace(/[^\p{L}]/gu, ""));
      return Math.min(qe.length - (le ? 1 : 0), Le)
    }

    function Ke(ee) {
      return ee.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ze(ee) {
      const Pe = ee.replace(/[^\p{L}]/gu, "");
      return Pe.length >= 2 && Pe === Pe.toUpperCase() && Pe !== Pe.toLowerCase()
    }

    function We(ee, Pe) {
      var Ne;
      const Le = Pe && (0, Me.n)(Pe),
        me = null !== (Ne = null === Le || void 0 === Le ? void 0 : Le.syllableMs) && void 0 !== Ne ? Ne : Me.d,
        de = function(ee) {
          const Pe = [];
          for (const Me of (0, qe.dc)(ee))
            if ("string" === typeof Me)
              for (const ee of Me.split(/(\s+)/)) {
                if ("" === ee) continue;
                if (/^\s+$/.test(ee)) {
                  Pe.push({
                    kind: "space",
                    text: ee
                  });
                  continue
                }
                if (!Ve.test(ee)) {
                  Pe.push({
                    kind: "word",
                    text: ee,
                    delayMs: 0
                  });
                  continue
                }
                let Me = !0;
                for (const qe of null !== (Ne = ee.match(Fe)) && void 0 !== Ne ? Ne : []) {
                  var Ne;
                  const ee = Pe.at(-1);
                  Me || "word" !== (null === ee || void 0 === ee ? void 0 : ee.kind) || Ve.test(qe) || /[\p{L}\p{N}]/u.test(qe) ? (Me || Pe.push({
                    kind: "space",
                    text: "\u200b"
                  }), Pe.push({
                    kind: "word",
                    text: qe,
                    delayMs: 0
                  }), Me = !1) : ee.text += qe
                }
              } else Pe.push({
                kind: "icon",
                text: Me.icon,
                delayMs: 0
              });
          return Pe
        }(ee),
        Se = [];
      let We = [];
      for (const Me of de) "space" !== Me.kind && (We.push(Me), he.test(Me.text) && (Se.push(We), We = []));
      Se.push(We);
      const ke = [];
      let De = 0;
      for (const Me of Se) {
        var Je, ve;
        const ee = null !== (Je = null === (ve = Me.at(-1)) || void 0 === ve ? void 0 : ve.text) && void 0 !== Je ? Je : "",
          Pe = ue.test(ee),
          Ne = He.test(ee),
          qe = Me.map((ee => "word" === ee.kind ? je(ee.text) : 1)),
          de = qe.findLastIndex((ee => ee > 0));
        for (const [ue, He] of Me.entries()) {
          const ee = "word" === He.kind,
            Me = qe[ue];
          He.delayMs = De;
          for (let qe = 0; Le && qe < Me; qe++) {
            const {
              intonation: ye
            } = Le;
            let Ye = de > 0 ? -ye.declineSemitones * (ue / de) : 0;
            Ye += Ze(`${Ke(He.text)}|${qe}`) * ye.variationSemitones;
            const he = Math.min(1, ye.variationSemitones);
            let Xe = Le.glideSemitones,
              Ve = 1;
            Ne && (Ye += ye.exclaimLiftSemitones, Ve *= te), Pe && ue === de && (Ye += ye.questionRiseSemitones * (Me > 1 ? .5 + .5 * qe / (Me - 1) : 1), qe === Me - 1 && (Xe = Math.abs(Xe) + ye.questionRiseSemitones / 2)), ee && ze(He.text) && (Ye += se * he, Ve *= le), Me > 1 && 0 === qe && (Ye += xe * he, Ve *= Qe), ke.push({
              atMs: De + qe * me,
              semitones: Ye,
              glideSemitones: Xe,
              durationMs: qe < Me - 1 ? Math.min(Le.durationMs, me * Re) : Le.durationMs,
              level: Ve
            })
          }
          De += Me * me + (he.test(He.text) ? Ye : Xe.test(He.text) ? ye : 0)
        }
      }
      return {
        pieces: de.map((ee => "space" === ee.kind ? ee : "icon" === ee.kind ? {
          kind: "icon",
          icon: ee.text,
          delayMs: ee.delayMs
        } : {
          kind: "word",
          text: ee.text,
          delayMs: ee.delayMs
        })),
        blips: ke
      }
    }
    var ke = Ne(1535),
      De = Ne(1590),
      Je = Ne(2645);

    function ve(ee) {
      if ("string" === typeof ee) return ee;
      const Pe = De.h.get().getCurrentLanguageCode();
      return (0, ke.u)(Pe, ee.translationKey, (0, ke.t)(ee.params, Je.d.shown))
    }

    function pe(ee) {
      const Pe = void 0 === ee.voice ? null : (0, Me.q)(ee.voice),
        Ne = Pe && (0, Me.n)(Pe);
      return {
        plan: We(ve(ee.line), Ne),
        synth: Ne
      }
    }

    function Ae(ee) {
      const Pe = [];
      let Ne = [];
      for (const [qe, ye] of ee.entries()) {
        var Me;
        "space" === ye.kind && (" " !== ye.text || "icon" !== (null === (Me = ee[qe + 1]) || void 0 === Me ? void 0 : Me.kind)) ? (Ne.length > 0 && Pe.push(Ne), Pe.push([ye]), Ne = []) : Ne.push(ye)
      }
      return Ne.length > 0 && Pe.push(Ne), Pe
    }
  },
  7828: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ve,
      f: () => He
    });
    var Me = Ne(1800),
      qe = Ne(29);
    var ye = Ne(459);
    var Ye = Ne(755);
    var te = Ne(4223),
      le = Ne(7832),
      se = Ne(7855),
      Qe = Ne(7721);
    class xe {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        this.id = ee, this.type = Pe, this.parameters = Ne, this.tearDownNotification = Me, this.onDonePromise = qe, this.resolveRequest = ye
      }
    }
    const Re = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Le {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        this.id = ee, this.type = Pe, this.parameters = Ne, this.resolveRequest = Me, this.onDonePromise = qe, this.tearDownNotification = ye, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Ye = He[Pe];
        if (!Ye) throw console.error(`No QTE implementation registered for type: ${Pe}`), new Error(`No QTE implementation registered for type: ${Pe}`);
        this.implementation = new Ye(Ne, (ee => {
          this.isCompleted = !0, this.resolveRequest(ee)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = qe.l.subscribe("QTEMouseState", (ee => {
          let {
            isDown: Pe
          } = ee;
          this.isCompleted || this.implementation.handleMouseInput(Pe)
        })), this.stopInputActions = (0, se.i)((ee => {
          this.isCompleted || !Re.has(ee.action) && !(0, se.f)(ee) || this.implementation.handleMouseInput(ee.down)
        })), this.tickSub = qe.l.subscribe("noaTick", (ee => {
          if (this.isCompleted) return;
          const Pe = ee / 1e3;
          this.implementation.handleTick(Pe)
        })), this.stopShellTicks = (0, le.w)((() => {
          this.isCompleted || this.implementation.handleTick(te.o / 1e3)
        }))
      }
      cleanup() {
        var ee, Pe;
        this.mouseSub && (qe.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ee = this.stopInputActions) || void 0 === ee || ee.call(this), this.stopInputActions = null, null === (Pe = this.stopShellTicks) || void 0 === Pe || Pe.call(this), this.stopShellTicks = null, this.tickSub && (qe.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const me = new Me.d,
      he = new Map;
    let ue = null;
    const He = {
      progressBar: class {
        constructor(ee, Pe, Ne) {
          var Me, qe, ye, Ye;
          this.resolveRequest = Pe, this.tearDownNotification = Ne, this.progress = 0, this.Qy = void 0, this.xy = void 0, this.Ry = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const te = ee;
          this.Qy = null !== (Me = te.Qy) && void 0 !== Me ? Me : .075, this.xy = null !== (qe = te.xy) && void 0 !== qe ? qe : 1, this.progress = null !== (ye = te.ly) && void 0 !== ye ? ye : 30, this.Ry = null !== (Ye = te.Ry) && void 0 !== Ye && Ye, this.parameters = te
        }
        handleMouseInput(ee) {
          ee && !this.isCompleted && (this.clickCount++, this.progress += this.xy, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Qy, this.Ry && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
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
        constructor(ee, Pe, Ne) {
          var Me;
          this.resolveRequest = Pe, this.tearDownNotification = Ne, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ee, this.timeWindowMs = null !== (Me = this.parameters.hy) && void 0 !== Me ? Me : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ee) {
          if (!ee || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
        }
        getState() {
          const ee = Date.now() - this.startTime,
            Pe = Math.max(0, this.timeWindowMs - ee);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Pe,
              hy: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ee, Pe, Ne) {
          var Me;
          this.resolveRequest = Pe, this.tearDownNotification = Ne, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const qe = ee;
          this.parameters = {
            ...qe,
            Vy: ye.c.clamp(qe.Vy, .05, 1)
          }, this.progress = null !== (Me = qe.ly) && void 0 !== Me ? Me : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ee) {
          this.isMouseDown = ee
        }
        handleTick(ee) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ee))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ee = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ee * this.parameters.Fy * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ee = ye.c.clamp(1 - .7 * this.parameters.Sy, 0, 1.4);
          return Math.floor(60 * ee + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Zy : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = ye.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ee = this.parameters.Vy / 2,
            Pe = ee,
            Ne = 1 - ee;
          this.catchZonePosition <= Pe ? (this.catchZonePosition = Pe, this.catchZoneVelocity = 0) : this.catchZonePosition >= Ne && (this.catchZonePosition = Ne, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ee = this.parameters.Vy / 2;
          return this.moverPosition >= this.catchZonePosition - ee && this.moverPosition <= this.catchZonePosition + ee
        }
        updateProgress(ee) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.jy * ee : this.progress -= this.parameters.Ky * ee, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Ry && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Vy: this.parameters.Vy,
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
        constructor(ee, Pe, Ne) {
          var Me, qe, Ye, te, le;
          this.resolveRequest = Pe, this.tearDownNotification = Ne, this.startTime = void 0, this.speed = void 0, this.Wy = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const se = ee;
          this.parameters = {
            ...se,
            speed: null !== (Me = se.speed) && void 0 !== Me ? Me : .5,
            Wy: ye.c.clamp(se.Wy, .05, 1),
            label: null !== (qe = se.label) && void 0 !== qe ? qe : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Ye = se.icon) && void 0 !== Ye ? Ye : null,
            scale: null !== (te = se.scale) && void 0 !== te ? te : 1,
            rotation: null !== (le = se.rotation) && void 0 !== le ? le : 0
          }, this.speed = this.parameters.speed, this.Wy = this.parameters.Wy, this.startTime = Date.now()
        }
        handleMouseInput(ee) {
          if (ee) {
            this.updateMarkerPosition();
            const ee = Math.abs(this.markerPosition - .5) <= this.Wy / 2;
            this.complete(ee)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ee = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ee <= .5 ? 2 * ee : 2 - 2 * ee
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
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
        constructor(ee, Pe, Ne) {
          this.resolveRequest = Pe, this.tearDownNotification = Ne, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ee, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ee) {
          if (!ee || this.isCompleted) return;
          const Pe = this.getOuterCircleProgress();
          if (Pe <= this.parameters.vy && Pe >= -this.parameters.vy) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Dy) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Ye.B)(this.parameters.py) && this.misses > this.parameters.py ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.vy && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Jy
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Dy: this.parameters.Dy,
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

    function Xe() {
      (0, Qe.i)(te.u.Qte, ue ? te.u.Qte : 0), ue ? qe.l.Dx("qteStateUpdated", ue.getState()) : qe.l.Dx("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class de {
      constructor(ee, Pe) {
        this.resultPromise = ee, this.tearDownQTE = Pe
      }
      static create(ee, Pe, Ne) {
        const Me = Promise.race([ee, Pe]);
        return new de(Me, Ne)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Ve {
      static queueQTE(ee, Pe, Ne) {
        let Me, qe;
        const ye = new Promise((ee => {
            Me = ee
          })),
          Ye = new Promise((ee => {
            qe = () => {
              ee("qteTornDown")
            }
          })),
          te = Promise.race([ye, Ye]).then((() => {})),
          le = new xe(ee, Pe, Ne, qe, te, Me);
        return he.set(ee, le), me.enqueue(le), ue || this.processNextQTE(), de.create(ye, Ye, qe)
      }
      static async processNextQTE() {
        if (ue || me.isEmpty()) return void(me.isEmpty() && ue && (ue = null, Xe()));
        const ee = await me.dequeue();
        if (!he.has(ee.id)) return void await this.processNextQTE();
        he.delete(ee.id);
        const Pe = new Le(ee.id, ee.type, ee.parameters, ee.resolveRequest, ee.onDonePromise, ee.tearDownNotification);
        ue = Pe, Xe();
        try {
          await Pe.waitUntilDone()
        } catch (Ne) {
          console.error("Error while waiting for QTE to resolve:", Ne.stack)
        }
        ue === Pe && (ue.cleanup(), ue = null, Xe()), await this.processNextQTE()
      }
      static cancelQTE(ee) {
        if (ue && ue.id === ee) return ue.tearDown(), ue = null, Xe(), void this.processNextQTE();
        const Pe = he.get(ee);
        Pe && (he.delete(ee), Pe.tearDownNotification())
      }
      static getCurrentState() {
        return ue ? ue.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        ue && (ue.tearDown(), ue = null), he.forEach(((ee, Pe) => {
          this.cancelQTE(Pe)
        })), me.emptyQueue(), he.clear(), Xe()
      }
    }
  },
  7876: (ee, Pe, Ne) => {
    function Me(ee) {
      return `#${[0,1,2].map((Pe=>Math.round(Math.min(255,Math.max(0,ee[Pe]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function qe(ee) {
      return [parseInt(ee.slice(1, 3), 16), parseInt(ee.slice(3, 5), 16), parseInt(ee.slice(5, 7), 16)]
    }
    Ne.d(Pe, {
      c: () => qe,
      g: () => Me
    })
  },
  7907: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      f: () => Me,
      j: () => ye,
      n: () => le,
      q: () => Ye
    });
    const Me = ["sine", "triangle", "square", "sawtooth"],
      qe = 55,
      ye = {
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

    function Ye(ee) {
      return "string" !== typeof ee ? ee : Object.hasOwn(ye, ee) ? ye[ee] : null
    }

    function te(ee, Pe, Ne) {
      return Math.min(Ne, Math.max(Pe, ee))
    }

    function le(ee) {
      const Pe = te(ee.durationMs, 10, 500),
        Ne = te(ee.attackMs, 0, Pe),
        {
          intonation: qe
        } = ee;
      return {
        waveform: Me.includes(ee.waveform) ? ee.waveform : "sine",
        pitchHz: te(ee.pitchHz, 20, 4e3),
        glideSemitones: te(ee.glideSemitones, -24, 24),
        durationMs: Pe,
        attackMs: Ne,
        releaseMs: te(ee.releaseMs, 0, Pe - Ne),
        lowpassHz: null === ee.lowpassHz ? null : te(ee.lowpassHz, 20, 2e4),
        volume: te(ee.volume, 0, 2),
        intonation: {
          variationSemitones: te(qe.variationSemitones, 0, 6),
          declineSemitones: te(qe.declineSemitones, 0, 12),
          questionRiseSemitones: te(qe.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: te(qe.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: te(ee.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);