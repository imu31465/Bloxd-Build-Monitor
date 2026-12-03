export const id = 132;
export const ids = [132, 137];
export const modules = {
  6590: (UU, uU, FU) => {
    var tU = FU(6593);

    function aU() {}

    function gU() {}
    gU.resetWarningCache = aU, UU.exports = function() {
      function UU(UU, uU, FU, aU, gU, pU) {
        if (pU !== tU) {
          var nU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw nU.name = "Invariant Violation", nU
        }
      }

      function uU() {
        return UU
      }
      UU.isRequired = UU;
      var FU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: uU,
        element: UU,
        elementType: UU,
        instanceOf: uU,
        node: UU,
        objectOf: uU,
        oneOf: uU,
        oneOfType: uU,
        shape: uU,
        exact: uU,
        checkPropTypes: gU,
        resetWarningCache: aU
      };
      return FU.PropTypes = FU, FU
    }
  },
  6586: (UU, uU, FU) => {
    UU.exports = FU(6590)()
  },
  6593: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6655: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU,
      g: () => dU
    });
    var tU = FU(55),
      aU = FU(1796),
      gU = FU(1424),
      pU = FU(101),
      nU = FU(5112),
      NU = FU(1548);

    function dU() {
      return !(0, pU.isMobile)()
    }

    function AU(UU) {
      let {
        disabled: uU,
        openFolderPicker: FU,
        onFiles: pU
      } = UU;
      const {
        t: AU
      } = (0, gU.C)(), oU = (0, tU.useRef)(null);
      return (0, NU.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, NU.jsx)("input", {
          ref: oU,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(UU) {
            const uU = Array.from(UU.target.files);
            UU.target.value = "", pU(uU)
          }
        }), dU() && (0, NU.jsx)(aU.f, {
          disabled: uU,
          onClick: FU,
          children: AU("general:chooseFolder")
        }), (0, NU.jsx)(aU.f, {
          disabled: uU,
          onClick: () => {
            (0, nU.d)(oU.current)
          },
          children: AU("general:chooseZip")
        })]
      })
    }
  },
  8276: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(6653),
      aU = FU(1548);
    const gU = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function pU(UU) {
      let {
        diagnostics: uU,
        more: FU = 0,
        t: pU
      } = UU;
      return (0, aU.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [uU.map(((UU, uU) => {
          const FU = (0, tU.h)(UU),
            nU = function(UU, uU) {
              const FU = (0, tU.e)(null !== UU && void 0 !== UU ? UU : []);
              if (0 === FU.length) return null;
              return FU.map((UU => UU.map((UU => uU(gU[UU]))).join(", "))).join("; ")
            }(UU.variants, pU);
          return (0, aU.jsxs)("li", {
            children: [FU && (0, aU.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: FU
            }), UU.message, nU && (0, aU.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: pU("shaderPack:onlyIn", {
                variants: nU
              })
            })]
          }, uU)
        })), FU > 0 && (0, aU.jsx)("li", {
          children: pU("shaderPack:moreErrors", {
            count: String(FU)
          })
        })]
      })
    }
  },
  8278: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => LU,
      f: () => eU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(6583),
      nU = FU(1811),
      NU = FU(1712),
      dU = FU(1424),
      AU = FU(8281),
      oU = FU(5154),
      WU = FU(6653),
      KU = FU(6655),
      xU = FU(1548);

    function LU(UU) {
      let {
        busy: uU,
        disabled: FU,
        onFiles: tU
      } = UU;
      const {
        t: aU
      } = (0, dU.C)(), {
        getRootProps: AU,
        getInputProps: oU,
        isDragActive: WU,
        open: LU
      } = (0, pU.e)({
        onDrop: tU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: FU
      });
      return (0, xU.jsxs)("div", {
        ...AU({
          className: gU()("ShaderPackDropZone", {
            ActiveDrag: WU,
            Disabled: FU
          })
        }),
        children: [(0, xU.jsx)("input", {
          ...oU({
            webkitdirectory: "true"
          })
        }), uU && (0, xU.jsx)(nU.d, {}), !uU && (0, xU.jsxs)(xU.Fragment, {
          children: [(0, xU.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, xU.jsx)(NU.c, {
              name: "up-from-bracket"
            })
          }), (0, xU.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: aU((0, KU.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, xU.jsx)(KU.e, {
            disabled: FU,
            openFolderPicker: LU,
            onFiles: tU
          })]
        })]
      })
    }

    function eU(UU) {
      const {
        t: uU
      } = (0, dU.C)(), [FU, aU] = (0, tU.useState)(!1), [gU, pU] = (0, tU.useState)(null), nU = (0, tU.useRef)(!1);
      return {
        loading: FU,
        error: gU,
        setError: pU,
        onFiles: async function(FU) {
          if (!nU.current) {
            nU.current = !0, aU(!0), pU(null);
            try {
              await UU(await (0, AU.e)(FU))
            } catch (tU) {
              tU instanceof oU.d ? pU((0, WU.j)(uU, tU.translationKey, tU.params)) : (console.error("Failed to load the shader pack", tU), pU(uU("shaderPack:unexpectedError")))
            } finally {
              nU.current = !1, aU(!1)
            }
          }
        }
      }
    }
  },
  6653: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      h: () => pU,
      j: () => gU
    });
    var tU = FU(4600);
    const aU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];

    function gU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tU = {};
      for (const aU in FU) tU[aU] = `\0${aU}\0`;
      return UU(uU, tU).replace(/\0(\w+)\0/g, ((UU, uU) => FU[uU]))
    }

    function pU(UU) {
      return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
    }

    function nU(UU) {
      const uU = new Map(UU.map((UU => [NU(UU).join("."), UU])));
      if (0 === uU.size) return [];
      const FU = AU([...uU.values()]);
      return 0 === FU[0].length ? [] : FU
    }

    function NU(UU) {
      return aU.map((uU => uU(UU)))
    }
    const dU = aU.map((UU => new Set(tU.f.map(UU)).size));

    function AU(UU) {
      const uU = aU.map((uU => new Set(UU.map(uU)))),
        FU = uU.reduce(((UU, uU) => UU * uU.size), 1),
        tU = uU.every(((UU, uU) => 1 === UU.size || UU.size === dU[uU]));
      if (FU === UU.length && tU) return [aU.filter(((UU, FU) => 1 === uU[FU].size)).map((uU => uU(UU[0])))];
      let gU = null;
      for (let pU = 0; pU < aU.length; pU++) {
        if (1 === uU[pU].size) continue;
        const FU = oU(UU, aU[pU]).flatMap(AU);
        (null === gU || FU.length < gU.length) && (gU = FU)
      }
      return gU
    }

    function oU(UU, uU) {
      const FU = new Map;
      for (const aU of UU) {
        var tU;
        const UU = uU(aU);
        FU.set(UU, [...null !== (tU = FU.get(UU)) && void 0 !== tU ? tU : [], aU])
      }
      return [...FU.values()]
    }
  },
  8270: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      ShaderPackPublishForm: () => CU
    });
    var tU = FU(55),
      aU = FU(8242),
      gU = FU(225),
      pU = FU(4605),
      nU = FU(1712),
      NU = FU(1796),
      dU = FU(2075),
      AU = FU(1342),
      oU = FU(8276),
      WU = FU(8278),
      KU = FU(1849),
      xU = FU(1424),
      LU = FU(8287),
      eU = FU(8314),
      bU = FU(8237),
      qU = FU(1548);

    function CU(UU) {
      var uU, FU, oU;
      let {
        existing: CU,
        onPublished: iU
      } = UU;
      const {
        t: GU
      } = (0, xU.C)(), {
        userContext: PU,
        isUserContextUpdating: hU
      } = (0, AU.b)(), [EU, yU] = (0, tU.useState)(null), [cU, zU] = (0, tU.useState)(0), [JU, SU] = (0, tU.useState)(null !== (uU = null === CU || void 0 === CU ? void 0 : CU.name) && void 0 !== uU ? uU : ""), ZU = (0, tU.useRef)(JU), jU = (0, tU.useRef)(""), QU = UU => {
        ZU.current = UU, SU(UU)
      }, [rU, IU] = (0, tU.useState)(null !== (FU = null === CU || void 0 === CU ? void 0 : CU.description) && void 0 !== FU ? FU : ""), kU = (0, tU.useRef)(rU), BU = (0, tU.useRef)(""), MU = UU => {
        kU.current = UU, IU(UU)
      }, [XU, RU] = (0, tU.useState)(!1), {
        loading: fU,
        error: lU,
        setError: OU,
        onFiles: TU
      } = (0, WU.f)((async UU => {
        const uU = await (0, LU.loadPageShaderPackCompiler)();
        if (!uU) return void OU(GU("shaderPack:compilerUnavailable"));
        const FU = await (0, eU.g)(uU, UU.files, !1);
        if (yU({
            pack: UU,
            validation: FU,
            sourceBytes: (0, pU.t)(UU.files)
          }), !CU) {
          var tU;
          if ("" !== ZU.current.trim() && ZU.current !== jU.current || (jU.current = (0, aU.S)(UU.manifest.name.trim(), aU.D), QU(jU.current)), "" === kU.current.trim() || kU.current === BU.current) BU.current = (0, aU.S)((null !== (tU = UU.manifest.description) && void 0 !== tU ? tU : "").trim(), aU.v), MU(BU.current);
          zU((UU => UU + 1))
        }
      })), HU = !hU && !PU.isLoggedIn() && !gU.b.offlineMode, mU = JU.trim(), wU = mU.length < aU.E, YU = null !== EU && !1 !== (null === (oU = EU.validation) || void 0 === oU ? void 0 : oU.ok) && !fU && !wU && !HU && !hU;
      return (0, qU.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, qU.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: CU ? GU("shaderPackListing:uploadIntro", {
            minutes: String(aU.J / 6e4)
          }) : GU("shaderPackListing:publishIntro")
        }), (0, qU.jsx)(sU, {}), HU && (0, qU.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: GU("shaderPackListing:publishNeedsLogin")
        }), (0, qU.jsx)(WU.d, {
          busy: fU,
          disabled: fU || XU,
          onFiles: UU => {
            yU(null), TU(UU)
          }
        }), EU && (0, qU.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, qU.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: EU.pack.manifest.name
          }), (0, qU.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [GU("shaderPackListing:sizeValue", {
              kilobytes: String((0, bU.bb)(EU.sourceBytes))
            }), " \xb7", " ", GU("shaderPackListing:filesValue", {
              files: String(EU.pack.files.length)
            })]
          }), (0, qU.jsx)(vU, {
            picked: EU
          })]
        }), !CU && (0, qU.jsxs)(qU.Fragment, {
          children: [(0, qU.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, qU.jsx)("span", {
              children: GU("general:name")
            }), (0, qU.jsx)(dU.c, {
              className: "ShaderPackPublishInput",
              defaultValue: JU,
              maxLength: aU.D,
              onValueChange: QU
            }, cU), EU && wU && (0, qU.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: GU("shaderPackListing:nameTooShort", {
                min: String(aU.E)
              })
            })]
          }), (0, qU.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, qU.jsx)("span", {
              children: GU("general:description")
            }), (0, qU.jsx)(dU.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: rU,
              maxLength: aU.v,
              onValueChange: MU,
              useTextarea: !0
            }, cU)]
          })]
        }), lU && (0, qU.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: lU
        }), (0, qU.jsxs)(NU.r, {
          className: "ShaderPackPublishButton",
          disabled: !YU,
          loading: XU,
          onClick: () => {
            !async function() {
              var UU;
              if (!EU) return;
              const {
                name: uU,
                description: FU
              } = null !== CU && void 0 !== CU ? CU : {
                name: mU,
                description: rU.trim()
              }, tU = {
                packId: null !== (UU = null === CU || void 0 === CU ? void 0 : CU.packId) && void 0 !== UU ? UU : null,
                name: uU,
                description: FU,
                apiVersion: EU.pack.manifest.apiVersion,
                files: (0, pU.r)(EU.pack.files),
                keepCircleShadows: !0 === EU.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(tU)).byteLength > 1024 * aU.R) OU(GU("shaderPackListing:publishTooBig", {
                kilobytes: String(aU.R)
              }));
              else {
                RU(!0), OU(null);
                try {
                  iU(await KU.e.publishShaderPack(PU, tU))
                } catch (gU) {
                  console.error("Failed to publish the shader pack", gU), OU((0, bU.D)(gU, GU, "shaderPackListing:publishFailed"))
                } finally {
                  RU(!1)
                }
              }
            }()
          },
          children: [(0, qU.jsx)(nU.c, {
            name: "upload"
          }), " ", GU(CU ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function vU(UU) {
      let {
        picked: uU
      } = UU;
      const {
        t: FU
      } = (0, xU.C)(), {
        validation: tU
      } = uU;
      return null === tU ? (0, qU.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: FU("shaderPackListing:publishUnchecked")
      }) : tU.ok ? (0, qU.jsxs)(qU.Fragment, {
        children: [(0, qU.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, qU.jsx)(nU.c, {
            name: "circle-check"
          }), " ", FU("shaderPackListing:publishReady")]
        }), tU.offInStrict.length > 0 && (0, qU.jsxs)(qU.Fragment, {
          children: [(0, qU.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, qU.jsx)(nU.c, {
              name: "triangle-exclamation"
            }), " ", FU("shaderPack:offInStrict")]
          }), (0, qU.jsx)(oU.b, {
            diagnostics: tU.offInStrict,
            t: FU
          })]
        })]
      }) : (0, qU.jsxs)(qU.Fragment, {
        children: [(0, qU.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, qU.jsx)(nU.c, {
            name: "triangle-exclamation"
          }), " ", FU("shaderPackListing:publishHasErrors")]
        }), (0, qU.jsx)(oU.b, {
          diagnostics: tU.errors,
          more: tU.moreErrors,
          t: FU
        })]
      })
    }
    const iU = "\0";

    function sU() {
      const {
        t: UU
      } = (0, xU.C)(), [uU, FU] = UU("shaderPackListing:bloxdhubHelp", {
        site: iU
      }).split(iU);
      return (0, qU.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [uU, (0, qU.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: aU.k,
          target: "_blank",
          rel: "noopener noreferrer",
          children: aU.e
        }), FU]
      })
    }
  },
  8268: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => AU
    });
    var tU = FU(1862),
      aU = FU(1796),
      gU = FU(1424),
      pU = FU(8270),
      nU = FU(8253),
      NU = FU(8237),
      dU = FU(1548);

    function AU() {
      const {
        t: UU
      } = (0, gU.C)(), uU = (0, tU.useNavigatePreserveSearch)();
      return (0, nU.d)(), (0, dU.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, dU.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, dU.jsx)(aU.c, {
            onClick: () => {
              uU(NU.eb)
            },
            children: UU("shaderPackListing:backToPacks")
          })
        }), (0, dU.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: UU("shaderPackListing:publishTitle")
        }), (0, dU.jsx)(pU.ShaderPackPublishForm, {
          existing: null,
          onPublished: UU => {
            uU((0, NU.jb)(UU.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);