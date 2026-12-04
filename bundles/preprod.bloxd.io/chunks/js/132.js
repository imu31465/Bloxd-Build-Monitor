export const id = 132;
export const ids = [132, 137];
export const modules = {
  6683: (FF, cF, IF) => {
    var KF = IF(6690);

    function sF() {}

    function AF() {}
    AF.resetWarningCache = sF, FF.exports = function() {
      function FF(FF, cF, IF, sF, AF, uF) {
        if (uF !== KF) {
          var iF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw iF.name = "Invariant Violation", iF
        }
      }

      function cF() {
        return FF
      }
      FF.isRequired = FF;
      var IF = {
        array: FF,
        bigint: FF,
        bool: FF,
        func: FF,
        number: FF,
        object: FF,
        string: FF,
        symbol: FF,
        any: FF,
        arrayOf: cF,
        element: FF,
        elementType: FF,
        instanceOf: cF,
        node: FF,
        objectOf: cF,
        oneOf: cF,
        oneOfType: cF,
        shape: cF,
        exact: cF,
        checkPropTypes: AF,
        resetWarningCache: sF
      };
      return IF.PropTypes = IF, IF
    }
  },
  6678: (FF, cF, IF) => {
    FF.exports = IF(6683)()
  },
  6690: FF => {
    FF.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6758: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => rF,
      d: () => oF
    });
    var KF = IF(83),
      sF = IF(1714),
      AF = IF(1393),
      uF = IF(120),
      iF = IF(4950),
      bF = IF(1490);

    function oF() {
      return !(0, uF.isMobile)()
    }

    function rF(FF) {
      let {
        disabled: cF,
        openFolderPicker: IF,
        onFiles: uF
      } = FF;
      const {
        t: rF
      } = (0, AF.F)(), GF = (0, KF.useRef)(null);
      return (0, bF.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, bF.jsx)("input", {
          ref: GF,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(FF) {
            const cF = Array.from(FF.target.files);
            FF.target.value = "", uF(cF)
          }
        }), oF() && (0, bF.jsx)(sF.e, {
          disabled: cF,
          onClick: IF,
          children: rF("general:chooseFolder")
        }), (0, bF.jsx)(sF.e, {
          disabled: cF,
          onClick: () => {
            (0, iF.e)(GF.current)
          },
          children: rF("general:chooseZip")
        })]
      })
    }
  },
  8404: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF
    });
    var KF = IF(1625),
      sF = IF(6751),
      AF = IF(1490);
    const uF = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function iF(FF) {
      let {
        diagnostics: cF,
        more: IF = 0,
        t: KF
      } = FF;
      return (0, AF.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [cF.map(((FF, cF) => {
          const IF = (0, sF.f)(FF),
            iF = function(FF, cF) {
              const IF = (0, sF.d)(null !== FF && void 0 !== FF ? FF : []);
              if (0 === IF.length) return null;
              return IF.map((FF => FF.map((FF => cF(uF[FF]))).join(", "))).join("; ")
            }(FF.variants, KF);
          return (0, AF.jsxs)("li", {
            children: [IF && (0, AF.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: IF
            }), FF.message, iF && (0, AF.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: KF("shaderPack:onlyIn", {
                variants: iF
              })
            })]
          }, cF)
        })), IF > 0 && (0, AF.jsx)("li", {
          children: KF("shaderPack:moreErrors", {
            count: String(IF)
          })
        })]
      })
    }

    function bF(FF) {
      let {
        className: cF,
        label: IF,
        diagnostics: sF,
        t: uF
      } = FF;
      return 0 === sF.length ? null : (0, AF.jsxs)(AF.Fragment, {
        children: [(0, AF.jsxs)("div", {
          className: cF,
          children: [(0, AF.jsx)(KF.b, {
            name: "triangle-exclamation"
          }), " ", uF(IF)]
        }), (0, AF.jsx)(iF, {
          diagnostics: sF,
          t: uF
        })]
      })
    }
  },
  8410: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => zF,
      f: () => BF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(6672),
      iF = IF(1722),
      bF = IF(1625),
      oF = IF(1393),
      rF = IF(8413),
      GF = IF(4980),
      kF = IF(6751),
      QF = IF(6758),
      YF = IF(1490);

    function zF(FF) {
      let {
        busy: cF,
        disabled: IF,
        onFiles: KF
      } = FF;
      const {
        t: sF
      } = (0, oF.F)(), {
        getRootProps: rF,
        getInputProps: GF,
        isDragActive: kF,
        open: zF
      } = (0, uF.b)({
        onDrop: KF,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: IF
      });
      return (0, YF.jsxs)("div", {
        ...rF({
          className: AF()("ShaderPackDropZone", {
            ActiveDrag: kF,
            Disabled: IF
          })
        }),
        children: [(0, YF.jsx)("input", {
          ...GF({
            webkitdirectory: "true"
          })
        }), cF && (0, YF.jsx)(iF.b, {}), !cF && (0, YF.jsxs)(YF.Fragment, {
          children: [(0, YF.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, YF.jsx)(bF.b, {
              name: "up-from-bracket"
            })
          }), (0, YF.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: sF((0, QF.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, YF.jsx)(QF.b, {
            disabled: IF,
            openFolderPicker: zF,
            onFiles: KF
          })]
        })]
      })
    }

    function BF(FF) {
      const {
        t: cF
      } = (0, oF.F)(), [IF, sF] = (0, KF.useState)(!1), [AF, uF] = (0, KF.useState)(null), iF = (0, KF.useRef)(!1);
      return {
        loading: IF,
        error: AF,
        setError: uF,
        onFiles: async function(IF) {
          if (!iF.current) {
            iF.current = !0, sF(!0), uF(null);
            try {
              await FF(await (0, rF.c)(IF))
            } catch (KF) {
              KF instanceof GF.e ? uF((0, kF.j)(cF, KF.translationKey, KF.params)) : (console.error("Failed to load the shader pack", KF), uF(cF("shaderPack:unexpectedError")))
            } finally {
              iF.current = !1, sF(!1)
            }
          }
        }
      }
    }
  },
  6751: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      f: () => uF,
      j: () => AF
    });
    var KF = IF(4443);
    const sF = [FF => FF.strict ? "strict" : "nonStrict", FF => FF.program];

    function AF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const KF = {};
      for (const sF in IF) KF[sF] = `\0${sF}\0`;
      return FF(cF, KF).replace(/\0(\w+)\0/g, ((FF, cF) => IF[cF]))
    }

    function uF(FF) {
      return null === FF.file ? null : FF.line > 0 ? `${FF.file}:${FF.line}` : FF.file
    }

    function iF(FF) {
      const cF = new Map(FF.map((FF => [bF(FF).join("."), FF])));
      if (0 === cF.size) return [];
      const IF = rF([...cF.values()]);
      return 0 === IF[0].length ? [] : IF
    }

    function bF(FF) {
      return sF.map((cF => cF(FF)))
    }
    const oF = sF.map((FF => new Set(KF.h.map(FF)).size));

    function rF(FF) {
      const cF = sF.map((cF => new Set(FF.map(cF)))),
        IF = cF.reduce(((FF, cF) => FF * cF.size), 1),
        KF = cF.every(((FF, cF) => 1 === FF.size || FF.size === oF[cF]));
      if (IF === FF.length && KF) return [sF.filter(((FF, IF) => 1 === cF[IF].size)).map((cF => cF(FF[0])))];
      let AF = null;
      for (let uF = 0; uF < sF.length; uF++) {
        if (1 === cF[uF].size) continue;
        const IF = GF(FF, sF[uF]).flatMap(rF);
        (null === AF || IF.length < AF.length) && (AF = IF)
      }
      return AF
    }

    function GF(FF, cF) {
      const IF = new Map;
      for (const sF of FF) {
        var KF;
        const FF = cF(sF);
        IF.set(FF, [...null !== (KF = IF.get(FF)) && void 0 !== KF ? KF : [], sF])
      }
      return [...IF.values()]
    }
  },
  8402: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      ShaderPackPublishForm: () => VF
    });
    var KF = IF(83),
      sF = IF(8377),
      AF = IF(396),
      uF = IF(4446),
      iF = IF(1625),
      bF = IF(1714),
      oF = IF(1955),
      rF = IF(1316),
      GF = IF(8404),
      kF = IF(8410),
      QF = IF(1756),
      YF = IF(1393),
      zF = IF(8422),
      BF = IF(8449),
      JF = IF(8373),
      SF = IF(1490);

    function VF(FF) {
      var cF, IF, GF;
      let {
        existing: VF,
        onPublished: RF
      } = FF;
      const {
        t: fF
      } = (0, YF.F)(), {
        userContext: MF,
        isUserContextUpdating: eF
      } = (0, rF.e)(), [DF, LF] = (0, KF.useState)(null), [CF, xF] = (0, KF.useState)(0), [aF, qF] = (0, KF.useState)(null !== (cF = null === VF || void 0 === VF ? void 0 : VF.name) && void 0 !== cF ? cF : ""), PF = (0, KF.useRef)(aF), TF = (0, KF.useRef)(""), dF = FF => {
        PF.current = FF, qF(FF)
      }, [XF, yF] = (0, KF.useState)(null !== (IF = null === VF || void 0 === VF ? void 0 : VF.description) && void 0 !== IF ? IF : ""), lF = (0, KF.useRef)(XF), HF = (0, KF.useRef)(""), OF = FF => {
        lF.current = FF, yF(FF)
      }, [UF, hF] = (0, KF.useState)(!1), {
        loading: mF,
        error: nF,
        setError: ZF,
        onFiles: jF
      } = (0, kF.f)((async FF => {
        const cF = await (0, zF.loadPageShaderPackCompiler)();
        if (!cF) return void ZF(fF("shaderPack:compilerUnavailable"));
        const IF = await (0, BF.i)(cF, FF.files, !1);
        if (LF({
            pack: FF,
            validation: IF,
            sourceBytes: (0, uF.w)(FF.files)
          }), !VF) {
          var KF;
          if ("" !== PF.current.trim() && PF.current !== TF.current || (TF.current = (0, sF.Z)(FF.manifest.name.trim(), sF.F), dF(TF.current)), "" === lF.current.trim() || lF.current === HF.current) HF.current = (0, sF.Z)((null !== (KF = FF.manifest.description) && void 0 !== KF ? KF : "").trim(), sF.t), OF(HF.current);
          xF((FF => FF + 1))
        }
      })), NF = !eF && !MF.isLoggedIn() && !AF.d.offlineMode, wF = aF.trim(), EF = wF.length < sF.I, gF = null !== DF && !1 !== (null === (GF = DF.validation) || void 0 === GF ? void 0 : GF.ok) && !mF && !EF && !NF && !eF;
      return (0, SF.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, SF.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: VF ? fF("shaderPackListing:uploadIntro", {
            minutes: String(sF.P / 6e4)
          }) : fF("shaderPackListing:publishIntro")
        }), (0, SF.jsx)(pF, {}), NF && (0, SF.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: fF("shaderPackListing:publishNeedsLogin")
        }), (0, SF.jsx)(kF.c, {
          busy: mF,
          disabled: mF || UF,
          onFiles: FF => {
            LF(null), jF(FF)
          }
        }), DF && (0, SF.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, SF.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: DF.pack.manifest.name
          }), (0, SF.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [fF("shaderPackListing:sizeValue", {
              kilobytes: String((0, JF.K)(DF.sourceBytes))
            }), " \xb7", " ", fF("shaderPackListing:filesValue", {
              files: String(DF.pack.files.length)
            })]
          }), (0, SF.jsx)(tF, {
            picked: DF
          })]
        }), !VF && (0, SF.jsxs)(SF.Fragment, {
          children: [(0, SF.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, SF.jsx)("span", {
              children: fF("general:name")
            }), (0, SF.jsx)(oF.b, {
              className: "ShaderPackPublishInput",
              defaultValue: aF,
              maxLength: sF.F,
              onValueChange: dF
            }, CF), DF && EF && (0, SF.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: fF("shaderPackListing:nameTooShort", {
                min: String(sF.I)
              })
            })]
          }), (0, SF.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, SF.jsx)("span", {
              children: fF("general:description")
            }), (0, SF.jsx)(oF.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: XF,
              maxLength: sF.t,
              onValueChange: OF,
              useTextarea: !0
            }, CF)]
          })]
        }), nF && (0, SF.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: nF
        }), (0, SF.jsxs)(bF.m, {
          className: "ShaderPackPublishButton",
          disabled: !gF,
          loading: UF,
          onClick: () => {
            !async function() {
              var FF;
              if (!DF) return;
              const {
                name: cF,
                description: IF
              } = null !== VF && void 0 !== VF ? VF : {
                name: wF,
                description: XF.trim()
              }, KF = {
                packId: null !== (FF = null === VF || void 0 === VF ? void 0 : VF.packId) && void 0 !== FF ? FF : null,
                name: cF,
                description: IF,
                apiVersion: DF.pack.manifest.apiVersion,
                files: (0, uF.u)(DF.pack.files),
                keepCircleShadows: !0 === DF.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(KF)).byteLength > 1024 * sF.V) ZF(fF("shaderPackListing:publishTooBig", {
                kilobytes: String(sF.V)
              }));
              else {
                hF(!0), ZF(null);
                try {
                  RF(await QF.d.publishShaderPack(MF, KF))
                } catch (AF) {
                  console.error("Failed to publish the shader pack", AF), ZF((0, JF.v)(AF, fF, "shaderPackListing:publishFailed"))
                } finally {
                  hF(!1)
                }
              }
            }()
          },
          children: [(0, SF.jsx)(iF.b, {
            name: "upload"
          }), " ", fF(VF ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function tF(FF) {
      var cF;
      let {
        picked: IF
      } = FF;
      const {
        t: KF
      } = (0, YF.F)(), {
        validation: sF
      } = IF;
      if (null === sF) return (0, SF.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: KF("shaderPackListing:publishUnchecked")
      });
      if (!sF.ok) {
        const {
          forWarnings: FF,
          errors: cF,
          warnings: IF
        } = (0, BF.d)(sF);
        return (0, SF.jsxs)(SF.Fragment, {
          children: [(0, SF.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, SF.jsx)(iF.b, {
              name: "triangle-exclamation"
            }), " ", KF(FF ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, SF.jsx)(GF.e, {
            diagnostics: cF,
            more: sF.moreErrors,
            t: KF
          }), (0, SF.jsx)(GF.h, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: IF,
            t: KF
          })]
        })
      }
      return (0, SF.jsxs)(SF.Fragment, {
        children: [(0, SF.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, SF.jsx)(iF.b, {
            name: "circle-check"
          }), " ", KF("shaderPackListing:publishReady")]
        }), (0, SF.jsx)(GF.h, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: sF.offInStrict,
          t: KF
        }), (0, SF.jsx)(GF.h, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (cF = sF.warnings) && void 0 !== cF ? cF : [],
          t: KF
        })]
      })
    }
    const RF = "\0";

    function pF() {
      const {
        t: FF
      } = (0, YF.F)(), [cF, IF] = FF("shaderPackListing:bloxdhubHelp", {
        site: RF
      }).split(RF);
      return (0, SF.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [cF, (0, SF.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: sF.j,
          target: "_blank",
          rel: "noopener noreferrer",
          children: sF.d
        }), IF]
      })
    }
  },
  8398: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => rF
    });
    var KF = IF(1775),
      sF = IF(1714),
      AF = IF(1393),
      uF = IF(8402),
      iF = IF(8384),
      bF = IF(8373),
      oF = IF(1490);

    function rF() {
      const {
        t: FF
      } = (0, AF.F)(), cF = (0, KF.useNavigatePreserveSearch)();
      return (0, iF.e)(), (0, oF.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, oF.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, oF.jsx)(sF.d, {
            onClick: () => {
              cF(bF.P)
            },
            children: FF("shaderPackListing:backToPacks")
          })
        }), (0, oF.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: FF("shaderPackListing:publishTitle")
        }), (0, oF.jsx)(uF.ShaderPackPublishForm, {
          existing: null,
          onPublished: FF => {
            cF((0, bF.S)(FF.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);