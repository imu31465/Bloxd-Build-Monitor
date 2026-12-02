export const id = 130;
export const ids = [130, 135];
export const modules = {
  6454: (UU, oU, yU) => {
    var qU = yU(6458);

    function RU() {}

    function DU() {}
    DU.resetWarningCache = RU, UU.exports = function() {
      function UU(UU, oU, yU, RU, DU, VU) {
        if (VU !== qU) {
          var kU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw kU.name = "Invariant Violation", kU
        }
      }

      function oU() {
        return UU
      }
      UU.isRequired = UU;
      var yU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: oU,
        element: UU,
        elementType: UU,
        instanceOf: oU,
        node: UU,
        objectOf: oU,
        oneOf: oU,
        oneOfType: oU,
        shape: oU,
        exact: oU,
        checkPropTypes: DU,
        resetWarningCache: RU
      };
      return yU.PropTypes = yU, yU
    }
  },
  6446: (UU, oU, yU) => {
    UU.exports = yU(6454)()
  },
  6458: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6527: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => nU,
      e: () => ZU
    });
    var qU = yU(68),
      RU = yU(1799),
      DU = yU(1440),
      VU = yU(99),
      kU = yU(4972),
      MU = yU(1548);

    function ZU() {
      return !(0, VU.isMobile)()
    }

    function nU(UU) {
      let {
        disabled: oU,
        openFolderPicker: yU,
        onFiles: VU
      } = UU;
      const {
        t: nU
      } = (0, DU.J)(), TU = (0, qU.useRef)(null);
      return (0, MU.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, MU.jsx)("input", {
          ref: TU,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(UU) {
            const oU = Array.from(UU.target.files);
            UU.target.value = "", VU(oU)
          }
        }), ZU() && (0, MU.jsx)(RU.e, {
          disabled: oU,
          onClick: yU,
          children: nU("general:chooseFolder")
        }), (0, MU.jsx)(RU.e, {
          disabled: oU,
          onClick: () => {
            (0, kU.f)(TU.current)
          },
          children: nU("general:chooseZip")
        })]
      })
    }
  },
  6519: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU,
      g: () => VU,
      j: () => DU
    });
    var qU = yU(4459);
    const RU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];

    function DU(UU, oU) {
      let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const qU = {};
      for (const RU in yU) qU[RU] = `\0${RU}\0`;
      return UU(oU, qU).replace(/\0(\w+)\0/g, ((UU, oU) => yU[oU]))
    }

    function VU(UU) {
      return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
    }

    function kU(UU) {
      const oU = new Map(UU.map((UU => [MU(UU).join("."), UU])));
      if (0 === oU.size) return [];
      const yU = nU([...oU.values()]);
      return 0 === yU[0].length ? [] : yU
    }

    function MU(UU) {
      return RU.map((oU => oU(UU)))
    }
    const ZU = RU.map((UU => new Set(qU.g.map(UU)).size));

    function nU(UU) {
      const oU = RU.map((oU => new Set(UU.map(oU)))),
        yU = oU.reduce(((UU, oU) => UU * oU.size), 1),
        qU = oU.every(((UU, oU) => 1 === UU.size || UU.size === ZU[oU]));
      if (yU === UU.length && qU) return [RU.filter(((UU, yU) => 1 === oU[yU].size)).map((oU => oU(UU[0])))];
      let DU = null;
      for (let VU = 0; VU < RU.length; VU++) {
        if (1 === oU[VU].size) continue;
        const yU = TU(UU, RU[VU]).flatMap(nU);
        (null === DU || yU.length < DU.length) && (DU = yU)
      }
      return DU
    }

    function TU(UU, oU) {
      const yU = new Map;
      for (const RU of UU) {
        var qU;
        const UU = oU(RU);
        yU.set(UU, [...null !== (qU = yU.get(UU)) && void 0 !== qU ? qU : [], RU])
      }
      return [...yU.values()]
    }
  },
  8089: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      ShaderPackPublishForm: () => FU
    });
    var qU = yU(68),
      RU = yU(8060),
      DU = yU(230),
      VU = yU(4466),
      kU = yU(1721),
      MU = yU(1799),
      ZU = yU(2028),
      nU = yU(1369),
      TU = yU(8095),
      hU = yU(8102),
      PU = yU(1860),
      pU = yU(1440),
      mU = yU(8114),
      CU = yU(8146),
      wU = yU(8055),
      KU = yU(1548);

    function FU(UU) {
      var oU, yU, TU;
      let {
        existing: FU,
        onPublished: lU
      } = UU;
      const {
        t: rU
      } = (0, pU.J)(), {
        userContext: aU,
        isUserContextUpdating: OU
      } = (0, nU.c)(), [JU, GU] = (0, qU.useState)(null), [YU, QU] = (0, qU.useState)(0), [AU, HU] = (0, qU.useState)(null !== (oU = null === FU || void 0 === FU ? void 0 : FU.name) && void 0 !== oU ? oU : ""), bU = (0, qU.useRef)(AU), xU = (0, qU.useRef)(""), NU = UU => {
        bU.current = UU, HU(UU)
      }, [zU, vU] = (0, qU.useState)(null !== (yU = null === FU || void 0 === FU ? void 0 : FU.description) && void 0 !== yU ? yU : ""), tU = (0, qU.useRef)(zU), gU = (0, qU.useRef)(""), LU = UU => {
        tU.current = UU, vU(UU)
      }, [IU, BU] = (0, qU.useState)(!1), {
        loading: jU,
        error: SU,
        setError: dU,
        onFiles: uU
      } = (0, hU.d)((async UU => {
        const oU = await (0, mU.loadPageShaderPackCompiler)();
        if (!oU) return void dU(rU("shaderPack:compilerUnavailable"));
        const yU = await (0, CU.e)(oU, UU.files);
        if (GU({
            pack: UU,
            validation: yU,
            sourceBytes: (0, VU.B)(UU.files)
          }), !FU) {
          var qU;
          if ("" !== bU.current.trim() && bU.current !== xU.current || (xU.current = (0, RU.X)(UU.manifest.name.trim(), RU.B), NU(xU.current)), "" === tU.current.trim() || tU.current === gU.current) gU.current = (0, RU.X)((null !== (qU = UU.manifest.description) && void 0 !== qU ? qU : "").trim(), RU.q), LU(gU.current);
          QU((UU => UU + 1))
        }
      })), XU = !OU && !aU.isLoggedIn() && !DU.e.offlineMode, EU = AU.trim(), WU = EU.length < RU.E, cU = null !== JU && !1 !== (null === (TU = JU.validation) || void 0 === TU ? void 0 : TU.ok) && !jU && !WU && !XU && !OU;
      return (0, KU.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, KU.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: FU ? rU("shaderPackListing:uploadIntro", {
            minutes: String(RU.I / 6e4)
          }) : rU("shaderPackListing:publishIntro")
        }), (0, KU.jsx)(sU, {}), XU && (0, KU.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: rU("shaderPackListing:publishNeedsLogin")
        }), (0, KU.jsx)(hU.b, {
          busy: jU,
          disabled: jU || IU,
          onFiles: UU => {
            GU(null), uU(UU)
          }
        }), JU && (0, KU.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, KU.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: JU.pack.manifest.name
          }), (0, KU.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [rU("shaderPackListing:sizeValue", {
              kilobytes: String((0, wU.M)(JU.sourceBytes))
            }), " \xb7", " ", rU("shaderPackListing:filesValue", {
              files: String(JU.pack.files.length)
            })]
          }), (0, KU.jsx)(eU, {
            picked: JU
          })]
        }), !FU && (0, KU.jsxs)(KU.Fragment, {
          children: [(0, KU.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, KU.jsx)("span", {
              children: rU("general:name")
            }), (0, KU.jsx)(ZU.d, {
              className: "ShaderPackPublishInput",
              defaultValue: AU,
              maxLength: RU.B,
              onValueChange: NU
            }, YU), JU && WU && (0, KU.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: rU("shaderPackListing:nameTooShort", {
                min: String(RU.E)
              })
            })]
          }), (0, KU.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, KU.jsx)("span", {
              children: rU("general:description")
            }), (0, KU.jsx)(ZU.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: zU,
              maxLength: RU.q,
              onValueChange: LU,
              useTextarea: !0
            }, YU)]
          })]
        }), SU && (0, KU.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: SU
        }), (0, KU.jsxs)(MU.l, {
          className: "ShaderPackPublishButton",
          disabled: !cU,
          loading: IU,
          onClick: () => {
            !async function() {
              var UU;
              if (!JU) return;
              const {
                name: oU,
                description: yU
              } = null !== FU && void 0 !== FU ? FU : {
                name: EU,
                description: zU.trim()
              }, qU = {
                packId: null !== (UU = null === FU || void 0 === FU ? void 0 : FU.packId) && void 0 !== UU ? UU : null,
                name: oU,
                description: yU,
                apiVersion: JU.pack.manifest.apiVersion,
                files: (0, VU.A)(JU.pack.files),
                keepCircleShadows: !0 === JU.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(qU)).byteLength > 1024 * RU.T) dU(rU("shaderPackListing:publishTooBig", {
                kilobytes: String(RU.T)
              }));
              else {
                BU(!0), dU(null);
                try {
                  lU(await PU.b.publishShaderPack(aU, qU))
                } catch (DU) {
                  console.error("Failed to publish the shader pack", DU), dU((0, wU.y)(DU, rU, "shaderPackListing:publishFailed"))
                } finally {
                  BU(!1)
                }
              }
            }()
          },
          children: [(0, KU.jsx)(kU.c, {
            name: "upload"
          }), " ", rU(FU ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function eU(UU) {
      let {
        picked: oU
      } = UU;
      const {
        t: yU
      } = (0, pU.J)(), {
        validation: qU
      } = oU;
      return null === qU ? (0, KU.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: yU("shaderPackListing:publishUnchecked")
      }) : qU.ok ? (0, KU.jsxs)(KU.Fragment, {
        children: [(0, KU.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, KU.jsx)(kU.c, {
            name: "circle-check"
          }), " ", yU("shaderPackListing:publishReady")]
        }), qU.offInStrict.length > 0 && (0, KU.jsxs)(KU.Fragment, {
          children: [(0, KU.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, KU.jsx)(kU.c, {
              name: "triangle-exclamation"
            }), " ", yU("shaderPack:offInStrict")]
          }), (0, KU.jsx)(TU.c, {
            diagnostics: qU.offInStrict,
            t: yU
          })]
        })]
      }) : (0, KU.jsxs)(KU.Fragment, {
        children: [(0, KU.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, KU.jsx)(kU.c, {
            name: "triangle-exclamation"
          }), " ", yU("shaderPackListing:publishHasErrors")]
        }), (0, KU.jsx)(TU.c, {
          diagnostics: qU.errors,
          more: qU.moreErrors,
          t: yU
        })]
      })
    }
    const lU = "\0";

    function sU() {
      const {
        t: UU
      } = (0, pU.J)(), [oU, yU] = UU("shaderPackListing:bloxdhubHelp", {
        site: lU
      }).split(lU);
      return (0, KU.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [oU, (0, KU.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: RU.g,
          target: "_blank",
          rel: "noopener noreferrer",
          children: RU.c
        }), yU]
      })
    }
  },
  8085: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => nU
    });
    var qU = yU(1870),
      RU = yU(1799),
      DU = yU(1440),
      VU = yU(8089),
      kU = yU(8066),
      MU = yU(8055),
      ZU = yU(1548);

    function nU() {
      const {
        t: UU
      } = (0, DU.J)(), oU = (0, qU.useNavigatePreserveSearch)();
      return (0, kU.e)(), (0, ZU.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, ZU.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, ZU.jsx)(RU.c, {
            onClick: () => {
              oU(MU.Q)
            },
            children: UU("shaderPackListing:backToPacks")
          })
        }), (0, ZU.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: UU("shaderPackListing:publishTitle")
        }), (0, ZU.jsx)(VU.ShaderPackPublishForm, {
          existing: null,
          onPublished: UU => {
            oU((0, MU.W)(UU.packId), {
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