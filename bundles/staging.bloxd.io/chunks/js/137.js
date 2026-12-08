export const id = 137;
export const ids = [137, 142];
export const modules = {
  7052: (PP, JP, RP) => {
    var AP = RP(7059);

    function fP() {}

    function sP() {}
    sP.resetWarningCache = fP, PP.exports = function() {
      function PP(PP, JP, RP, fP, sP, SP) {
        if (SP !== AP) {
          var GP = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw GP.name = "Invariant Violation", GP
        }
      }

      function JP() {
        return PP
      }
      PP.isRequired = PP;
      var RP = {
        array: PP,
        bigint: PP,
        bool: PP,
        func: PP,
        number: PP,
        object: PP,
        string: PP,
        symbol: PP,
        any: PP,
        arrayOf: JP,
        element: PP,
        elementType: PP,
        instanceOf: JP,
        node: PP,
        objectOf: JP,
        oneOf: JP,
        oneOfType: JP,
        shape: JP,
        exact: JP,
        checkPropTypes: sP,
        resetWarningCache: fP
      };
      return RP.PropTypes = RP, RP
    }
  },
  7046: (PP, JP, RP) => {
    PP.exports = RP(7052)()
  },
  7059: PP => {
    PP.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7119: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      g: () => wP
    });
    var AP = RP(71),
      fP = RP(1784),
      sP = RP(1442),
      SP = RP(115),
      GP = RP(5286),
      lP = RP(1536);

    function wP() {
      return !(0, SP.isMobile)()
    }

    function IP(PP) {
      let {
        disabled: JP,
        openFolderPicker: RP,
        onFiles: SP
      } = PP;
      const {
        t: IP
      } = (0, sP.A)(), gP = (0, AP.useRef)(null);
      return (0, lP.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, lP.jsx)("input", {
          ref: gP,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(PP) {
            const JP = Array.from(PP.target.files);
            PP.target.value = "", SP(JP)
          }
        }), wP() && (0, lP.jsx)(fP.c, {
          disabled: JP,
          onClick: RP,
          children: IP("general:chooseFolder")
        }), (0, lP.jsx)(fP.c, {
          disabled: JP,
          onClick: () => {
            (0, GP.f)(gP.current)
          },
          children: IP("general:chooseZip")
        })]
      })
    }
  },
  8696: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      e: () => lP
    });
    var AP = RP(1706),
      fP = RP(7114),
      sP = RP(1536);
    const SP = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function GP(PP) {
      let {
        diagnostics: JP,
        more: RP = 0,
        t: AP
      } = PP;
      return (0, sP.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [JP.map(((PP, JP) => {
          const RP = (0, fP.g)(PP),
            GP = function(PP, JP) {
              const RP = (0, fP.c)(null !== PP && void 0 !== PP ? PP : []);
              if (0 === RP.length) return null;
              return RP.map((PP => PP.map((PP => JP(SP[PP]))).join(", "))).join("; ")
            }(PP.variants, AP);
          return (0, sP.jsxs)("li", {
            children: [RP && (0, sP.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: RP
            }), PP.message, GP && (0, sP.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: AP("shaderPack:onlyIn", {
                variants: GP
              })
            })]
          }, JP)
        })), RP > 0 && (0, sP.jsx)("li", {
          children: AP("shaderPack:moreErrors", {
            count: String(RP)
          })
        })]
      })
    }

    function lP(PP) {
      let {
        className: JP,
        label: RP,
        diagnostics: fP,
        t: SP
      } = PP;
      return 0 === fP.length ? null : (0, sP.jsxs)(sP.Fragment, {
        children: [(0, sP.jsxs)("div", {
          className: JP,
          children: [(0, sP.jsx)(AP.b, {
            name: "triangle-exclamation"
          }), " ", SP(RP)]
        }), (0, sP.jsx)(GP, {
          diagnostics: fP,
          t: SP
        })]
      })
    }
  },
  8700: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => zP,
      d: () => pP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(7038),
      GP = RP(1797),
      lP = RP(1706),
      wP = RP(1442),
      IP = RP(8709),
      gP = RP(5329),
      jP = RP(7114),
      vP = RP(7119),
      yP = RP(1536);

    function zP(PP) {
      let {
        busy: JP,
        disabled: RP,
        onFiles: AP
      } = PP;
      const {
        t: fP
      } = (0, wP.A)(), {
        getRootProps: IP,
        getInputProps: gP,
        isDragActive: jP,
        open: zP
      } = (0, SP.b)({
        onDrop: AP,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: RP
      });
      return (0, yP.jsxs)("div", {
        ...IP({
          className: sP()("ShaderPackDropZone", {
            ActiveDrag: jP,
            Disabled: RP
          })
        }),
        children: [(0, yP.jsx)("input", {
          ...gP({
            webkitdirectory: "true"
          })
        }), JP && (0, yP.jsx)(GP.b, {}), !JP && (0, yP.jsxs)(yP.Fragment, {
          children: [(0, yP.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, yP.jsx)(lP.b, {
              name: "up-from-bracket"
            })
          }), (0, yP.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: fP((0, vP.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, yP.jsx)(vP.c, {
            disabled: RP,
            openFolderPicker: zP,
            onFiles: AP
          })]
        })]
      })
    }

    function pP(PP) {
      const {
        t: JP
      } = (0, wP.A)(), [RP, fP] = (0, AP.useState)(!1), [sP, SP] = (0, AP.useState)(null), GP = (0, AP.useRef)(!1);
      return {
        loading: RP,
        error: sP,
        setError: SP,
        onFiles: async function(RP) {
          if (!GP.current) {
            GP.current = !0, fP(!0), SP(null);
            try {
              await PP(await (0, IP.e)(RP))
            } catch (AP) {
              AP instanceof gP.e ? SP((0, jP.j)(JP, AP.translationKey, AP.params)) : (console.error("Failed to load the shader pack", AP), SP(JP("shaderPack:unexpectedError")))
            } finally {
              GP.current = !1, fP(!1)
            }
          }
        }
      }
    }
  },
  7114: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => SP,
      j: () => sP
    });
    var AP = RP(5002);
    const fP = [PP => PP.strict ? "strict" : "nonStrict", PP => PP.program];

    function sP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const AP = {};
      for (const fP in RP) AP[fP] = `\0${fP}\0`;
      return PP(JP, AP).replace(/\0(\w+)\0/g, ((PP, JP) => RP[JP]))
    }

    function SP(PP) {
      return null === PP.file ? null : PP.line > 0 ? `${PP.file}:${PP.line}` : PP.file
    }

    function GP(PP) {
      const JP = new Map(PP.map((PP => [lP(PP).join("."), PP])));
      if (0 === JP.size) return [];
      const RP = IP([...JP.values()]);
      return 0 === RP[0].length ? [] : RP
    }

    function lP(PP) {
      return fP.map((JP => JP(PP)))
    }
    const wP = fP.map((PP => new Set(AP.d.map(PP)).size));

    function IP(PP) {
      const JP = fP.map((JP => new Set(PP.map(JP)))),
        RP = JP.reduce(((PP, JP) => PP * JP.size), 1),
        AP = JP.every(((PP, JP) => 1 === PP.size || PP.size === wP[JP]));
      if (RP === PP.length && AP) return [fP.filter(((PP, RP) => 1 === JP[RP].size)).map((JP => JP(PP[0])))];
      let sP = null;
      for (let SP = 0; SP < fP.length; SP++) {
        if (1 === JP[SP].size) continue;
        const RP = gP(PP, fP[SP]).flatMap(IP);
        (null === sP || RP.length < sP.length) && (sP = RP)
      }
      return sP
    }

    function gP(PP, JP) {
      const RP = new Map;
      for (const fP of PP) {
        var AP;
        const PP = JP(fP);
        RP.set(PP, [...null !== (AP = RP.get(PP)) && void 0 !== AP ? AP : [], fP])
      }
      return [...RP.values()]
    }
  },
  8687: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      ShaderPackPublishForm: () => HP
    });
    var AP = RP(71),
      fP = RP(8653),
      sP = RP(411),
      SP = RP(5006),
      GP = RP(1706),
      lP = RP(1784),
      wP = RP(2078),
      IP = RP(1357),
      gP = RP(8696),
      jP = RP(8700),
      vP = RP(1843),
      yP = RP(1442),
      zP = RP(8718),
      pP = RP(8746),
      xP = RP(8646),
      LP = RP(1536);

    function HP(PP) {
      var JP, RP, gP;
      let {
        existing: HP,
        onPublished: nP
      } = PP;
      const {
        t: TP
      } = (0, yP.A)(), {
        userContext: hP,
        isUserContextUpdating: aP
      } = (0, IP.e)(), [YP, iP] = (0, AP.useState)(null), [WP, mP] = (0, AP.useState)(0), [OP, rP] = (0, AP.useState)(null !== (JP = null === HP || void 0 === HP ? void 0 : HP.name) && void 0 !== JP ? JP : ""), XP = (0, AP.useRef)(OP), oP = (0, AP.useRef)(""), NP = PP => {
        XP.current = PP, rP(PP)
      }, [cP, FP] = (0, AP.useState)(null !== (RP = null === HP || void 0 === HP ? void 0 : HP.description) && void 0 !== RP ? RP : ""), kP = (0, AP.useRef)(cP), qP = (0, AP.useRef)(""), eP = PP => {
        kP.current = PP, FP(PP)
      }, [dP, KP] = (0, AP.useState)(!1), {
        loading: BP,
        error: QP,
        setError: CP,
        onFiles: MP
      } = (0, jP.d)((async PP => {
        const JP = await (0, zP.loadPageShaderPackCompiler)();
        if (!JP) return void CP(TP("shaderPack:compilerUnavailable"));
        const RP = await (0, pP.f)(JP, PP.files, !1);
        if (iP({
            pack: PP,
            validation: RP,
            sourceBytes: (0, SP.A)(PP.files)
          }), !HP) {
          var AP;
          if ("" !== XP.current.trim() && XP.current !== oP.current || (oP.current = (0, fP._)(PP.manifest.name.trim(), fP.E), NP(oP.current)), "" === kP.current.trim() || kP.current === qP.current) qP.current = (0, fP._)((null !== (AP = PP.manifest.description) && void 0 !== AP ? AP : "").trim(), fP.t), eP(qP.current);
          mP((PP => PP + 1))
        }
      })), UP = !aP && !hP.isLoggedIn() && !sP.b.offlineMode, tP = OP.trim(), bP = tP.length < fP.H, VP = null !== YP && !1 !== (null === (gP = YP.validation) || void 0 === gP ? void 0 : gP.ok) && !BP && !bP && !UP && !aP;
      return (0, LP.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, LP.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: HP ? TP("shaderPackListing:uploadIntro", {
            minutes: String(fP.N / 6e4)
          }) : TP("shaderPackListing:publishIntro")
        }), (0, LP.jsx)(DP, {}), UP && (0, LP.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: TP("shaderPackListing:publishNeedsLogin")
        }), (0, LP.jsx)(jP.c, {
          busy: BP,
          disabled: BP || dP,
          onFiles: PP => {
            iP(null), MP(PP)
          }
        }), YP && (0, LP.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, LP.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: YP.pack.manifest.name
          }), (0, LP.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [TP("shaderPackListing:sizeValue", {
              kilobytes: String((0, xP.N)(YP.sourceBytes))
            }), " \xb7", " ", TP("shaderPackListing:filesValue", {
              files: String(YP.pack.files.length)
            })]
          }), (0, LP.jsx)(ZP, {
            picked: YP
          })]
        }), !HP && (0, LP.jsxs)(LP.Fragment, {
          children: [(0, LP.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, LP.jsx)("span", {
              children: TP("general:name")
            }), (0, LP.jsx)(wP.b, {
              className: "ShaderPackPublishInput",
              defaultValue: OP,
              maxLength: fP.E,
              onValueChange: NP
            }, WP), YP && bP && (0, LP.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: TP("shaderPackListing:nameTooShort", {
                min: String(fP.H)
              })
            })]
          }), (0, LP.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, LP.jsx)("span", {
              children: TP("general:description")
            }), (0, LP.jsx)(wP.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: cP,
              maxLength: fP.t,
              onValueChange: eP,
              useTextarea: !0
            }, WP)]
          })]
        }), QP && (0, LP.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: QP
        }), (0, LP.jsxs)(lP.j, {
          className: "ShaderPackPublishButton",
          disabled: !VP,
          loading: dP,
          onClick: () => {
            !async function() {
              var PP;
              if (!YP) return;
              const {
                name: JP,
                description: RP
              } = null !== HP && void 0 !== HP ? HP : {
                name: tP,
                description: cP.trim()
              }, AP = {
                packId: null !== (PP = null === HP || void 0 === HP ? void 0 : HP.packId) && void 0 !== PP ? PP : null,
                name: JP,
                description: RP,
                apiVersion: YP.pack.manifest.apiVersion,
                files: (0, SP.y)(YP.pack.files),
                keepCircleShadows: !0 === YP.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(AP)).byteLength > 1024 * fP.Y) CP(TP("shaderPackListing:publishTooBig", {
                kilobytes: String(fP.Y)
              }));
              else {
                KP(!0), CP(null);
                try {
                  nP(await vP.e.publishShaderPack(hP, AP))
                } catch (sP) {
                  console.error("Failed to publish the shader pack", sP), CP((0, xP.s)(sP, TP, "shaderPackListing:publishFailed"))
                } finally {
                  KP(!1)
                }
              }
            }()
          },
          children: [(0, LP.jsx)(GP.b, {
            name: "upload"
          }), " ", TP(HP ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function ZP(PP) {
      var JP;
      let {
        picked: RP
      } = PP;
      const {
        t: AP
      } = (0, yP.A)(), {
        validation: fP
      } = RP;
      if (null === fP) return (0, LP.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: AP("shaderPackListing:publishUnchecked")
      });
      if (!fP.ok) {
        const {
          forWarnings: PP,
          errors: JP,
          warnings: RP
        } = (0, pP.c)(fP);
        return (0, LP.jsxs)(LP.Fragment, {
          children: [(0, LP.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, LP.jsx)(GP.b, {
              name: "triangle-exclamation"
            }), " ", AP(PP ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, LP.jsx)(gP.b, {
            diagnostics: JP,
            more: fP.moreErrors,
            t: AP
          }), (0, LP.jsx)(gP.e, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: RP,
            t: AP
          })]
        })
      }
      return (0, LP.jsxs)(LP.Fragment, {
        children: [(0, LP.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, LP.jsx)(GP.b, {
            name: "circle-check"
          }), " ", AP("shaderPackListing:publishReady")]
        }), (0, LP.jsx)(gP.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: fP.offInStrict,
          t: AP
        }), (0, LP.jsx)(gP.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (JP = fP.warnings) && void 0 !== JP ? JP : [],
          t: AP
        })]
      })
    }
    const nP = "\0";

    function DP() {
      const {
        t: PP
      } = (0, yP.A)(), [JP, RP] = PP("shaderPackListing:bloxdhubHelp", {
        site: nP
      }).split(nP);
      return (0, LP.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [JP, (0, LP.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: fP.f,
          target: "_blank",
          rel: "noopener noreferrer",
          children: fP.b
        }), RP]
      })
    }
  },
  8684: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => IP
    });
    var AP = RP(1857),
      fP = RP(1784),
      sP = RP(1442),
      SP = RP(8687),
      GP = RP(8664),
      lP = RP(8646),
      wP = RP(1536);

    function IP() {
      const {
        t: PP
      } = (0, sP.A)(), JP = (0, AP.useNavigatePreserveSearch)();
      return (0, GP.c)(), (0, wP.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, wP.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, wP.jsx)(fP.b, {
            onClick: () => {
              JP(lP.V)
            },
            children: PP("shaderPackListing:backToPacks")
          })
        }), (0, wP.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: PP("shaderPackListing:publishTitle")
        }), (0, wP.jsx)(SP.ShaderPackPublishForm, {
          existing: null,
          onPublished: PP => {
            JP((0, lP.X)(PP.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);