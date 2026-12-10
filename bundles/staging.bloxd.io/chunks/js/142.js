export const id = 142;
export const ids = [142, 150];
export const modules = {
  7148: (ff, tf, If) => {
    var bf = If(7154);

    function ef() {}

    function Lf() {}
    Lf.resetWarningCache = ef, ff.exports = function() {
      function ff(ff, tf, If, ef, Lf, nf) {
        if (nf !== bf) {
          var Ef = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ef.name = "Invariant Violation", Ef
        }
      }

      function tf() {
        return ff
      }
      ff.isRequired = ff;
      var If = {
        array: ff,
        bigint: ff,
        bool: ff,
        func: ff,
        number: ff,
        object: ff,
        string: ff,
        symbol: ff,
        any: ff,
        arrayOf: tf,
        element: ff,
        elementType: ff,
        instanceOf: tf,
        node: ff,
        objectOf: tf,
        oneOf: tf,
        oneOfType: tf,
        shape: tf,
        exact: tf,
        checkPropTypes: Lf,
        resetWarningCache: ef
      };
      return If.PropTypes = If, If
    }
  },
  7143: (ff, tf, If) => {
    ff.exports = If(7148)()
  },
  7154: ff => {
    ff.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7181: (ff, tf, If) => {
    If.d(tf, {
      e: () => sf,
      f: () => df
    });
    var bf = If(77),
      ef = If(1768),
      Lf = If(1379),
      nf = If(99),
      Ef = If(5427),
      af = If(1474);

    function df() {
      return !(0, nf.isMobile)()
    }

    function sf(ff) {
      let {
        disabled: tf,
        openFolderPicker: If,
        onFiles: nf
      } = ff;
      const {
        t: sf
      } = (0, Lf.B)(), Df = (0, bf.useRef)(null);
      return (0, af.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, af.jsx)("input", {
          ref: Df,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ff) {
            const tf = Array.from(ff.target.files);
            ff.target.value = "", nf(tf)
          }
        }), df() && (0, af.jsx)(ef.i, {
          disabled: tf,
          onClick: If,
          children: sf("general:chooseFolder")
        }), (0, af.jsx)(ef.i, {
          disabled: tf,
          onClick: () => {
            (0, Ef.e)(Df.current)
          },
          children: sf("general:chooseZip")
        })]
      })
    }
  },
  8727: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => af
    });
    var bf = If(1686),
      ef = If(7177),
      Lf = If(1474);
    const nf = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Ef(ff) {
      let {
        diagnostics: tf,
        more: If = 0,
        t: bf
      } = ff;
      return (0, Lf.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [tf.map(((ff, tf) => {
          const If = (0, ef.i)(ff),
            Ef = function(ff, tf) {
              const If = (0, ef.e)(null !== ff && void 0 !== ff ? ff : []);
              if (0 === If.length) return null;
              return If.map((ff => ff.map((ff => tf(nf[ff]))).join(", "))).join("; ")
            }(ff.variants, bf);
          return (0, Lf.jsxs)("li", {
            children: [If && (0, Lf.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: If
            }), ff.message, Ef && (0, Lf.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: bf("shaderPack:onlyIn", {
                variants: Ef
              })
            })]
          }, tf)
        })), If > 0 && (0, Lf.jsx)("li", {
          children: bf("shaderPack:moreErrors", {
            count: String(If)
          })
        })]
      })
    }

    function af(ff) {
      let {
        className: tf,
        label: If,
        diagnostics: ef,
        t: nf
      } = ff;
      return 0 === ef.length ? null : (0, Lf.jsxs)(Lf.Fragment, {
        children: [(0, Lf.jsxs)("div", {
          className: tf,
          children: [(0, Lf.jsx)(bf.b, {
            name: "triangle-exclamation"
          }), " ", nf(If)]
        }), (0, Lf.jsx)(Ef, {
          diagnostics: ef,
          t: nf
        })]
      })
    }
  },
  8736: (ff, tf, If) => {
    If.d(tf, {
      b: () => of,
      c: () => Cf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(7134),
      Ef = If(1776),
      af = If(1686),
      df = If(1379),
      sf = If(8742),
      Df = If(5474),
      zf = If(7177),
      uf = If(7181),
      Xf = If(1474);

    function of(ff) {
      let {
        busy: tf,
        disabled: If,
        onFiles: bf
      } = ff;
      const {
        t: ef
      } = (0, df.B)(), {
        getRootProps: sf,
        getInputProps: Df,
        isDragActive: zf,
        open: of
      } = (0, nf.b)({
        onDrop: bf,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: If
      });
      return (0, Xf.jsxs)("div", {
        ...sf({
          className: Lf()("ShaderPackDropZone", {
            ActiveDrag: zf,
            Disabled: If
          })
        }),
        children: [(0, Xf.jsx)("input", {
          ...Df({
            webkitdirectory: "true"
          })
        }), tf && (0, Xf.jsx)(Ef.d, {}), !tf && (0, Xf.jsxs)(Xf.Fragment, {
          children: [(0, Xf.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Xf.jsx)(af.b, {
              name: "up-from-bracket"
            })
          }), (0, Xf.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: ef((0, uf.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Xf.jsx)(uf.e, {
            disabled: If,
            openFolderPicker: of,
            onFiles: bf
          })]
        })]
      })
    }

    function Cf(ff) {
      const {
        t: tf
      } = (0, df.B)(), [If, ef] = (0, bf.useState)(!1), [Lf, nf] = (0, bf.useState)(null), Ef = (0, bf.useRef)(!1);
      return {
        loading: If,
        error: Lf,
        setError: nf,
        onFiles: async function(If) {
          if (!Ef.current) {
            Ef.current = !0, ef(!0), nf(null);
            try {
              await ff(await (0, sf.c)(If))
            } catch (bf) {
              bf instanceof Df.b ? nf((0, zf.j)(tf, bf.translationKey, bf.params)) : (console.error("Failed to load the shader pack", bf), nf(tf("shaderPack:unexpectedError")))
            } finally {
              Ef.current = !1, ef(!1)
            }
          }
        }
      }
    }
  },
  7177: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => nf,
      j: () => Lf
    });
    var bf = If(5179);
    const ef = [ff => ff.strict ? "strict" : "nonStrict", ff => ff.program];

    function Lf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const bf = {};
      for (const ef in If) bf[ef] = `\0${ef}\0`;
      return ff(tf, bf).replace(/\0(\w+)\0/g, ((ff, tf) => If[tf]))
    }

    function nf(ff) {
      return null === ff.file ? null : ff.line > 0 ? `${ff.file}:${ff.line}` : ff.file
    }

    function Ef(ff) {
      const tf = new Map(ff.map((ff => [af(ff).join("."), ff])));
      if (0 === tf.size) return [];
      const If = sf([...tf.values()]);
      return 0 === If[0].length ? [] : If
    }

    function af(ff) {
      return ef.map((tf => tf(ff)))
    }
    const df = ef.map((ff => new Set(bf.f.map(ff)).size));

    function sf(ff) {
      const tf = ef.map((tf => new Set(ff.map(tf)))),
        If = tf.reduce(((ff, tf) => ff * tf.size), 1),
        bf = tf.every(((ff, tf) => 1 === ff.size || ff.size === df[tf]));
      if (If === ff.length && bf) return [ef.filter(((ff, If) => 1 === tf[If].size)).map((tf => tf(ff[0])))];
      let Lf = null;
      for (let nf = 0; nf < ef.length; nf++) {
        if (1 === tf[nf].size) continue;
        const If = Df(ff, ef[nf]).flatMap(sf);
        (null === Lf || If.length < Lf.length) && (Lf = If)
      }
      return Lf
    }

    function Df(ff, tf) {
      const If = new Map;
      for (const ef of ff) {
        var bf;
        const ff = tf(ef);
        If.set(ff, [...null !== (bf = If.get(ff)) && void 0 !== bf ? bf : [], ef])
      }
      return [...If.values()]
    }
  },
  8722: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      ShaderPackPublishForm: () => rf
    });
    var bf = If(77),
      ef = If(8693),
      Lf = If(398),
      nf = If(5184),
      Ef = If(1686),
      af = If(1768),
      df = If(2061),
      sf = If(1299),
      Df = If(8727),
      zf = If(8736),
      uf = If(1827),
      Xf = If(1379),
      of = If(2075),
      Cf = If(8747),
      wf = If(8783),
      Uf = If(8689),
      Jf = If(1474);

    function rf(ff) {
      var tf, If, Df;
      let {
        existing: of,
        onPublished: rf
      } = ff;
      const {
        t: kf
      } = (0, Xf.B)(), {
        userContext: Kf,
        isUserContextUpdating: lf
      } = (0, sf.c)(), [Bf, Qf] = (0, bf.useState)(null), [Yf, Af] = (0, bf.useState)(0), [Sf, Vf] = (0, bf.useState)(null !== (tf = null === of || void 0 === of ? void 0 : of.name) && void 0 !== tf ? tf : ""), jf = (0, bf.useRef)(Sf), Rf = (0, bf.useRef)(""), Pf = ff => {
        jf.current = ff, Vf(ff)
      }, [yf, mf] = (0, bf.useState)(null !== (If = null === of || void 0 === of ? void 0 : of.description) && void 0 !== If ? If : ""), hf = (0, bf.useRef)(yf), vf = (0, bf.useRef)(""), Nf = ff => {
        hf.current = ff, mf(ff)
      }, [Gf, Zf] = (0, bf.useState)(!1), {
        loading: xf,
        error: Mf,
        setError: Wf,
        onFiles: qf
      } = (0, zf.c)((async ff => {
        const tf = await (0, Cf.loadPageShaderPackCompiler)();
        if (!tf) return void Wf(kf("shaderPack:compilerUnavailable"));
        const If = await (0, wf.i)(tf, ff.files, !1);
        if (Qf({
            pack: ff,
            validation: If,
            sourceBytes: (0, nf.D)(ff.files)
          }), !of) {
          var bf;
          if ("" !== jf.current.trim() && jf.current !== Rf.current || (Rf.current = (0, ef.Z)(ff.manifest.name.trim(), ef.H), Pf(Rf.current)), "" === hf.current.trim() || hf.current === vf.current) vf.current = (0, ef.Z)((null !== (bf = ff.manifest.description) && void 0 !== bf ? bf : "").trim(), ef.y), Nf(vf.current);
          Af((ff => ff + 1))
        }
      })), gf = !lf && !Kf.isLoggedIn() && !Lf.d.offlineMode, pf = Sf.trim(), Ff = pf.length < ef.J, Hf = null !== Bf && !1 !== (null === (Df = Bf.validation) || void 0 === Df ? void 0 : Df.ok) && !xf && !Ff && !gf && !lf;
      return (0, Jf.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, Jf.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: of ? kf("shaderPackListing:uploadIntro", {
            minutes: String(ef.N / 6e4)
          }) : kf("shaderPackListing:publishIntro")
        }), (0, Jf.jsx)(Of, {}), gf && (0, Jf.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: kf("shaderPackListing:publishNeedsLogin")
        }), (0, Jf.jsx)(zf.b, {
          busy: xf,
          disabled: xf || Gf,
          onFiles: ff => {
            Qf(null), qf(ff)
          }
        }), Bf && (0, Jf.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, Jf.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Bf.pack.manifest.name
          }), (0, Jf.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [kf("shaderPackListing:sizeValue", {
              kilobytes: String((0, Uf.S)(Bf.sourceBytes))
            }), " \xb7", " ", kf("shaderPackListing:filesValue", {
              files: String(Bf.pack.files.length)
            })]
          }), (0, Jf.jsx)(Tf, {
            picked: Bf
          })]
        }), !of && (0, Jf.jsxs)(Jf.Fragment, {
          children: [(0, Jf.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Jf.jsx)("span", {
              children: kf("general:name")
            }), (0, Jf.jsx)(df.d, {
              className: "ShaderPackPublishInput",
              defaultValue: Sf,
              maxLength: ef.H,
              onValueChange: Pf
            }, Yf), Bf && Ff && (0, Jf.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: kf("shaderPackListing:nameTooShort", {
                min: String(ef.J)
              })
            })]
          }), (0, Jf.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Jf.jsx)("span", {
              children: kf("general:description")
            }), (0, Jf.jsx)(df.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: yf,
              maxLength: ef.y,
              onValueChange: Nf,
              useTextarea: !0
            }, Yf)]
          })]
        }), Mf && (0, Jf.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Mf
        }), (0, Jf.jsxs)(af.q, {
          className: "ShaderPackPublishButton",
          disabled: !Hf,
          loading: Gf,
          onClick: () => {
            !async function() {
              var ff;
              if (!Bf) return;
              const {
                name: tf,
                description: If
              } = null !== of && void 0 !== of ? of : {
                name: pf,
                description: yf.trim()
              }, bf = {
                packId: null !== (ff = null === of || void 0 === of ? void 0 : of.packId) && void 0 !== ff ? ff : null,
                name: tf,
                description: If,
                apiVersion: Bf.pack.manifest.apiVersion,
                files: (0, nf.z)(Bf.pack.files),
                keepCircleShadows: !0 === Bf.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(bf)).byteLength > 1024 * ef.V) Wf(kf("shaderPackListing:publishTooBig", {
                kilobytes: String(ef.V)
              }));
              else {
                Zf(!0), Wf(null);
                try {
                  rf(await uf.d.publishShaderPack(Kf, bf))
                } catch (Lf) {
                  console.error("Failed to publish the shader pack", Lf), Wf((0, Uf.C)(Lf, kf, "shaderPackListing:publishFailed"))
                } finally {
                  Zf(!1)
                }
              }
            }()
          },
          children: [(0, Jf.jsx)(Ef.b, {
            name: "upload"
          }), " ", kf(of ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Tf(ff) {
      var tf;
      let {
        picked: If
      } = ff;
      const {
        t: bf
      } = (0, Xf.B)(), {
        validation: ef
      } = If;
      if (null === ef) return (0, Jf.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: bf("shaderPackListing:publishUnchecked")
      });
      if (!ef.ok) {
        const {
          forWarnings: ff,
          errors: tf,
          warnings: If
        } = (0, wf.d)(ef);
        return (0, Jf.jsxs)(Jf.Fragment, {
          children: [(0, Jf.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, Jf.jsx)(Ef.b, {
              name: "triangle-exclamation"
            }), " ", bf(ff ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, Jf.jsx)(Df.e, {
            diagnostics: tf,
            more: ef.moreErrors,
            t: bf
          }), (0, Jf.jsx)(Df.i, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: If,
            t: bf
          })]
        })
      }
      return (0, Jf.jsxs)(Jf.Fragment, {
        children: [(0, Jf.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, Jf.jsx)(Ef.b, {
            name: "circle-check"
          }), " ", bf("shaderPackListing:publishReady")]
        }), (0, Jf.jsx)(Df.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: ef.offInStrict,
          t: bf
        }), (0, Jf.jsx)(Df.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (tf = ef.warnings) && void 0 !== tf ? tf : [],
          t: bf
        })]
      })
    }

    function Of() {
      const {
        t: ff
      } = (0, Xf.B)(), [tf, If] = (0, of.c)(ff, "shaderPackListing:bloxdhubHelp", "site");
      return (0, Jf.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [tf, (0, Jf.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: ef.j,
          target: "_blank",
          rel: "noopener noreferrer",
          children: ef.c
        }), If]
      })
    }
  },
  8718: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => sf
    });
    var bf = If(1845),
      ef = If(1768),
      Lf = If(1379),
      nf = If(8722),
      Ef = If(8705),
      af = If(8689),
      df = If(1474);

    function sf() {
      const {
        t: ff
      } = (0, Lf.B)(), tf = (0, bf.useNavigatePreserveSearch)();
      return (0, Ef.e)(), (0, df.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, df.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, df.jsx)(ef.e, {
            onClick: () => {
              tf(af.U)
            },
            children: ff("shaderPackListing:backToPacks")
          })
        }), (0, df.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ff("shaderPackListing:publishTitle")
        }), (0, df.jsx)(nf.ShaderPackPublishForm, {
          existing: null,
          onPublished: ff => {
            tf((0, af._)(ff.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);