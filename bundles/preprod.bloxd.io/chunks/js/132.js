export const id = 132;
export const ids = [132, 137];
export const modules = {
  6770: (ss, ds, xs) => {
    var fs = xs(6778);

    function Bs() {}

    function Gs() {}
    Gs.resetWarningCache = Bs, ss.exports = function() {
      function ss(ss, ds, xs, Bs, Gs, Ys) {
        if (Ys !== fs) {
          var Xs = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Xs.name = "Invariant Violation", Xs
        }
      }

      function ds() {
        return ss
      }
      ss.isRequired = ss;
      var xs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: ds,
        element: ss,
        elementType: ss,
        instanceOf: ds,
        node: ss,
        objectOf: ds,
        oneOf: ds,
        oneOfType: ds,
        shape: ds,
        exact: ds,
        checkPropTypes: Gs,
        resetWarningCache: Bs
      };
      return xs.PropTypes = xs, xs
    }
  },
  6768: (ss, ds, xs) => {
    ss.exports = xs(6770)()
  },
  6778: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6843: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      f: () => Es
    });
    var fs = xs(66),
      Bs = xs(1774),
      Gs = xs(1418),
      Ys = xs(117),
      Xs = xs(5027),
      rs = xs(1518);

    function Es() {
      return !(0, Ys.isMobile)()
    }

    function qs(ss) {
      let {
        disabled: ds,
        openFolderPicker: xs,
        onFiles: Ys
      } = ss;
      const {
        t: qs
      } = (0, Gs.I)(), Ns = (0, fs.useRef)(null);
      return (0, rs.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, rs.jsx)("input", {
          ref: Ns,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ss) {
            const ds = Array.from(ss.target.files);
            ss.target.value = "", Ys(ds)
          }
        }), Es() && (0, rs.jsx)(Bs.e, {
          disabled: ds,
          onClick: xs,
          children: qs("general:chooseFolder")
        }), (0, rs.jsx)(Bs.e, {
          disabled: ds,
          onClick: () => {
            (0, Xs.e)(Ns.current)
          },
          children: qs("general:chooseZip")
        })]
      })
    }
  },
  8378: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      f: () => rs
    });
    var fs = xs(1676),
      Bs = xs(6841),
      Gs = xs(1518);
    const Ys = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Xs(ss) {
      let {
        diagnostics: ds,
        more: xs = 0,
        t: fs
      } = ss;
      return (0, Gs.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [ds.map(((ss, ds) => {
          const xs = (0, Bs.g)(ss),
            Xs = function(ss, ds) {
              const xs = (0, Bs.e)(null !== ss && void 0 !== ss ? ss : []);
              if (0 === xs.length) return null;
              return xs.map((ss => ss.map((ss => ds(Ys[ss]))).join(", "))).join("; ")
            }(ss.variants, fs);
          return (0, Gs.jsxs)("li", {
            children: [xs && (0, Gs.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: xs
            }), ss.message, Xs && (0, Gs.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: fs("shaderPack:onlyIn", {
                variants: Xs
              })
            })]
          }, ds)
        })), xs > 0 && (0, Gs.jsx)("li", {
          children: fs("shaderPack:moreErrors", {
            count: String(xs)
          })
        })]
      })
    }

    function rs(ss) {
      let {
        className: ds,
        label: xs,
        diagnostics: Bs,
        t: Ys
      } = ss;
      return 0 === Bs.length ? null : (0, Gs.jsxs)(Gs.Fragment, {
        children: [(0, Gs.jsxs)("div", {
          className: ds,
          children: [(0, Gs.jsx)(fs.e, {
            name: "triangle-exclamation"
          }), " ", Ys(xs)]
        }), (0, Gs.jsx)(Xs, {
          diagnostics: Bs,
          t: Ys
        })]
      })
    }
  },
  8382: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Vs,
      i: () => Fs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(6764),
      Xs = xs(1787),
      rs = xs(1676),
      Es = xs(1418),
      qs = xs(8388),
      Ns = xs(5054),
      Ks = xs(6841),
      ws = xs(6843),
      Ls = xs(1518);

    function Vs(ss) {
      let {
        busy: ds,
        disabled: xs,
        onFiles: fs
      } = ss;
      const {
        t: Bs
      } = (0, Es.I)(), {
        getRootProps: qs,
        getInputProps: Ns,
        isDragActive: Ks,
        open: Vs
      } = (0, Ys.d)({
        onDrop: fs,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: xs
      });
      return (0, Ls.jsxs)("div", {
        ...qs({
          className: Gs()("ShaderPackDropZone", {
            ActiveDrag: Ks,
            Disabled: xs
          })
        }),
        children: [(0, Ls.jsx)("input", {
          ...Ns({
            webkitdirectory: "true"
          })
        }), ds && (0, Ls.jsx)(Xs.d, {}), !ds && (0, Ls.jsxs)(Ls.Fragment, {
          children: [(0, Ls.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Ls.jsx)(rs.e, {
              name: "up-from-bracket"
            })
          }), (0, Ls.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Bs((0, ws.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Ls.jsx)(ws.b, {
            disabled: xs,
            openFolderPicker: Vs,
            onFiles: fs
          })]
        })]
      })
    }

    function Fs(ss) {
      const {
        t: ds
      } = (0, Es.I)(), [xs, Bs] = (0, fs.useState)(!1), [Gs, Ys] = (0, fs.useState)(null), Xs = (0, fs.useRef)(!1);
      return {
        loading: xs,
        error: Gs,
        setError: Ys,
        onFiles: async function(xs) {
          if (!Xs.current) {
            Xs.current = !0, Bs(!0), Ys(null);
            try {
              await ss(await (0, qs.e)(xs))
            } catch (fs) {
              fs instanceof Ns.d ? Ys((0, Ks.j)(ds, fs.translationKey, fs.params)) : (console.error("Failed to load the shader pack", fs), Ys(ds("shaderPack:unexpectedError")))
            } finally {
              Xs.current = !1, Bs(!1)
            }
          }
        }
      }
    }
  },
  6841: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      g: () => Ys,
      j: () => Gs
    });
    var fs = xs(4507);
    const Bs = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];

    function Gs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const fs = {};
      for (const Bs in xs) fs[Bs] = `\0${Bs}\0`;
      return ss(ds, fs).replace(/\0(\w+)\0/g, ((ss, ds) => xs[ds]))
    }

    function Ys(ss) {
      return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
    }

    function Xs(ss) {
      const ds = new Map(ss.map((ss => [rs(ss).join("."), ss])));
      if (0 === ds.size) return [];
      const xs = qs([...ds.values()]);
      return 0 === xs[0].length ? [] : xs
    }

    function rs(ss) {
      return Bs.map((ds => ds(ss)))
    }
    const Es = Bs.map((ss => new Set(fs.f.map(ss)).size));

    function qs(ss) {
      const ds = Bs.map((ds => new Set(ss.map(ds)))),
        xs = ds.reduce(((ss, ds) => ss * ds.size), 1),
        fs = ds.every(((ss, ds) => 1 === ss.size || ss.size === Es[ds]));
      if (xs === ss.length && fs) return [Bs.filter(((ss, xs) => 1 === ds[xs].size)).map((ds => ds(ss[0])))];
      let Gs = null;
      for (let Ys = 0; Ys < Bs.length; Ys++) {
        if (1 === ds[Ys].size) continue;
        const xs = Ns(ss, Bs[Ys]).flatMap(qs);
        (null === Gs || xs.length < Gs.length) && (Gs = xs)
      }
      return Gs
    }

    function Ns(ss, ds) {
      const xs = new Map;
      for (const Bs of ss) {
        var fs;
        const ss = ds(Bs);
        xs.set(ss, [...null !== (fs = xs.get(ss)) && void 0 !== fs ? fs : [], Bs])
      }
      return [...xs.values()]
    }
  },
  8373: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      ShaderPackPublishForm: () => ps
    });
    var fs = xs(66),
      Bs = xs(8337),
      Gs = xs(418),
      Ys = xs(4511),
      Xs = xs(1676),
      rs = xs(1774),
      Es = xs(2030),
      qs = xs(1331),
      Ns = xs(8378),
      Ks = xs(8382),
      ws = xs(1831),
      Ls = xs(1418),
      Vs = xs(8393),
      Fs = xs(8416),
      is = xs(8329),
      Os = xs(1518);

    function ps(ss) {
      var ds, xs, Ns;
      let {
        existing: ps,
        onPublished: gs
      } = ss;
      const {
        t: Rs
      } = (0, Ls.I)(), {
        userContext: Ss,
        isUserContextUpdating: bs
      } = (0, qs.d)(), [Ws, cs] = (0, fs.useState)(null), [Hs, vs] = (0, fs.useState)(0), [Us, Ts] = (0, fs.useState)(null !== (ds = null === ps || void 0 === ps ? void 0 : ps.name) && void 0 !== ds ? ds : ""), ys = (0, fs.useRef)(Us), Zs = (0, fs.useRef)(""), Cs = ss => {
        ys.current = ss, Ts(ss)
      }, [As, zs] = (0, fs.useState)(null !== (xs = null === ps || void 0 === ps ? void 0 : ps.description) && void 0 !== xs ? xs : ""), as = (0, fs.useRef)(As), ls = (0, fs.useRef)(""), os = ss => {
        as.current = ss, zs(ss)
      }, [ms, Is] = (0, fs.useState)(!1), {
        loading: Qs,
        error: ks,
        setError: Ps,
        onFiles: ns
      } = (0, Ks.i)((async ss => {
        const ds = await (0, Vs.loadPageShaderPackCompiler)();
        if (!ds) return void Ps(Rs("shaderPack:compilerUnavailable"));
        const xs = await (0, Fs.i)(ds, ss.files, !1);
        if (cs({
            pack: ss,
            validation: xs,
            sourceBytes: (0, Ys.y)(ss.files)
          }), !ps) {
          var fs;
          if ("" !== ys.current.trim() && ys.current !== Zs.current || (Zs.current = (0, Bs.X)(ss.manifest.name.trim(), Bs.G), Cs(Zs.current)), "" === as.current.trim() || as.current === ls.current) ls.current = (0, Bs.X)((null !== (fs = ss.manifest.description) && void 0 !== fs ? fs : "").trim(), Bs.t), os(ls.current);
          vs((ss => ss + 1))
        }
      })), Ms = !bs && !Ss.isLoggedIn() && !Gs.d.offlineMode, ts = Us.trim(), hs = ts.length < Bs.I, Ds = null !== Ws && !1 !== (null === (Ns = Ws.validation) || void 0 === Ns ? void 0 : Ns.ok) && !Qs && !hs && !Ms && !bs;
      return (0, Os.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, Os.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: ps ? Rs("shaderPackListing:uploadIntro", {
            minutes: String(Bs.P / 6e4)
          }) : Rs("shaderPackListing:publishIntro")
        }), (0, Os.jsx)(es, {}), Ms && (0, Os.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Rs("shaderPackListing:publishNeedsLogin")
        }), (0, Os.jsx)(Ks.e, {
          busy: Qs,
          disabled: Qs || ms,
          onFiles: ss => {
            cs(null), ns(ss)
          }
        }), Ws && (0, Os.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, Os.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Ws.pack.manifest.name
          }), (0, Os.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Rs("shaderPackListing:sizeValue", {
              kilobytes: String((0, is.R)(Ws.sourceBytes))
            }), " \xb7", " ", Rs("shaderPackListing:filesValue", {
              files: String(Ws.pack.files.length)
            })]
          }), (0, Os.jsx)(us, {
            picked: Ws
          })]
        }), !ps && (0, Os.jsxs)(Os.Fragment, {
          children: [(0, Os.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Os.jsx)("span", {
              children: Rs("general:name")
            }), (0, Os.jsx)(Es.e, {
              className: "ShaderPackPublishInput",
              defaultValue: Us,
              maxLength: Bs.G,
              onValueChange: Cs
            }, Hs), Ws && hs && (0, Os.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Rs("shaderPackListing:nameTooShort", {
                min: String(Bs.I)
              })
            })]
          }), (0, Os.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Os.jsx)("span", {
              children: Rs("general:description")
            }), (0, Os.jsx)(Es.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: As,
              maxLength: Bs.t,
              onValueChange: os,
              useTextarea: !0
            }, Hs)]
          })]
        }), ks && (0, Os.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: ks
        }), (0, Os.jsxs)(rs.l, {
          className: "ShaderPackPublishButton",
          disabled: !Ds,
          loading: ms,
          onClick: () => {
            !async function() {
              var ss;
              if (!Ws) return;
              const {
                name: ds,
                description: xs
              } = null !== ps && void 0 !== ps ? ps : {
                name: ts,
                description: As.trim()
              }, fs = {
                packId: null !== (ss = null === ps || void 0 === ps ? void 0 : ps.packId) && void 0 !== ss ? ss : null,
                name: ds,
                description: xs,
                apiVersion: Ws.pack.manifest.apiVersion,
                files: (0, Ys.x)(Ws.pack.files),
                keepCircleShadows: !0 === Ws.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(fs)).byteLength > 1024 * Bs.T) Ps(Rs("shaderPackListing:publishTooBig", {
                kilobytes: String(Bs.T)
              }));
              else {
                Is(!0), Ps(null);
                try {
                  gs(await ws.b.publishShaderPack(Ss, fs))
                } catch (Gs) {
                  console.error("Failed to publish the shader pack", Gs), Ps((0, is.z)(Gs, Rs, "shaderPackListing:publishFailed"))
                } finally {
                  Is(!1)
                }
              }
            }()
          },
          children: [(0, Os.jsx)(Xs.e, {
            name: "upload"
          }), " ", Rs(ps ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function us(ss) {
      var ds;
      let {
        picked: xs
      } = ss;
      const {
        t: fs
      } = (0, Ls.I)(), {
        validation: Bs
      } = xs;
      if (null === Bs) return (0, Os.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: fs("shaderPackListing:publishUnchecked")
      });
      if (!Bs.ok) {
        const {
          forWarnings: ss,
          errors: ds,
          warnings: xs
        } = (0, Fs.e)(Bs);
        return (0, Os.jsxs)(Os.Fragment, {
          children: [(0, Os.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, Os.jsx)(Xs.e, {
              name: "triangle-exclamation"
            }), " ", fs(ss ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, Os.jsx)(Ns.b, {
            diagnostics: ds,
            more: Bs.moreErrors,
            t: fs
          }), (0, Os.jsx)(Ns.f, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: xs,
            t: fs
          })]
        })
      }
      return (0, Os.jsxs)(Os.Fragment, {
        children: [(0, Os.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, Os.jsx)(Xs.e, {
            name: "circle-check"
          }), " ", fs("shaderPackListing:publishReady")]
        }), (0, Os.jsx)(Ns.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Bs.offInStrict,
          t: fs
        }), (0, Os.jsx)(Ns.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (ds = Bs.warnings) && void 0 !== ds ? ds : [],
          t: fs
        })]
      })
    }
    const gs = "\0";

    function es() {
      const {
        t: ss
      } = (0, Ls.I)(), [ds, xs] = ss("shaderPackListing:bloxdhubHelp", {
        site: gs
      }).split(gs);
      return (0, Os.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [ds, (0, Os.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: Bs.h,
          target: "_blank",
          rel: "noopener noreferrer",
          children: Bs.b
        }), xs]
      })
    }
  },
  8367: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => qs
    });
    var fs = xs(1852),
      Bs = xs(1774),
      Gs = xs(1418),
      Ys = xs(8373),
      Xs = xs(8350),
      rs = xs(8329),
      Es = xs(1518);

    function qs() {
      const {
        t: ss
      } = (0, Gs.I)(), ds = (0, fs.useNavigatePreserveSearch)();
      return (0, Xs.b)(), (0, Es.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, Es.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, Es.jsx)(Bs.d, {
            onClick: () => {
              ds(rs.W)
            },
            children: ss("shaderPackListing:backToPacks")
          })
        }), (0, Es.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ss("shaderPackListing:publishTitle")
        }), (0, Es.jsx)(Ys.ShaderPackPublishForm, {
          existing: null,
          onPublished: ss => {
            ds((0, rs.$)(ss.packId), {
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