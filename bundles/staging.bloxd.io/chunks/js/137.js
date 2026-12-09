export const id = 137;
export const ids = [137, 142];
export const modules = {
  7027: (ee, Qe, je) => {
    var le = je(7030);

    function Me() {}

    function ae() {}
    ae.resetWarningCache = Me, ee.exports = function() {
      function ee(ee, Qe, je, Me, ae, Re) {
        if (Re !== le) {
          var ne = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ne.name = "Invariant Violation", ne
        }
      }

      function Qe() {
        return ee
      }
      ee.isRequired = ee;
      var je = {
        array: ee,
        bigint: ee,
        bool: ee,
        func: ee,
        number: ee,
        object: ee,
        string: ee,
        symbol: ee,
        any: ee,
        arrayOf: Qe,
        element: ee,
        elementType: ee,
        instanceOf: Qe,
        node: ee,
        objectOf: Qe,
        oneOf: Qe,
        oneOfType: Qe,
        shape: Qe,
        exact: Qe,
        checkPropTypes: ae,
        resetWarningCache: Me
      };
      return je.PropTypes = je, je
    }
  },
  7022: (ee, Qe, je) => {
    ee.exports = je(7027)()
  },
  7030: ee => {
    ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7090: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => oe,
      d: () => re
    });
    var le = je(69),
      Me = je(1768),
      ae = je(1412),
      Re = je(117),
      ne = je(5275),
      Ye = je(1515);

    function re() {
      return !(0, Re.isMobile)()
    }

    function oe(ee) {
      let {
        disabled: Qe,
        openFolderPicker: je,
        onFiles: Re
      } = ee;
      const {
        t: oe
      } = (0, ae.F)(), Ke = (0, le.useRef)(null);
      return (0, Ye.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Ye.jsx)("input", {
          ref: Ke,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ee) {
            const Qe = Array.from(ee.target.files);
            ee.target.value = "", Re(Qe)
          }
        }), re() && (0, Ye.jsx)(Me.i, {
          disabled: Qe,
          onClick: je,
          children: oe("general:chooseFolder")
        }), (0, Ye.jsx)(Me.i, {
          disabled: Qe,
          onClick: () => {
            (0, ne.f)(Ke.current)
          },
          children: oe("general:chooseZip")
        })]
      })
    }
  },
  8639: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      d: () => Ye
    });
    var le = je(1676),
      Me = je(7088),
      ae = je(1515);
    const Re = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function ne(ee) {
      let {
        diagnostics: Qe,
        more: je = 0,
        t: le
      } = ee;
      return (0, ae.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Qe.map(((ee, Qe) => {
          const je = (0, Me.d)(ee),
            ne = function(ee, Qe) {
              const je = (0, Me.c)(null !== ee && void 0 !== ee ? ee : []);
              if (0 === je.length) return null;
              return je.map((ee => ee.map((ee => Qe(Re[ee]))).join(", "))).join("; ")
            }(ee.variants, le);
          return (0, ae.jsxs)("li", {
            children: [je && (0, ae.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: je
            }), ee.message, ne && (0, ae.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: le("shaderPack:onlyIn", {
                variants: ne
              })
            })]
          }, Qe)
        })), je > 0 && (0, ae.jsx)("li", {
          children: le("shaderPack:moreErrors", {
            count: String(je)
          })
        })]
      })
    }

    function Ye(ee) {
      let {
        className: Qe,
        label: je,
        diagnostics: Me,
        t: Re
      } = ee;
      return 0 === Me.length ? null : (0, ae.jsxs)(ae.Fragment, {
        children: [(0, ae.jsxs)("div", {
          className: Qe,
          children: [(0, ae.jsx)(le.e, {
            name: "triangle-exclamation"
          }), " ", Re(je)]
        }), (0, ae.jsx)(ne, {
          diagnostics: Me,
          t: Re
        })]
      })
    }
  },
  8643: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => fe,
      f: () => Ne
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(7017),
      ne = je(1782),
      Ye = je(1676),
      re = je(1412),
      oe = je(8645),
      Ke = je(5324),
      ie = je(7088),
      Ae = je(7090),
      we = je(1515);

    function fe(ee) {
      let {
        busy: Qe,
        disabled: je,
        onFiles: le
      } = ee;
      const {
        t: Me
      } = (0, re.F)(), {
        getRootProps: oe,
        getInputProps: Ke,
        isDragActive: ie,
        open: fe
      } = (0, Re.b)({
        onDrop: le,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: je
      });
      return (0, we.jsxs)("div", {
        ...oe({
          className: ae()("ShaderPackDropZone", {
            ActiveDrag: ie,
            Disabled: je
          })
        }),
        children: [(0, we.jsx)("input", {
          ...Ke({
            webkitdirectory: "true"
          })
        }), Qe && (0, we.jsx)(ne.d, {}), !Qe && (0, we.jsxs)(we.Fragment, {
          children: [(0, we.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, we.jsx)(Ye.e, {
              name: "up-from-bracket"
            })
          }), (0, we.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Me((0, Ae.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, we.jsx)(Ae.c, {
            disabled: je,
            openFolderPicker: fe,
            onFiles: le
          })]
        })]
      })
    }

    function Ne(ee) {
      const {
        t: Qe
      } = (0, re.F)(), [je, Me] = (0, le.useState)(!1), [ae, Re] = (0, le.useState)(null), ne = (0, le.useRef)(!1);
      return {
        loading: je,
        error: ae,
        setError: Re,
        onFiles: async function(je) {
          if (!ne.current) {
            ne.current = !0, Me(!0), Re(null);
            try {
              await ee(await (0, oe.b)(je))
            } catch (le) {
              le instanceof Ke.b ? Re((0, ie.h)(Qe, le.translationKey, le.params)) : (console.error("Failed to load the shader pack", le), Re(Qe("shaderPack:unexpectedError")))
            } finally {
              ne.current = !1, Me(!1)
            }
          }
        }
      }
    }
  },
  7088: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      d: () => Re,
      h: () => ae
    });
    var le = je(4982);
    const Me = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];

    function ae(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const le = {};
      for (const Me in je) le[Me] = `\0${Me}\0`;
      return ee(Qe, le).replace(/\0(\w+)\0/g, ((ee, Qe) => je[Qe]))
    }

    function Re(ee) {
      return null === ee.file ? null : ee.line > 0 ? `${ee.file}:${ee.line}` : ee.file
    }

    function ne(ee) {
      const Qe = new Map(ee.map((ee => [Ye(ee).join("."), ee])));
      if (0 === Qe.size) return [];
      const je = oe([...Qe.values()]);
      return 0 === je[0].length ? [] : je
    }

    function Ye(ee) {
      return Me.map((Qe => Qe(ee)))
    }
    const re = Me.map((ee => new Set(le.f.map(ee)).size));

    function oe(ee) {
      const Qe = Me.map((Qe => new Set(ee.map(Qe)))),
        je = Qe.reduce(((ee, Qe) => ee * Qe.size), 1),
        le = Qe.every(((ee, Qe) => 1 === ee.size || ee.size === re[Qe]));
      if (je === ee.length && le) return [Me.filter(((ee, je) => 1 === Qe[je].size)).map((Qe => Qe(ee[0])))];
      let ae = null;
      for (let Re = 0; Re < Me.length; Re++) {
        if (1 === Qe[Re].size) continue;
        const je = Ke(ee, Me[Re]).flatMap(oe);
        (null === ae || je.length < ae.length) && (ae = je)
      }
      return ae
    }

    function Ke(ee, Qe) {
      const je = new Map;
      for (const Me of ee) {
        var le;
        const ee = Qe(Me);
        je.set(ee, [...null !== (le = je.get(ee)) && void 0 !== le ? le : [], Me])
      }
      return [...je.values()]
    }
  },
  8630: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      ShaderPackPublishForm: () => pe
    });
    var le = je(69),
      Me = je(8588),
      ae = je(402),
      Re = je(4986),
      ne = je(1676),
      Ye = je(1768),
      re = je(2052),
      oe = je(1333),
      Ke = je(8639),
      ie = je(8643),
      Ae = je(1837),
      we = je(1412),
      fe = je(8649),
      Ne = je(8683),
      Pe = je(8583),
      me = je(1515);

    function pe(ee) {
      var Qe, je, Ke;
      let {
        existing: pe,
        onPublished: ve
      } = ee;
      const {
        t: he
      } = (0, we.F)(), {
        userContext: Ge,
        isUserContextUpdating: Fe
      } = (0, oe.c)(), [ge, te] = (0, le.useState)(null), [Be, ze] = (0, le.useState)(0), [Le, Te] = (0, le.useState)(null !== (Qe = null === pe || void 0 === pe ? void 0 : pe.name) && void 0 !== Qe ? Qe : ""), Ue = (0, le.useRef)(Le), qe = (0, le.useRef)(""), Je = ee => {
        Ue.current = ee, Te(ee)
      }, [We, Ce] = (0, le.useState)(null !== (je = null === pe || void 0 === pe ? void 0 : pe.description) && void 0 !== je ? je : ""), ye = (0, le.useRef)(We), Ie = (0, le.useRef)(""), He = ee => {
        ye.current = ee, Ce(ee)
      }, [se, be] = (0, le.useState)(!1), {
        loading: de,
        error: ke,
        setError: Oe,
        onFiles: Xe
      } = (0, ie.f)((async ee => {
        const Qe = await (0, fe.loadPageShaderPackCompiler)();
        if (!Qe) return void Oe(he("shaderPack:compilerUnavailable"));
        const je = await (0, Ne.h)(Qe, ee.files, !1);
        if (te({
            pack: ee,
            validation: je,
            sourceBytes: (0, Re.G)(ee.files)
          }), !pe) {
          var le;
          if ("" !== Ue.current.trim() && Ue.current !== qe.current || (qe.current = (0, Me._)(ee.manifest.name.trim(), Me.F), Je(qe.current)), "" === ye.current.trim() || ye.current === Ie.current) Ie.current = (0, Me._)((null !== (le = ee.manifest.description) && void 0 !== le ? le : "").trim(), Me.r), He(Ie.current);
          ze((ee => ee + 1))
        }
      })), xe = !Fe && !Ge.isLoggedIn() && !ae.d.offlineMode, Ee = Le.trim(), Ve = Ee.length < Me.I, ue = null !== ge && !1 !== (null === (Ke = ge.validation) || void 0 === Ke ? void 0 : Ke.ok) && !de && !Ve && !xe && !Fe;
      return (0, me.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, me.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: pe ? he("shaderPackListing:uploadIntro", {
            minutes: String(Me.N / 6e4)
          }) : he("shaderPackListing:publishIntro")
        }), (0, me.jsx)(Se, {}), xe && (0, me.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: he("shaderPackListing:publishNeedsLogin")
        }), (0, me.jsx)(ie.c, {
          busy: de,
          disabled: de || se,
          onFiles: ee => {
            te(null), Xe(ee)
          }
        }), ge && (0, me.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, me.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: ge.pack.manifest.name
          }), (0, me.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [he("shaderPackListing:sizeValue", {
              kilobytes: String((0, Pe.S)(ge.sourceBytes))
            }), " \xb7", " ", he("shaderPackListing:filesValue", {
              files: String(ge.pack.files.length)
            })]
          }), (0, me.jsx)(ce, {
            picked: ge
          })]
        }), !pe && (0, me.jsxs)(me.Fragment, {
          children: [(0, me.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, me.jsx)("span", {
              children: he("general:name")
            }), (0, me.jsx)(re.b, {
              className: "ShaderPackPublishInput",
              defaultValue: Le,
              maxLength: Me.F,
              onValueChange: Je
            }, Be), ge && Ve && (0, me.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: he("shaderPackListing:nameTooShort", {
                min: String(Me.I)
              })
            })]
          }), (0, me.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, me.jsx)("span", {
              children: he("general:description")
            }), (0, me.jsx)(re.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: We,
              maxLength: Me.r,
              onValueChange: He,
              useTextarea: !0
            }, Be)]
          })]
        }), ke && (0, me.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: ke
        }), (0, me.jsxs)(Ye.t, {
          className: "ShaderPackPublishButton",
          disabled: !ue,
          loading: se,
          onClick: () => {
            !async function() {
              var ee;
              if (!ge) return;
              const {
                name: Qe,
                description: je
              } = null !== pe && void 0 !== pe ? pe : {
                name: Ee,
                description: We.trim()
              }, le = {
                packId: null !== (ee = null === pe || void 0 === pe ? void 0 : pe.packId) && void 0 !== ee ? ee : null,
                name: Qe,
                description: je,
                apiVersion: ge.pack.manifest.apiVersion,
                files: (0, Re.C)(ge.pack.files),
                keepCircleShadows: !0 === ge.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(le)).byteLength > 1024 * Me.W) Oe(he("shaderPackListing:publishTooBig", {
                kilobytes: String(Me.W)
              }));
              else {
                be(!0), Oe(null);
                try {
                  ve(await Ae.b.publishShaderPack(Ge, le))
                } catch (ae) {
                  console.error("Failed to publish the shader pack", ae), Oe((0, Pe.x)(ae, he, "shaderPackListing:publishFailed"))
                } finally {
                  be(!1)
                }
              }
            }()
          },
          children: [(0, me.jsx)(ne.e, {
            name: "upload"
          }), " ", he(pe ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function ce(ee) {
      var Qe;
      let {
        picked: je
      } = ee;
      const {
        t: le
      } = (0, we.F)(), {
        validation: Me
      } = je;
      if (null === Me) return (0, me.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: le("shaderPackListing:publishUnchecked")
      });
      if (!Me.ok) {
        const {
          forWarnings: ee,
          errors: Qe,
          warnings: je
        } = (0, Ne.d)(Me);
        return (0, me.jsxs)(me.Fragment, {
          children: [(0, me.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, me.jsx)(ne.e, {
              name: "triangle-exclamation"
            }), " ", le(ee ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, me.jsx)(Ke.c, {
            diagnostics: Qe,
            more: Me.moreErrors,
            t: le
          }), (0, me.jsx)(Ke.d, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: je,
            t: le
          })]
        })
      }
      return (0, me.jsxs)(me.Fragment, {
        children: [(0, me.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, me.jsx)(ne.e, {
            name: "circle-check"
          }), " ", le("shaderPackListing:publishReady")]
        }), (0, me.jsx)(Ke.d, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Me.offInStrict,
          t: le
        }), (0, me.jsx)(Ke.d, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (Qe = Me.warnings) && void 0 !== Qe ? Qe : [],
          t: le
        })]
      })
    }
    const ve = "\0";

    function Se() {
      const {
        t: ee
      } = (0, we.F)(), [Qe, je] = ee("shaderPackListing:bloxdhubHelp", {
        site: ve
      }).split(ve);
      return (0, me.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [Qe, (0, me.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: Me.i,
          target: "_blank",
          rel: "noopener noreferrer",
          children: Me.d
        }), je]
      })
    }
  },
  8623: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => oe
    });
    var le = je(1850),
      Me = je(1768),
      ae = je(1412),
      Re = je(8630),
      ne = je(8602),
      Ye = je(8583),
      re = je(1515);

    function oe() {
      const {
        t: ee
      } = (0, ae.F)(), Qe = (0, le.useNavigatePreserveSearch)();
      return (0, ne.d)(), (0, re.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, re.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, re.jsx)(Me.e, {
            onClick: () => {
              Qe(Ye.W)
            },
            children: ee("shaderPackListing:backToPacks")
          })
        }), (0, re.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ee("shaderPackListing:publishTitle")
        }), (0, re.jsx)(Re.ShaderPackPublishForm, {
          existing: null,
          onPublished: ee => {
            Qe((0, Ye.ab)(ee.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);