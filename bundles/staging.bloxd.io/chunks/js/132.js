export const id = 132;
export const ids = [132, 137];
export const modules = {
  6844: (ss, Cs, ts) => {
    var ks = ts(6851);

    function os() {}

    function Es() {}
    Es.resetWarningCache = os, ss.exports = function() {
      function ss(ss, Cs, ts, os, Es, Ps) {
        if (Ps !== ks) {
          var Os = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Os.name = "Invariant Violation", Os
        }
      }

      function Cs() {
        return ss
      }
      ss.isRequired = ss;
      var ts = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: Cs,
        element: ss,
        elementType: ss,
        instanceOf: Cs,
        node: ss,
        objectOf: Cs,
        oneOf: Cs,
        oneOfType: Cs,
        shape: Cs,
        exact: Cs,
        checkPropTypes: Es,
        resetWarningCache: os
      };
      return ts.PropTypes = ts, ts
    }
  },
  6835: (ss, Cs, ts) => {
    ss.exports = ts(6844)()
  },
  6851: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6920: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps,
      h: () => hs
    });
    var ks = ts(49),
      os = ts(1766),
      Es = ts(1428),
      Ps = ts(91),
      Os = ts(5076),
      zs = ts(1516);

    function hs() {
      return !(0, Ps.isMobile)()
    }

    function ps(ss) {
      let {
        disabled: Cs,
        openFolderPicker: ts,
        onFiles: Ps
      } = ss;
      const {
        t: ps
      } = (0, Es.F)(), xs = (0, ks.useRef)(null);
      return (0, zs.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, zs.jsx)("input", {
          ref: xs,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ss) {
            const Cs = Array.from(ss.target.files);
            ss.target.value = "", Ps(Cs)
          }
        }), hs() && (0, zs.jsx)(os.c, {
          disabled: Cs,
          onClick: ts,
          children: ps("general:chooseFolder")
        }), (0, zs.jsx)(os.c, {
          disabled: Cs,
          onClick: () => {
            (0, Os.e)(xs.current)
          },
          children: ps("general:chooseZip")
        })]
      })
    }
  },
  8529: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      g: () => zs
    });
    var ks = ts(1679),
      os = ts(6917),
      Es = ts(1516);
    const Ps = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Os(ss) {
      let {
        diagnostics: Cs,
        more: ts = 0,
        t: ks
      } = ss;
      return (0, Es.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Cs.map(((ss, Cs) => {
          const ts = (0, os.f)(ss),
            Os = function(ss, Cs) {
              const ts = (0, os.b)(null !== ss && void 0 !== ss ? ss : []);
              if (0 === ts.length) return null;
              return ts.map((ss => ss.map((ss => Cs(Ps[ss]))).join(", "))).join("; ")
            }(ss.variants, ks);
          return (0, Es.jsxs)("li", {
            children: [ts && (0, Es.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: ts
            }), ss.message, Os && (0, Es.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: ks("shaderPack:onlyIn", {
                variants: Os
              })
            })]
          }, Cs)
        })), ts > 0 && (0, Es.jsx)("li", {
          children: ks("shaderPack:moreErrors", {
            count: String(ts)
          })
        })]
      })
    }

    function zs(ss) {
      let {
        className: Cs,
        label: ts,
        diagnostics: os,
        t: Ps
      } = ss;
      return 0 === os.length ? null : (0, Es.jsxs)(Es.Fragment, {
        children: [(0, Es.jsxs)("div", {
          className: Cs,
          children: [(0, Es.jsx)(ks.c, {
            name: "triangle-exclamation"
          }), " ", Ps(ts)]
        }), (0, Es.jsx)(Os, {
          diagnostics: os,
          t: Ps
        })]
      })
    }
  },
  8537: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Hs,
      h: () => Ts
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(6828),
      Os = ts(1778),
      zs = ts(1679),
      hs = ts(1428),
      ps = ts(8542),
      xs = ts(5107),
      Ds = ts(6917),
      qs = ts(6920),
      fs = ts(1516);

    function Hs(ss) {
      let {
        busy: Cs,
        disabled: ts,
        onFiles: ks
      } = ss;
      const {
        t: os
      } = (0, hs.F)(), {
        getRootProps: ps,
        getInputProps: xs,
        isDragActive: Ds,
        open: Hs
      } = (0, Ps.b)({
        onDrop: ks,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ts
      });
      return (0, fs.jsxs)("div", {
        ...ps({
          className: Es()("ShaderPackDropZone", {
            ActiveDrag: Ds,
            Disabled: ts
          })
        }),
        children: [(0, fs.jsx)("input", {
          ...xs({
            webkitdirectory: "true"
          })
        }), Cs && (0, fs.jsx)(Os.b, {}), !Cs && (0, fs.jsxs)(fs.Fragment, {
          children: [(0, fs.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, fs.jsx)(zs.c, {
              name: "up-from-bracket"
            })
          }), (0, fs.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: os((0, qs.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, fs.jsx)(qs.d, {
            disabled: ts,
            openFolderPicker: Hs,
            onFiles: ks
          })]
        })]
      })
    }

    function Ts(ss) {
      const {
        t: Cs
      } = (0, hs.F)(), [ts, os] = (0, ks.useState)(!1), [Es, Ps] = (0, ks.useState)(null), Os = (0, ks.useRef)(!1);
      return {
        loading: ts,
        error: Es,
        setError: Ps,
        onFiles: async function(ts) {
          if (!Os.current) {
            Os.current = !0, os(!0), Ps(null);
            try {
              await ss(await (0, ps.b)(ts))
            } catch (ks) {
              ks instanceof xs.d ? Ps((0, Ds.g)(Cs, ks.translationKey, ks.params)) : (console.error("Failed to load the shader pack", ks), Ps(Cs("shaderPack:unexpectedError")))
            } finally {
              Os.current = !1, os(!1)
            }
          }
        }
      }
    }
  },
  6917: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      f: () => Ps,
      g: () => Es
    });
    var ks = ts(4557);
    const os = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];

    function Es(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ks = {};
      for (const os in ts) ks[os] = `\0${os}\0`;
      return ss(Cs, ks).replace(/\0(\w+)\0/g, ((ss, Cs) => ts[Cs]))
    }

    function Ps(ss) {
      return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
    }

    function Os(ss) {
      const Cs = new Map(ss.map((ss => [zs(ss).join("."), ss])));
      if (0 === Cs.size) return [];
      const ts = ps([...Cs.values()]);
      return 0 === ts[0].length ? [] : ts
    }

    function zs(ss) {
      return os.map((Cs => Cs(ss)))
    }
    const hs = os.map((ss => new Set(ks.d.map(ss)).size));

    function ps(ss) {
      const Cs = os.map((Cs => new Set(ss.map(Cs)))),
        ts = Cs.reduce(((ss, Cs) => ss * Cs.size), 1),
        ks = Cs.every(((ss, Cs) => 1 === ss.size || ss.size === hs[Cs]));
      if (ts === ss.length && ks) return [os.filter(((ss, ts) => 1 === Cs[ts].size)).map((Cs => Cs(ss[0])))];
      let Es = null;
      for (let Ps = 0; Ps < os.length; Ps++) {
        if (1 === Cs[Ps].size) continue;
        const ts = xs(ss, os[Ps]).flatMap(ps);
        (null === Es || ts.length < Es.length) && (Es = ts)
      }
      return Es
    }

    function xs(ss, Cs) {
      const ts = new Map;
      for (const os of ss) {
        var ks;
        const ss = Cs(os);
        ts.set(ss, [...null !== (ks = ts.get(ss)) && void 0 !== ks ? ks : [], os])
      }
      return [...ts.values()]
    }
  },
  8521: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      ShaderPackPublishForm: () => Xs
    });
    var ks = ts(49),
      os = ts(8486),
      Es = ts(355),
      Ps = ts(4560),
      Os = ts(1679),
      zs = ts(1766),
      hs = ts(2025),
      ps = ts(1343),
      xs = ts(8529),
      Ds = ts(8537),
      qs = ts(1824),
      fs = ts(1428),
      Hs = ts(8550),
      Ts = ts(8579),
      Ms = ts(8484),
      ws = ts(1516);

    function Xs(ss) {
      var Cs, ts, xs;
      let {
        existing: Xs,
        onPublished: Ss
      } = ss;
      const {
        t: ns
      } = (0, fs.F)(), {
        userContext: vs,
        isUserContextUpdating: ls
      } = (0, ps.b)(), [Vs, Gs] = (0, ks.useState)(null), [as, Fs] = (0, ks.useState)(0), [Bs, bs] = (0, ks.useState)(null !== (Cs = null === Xs || void 0 === Xs ? void 0 : Xs.name) && void 0 !== Cs ? Cs : ""), cs = (0, ks.useRef)(Bs), Ks = (0, ks.useRef)(""), Rs = ss => {
        cs.current = ss, bs(ss)
      }, [Ls, gs] = (0, ks.useState)(null !== (ts = null === Xs || void 0 === Xs ? void 0 : Xs.description) && void 0 !== ts ? ts : ""), Us = (0, ks.useRef)(Ls), ys = (0, ks.useRef)(""), Ws = ss => {
        Us.current = ss, gs(ss)
      }, [is, rs] = (0, ks.useState)(!1), {
        loading: Zs,
        error: Qs,
        setError: Is,
        onFiles: Ys
      } = (0, Ds.h)((async ss => {
        const Cs = await (0, Hs.loadPageShaderPackCompiler)();
        if (!Cs) return void Is(ns("shaderPack:compilerUnavailable"));
        const ts = await (0, Ts.g)(Cs, ss.files, !1);
        if (Gs({
            pack: ss,
            validation: ts,
            sourceBytes: (0, Ps.z)(ss.files)
          }), !Xs) {
          var ks;
          if ("" !== cs.current.trim() && cs.current !== Ks.current || (Ks.current = (0, os.S)(ss.manifest.name.trim(), os.F), Rs(Ks.current)), "" === Us.current.trim() || Us.current === ys.current) ys.current = (0, os.S)((null !== (ks = ss.manifest.description) && void 0 !== ks ? ks : "").trim(), os.t), Ws(ys.current);
          Fs((ss => ss + 1))
        }
      })), ds = !ls && !vs.isLoggedIn() && !Es.c.offlineMode, es = Bs.trim(), Ns = es.length < os.G, ms = null !== Vs && !1 !== (null === (xs = Vs.validation) || void 0 === xs ? void 0 : xs.ok) && !Zs && !Ns && !ds && !ls;
      return (0, ws.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, ws.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Xs ? ns("shaderPackListing:uploadIntro", {
            minutes: String(os.L / 6e4)
          }) : ns("shaderPackListing:publishIntro")
        }), (0, ws.jsx)(us, {}), ds && (0, ws.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: ns("shaderPackListing:publishNeedsLogin")
        }), (0, ws.jsx)(Ds.e, {
          busy: Zs,
          disabled: Zs || is,
          onFiles: ss => {
            Gs(null), Ys(ss)
          }
        }), Vs && (0, ws.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, ws.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Vs.pack.manifest.name
          }), (0, ws.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [ns("shaderPackListing:sizeValue", {
              kilobytes: String((0, Ms.G)(Vs.sourceBytes))
            }), " \xb7", " ", ns("shaderPackListing:filesValue", {
              files: String(Vs.pack.files.length)
            })]
          }), (0, ws.jsx)(As, {
            picked: Vs
          })]
        }), !Xs && (0, ws.jsxs)(ws.Fragment, {
          children: [(0, ws.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, ws.jsx)("span", {
              children: ns("general:name")
            }), (0, ws.jsx)(hs.c, {
              className: "ShaderPackPublishInput",
              defaultValue: Bs,
              maxLength: os.F,
              onValueChange: Rs
            }, as), Vs && Ns && (0, ws.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: ns("shaderPackListing:nameTooShort", {
                min: String(os.G)
              })
            })]
          }), (0, ws.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, ws.jsx)("span", {
              children: ns("general:description")
            }), (0, ws.jsx)(hs.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Ls,
              maxLength: os.t,
              onValueChange: Ws,
              useTextarea: !0
            }, as)]
          })]
        }), Qs && (0, ws.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Qs
        }), (0, ws.jsxs)(zs.h, {
          className: "ShaderPackPublishButton",
          disabled: !ms,
          loading: is,
          onClick: () => {
            !async function() {
              var ss;
              if (!Vs) return;
              const {
                name: Cs,
                description: ts
              } = null !== Xs && void 0 !== Xs ? Xs : {
                name: es,
                description: Ls.trim()
              }, ks = {
                packId: null !== (ss = null === Xs || void 0 === Xs ? void 0 : Xs.packId) && void 0 !== ss ? ss : null,
                name: Cs,
                description: ts,
                apiVersion: Vs.pack.manifest.apiVersion,
                files: (0, Ps.x)(Vs.pack.files),
                keepCircleShadows: !0 === Vs.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(ks)).byteLength > 1024 * os.R) Is(ns("shaderPackListing:publishTooBig", {
                kilobytes: String(os.R)
              }));
              else {
                rs(!0), Is(null);
                try {
                  Ss(await qs.e.publishShaderPack(vs, ks))
                } catch (Es) {
                  console.error("Failed to publish the shader pack", Es), Is((0, Ms.u)(Es, ns, "shaderPackListing:publishFailed"))
                } finally {
                  rs(!1)
                }
              }
            }()
          },
          children: [(0, ws.jsx)(Os.c, {
            name: "upload"
          }), " ", ns(Xs ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function As(ss) {
      var Cs;
      let {
        picked: ts
      } = ss;
      const {
        t: ks
      } = (0, fs.F)(), {
        validation: os
      } = ts;
      if (null === os) return (0, ws.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: ks("shaderPackListing:publishUnchecked")
      });
      if (!os.ok) {
        const {
          forWarnings: ss,
          errors: Cs,
          warnings: ts
        } = (0, Ts.d)(os);
        return (0, ws.jsxs)(ws.Fragment, {
          children: [(0, ws.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, ws.jsx)(Os.c, {
              name: "triangle-exclamation"
            }), " ", ks(ss ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, ws.jsx)(xs.c, {
            diagnostics: Cs,
            more: os.moreErrors,
            t: ks
          }), (0, ws.jsx)(xs.g, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: ts,
            t: ks
          })]
        })
      }
      return (0, ws.jsxs)(ws.Fragment, {
        children: [(0, ws.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, ws.jsx)(Os.c, {
            name: "circle-check"
          }), " ", ks("shaderPackListing:publishReady")]
        }), (0, ws.jsx)(xs.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: os.offInStrict,
          t: ks
        }), (0, ws.jsx)(xs.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (Cs = os.warnings) && void 0 !== Cs ? Cs : [],
          t: ks
        })]
      })
    }
    const Ss = "\0";

    function us() {
      const {
        t: ss
      } = (0, fs.F)(), [Cs, ts] = ss("shaderPackListing:bloxdhubHelp", {
        site: Ss
      }).split(Ss);
      return (0, ws.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [Cs, (0, ws.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: os.h,
          target: "_blank",
          rel: "noopener noreferrer",
          children: os.c
        }), ts]
      })
    }
  },
  8514: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => ps
    });
    var ks = ts(1839),
      os = ts(1766),
      Es = ts(1428),
      Ps = ts(8521),
      Os = ts(8501),
      zs = ts(8484),
      hs = ts(1516);

    function ps() {
      const {
        t: ss
      } = (0, Es.F)(), Cs = (0, ks.useNavigatePreserveSearch)();
      return (0, Os.d)(), (0, hs.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, hs.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, hs.jsx)(os.b, {
            onClick: () => {
              Cs(zs.L)
            },
            children: ss("shaderPackListing:backToPacks")
          })
        }), (0, hs.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ss("shaderPackListing:publishTitle")
        }), (0, hs.jsx)(Ps.ShaderPackPublishForm, {
          existing: null,
          onPublished: ss => {
            Cs((0, zs.S)(ss.packId), {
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