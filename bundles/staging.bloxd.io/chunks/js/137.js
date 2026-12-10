export const id = 137;
export const ids = [137, 142];
export const modules = {
  7247: (ss, ws, Gs) => {
    var us = Gs(7252);

    function ns() {}

    function cs() {}
    cs.resetWarningCache = ns, ss.exports = function() {
      function ss(ss, ws, Gs, ns, cs, Es) {
        if (Es !== us) {
          var Ks = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ks.name = "Invariant Violation", Ks
        }
      }

      function ws() {
        return ss
      }
      ss.isRequired = ss;
      var Gs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: ws,
        element: ss,
        elementType: ss,
        instanceOf: ws,
        node: ss,
        objectOf: ws,
        oneOf: ws,
        oneOfType: ws,
        shape: ws,
        exact: ws,
        checkPropTypes: cs,
        resetWarningCache: ns
      };
      return Gs.PropTypes = Gs, Gs
    }
  },
  7244: (ss, ws, Gs) => {
    ss.exports = Gs(7247)()
  },
  7252: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7322: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      e: () => os
    });
    var us = Gs(67),
      ns = Gs(1733),
      cs = Gs(1389),
      Es = Gs(100),
      Ks = Gs(5461),
      bs = Gs(1481);

    function os() {
      return !(0, Es.isMobile)()
    }

    function Zs(ss) {
      let {
        disabled: ws,
        openFolderPicker: Gs,
        onFiles: Es
      } = ss;
      const {
        t: Zs
      } = (0, cs.B)(), Us = (0, us.useRef)(null);
      return (0, bs.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, bs.jsx)("input", {
          ref: Us,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ss) {
            const ws = Array.from(ss.target.files);
            ss.target.value = "", Es(ws)
          }
        }), os() && (0, bs.jsx)(ns.h, {
          disabled: ws,
          onClick: Gs,
          children: Zs("general:chooseFolder")
        }), (0, bs.jsx)(ns.h, {
          disabled: ws,
          onClick: () => {
            (0, Ks.f)(Us.current)
          },
          children: Zs("general:chooseZip")
        })]
      })
    }
  },
  8854: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      d: () => bs
    });
    var us = Gs(1656),
      ns = Gs(7314),
      cs = Gs(1481);
    const Es = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Ks(ss) {
      let {
        diagnostics: ws,
        more: Gs = 0,
        t: us
      } = ss;
      return (0, cs.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [ws.map(((ss, ws) => {
          const Gs = (0, ns.h)(ss),
            Ks = function(ss, ws) {
              const Gs = (0, ns.e)(null !== ss && void 0 !== ss ? ss : []);
              if (0 === Gs.length) return null;
              return Gs.map((ss => ss.map((ss => ws(Es[ss]))).join(", "))).join("; ")
            }(ss.variants, us);
          return (0, cs.jsxs)("li", {
            children: [Gs && (0, cs.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Gs
            }), ss.message, Ks && (0, cs.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: us("shaderPack:onlyIn", {
                variants: Ks
              })
            })]
          }, ws)
        })), Gs > 0 && (0, cs.jsx)("li", {
          children: us("shaderPack:moreErrors", {
            count: String(Gs)
          })
        })]
      })
    }

    function bs(ss) {
      let {
        className: ws,
        label: Gs,
        diagnostics: ns,
        t: Es
      } = ss;
      return 0 === ns.length ? null : (0, cs.jsxs)(cs.Fragment, {
        children: [(0, cs.jsxs)("div", {
          className: ws,
          children: [(0, cs.jsx)(us.e, {
            name: "triangle-exclamation"
          }), " ", Es(Gs)]
        }), (0, cs.jsx)(Ks, {
          diagnostics: ns,
          t: Es
        })]
      })
    }
  },
  8863: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ks,
      c: () => Qs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(7242),
      Ks = Gs(1749),
      bs = Gs(1656),
      os = Gs(1389),
      Zs = Gs(8871),
      Us = Gs(5506),
      Ps = Gs(7314),
      xs = Gs(7322),
      qs = Gs(1481);

    function ks(ss) {
      let {
        busy: ws,
        disabled: Gs,
        onFiles: us
      } = ss;
      const {
        t: ns
      } = (0, os.B)(), {
        getRootProps: Zs,
        getInputProps: Us,
        isDragActive: Ps,
        open: ks
      } = (0, Es.c)({
        onDrop: us,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Gs
      });
      return (0, qs.jsxs)("div", {
        ...Zs({
          className: cs()("ShaderPackDropZone", {
            ActiveDrag: Ps,
            Disabled: Gs
          })
        }),
        children: [(0, qs.jsx)("input", {
          ...Us({
            webkitdirectory: "true"
          })
        }), ws && (0, qs.jsx)(Ks.d, {}), !ws && (0, qs.jsxs)(qs.Fragment, {
          children: [(0, qs.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, qs.jsx)(bs.e, {
              name: "up-from-bracket"
            })
          }), (0, qs.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: ns((0, xs.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, qs.jsx)(xs.d, {
            disabled: Gs,
            openFolderPicker: ks,
            onFiles: us
          })]
        })]
      })
    }

    function Qs(ss) {
      const {
        t: ws
      } = (0, os.B)(), [Gs, ns] = (0, us.useState)(!1), [cs, Es] = (0, us.useState)(null), Ks = (0, us.useRef)(!1);
      return {
        loading: Gs,
        error: cs,
        setError: Es,
        onFiles: async function(Gs) {
          if (!Ks.current) {
            Ks.current = !0, ns(!0), Es(null);
            try {
              await ss(await (0, Zs.d)(Gs))
            } catch (us) {
              us instanceof Us.e ? Es((0, Ps.k)(ws, us.translationKey, us.params)) : (console.error("Failed to load the shader pack", us), Es(ws("shaderPack:unexpectedError")))
            } finally {
              Ks.current = !1, ns(!1)
            }
          }
        }
      }
    }
  },
  7314: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      h: () => Es,
      k: () => cs
    });
    var us = Gs(5165);
    const ns = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];

    function cs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const us = {};
      for (const ns in Gs) us[ns] = `\0${ns}\0`;
      return ss(ws, us).replace(/\0(\w+)\0/g, ((ss, ws) => Gs[ws]))
    }

    function Es(ss) {
      return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
    }

    function Ks(ss) {
      const ws = new Map(ss.map((ss => [bs(ss).join("."), ss])));
      if (0 === ws.size) return [];
      const Gs = Zs([...ws.values()]);
      return 0 === Gs[0].length ? [] : Gs
    }

    function bs(ss) {
      return ns.map((ws => ws(ss)))
    }
    const os = ns.map((ss => new Set(us.h.map(ss)).size));

    function Zs(ss) {
      const ws = ns.map((ws => new Set(ss.map(ws)))),
        Gs = ws.reduce(((ss, ws) => ss * ws.size), 1),
        us = ws.every(((ss, ws) => 1 === ss.size || ss.size === os[ws]));
      if (Gs === ss.length && us) return [ns.filter(((ss, Gs) => 1 === ws[Gs].size)).map((ws => ws(ss[0])))];
      let cs = null;
      for (let Es = 0; Es < ns.length; Es++) {
        if (1 === ws[Es].size) continue;
        const Gs = Us(ss, ns[Es]).flatMap(Zs);
        (null === cs || Gs.length < cs.length) && (cs = Gs)
      }
      return cs
    }

    function Us(ss, ws) {
      const Gs = new Map;
      for (const ns of ss) {
        var us;
        const ss = ws(ns);
        Gs.set(ss, [...null !== (us = Gs.get(ss)) && void 0 !== us ? us : [], ns])
      }
      return [...Gs.values()]
    }
  },
  8851: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      ShaderPackPublishForm: () => Cs
    });
    var us = Gs(67),
      ns = Gs(8819),
      cs = Gs(367),
      Es = Gs(5168),
      Ks = Gs(1656),
      bs = Gs(1733),
      os = Gs(2034),
      Zs = Gs(1311),
      Us = Gs(8854),
      Ps = Gs(8863),
      xs = Gs(1798),
      qs = Gs(1389),
      ks = Gs(8875),
      Qs = Gs(8909),
      Ms = Gs(8810),
      ls = Gs(1481);

    function Cs(ss) {
      var ws, Gs, Us;
      let {
        existing: Cs,
        onPublished: gs
      } = ss;
      const {
        t: Ds
      } = (0, qs.B)(), {
        userContext: ys,
        isUserContextUpdating: Fs
      } = (0, Zs.d)(), [zs, Os] = (0, us.useState)(null), [Is, es] = (0, us.useState)(0), [Bs, Hs] = (0, us.useState)(null !== (ws = null === Cs || void 0 === Cs ? void 0 : Cs.name) && void 0 !== ws ? ws : ""), Ts = (0, us.useRef)(Bs), hs = (0, us.useRef)(""), Ss = ss => {
        Ts.current = ss, Hs(ss)
      }, [ts, Rs] = (0, us.useState)(null !== (Gs = null === Cs || void 0 === Cs ? void 0 : Cs.description) && void 0 !== Gs ? Gs : ""), Ws = (0, us.useRef)(ts), Vs = (0, us.useRef)(""), Ls = ss => {
        Ws.current = ss, Rs(ss)
      }, [ps, vs] = (0, us.useState)(!1), {
        loading: Ys,
        error: as,
        setError: fs,
        onFiles: Ns
      } = (0, Ps.c)((async ss => {
        const ws = await (0, ks.loadPageShaderPackCompiler)();
        if (!ws) return void fs(Ds("shaderPack:compilerUnavailable"));
        const Gs = await (0, Qs.h)(ws, ss.files, !1);
        if (Os({
            pack: ss,
            validation: Gs,
            sourceBytes: (0, Es.z)(ss.files)
          }), !Cs) {
          var us;
          if ("" !== Ts.current.trim() && Ts.current !== hs.current || (hs.current = (0, ns.Q)(ss.manifest.name.trim(), ns.A), Ss(hs.current)), "" === Ws.current.trim() || Ws.current === Vs.current) Vs.current = (0, ns.Q)((null !== (us = ss.manifest.description) && void 0 !== us ? us : "").trim(), ns.s), Ls(Vs.current);
          es((ss => ss + 1))
        }
      })), Xs = !Fs && !ys.isLoggedIn() && !cs.e.offlineMode, As = Bs.trim(), ds = As.length < ns.D, is = null !== zs && !1 !== (null === (Us = zs.validation) || void 0 === Us ? void 0 : Us.ok) && !Ys && !ds && !Xs && !Fs;
      return (0, ls.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, ls.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Cs ? Ds("shaderPackListing:uploadIntro", {
            minutes: String(ns.G / 6e4)
          }) : Ds("shaderPackListing:publishIntro")
        }), (0, ls.jsx)(rs, {}), Xs && (0, ls.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Ds("shaderPackListing:publishNeedsLogin")
        }), (0, ls.jsx)(Ps.b, {
          busy: Ys,
          disabled: Ys || ps,
          onFiles: ss => {
            Os(null), Ns(ss)
          }
        }), zs && (0, ls.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, ls.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: zs.pack.manifest.name
          }), (0, ls.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Ds("shaderPackListing:sizeValue", {
              kilobytes: String((0, Ms.R)(zs.sourceBytes))
            }), " \xb7", " ", Ds("shaderPackListing:filesValue", {
              files: String(zs.pack.files.length)
            })]
          }), (0, ls.jsx)(ms, {
            picked: zs
          })]
        }), !Cs && (0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, ls.jsx)("span", {
              children: Ds("general:name")
            }), (0, ls.jsx)(os.c, {
              className: "ShaderPackPublishInput",
              defaultValue: Bs,
              maxLength: ns.A,
              onValueChange: Ss
            }, Is), zs && ds && (0, ls.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Ds("shaderPackListing:nameTooShort", {
                min: String(ns.D)
              })
            })]
          }), (0, ls.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, ls.jsx)("span", {
              children: Ds("general:description")
            }), (0, ls.jsx)(os.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: ts,
              maxLength: ns.s,
              onValueChange: Ls,
              useTextarea: !0
            }, Is)]
          })]
        }), as && (0, ls.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: as
        }), (0, ls.jsxs)(bs.q, {
          className: "ShaderPackPublishButton",
          disabled: !is,
          loading: ps,
          onClick: () => {
            !async function() {
              var ss;
              if (!zs) return;
              const {
                name: ws,
                description: Gs
              } = null !== Cs && void 0 !== Cs ? Cs : {
                name: As,
                description: ts.trim()
              }, us = {
                packId: null !== (ss = null === Cs || void 0 === Cs ? void 0 : Cs.packId) && void 0 !== ss ? ss : null,
                name: ws,
                description: Gs,
                apiVersion: zs.pack.manifest.apiVersion,
                files: (0, Es.v)(zs.pack.files),
                keepCircleShadows: !0 === zs.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(us)).byteLength > 1024 * ns.M) fs(Ds("shaderPackListing:publishTooBig", {
                kilobytes: String(ns.M)
              }));
              else {
                vs(!0), fs(null);
                try {
                  gs(await xs.e.publishShaderPack(ys, us))
                } catch (cs) {
                  console.error("Failed to publish the shader pack", cs), fs((0, Ms.x)(cs, Ds, "shaderPackListing:publishFailed"))
                } finally {
                  vs(!1)
                }
              }
            }()
          },
          children: [(0, ls.jsx)(Ks.e, {
            name: "upload"
          }), " ", Ds(Cs ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function ms(ss) {
      var ws;
      let {
        picked: Gs
      } = ss;
      const {
        t: us
      } = (0, qs.B)(), {
        validation: ns
      } = Gs;
      if (null === ns) return (0, ls.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: us("shaderPackListing:publishUnchecked")
      });
      if (!ns.ok) {
        const {
          forWarnings: ss,
          errors: ws,
          warnings: Gs
        } = (0, Qs.d)(ns);
        return (0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, ls.jsx)(Ks.e, {
              name: "triangle-exclamation"
            }), " ", us(ss ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, ls.jsx)(Us.c, {
            diagnostics: ws,
            more: ns.moreErrors,
            t: us
          }), (0, ls.jsx)(Us.d, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Gs,
            t: us
          })]
        })
      }
      return (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, ls.jsx)(Ks.e, {
            name: "circle-check"
          }), " ", us("shaderPackListing:publishReady")]
        }), (0, ls.jsx)(Us.d, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: ns.offInStrict,
          t: us
        }), (0, ls.jsx)(Us.d, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (ws = ns.warnings) && void 0 !== ws ? ws : [],
          t: us
        })]
      })
    }
    const gs = "\0";

    function rs() {
      const {
        t: ss
      } = (0, qs.B)(), [ws, Gs] = ss("shaderPackListing:bloxdhubHelp", {
        site: gs
      }).split(gs);
      return (0, ls.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [ws, (0, ls.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: ns.i,
          target: "_blank",
          rel: "noopener noreferrer",
          children: ns.e
        }), Gs]
      })
    }
  },
  8847: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Zs
    });
    var us = Gs(1817),
      ns = Gs(1733),
      cs = Gs(1389),
      Es = Gs(8851),
      Ks = Gs(8831),
      bs = Gs(8810),
      os = Gs(1481);

    function Zs() {
      const {
        t: ss
      } = (0, cs.B)(), ws = (0, us.useNavigatePreserveSearch)();
      return (0, Ks.d)(), (0, os.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, os.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, os.jsx)(ns.d, {
            onClick: () => {
              ws(bs.U)
            },
            children: ss("shaderPackListing:backToPacks")
          })
        }), (0, os.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ss("shaderPackListing:publishTitle")
        }), (0, os.jsx)(Es.ShaderPackPublishForm, {
          existing: null,
          onPublished: ss => {
            ws((0, bs.$)(ss.packId), {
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