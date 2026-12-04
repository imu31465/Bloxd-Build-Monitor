export const id = 132;
export const ids = [132, 137];
export const modules = {
  6681: (ss, Ms, qs) => {
    var Ps = qs(6683);

    function as() {}

    function Ys() {}
    Ys.resetWarningCache = as, ss.exports = function() {
      function ss(ss, Ms, qs, as, Ys, bs) {
        if (bs !== Ps) {
          var gs = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gs.name = "Invariant Violation", gs
        }
      }

      function Ms() {
        return ss
      }
      ss.isRequired = ss;
      var qs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: Ms,
        element: ss,
        elementType: ss,
        instanceOf: Ms,
        node: ss,
        objectOf: Ms,
        oneOf: Ms,
        oneOfType: Ms,
        shape: Ms,
        exact: Ms,
        checkPropTypes: Ys,
        resetWarningCache: as
      };
      return qs.PropTypes = qs, qs
    }
  },
  6673: (ss, Ms, qs) => {
    ss.exports = qs(6681)()
  },
  6683: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6754: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      d: () => Fs
    });
    var Ps = qs(60),
      as = qs(1785),
      Ys = qs(1467),
      bs = qs(90),
      gs = qs(4962),
      vs = qs(1552);

    function Fs() {
      return !(0, bs.isMobile)()
    }

    function zs(ss) {
      let {
        disabled: Ms,
        openFolderPicker: qs,
        onFiles: bs
      } = ss;
      const {
        t: zs
      } = (0, Ys.H)(), Xs = (0, Ps.useRef)(null);
      return (0, vs.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, vs.jsx)("input", {
          ref: Xs,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ss) {
            const Ms = Array.from(ss.target.files);
            ss.target.value = "", bs(Ms)
          }
        }), Fs() && (0, vs.jsx)(as.c, {
          disabled: Ms,
          onClick: qs,
          children: zs("general:chooseFolder")
        }), (0, vs.jsx)(as.c, {
          disabled: Ms,
          onClick: () => {
            (0, gs.g)(Xs.current)
          },
          children: zs("general:chooseZip")
        })]
      })
    }
  },
  8314: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      i: () => vs
    });
    var Ps = qs(1713),
      as = qs(6748),
      Ys = qs(1552);
    const bs = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function gs(ss) {
      let {
        diagnostics: Ms,
        more: qs = 0,
        t: Ps
      } = ss;
      return (0, Ys.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Ms.map(((ss, Ms) => {
          const qs = (0, as.e)(ss),
            gs = function(ss, Ms) {
              const qs = (0, as.c)(null !== ss && void 0 !== ss ? ss : []);
              if (0 === qs.length) return null;
              return qs.map((ss => ss.map((ss => Ms(bs[ss]))).join(", "))).join("; ")
            }(ss.variants, Ps);
          return (0, Ys.jsxs)("li", {
            children: [qs && (0, Ys.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: qs
            }), ss.message, gs && (0, Ys.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Ps("shaderPack:onlyIn", {
                variants: gs
              })
            })]
          }, Ms)
        })), qs > 0 && (0, Ys.jsx)("li", {
          children: Ps("shaderPack:moreErrors", {
            count: String(qs)
          })
        })]
      })
    }

    function vs(ss) {
      let {
        className: Ms,
        label: qs,
        diagnostics: as,
        t: bs
      } = ss;
      return 0 === as.length ? null : (0, Ys.jsxs)(Ys.Fragment, {
        children: [(0, Ys.jsxs)("div", {
          className: Ms,
          children: [(0, Ys.jsx)(Ps.c, {
            name: "triangle-exclamation"
          }), " ", bs(qs)]
        }), (0, Ys.jsx)(gs, {
          diagnostics: as,
          t: bs
        })]
      })
    }
  },
  8319: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Os,
      h: () => is
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(6668),
      gs = qs(1796),
      vs = qs(1713),
      Fs = qs(1467),
      zs = qs(8325),
      Xs = qs(5003),
      ds = qs(6748),
      os = qs(6754),
      Bs = qs(1552);

    function Os(ss) {
      let {
        busy: Ms,
        disabled: qs,
        onFiles: Ps
      } = ss;
      const {
        t: as
      } = (0, Fs.H)(), {
        getRootProps: zs,
        getInputProps: Xs,
        isDragActive: ds,
        open: Os
      } = (0, bs.d)({
        onDrop: Ps,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: qs
      });
      return (0, Bs.jsxs)("div", {
        ...zs({
          className: Ys()("ShaderPackDropZone", {
            ActiveDrag: ds,
            Disabled: qs
          })
        }),
        children: [(0, Bs.jsx)("input", {
          ...Xs({
            webkitdirectory: "true"
          })
        }), Ms && (0, Bs.jsx)(gs.c, {}), !Ms && (0, Bs.jsxs)(Bs.Fragment, {
          children: [(0, Bs.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Bs.jsx)(vs.c, {
              name: "up-from-bracket"
            })
          }), (0, Bs.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: as((0, os.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Bs.jsx)(os.c, {
            disabled: qs,
            openFolderPicker: Os,
            onFiles: Ps
          })]
        })]
      })
    }

    function is(ss) {
      const {
        t: Ms
      } = (0, Fs.H)(), [qs, as] = (0, Ps.useState)(!1), [Ys, bs] = (0, Ps.useState)(null), gs = (0, Ps.useRef)(!1);
      return {
        loading: qs,
        error: Ys,
        setError: bs,
        onFiles: async function(qs) {
          if (!gs.current) {
            gs.current = !0, as(!0), bs(null);
            try {
              await ss(await (0, zs.b)(qs))
            } catch (Ps) {
              Ps instanceof Xs.d ? bs((0, ds.h)(Ms, Ps.translationKey, Ps.params)) : (console.error("Failed to load the shader pack", Ps), bs(Ms("shaderPack:unexpectedError")))
            } finally {
              gs.current = !1, as(!1)
            }
          }
        }
      }
    }
  },
  6748: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => bs,
      h: () => Ys
    });
    var Ps = qs(4464);
    const as = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];

    function Ys(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Ps = {};
      for (const as in qs) Ps[as] = `\0${as}\0`;
      return ss(Ms, Ps).replace(/\0(\w+)\0/g, ((ss, Ms) => qs[Ms]))
    }

    function bs(ss) {
      return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
    }

    function gs(ss) {
      const Ms = new Map(ss.map((ss => [vs(ss).join("."), ss])));
      if (0 === Ms.size) return [];
      const qs = zs([...Ms.values()]);
      return 0 === qs[0].length ? [] : qs
    }

    function vs(ss) {
      return as.map((Ms => Ms(ss)))
    }
    const Fs = as.map((ss => new Set(Ps.f.map(ss)).size));

    function zs(ss) {
      const Ms = as.map((Ms => new Set(ss.map(Ms)))),
        qs = Ms.reduce(((ss, Ms) => ss * Ms.size), 1),
        Ps = Ms.every(((ss, Ms) => 1 === ss.size || ss.size === Fs[Ms]));
      if (qs === ss.length && Ps) return [as.filter(((ss, qs) => 1 === Ms[qs].size)).map((Ms => Ms(ss[0])))];
      let Ys = null;
      for (let bs = 0; bs < as.length; bs++) {
        if (1 === Ms[bs].size) continue;
        const qs = Xs(ss, as[bs]).flatMap(zs);
        (null === Ys || qs.length < Ys.length) && (Ys = qs)
      }
      return Ys
    }

    function Xs(ss, Ms) {
      const qs = new Map;
      for (const as of ss) {
        var Ps;
        const ss = Ms(as);
        qs.set(ss, [...null !== (Ps = qs.get(ss)) && void 0 !== Ps ? Ps : [], as])
      }
      return [...qs.values()]
    }
  },
  8308: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      ShaderPackPublishForm: () => Gs
    });
    var Ps = qs(60),
      as = qs(8277),
      Ys = qs(387),
      bs = qs(4472),
      gs = qs(1713),
      vs = qs(1785),
      Fs = qs(2052),
      zs = qs(1368),
      Xs = qs(8314),
      ds = qs(8319),
      os = qs(1831),
      Bs = qs(1467),
      Os = qs(8328),
      is = qs(8355),
      Ds = qs(8269),
      ts = qs(1552);

    function Gs(ss) {
      var Ms, qs, Xs;
      let {
        existing: Gs,
        onPublished: Us
      } = ss;
      const {
        t: Ws
      } = (0, Bs.H)(), {
        userContext: Es,
        isUserContextUpdating: cs
      } = (0, zs.b)(), [Ss, ps] = (0, Ps.useState)(null), [Hs, Ks] = (0, Ps.useState)(0), [ns, Is] = (0, Ps.useState)(null !== (Ms = null === Gs || void 0 === Gs ? void 0 : Gs.name) && void 0 !== Ms ? Ms : ""), ks = (0, Ps.useRef)(ns), xs = (0, Ps.useRef)(""), Ls = ss => {
        ks.current = ss, Is(ss)
      }, [Ts, ls] = (0, Ps.useState)(null !== (qs = null === Gs || void 0 === Gs ? void 0 : Gs.description) && void 0 !== qs ? qs : ""), As = (0, Ps.useRef)(Ts), fs = (0, Ps.useRef)(""), Rs = ss => {
        As.current = ss, ls(ss)
      }, [ys, Cs] = (0, Ps.useState)(!1), {
        loading: es,
        error: hs,
        setError: Ns,
        onFiles: us
      } = (0, ds.h)((async ss => {
        const Ms = await (0, Os.loadPageShaderPackCompiler)();
        if (!Ms) return void Ns(Ws("shaderPack:compilerUnavailable"));
        const qs = await (0, is.g)(Ms, ss.files, !1);
        if (ps({
            pack: ss,
            validation: qs,
            sourceBytes: (0, bs.D)(ss.files)
          }), !Gs) {
          var Ps;
          if ("" !== ks.current.trim() && ks.current !== xs.current || (xs.current = (0, as.W)(ss.manifest.name.trim(), as.B), Ls(xs.current)), "" === As.current.trim() || As.current === fs.current) fs.current = (0, as.W)((null !== (Ps = ss.manifest.description) && void 0 !== Ps ? Ps : "").trim(), as.r), Rs(fs.current);
          Ks((ss => ss + 1))
        }
      })), Vs = !cs && !Es.isLoggedIn() && !Ys.c.offlineMode, ws = ns.trim(), rs = ws.length < as.F, ms = null !== Ss && !1 !== (null === (Xs = Ss.validation) || void 0 === Xs ? void 0 : Xs.ok) && !es && !rs && !Vs && !cs;
      return (0, ts.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, ts.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Gs ? Ws("shaderPackListing:uploadIntro", {
            minutes: String(as.I / 6e4)
          }) : Ws("shaderPackListing:publishIntro")
        }), (0, ts.jsx)(Qs, {}), Vs && (0, ts.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Ws("shaderPackListing:publishNeedsLogin")
        }), (0, ts.jsx)(ds.d, {
          busy: es,
          disabled: es || ys,
          onFiles: ss => {
            ps(null), us(ss)
          }
        }), Ss && (0, ts.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, ts.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Ss.pack.manifest.name
          }), (0, ts.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Ws("shaderPackListing:sizeValue", {
              kilobytes: String((0, Ds.Q)(Ss.sourceBytes))
            }), " \xb7", " ", Ws("shaderPackListing:filesValue", {
              files: String(Ss.pack.files.length)
            })]
          }), (0, ts.jsx)(Zs, {
            picked: Ss
          })]
        }), !Gs && (0, ts.jsxs)(ts.Fragment, {
          children: [(0, ts.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, ts.jsx)("span", {
              children: Ws("general:name")
            }), (0, ts.jsx)(Fs.e, {
              className: "ShaderPackPublishInput",
              defaultValue: ns,
              maxLength: as.B,
              onValueChange: Ls
            }, Hs), Ss && rs && (0, ts.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Ws("shaderPackListing:nameTooShort", {
                min: String(as.F)
              })
            })]
          }), (0, ts.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, ts.jsx)("span", {
              children: Ws("general:description")
            }), (0, ts.jsx)(Fs.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Ts,
              maxLength: as.r,
              onValueChange: Rs,
              useTextarea: !0
            }, Hs)]
          })]
        }), hs && (0, ts.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: hs
        }), (0, ts.jsxs)(vs.j, {
          className: "ShaderPackPublishButton",
          disabled: !ms,
          loading: ys,
          onClick: () => {
            !async function() {
              var ss;
              if (!Ss) return;
              const {
                name: Ms,
                description: qs
              } = null !== Gs && void 0 !== Gs ? Gs : {
                name: ws,
                description: Ts.trim()
              }, Ps = {
                packId: null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.packId) && void 0 !== ss ? ss : null,
                name: Ms,
                description: qs,
                apiVersion: Ss.pack.manifest.apiVersion,
                files: (0, bs.z)(Ss.pack.files),
                keepCircleShadows: !0 === Ss.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Ps)).byteLength > 1024 * as.T) Ns(Ws("shaderPackListing:publishTooBig", {
                kilobytes: String(as.T)
              }));
              else {
                Cs(!0), Ns(null);
                try {
                  Us(await os.e.publishShaderPack(Es, Ps))
                } catch (Ys) {
                  console.error("Failed to publish the shader pack", Ys), Ns((0, Ds.y)(Ys, Ws, "shaderPackListing:publishFailed"))
                } finally {
                  Cs(!1)
                }
              }
            }()
          },
          children: [(0, ts.jsx)(gs.c, {
            name: "upload"
          }), " ", Ws(Gs ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Zs(ss) {
      var Ms;
      let {
        picked: qs
      } = ss;
      const {
        t: Ps
      } = (0, Bs.H)(), {
        validation: as
      } = qs;
      if (null === as) return (0, ts.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Ps("shaderPackListing:publishUnchecked")
      });
      if (!as.ok) {
        const {
          forWarnings: ss,
          errors: Ms,
          warnings: qs
        } = (0, is.b)(as);
        return (0, ts.jsxs)(ts.Fragment, {
          children: [(0, ts.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, ts.jsx)(gs.c, {
              name: "triangle-exclamation"
            }), " ", Ps(ss ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, ts.jsx)(Xs.e, {
            diagnostics: Ms,
            more: as.moreErrors,
            t: Ps
          }), (0, ts.jsx)(Xs.i, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: qs,
            t: Ps
          })]
        })
      }
      return (0, ts.jsxs)(ts.Fragment, {
        children: [(0, ts.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, ts.jsx)(gs.c, {
            name: "circle-check"
          }), " ", Ps("shaderPackListing:publishReady")]
        }), (0, ts.jsx)(Xs.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: as.offInStrict,
          t: Ps
        }), (0, ts.jsx)(Xs.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (Ms = as.warnings) && void 0 !== Ms ? Ms : [],
          t: Ps
        })]
      })
    }
    const Us = "\0";

    function Qs() {
      const {
        t: ss
      } = (0, Bs.H)(), [Ms, qs] = ss("shaderPackListing:bloxdhubHelp", {
        site: Us
      }).split(Us);
      return (0, ts.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [Ms, (0, ts.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: as.h,
          target: "_blank",
          rel: "noopener noreferrer",
          children: as.d
        }), qs]
      })
    }
  },
  8299: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => zs
    });
    var Ps = qs(1855),
      as = qs(1785),
      Ys = qs(1467),
      bs = qs(8308),
      gs = qs(8287),
      vs = qs(8269),
      Fs = qs(1552);

    function zs() {
      const {
        t: ss
      } = (0, Ys.H)(), Ms = (0, Ps.useNavigatePreserveSearch)();
      return (0, gs.d)(), (0, Fs.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, Fs.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, Fs.jsx)(as.b, {
            onClick: () => {
              Ms(vs.U)
            },
            children: ss("shaderPackListing:backToPacks")
          })
        }), (0, Fs.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ss("shaderPackListing:publishTitle")
        }), (0, Fs.jsx)(bs.ShaderPackPublishForm, {
          existing: null,
          onPublished: ss => {
            Ms((0, vs.W)(ss.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);