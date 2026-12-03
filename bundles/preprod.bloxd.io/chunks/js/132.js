export const id = 132;
export const ids = [132, 137];
export const modules = {
  6624: (II, RI, sI) => {
    var WI = sI(6633);

    function QI() {}

    function TI() {}
    TI.resetWarningCache = QI, II.exports = function() {
      function II(II, RI, sI, QI, TI, eI) {
        if (eI !== WI) {
          var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gI.name = "Invariant Violation", gI
        }
      }

      function RI() {
        return II
      }
      II.isRequired = II;
      var sI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: RI,
        element: II,
        elementType: II,
        instanceOf: RI,
        node: II,
        objectOf: RI,
        oneOf: RI,
        oneOfType: RI,
        shape: RI,
        exact: RI,
        checkPropTypes: TI,
        resetWarningCache: QI
      };
      return sI.PropTypes = sI, sI
    }
  },
  6619: (II, RI, sI) => {
    II.exports = sI(6624)()
  },
  6633: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6698: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      i: () => OI
    });
    var WI = sI(73),
      QI = sI(1829),
      TI = sI(1468),
      eI = sI(117),
      gI = sI(5075),
      MI = sI(1575);

    function OI() {
      return !(0, eI.isMobile)()
    }

    function lI(II) {
      let {
        disabled: RI,
        openFolderPicker: sI,
        onFiles: eI
      } = II;
      const {
        t: lI
      } = (0, TI.H)(), AI = (0, WI.useRef)(null);
      return (0, MI.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, MI.jsx)("input", {
          ref: AI,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(II) {
            const RI = Array.from(II.target.files);
            II.target.value = "", eI(RI)
          }
        }), OI() && (0, MI.jsx)(QI.g, {
          disabled: RI,
          onClick: sI,
          children: lI("general:chooseFolder")
        }), (0, MI.jsx)(QI.g, {
          disabled: RI,
          onClick: () => {
            (0, gI.g)(AI.current)
          },
          children: lI("general:chooseZip")
        })]
      })
    }
  },
  8372: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(6691),
      QI = sI(1575);
    const TI = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function eI(II) {
      let {
        diagnostics: RI,
        more: sI = 0,
        t: eI
      } = II;
      return (0, QI.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [RI.map(((II, RI) => {
          const sI = (0, WI.i)(II),
            gI = function(II, RI) {
              const sI = (0, WI.e)(null !== II && void 0 !== II ? II : []);
              if (0 === sI.length) return null;
              return sI.map((II => II.map((II => RI(TI[II]))).join(", "))).join("; ")
            }(II.variants, eI);
          return (0, QI.jsxs)("li", {
            children: [sI && (0, QI.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: sI
            }), II.message, gI && (0, QI.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: eI("shaderPack:onlyIn", {
                variants: gI
              })
            })]
          }, RI)
        })), sI > 0 && (0, QI.jsx)("li", {
          children: eI("shaderPack:moreErrors", {
            count: String(sI)
          })
        })]
      })
    }
  },
  8377: (II, RI, sI) => {
    sI.d(RI, {
      c: () => qI,
      f: () => XI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(6615),
      gI = sI(1845),
      MI = sI(1747),
      OI = sI(1468),
      lI = sI(8384),
      AI = sI(5116),
      cI = sI(6691),
      zI = sI(6698),
      JI = sI(1575);

    function qI(II) {
      let {
        busy: RI,
        disabled: sI,
        onFiles: WI
      } = II;
      const {
        t: QI
      } = (0, OI.H)(), {
        getRootProps: lI,
        getInputProps: AI,
        isDragActive: cI,
        open: qI
      } = (0, eI.d)({
        onDrop: WI,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: sI
      });
      return (0, JI.jsxs)("div", {
        ...lI({
          className: TI()("ShaderPackDropZone", {
            ActiveDrag: cI,
            Disabled: sI
          })
        }),
        children: [(0, JI.jsx)("input", {
          ...AI({
            webkitdirectory: "true"
          })
        }), RI && (0, JI.jsx)(gI.b, {}), !RI && (0, JI.jsxs)(JI.Fragment, {
          children: [(0, JI.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, JI.jsx)(MI.b, {
              name: "up-from-bracket"
            })
          }), (0, JI.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: QI((0, zI.i)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, JI.jsx)(zI.e, {
            disabled: sI,
            openFolderPicker: qI,
            onFiles: WI
          })]
        })]
      })
    }

    function XI(II) {
      const {
        t: RI
      } = (0, OI.H)(), [sI, QI] = (0, WI.useState)(!1), [TI, eI] = (0, WI.useState)(null), gI = (0, WI.useRef)(!1);
      return {
        loading: sI,
        error: TI,
        setError: eI,
        onFiles: async function(sI) {
          if (!gI.current) {
            gI.current = !0, QI(!0), eI(null);
            try {
              await II(await (0, lI.c)(sI))
            } catch (WI) {
              WI instanceof AI.e ? eI((0, cI.l)(RI, WI.translationKey, WI.params)) : (console.error("Failed to load the shader pack", WI), eI(RI("shaderPack:unexpectedError")))
            } finally {
              gI.current = !1, QI(!1)
            }
          }
        }
      }
    }
  },
  6691: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      i: () => eI,
      l: () => TI
    });
    var WI = sI(4527);
    const QI = [II => II.strict ? "strict" : "nonStrict", II => II.program];

    function TI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const WI = {};
      for (const QI in sI) WI[QI] = `\0${QI}\0`;
      return II(RI, WI).replace(/\0(\w+)\0/g, ((II, RI) => sI[RI]))
    }

    function eI(II) {
      return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
    }

    function gI(II) {
      const RI = new Map(II.map((II => [MI(II).join("."), II])));
      if (0 === RI.size) return [];
      const sI = lI([...RI.values()]);
      return 0 === sI[0].length ? [] : sI
    }

    function MI(II) {
      return QI.map((RI => RI(II)))
    }
    const OI = QI.map((II => new Set(WI.f.map(II)).size));

    function lI(II) {
      const RI = QI.map((RI => new Set(II.map(RI)))),
        sI = RI.reduce(((II, RI) => II * RI.size), 1),
        WI = RI.every(((II, RI) => 1 === II.size || II.size === OI[RI]));
      if (sI === II.length && WI) return [QI.filter(((II, sI) => 1 === RI[sI].size)).map((RI => RI(II[0])))];
      let TI = null;
      for (let eI = 0; eI < QI.length; eI++) {
        if (1 === RI[eI].size) continue;
        const sI = AI(II, QI[eI]).flatMap(lI);
        (null === TI || sI.length < TI.length) && (TI = sI)
      }
      return TI
    }

    function AI(II, RI) {
      const sI = new Map;
      for (const QI of II) {
        var WI;
        const II = RI(QI);
        sI.set(II, [...null !== (WI = sI.get(II)) && void 0 !== WI ? WI : [], QI])
      }
      return [...sI.values()]
    }
  },
  8364: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      ShaderPackPublishForm: () => kI
    });
    var WI = sI(73),
      QI = sI(8325),
      TI = sI(245),
      eI = sI(4532),
      gI = sI(1747),
      MI = sI(1829),
      OI = sI(2129),
      lI = sI(1388),
      AI = sI(8372),
      cI = sI(8377),
      zI = sI(1895),
      JI = sI(1468),
      qI = sI(8387),
      XI = sI(8413),
      wI = sI(8318),
      EI = sI(1575);

    function kI(II) {
      var RI, sI, AI;
      let {
        existing: kI,
        onPublished: xI
      } = II;
      const {
        t: HI
      } = (0, JI.H)(), {
        userContext: pI,
        isUserContextUpdating: vI
      } = (0, lI.b)(), [KI, rI] = (0, WI.useState)(null), [dI, jI] = (0, WI.useState)(0), [nI, ZI] = (0, WI.useState)(null !== (RI = null === kI || void 0 === kI ? void 0 : kI.name) && void 0 !== RI ? RI : ""), LI = (0, WI.useRef)(nI), CI = (0, WI.useRef)(""), FI = II => {
        LI.current = II, ZI(II)
      }, [iI, mI] = (0, WI.useState)(null !== (sI = null === kI || void 0 === kI ? void 0 : kI.description) && void 0 !== sI ? sI : ""), VI = (0, WI.useRef)(iI), DI = (0, WI.useRef)(""), BI = II => {
        VI.current = II, mI(II)
      }, [tI, fI] = (0, WI.useState)(!1), {
        loading: YI,
        error: UI,
        setError: GI,
        onFiles: uI
      } = (0, cI.f)((async II => {
        const RI = await (0, qI.loadPageShaderPackCompiler)();
        if (!RI) return void GI(HI("shaderPack:compilerUnavailable"));
        const sI = await (0, XI.i)(RI, II.files, !1);
        if (rI({
            pack: II,
            validation: sI,
            sourceBytes: (0, eI.C)(II.files)
          }), !kI) {
          var WI;
          if ("" !== LI.current.trim() && LI.current !== CI.current || (CI.current = (0, QI.W)(II.manifest.name.trim(), QI.D), FI(CI.current)), "" === VI.current.trim() || VI.current === DI.current) DI.current = (0, QI.W)((null !== (WI = II.manifest.description) && void 0 !== WI ? WI : "").trim(), QI.x), BI(DI.current);
          jI((II => II + 1))
        }
      })), NI = !vI && !pI.isLoggedIn() && !TI.c.offlineMode, aI = nI.trim(), oI = aI.length < QI.G, PI = null !== KI && !1 !== (null === (AI = KI.validation) || void 0 === AI ? void 0 : AI.ok) && !YI && !oI && !NI && !vI;
      return (0, EI.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, EI.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: kI ? HI("shaderPackListing:uploadIntro", {
            minutes: String(QI.L / 6e4)
          }) : HI("shaderPackListing:publishIntro")
        }), (0, EI.jsx)(SI, {}), NI && (0, EI.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: HI("shaderPackListing:publishNeedsLogin")
        }), (0, EI.jsx)(cI.c, {
          busy: YI,
          disabled: YI || tI,
          onFiles: II => {
            rI(null), uI(II)
          }
        }), KI && (0, EI.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, EI.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: KI.pack.manifest.name
          }), (0, EI.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [HI("shaderPackListing:sizeValue", {
              kilobytes: String((0, wI.K)(KI.sourceBytes))
            }), " \xb7", " ", HI("shaderPackListing:filesValue", {
              files: String(KI.pack.files.length)
            })]
          }), (0, EI.jsx)(bI, {
            picked: KI
          })]
        }), !kI && (0, EI.jsxs)(EI.Fragment, {
          children: [(0, EI.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, EI.jsx)("span", {
              children: HI("general:name")
            }), (0, EI.jsx)(OI.d, {
              className: "ShaderPackPublishInput",
              defaultValue: nI,
              maxLength: QI.D,
              onValueChange: FI
            }, dI), KI && oI && (0, EI.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: HI("shaderPackListing:nameTooShort", {
                min: String(QI.G)
              })
            })]
          }), (0, EI.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, EI.jsx)("span", {
              children: HI("general:description")
            }), (0, EI.jsx)(OI.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: iI,
              maxLength: QI.x,
              onValueChange: BI,
              useTextarea: !0
            }, dI)]
          })]
        }), UI && (0, EI.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: UI
        }), (0, EI.jsxs)(MI.s, {
          className: "ShaderPackPublishButton",
          disabled: !PI,
          loading: tI,
          onClick: () => {
            !async function() {
              var II;
              if (!KI) return;
              const {
                name: RI,
                description: sI
              } = null !== kI && void 0 !== kI ? kI : {
                name: aI,
                description: iI.trim()
              }, WI = {
                packId: null !== (II = null === kI || void 0 === kI ? void 0 : kI.packId) && void 0 !== II ? II : null,
                name: RI,
                description: sI,
                apiVersion: KI.pack.manifest.apiVersion,
                files: (0, eI.y)(KI.pack.files),
                keepCircleShadows: !0 === KI.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(WI)).byteLength > 1024 * QI.S) GI(HI("shaderPackListing:publishTooBig", {
                kilobytes: String(QI.S)
              }));
              else {
                fI(!0), GI(null);
                try {
                  xI(await zI.c.publishShaderPack(pI, WI))
                } catch (TI) {
                  console.error("Failed to publish the shader pack", TI), GI((0, wI.r)(TI, HI, "shaderPackListing:publishFailed"))
                } finally {
                  fI(!1)
                }
              }
            }()
          },
          children: [(0, EI.jsx)(gI.b, {
            name: "upload"
          }), " ", HI(kI ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function bI(II) {
      let {
        picked: RI
      } = II;
      const {
        t: sI
      } = (0, JI.H)(), {
        validation: WI
      } = RI;
      return null === WI ? (0, EI.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: sI("shaderPackListing:publishUnchecked")
      }) : WI.ok ? (0, EI.jsxs)(EI.Fragment, {
        children: [(0, EI.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, EI.jsx)(gI.b, {
            name: "circle-check"
          }), " ", sI("shaderPackListing:publishReady")]
        }), WI.offInStrict.length > 0 && (0, EI.jsxs)(EI.Fragment, {
          children: [(0, EI.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, EI.jsx)(gI.b, {
              name: "triangle-exclamation"
            }), " ", sI("shaderPack:offInStrict")]
          }), (0, EI.jsx)(AI.b, {
            diagnostics: WI.offInStrict,
            t: sI
          })]
        })]
      }) : (0, EI.jsxs)(EI.Fragment, {
        children: [(0, EI.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, EI.jsx)(gI.b, {
            name: "triangle-exclamation"
          }), " ", sI("shaderPackListing:publishHasErrors")]
        }), (0, EI.jsx)(AI.b, {
          diagnostics: WI.errors,
          more: WI.moreErrors,
          t: sI
        })]
      })
    }
    const xI = "\0";

    function SI() {
      const {
        t: II
      } = (0, JI.H)(), [RI, sI] = II("shaderPackListing:bloxdhubHelp", {
        site: xI
      }).split(xI);
      return (0, EI.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [RI, (0, EI.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: QI.i,
          target: "_blank",
          rel: "noopener noreferrer",
          children: QI.c
        }), sI]
      })
    }
  },
  8360: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => lI
    });
    var WI = sI(1918),
      QI = sI(1829),
      TI = sI(1468),
      eI = sI(8364),
      gI = sI(8340),
      MI = sI(8318),
      OI = sI(1575);

    function lI() {
      const {
        t: II
      } = (0, TI.H)(), RI = (0, WI.useNavigatePreserveSearch)();
      return (0, gI.b)(), (0, OI.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, OI.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, OI.jsx)(QI.c, {
            onClick: () => {
              RI(MI.P)
            },
            children: II("shaderPackListing:backToPacks")
          })
        }), (0, OI.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: II("shaderPackListing:publishTitle")
        }), (0, OI.jsx)(eI.ShaderPackPublishForm, {
          existing: null,
          onPublished: II => {
            RI((0, MI.V)(II.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);