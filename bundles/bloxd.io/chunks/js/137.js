export const id = 137;
export const ids = [137, 142];
export const modules = {
  7389: (NN, nN, eN) => {
    var tN = eN(7394);

    function ON() {}

    function VN() {}
    VN.resetWarningCache = ON, NN.exports = function() {
      function NN(NN, nN, eN, ON, VN, uN) {
        if (uN !== tN) {
          var KN = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KN.name = "Invariant Violation", KN
        }
      }

      function nN() {
        return NN
      }
      NN.isRequired = NN;
      var eN = {
        array: NN,
        bigint: NN,
        bool: NN,
        func: NN,
        number: NN,
        object: NN,
        string: NN,
        symbol: NN,
        any: NN,
        arrayOf: nN,
        element: NN,
        elementType: NN,
        instanceOf: nN,
        node: NN,
        objectOf: nN,
        oneOf: nN,
        oneOfType: nN,
        shape: nN,
        exact: nN,
        checkPropTypes: VN,
        resetWarningCache: ON
      };
      return eN.PropTypes = eN, eN
    }
  },
  7385: (NN, nN, eN) => {
    NN.exports = eN(7389)()
  },
  7394: NN => {
    NN.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7463: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      f: () => FN
    });
    var tN = eN(77),
      ON = eN(1797),
      VN = eN(1441),
      uN = eN(125),
      KN = eN(5587),
      HN = eN(1521);

    function FN() {
      return !(0, uN.isMobile)()
    }

    function fN(NN) {
      let {
        disabled: nN,
        openFolderPicker: eN,
        onFiles: uN
      } = NN;
      const {
        t: fN
      } = (0, VN.D)(), rN = (0, tN.useRef)(null);
      return (0, HN.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, HN.jsx)("input", {
          ref: rN,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(NN) {
            const nN = Array.from(NN.target.files);
            NN.target.value = "", uN(nN)
          }
        }), FN() && (0, HN.jsx)(ON.f, {
          disabled: nN,
          onClick: eN,
          children: fN("general:chooseFolder")
        }), (0, HN.jsx)(ON.f, {
          disabled: nN,
          onClick: () => {
            (0, KN.h)(rN.current)
          },
          children: fN("general:chooseZip")
        })]
      })
    }
  },
  9088: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      f: () => HN
    });
    var tN = eN(1709),
      ON = eN(7456),
      VN = eN(1521);
    const uN = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function KN(NN) {
      let {
        diagnostics: nN,
        more: eN = 0,
        t: tN
      } = NN;
      return (0, VN.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [nN.map(((NN, nN) => {
          const eN = (0, ON.e)(NN),
            KN = function(NN, nN) {
              const eN = (0, ON.d)(null !== NN && void 0 !== NN ? NN : []);
              if (0 === eN.length) return null;
              return eN.map((NN => NN.map((NN => nN(uN[NN]))).join(", "))).join("; ")
            }(NN.variants, tN);
          return (0, VN.jsxs)("li", {
            children: [eN && (0, VN.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: eN
            }), NN.message, KN && (0, VN.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: tN("shaderPack:onlyIn", {
                variants: KN
              })
            })]
          }, nN)
        })), eN > 0 && (0, VN.jsx)("li", {
          children: tN("shaderPack:moreErrors", {
            count: String(eN)
          })
        })]
      })
    }

    function HN(NN) {
      let {
        className: nN,
        label: eN,
        diagnostics: ON,
        t: uN
      } = NN;
      return 0 === ON.length ? null : (0, VN.jsxs)(VN.Fragment, {
        children: [(0, VN.jsxs)("div", {
          className: nN,
          children: [(0, VN.jsx)(tN.d, {
            name: "triangle-exclamation"
          }), " ", uN(eN)]
        }), (0, VN.jsx)(KN, {
          diagnostics: ON,
          t: uN
        })]
      })
    }
  },
  9095: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => jN,
      f: () => TN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(7380),
      KN = eN(1811),
      HN = eN(1709),
      FN = eN(1441),
      fN = eN(9097),
      rN = eN(5641),
      dN = eN(7456),
      LN = eN(7463),
      BN = eN(1521);

    function jN(NN) {
      let {
        busy: nN,
        disabled: eN,
        onFiles: tN
      } = NN;
      const {
        t: ON
      } = (0, FN.D)(), {
        getRootProps: fN,
        getInputProps: rN,
        isDragActive: dN,
        open: jN
      } = (0, uN.d)({
        onDrop: tN,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eN
      });
      return (0, BN.jsxs)("div", {
        ...fN({
          className: VN()("ShaderPackDropZone", {
            ActiveDrag: dN,
            Disabled: eN
          })
        }),
        children: [(0, BN.jsx)("input", {
          ...rN({
            webkitdirectory: "true"
          })
        }), nN && (0, BN.jsx)(KN.c, {}), !nN && (0, BN.jsxs)(BN.Fragment, {
          children: [(0, BN.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, BN.jsx)(HN.d, {
              name: "up-from-bracket"
            })
          }), (0, BN.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: ON((0, LN.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, BN.jsx)(LN.b, {
            disabled: eN,
            openFolderPicker: jN,
            onFiles: tN
          })]
        })]
      })
    }

    function TN(NN) {
      const {
        t: nN
      } = (0, FN.D)(), [eN, ON] = (0, tN.useState)(!1), [VN, uN] = (0, tN.useState)(null), KN = (0, tN.useRef)(!1);
      return {
        loading: eN,
        error: VN,
        setError: uN,
        onFiles: async function(eN) {
          if (!KN.current) {
            KN.current = !0, ON(!0), uN(null);
            try {
              await NN(await (0, fN.e)(eN))
            } catch (tN) {
              tN instanceof rN.b ? uN((0, dN.g)(nN, tN.translationKey, tN.params)) : (console.error("Failed to load the shader pack", tN), uN(nN("shaderPack:unexpectedError")))
            } finally {
              KN.current = !1, ON(!1)
            }
          }
        }
      }
    }
  },
  7456: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN,
      e: () => uN,
      g: () => VN
    });
    var tN = eN(5290);
    const ON = [NN => NN.strict ? "strict" : "nonStrict", NN => NN.program];

    function VN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tN = {};
      for (const ON in eN) tN[ON] = `\0${ON}\0`;
      return NN(nN, tN).replace(/\0(\w+)\0/g, ((NN, nN) => eN[nN]))
    }

    function uN(NN) {
      return null === NN.file ? null : NN.line > 0 ? `${NN.file}:${NN.line}` : NN.file
    }

    function KN(NN) {
      const nN = new Map(NN.map((NN => [HN(NN).join("."), NN])));
      if (0 === nN.size) return [];
      const eN = fN([...nN.values()]);
      return 0 === eN[0].length ? [] : eN
    }

    function HN(NN) {
      return ON.map((nN => nN(NN)))
    }
    const FN = ON.map((NN => new Set(tN.d.map(NN)).size));

    function fN(NN) {
      const nN = ON.map((nN => new Set(NN.map(nN)))),
        eN = nN.reduce(((NN, nN) => NN * nN.size), 1),
        tN = nN.every(((NN, nN) => 1 === NN.size || NN.size === FN[nN]));
      if (eN === NN.length && tN) return [ON.filter(((NN, eN) => 1 === nN[eN].size)).map((nN => nN(NN[0])))];
      let VN = null;
      for (let uN = 0; uN < ON.length; uN++) {
        if (1 === nN[uN].size) continue;
        const eN = rN(NN, ON[uN]).flatMap(fN);
        (null === VN || eN.length < VN.length) && (VN = eN)
      }
      return VN
    }

    function rN(NN, nN) {
      const eN = new Map;
      for (const ON of NN) {
        var tN;
        const NN = nN(ON);
        eN.set(NN, [...null !== (tN = eN.get(NN)) && void 0 !== tN ? tN : [], ON])
      }
      return [...eN.values()]
    }
  },
  9085: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      ShaderPackPublishForm: () => XN
    });
    var tN = eN(77),
      ON = eN(9051),
      VN = eN(397),
      uN = eN(5292),
      KN = eN(1709),
      HN = eN(1797),
      FN = eN(2092),
      fN = eN(1373),
      rN = eN(9088),
      dN = eN(9095),
      LN = eN(1862),
      BN = eN(1441),
      jN = eN(9100),
      TN = eN(9130),
      hN = eN(9043),
      RN = eN(1521);

    function XN(NN) {
      var nN, eN, rN;
      let {
        existing: XN,
        onPublished: gN
      } = NN;
      const {
        t: iN
      } = (0, BN.D)(), {
        userContext: wN,
        isUserContextUpdating: ZN
      } = (0, fN.b)(), [bN, GN] = (0, tN.useState)(null), [sN, cN] = (0, tN.useState)(0), [oN, yN] = (0, tN.useState)(null !== (nN = null === XN || void 0 === XN ? void 0 : XN.name) && void 0 !== nN ? nN : ""), CN = (0, tN.useRef)(oN), MN = (0, tN.useRef)(""), DN = NN => {
        CN.current = NN, yN(NN)
      }, [pN, vN] = (0, tN.useState)(null !== (eN = null === XN || void 0 === XN ? void 0 : XN.description) && void 0 !== eN ? eN : ""), IN = (0, tN.useRef)(pN), SN = (0, tN.useRef)(""), kN = NN => {
        IN.current = NN, vN(NN)
      }, [UN, QN] = (0, tN.useState)(!1), {
        loading: lN,
        error: xN,
        setError: aN,
        onFiles: PN
      } = (0, dN.f)((async NN => {
        const nN = await (0, jN.loadPageShaderPackCompiler)();
        if (!nN) return void aN(iN("shaderPack:compilerUnavailable"));
        const eN = await (0, TN.i)(nN, NN.files, !1);
        if (GN({
            pack: NN,
            validation: eN,
            sourceBytes: (0, uN.w)(NN.files)
          }), !XN) {
          var tN;
          if ("" !== CN.current.trim() && CN.current !== MN.current || (MN.current = (0, ON.P)(NN.manifest.name.trim(), ON.A), DN(MN.current)), "" === IN.current.trim() || IN.current === SN.current) SN.current = (0, ON.P)((null !== (tN = NN.manifest.description) && void 0 !== tN ? tN : "").trim(), ON.v), kN(SN.current);
          cN((NN => NN + 1))
        }
      })), EN = !ZN && !wN.isLoggedIn() && !VN.c.offlineMode, mN = oN.trim(), WN = mN.length < ON.C, zN = null !== bN && !1 !== (null === (rN = bN.validation) || void 0 === rN ? void 0 : rN.ok) && !lN && !WN && !EN && !ZN;
      return (0, RN.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, RN.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: XN ? iN("shaderPackListing:uploadIntro", {
            minutes: String(ON.H / 6e4)
          }) : iN("shaderPackListing:publishIntro")
        }), (0, RN.jsx)(JN, {}), EN && (0, RN.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: iN("shaderPackListing:publishNeedsLogin")
        }), (0, RN.jsx)(dN.b, {
          busy: lN,
          disabled: lN || UN,
          onFiles: NN => {
            GN(null), PN(NN)
          }
        }), bN && (0, RN.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, RN.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: bN.pack.manifest.name
          }), (0, RN.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [iN("shaderPackListing:sizeValue", {
              kilobytes: String((0, hN.N)(bN.sourceBytes))
            }), " \xb7", " ", iN("shaderPackListing:filesValue", {
              files: String(bN.pack.files.length)
            })]
          }), (0, RN.jsx)(YN, {
            picked: bN
          })]
        }), !XN && (0, RN.jsxs)(RN.Fragment, {
          children: [(0, RN.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, RN.jsx)("span", {
              children: iN("general:name")
            }), (0, RN.jsx)(FN.d, {
              className: "ShaderPackPublishInput",
              defaultValue: oN,
              maxLength: ON.A,
              onValueChange: DN
            }, sN), bN && WN && (0, RN.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: iN("shaderPackListing:nameTooShort", {
                min: String(ON.C)
              })
            })]
          }), (0, RN.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, RN.jsx)("span", {
              children: iN("general:description")
            }), (0, RN.jsx)(FN.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: pN,
              maxLength: ON.v,
              onValueChange: kN,
              useTextarea: !0
            }, sN)]
          })]
        }), xN && (0, RN.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: xN
        }), (0, RN.jsxs)(HN.m, {
          className: "ShaderPackPublishButton",
          disabled: !zN,
          loading: UN,
          onClick: () => {
            !async function() {
              var NN;
              if (!bN) return;
              const {
                name: nN,
                description: eN
              } = null !== XN && void 0 !== XN ? XN : {
                name: mN,
                description: pN.trim()
              }, tN = {
                packId: null !== (NN = null === XN || void 0 === XN ? void 0 : XN.packId) && void 0 !== NN ? NN : null,
                name: nN,
                description: eN,
                apiVersion: bN.pack.manifest.apiVersion,
                files: (0, uN.v)(bN.pack.files),
                keepCircleShadows: !0 === bN.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(tN)).byteLength > 1024 * ON.O) aN(iN("shaderPackListing:publishTooBig", {
                kilobytes: String(ON.O)
              }));
              else {
                QN(!0), aN(null);
                try {
                  gN(await LN.d.publishShaderPack(wN, tN))
                } catch (VN) {
                  console.error("Failed to publish the shader pack", VN), aN((0, hN.u)(VN, iN, "shaderPackListing:publishFailed"))
                } finally {
                  QN(!1)
                }
              }
            }()
          },
          children: [(0, RN.jsx)(KN.d, {
            name: "upload"
          }), " ", iN(XN ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function YN(NN) {
      var nN;
      let {
        picked: eN
      } = NN;
      const {
        t: tN
      } = (0, BN.D)(), {
        validation: ON
      } = eN;
      if (null === ON) return (0, RN.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: tN("shaderPackListing:publishUnchecked")
      });
      if (!ON.ok) {
        const {
          forWarnings: NN,
          errors: nN,
          warnings: eN
        } = (0, TN.e)(ON);
        return (0, RN.jsxs)(RN.Fragment, {
          children: [(0, RN.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, RN.jsx)(KN.d, {
              name: "triangle-exclamation"
            }), " ", tN(NN ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, RN.jsx)(rN.b, {
            diagnostics: nN,
            more: ON.moreErrors,
            t: tN
          }), (0, RN.jsx)(rN.f, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: eN,
            t: tN
          })]
        })
      }
      return (0, RN.jsxs)(RN.Fragment, {
        children: [(0, RN.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, RN.jsx)(KN.d, {
            name: "circle-check"
          }), " ", tN("shaderPackListing:publishReady")]
        }), (0, RN.jsx)(rN.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: ON.offInStrict,
          t: tN
        }), (0, RN.jsx)(rN.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (nN = ON.warnings) && void 0 !== nN ? nN : [],
          t: tN
        })]
      })
    }
    const gN = "\0";

    function JN() {
      const {
        t: NN
      } = (0, BN.D)(), [nN, eN] = NN("shaderPackListing:bloxdhubHelp", {
        site: gN
      }).split(gN);
      return (0, RN.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [nN, (0, RN.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: ON.f,
          target: "_blank",
          rel: "noopener noreferrer",
          children: ON.b
        }), eN]
      })
    }
  },
  9081: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => fN
    });
    var tN = eN(1875),
      ON = eN(1797),
      VN = eN(1441),
      uN = eN(9085),
      KN = eN(9067),
      HN = eN(9043),
      FN = eN(1521);

    function fN() {
      const {
        t: NN
      } = (0, VN.D)(), nN = (0, tN.useNavigatePreserveSearch)();
      return (0, KN.c)(), (0, FN.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, FN.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, FN.jsx)(ON.d, {
            onClick: () => {
              nN(HN.S)
            },
            children: NN("shaderPackListing:backToPacks")
          })
        }), (0, FN.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: NN("shaderPackListing:publishTitle")
        }), (0, FN.jsx)(uN.ShaderPackPublishForm, {
          existing: null,
          onPublished: NN => {
            nN((0, HN._)(NN.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);