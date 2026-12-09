export const id = 137;
export const ids = [137, 142];
export const modules = {
  7302: (tt, pt, ht) => {
    var Lt = ht(7307);

    function Rt() {}

    function At() {}
    At.resetWarningCache = Rt, tt.exports = function() {
      function tt(tt, pt, ht, Rt, At, bt) {
        if (bt !== Lt) {
          var Ut = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ut.name = "Invariant Violation", Ut
        }
      }

      function pt() {
        return tt
      }
      tt.isRequired = tt;
      var ht = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: pt,
        element: tt,
        elementType: tt,
        instanceOf: pt,
        node: tt,
        objectOf: pt,
        oneOf: pt,
        oneOfType: pt,
        shape: pt,
        exact: pt,
        checkPropTypes: At,
        resetWarningCache: Rt
      };
      return ht.PropTypes = ht, ht
    }
  },
  7300: (tt, pt, ht) => {
    tt.exports = ht(7302)()
  },
  7307: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7362: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      f: () => et
    });
    var Lt = ht(64),
      Rt = ht(1762),
      At = ht(1418),
      bt = ht(97),
      Ut = ht(5502),
      Gt = ht(1504);

    function et() {
      return !(0, bt.isMobile)()
    }

    function kt(tt) {
      let {
        disabled: pt,
        openFolderPicker: ht,
        onFiles: bt
      } = tt;
      const {
        t: kt
      } = (0, At.A)(), mt = (0, Lt.useRef)(null);
      return (0, Gt.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Gt.jsx)("input", {
          ref: mt,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(tt) {
            const pt = Array.from(tt.target.files);
            tt.target.value = "", bt(pt)
          }
        }), et() && (0, Gt.jsx)(Rt.e, {
          disabled: pt,
          onClick: ht,
          children: kt("general:chooseFolder")
        }), (0, Gt.jsx)(Rt.e, {
          disabled: pt,
          onClick: () => {
            (0, Ut.f)(mt.current)
          },
          children: kt("general:chooseZip")
        })]
      })
    }
  },
  8979: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      e: () => Gt
    });
    var Lt = ht(1679),
      Rt = ht(7360),
      At = ht(1504);
    const bt = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Ut(tt) {
      let {
        diagnostics: pt,
        more: ht = 0,
        t: Lt
      } = tt;
      return (0, At.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [pt.map(((tt, pt) => {
          const ht = (0, Rt.g)(tt),
            Ut = function(tt, pt) {
              const ht = (0, Rt.e)(null !== tt && void 0 !== tt ? tt : []);
              if (0 === ht.length) return null;
              return ht.map((tt => tt.map((tt => pt(bt[tt]))).join(", "))).join("; ")
            }(tt.variants, Lt);
          return (0, At.jsxs)("li", {
            children: [ht && (0, At.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: ht
            }), tt.message, Ut && (0, At.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Lt("shaderPack:onlyIn", {
                variants: Ut
              })
            })]
          }, pt)
        })), ht > 0 && (0, At.jsx)("li", {
          children: Lt("shaderPack:moreErrors", {
            count: String(ht)
          })
        })]
      })
    }

    function Gt(tt) {
      let {
        className: pt,
        label: ht,
        diagnostics: Rt,
        t: bt
      } = tt;
      return 0 === Rt.length ? null : (0, At.jsxs)(At.Fragment, {
        children: [(0, At.jsxs)("div", {
          className: pt,
          children: [(0, At.jsx)(Lt.e, {
            name: "triangle-exclamation"
          }), " ", bt(ht)]
        }), (0, At.jsx)(Ut, {
          diagnostics: Rt,
          t: bt
        })]
      })
    }
  },
  8982: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => ft,
      e: () => Kt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(7298),
      Ut = ht(1771),
      Gt = ht(1679),
      et = ht(1418),
      kt = ht(8985),
      mt = ht(5549),
      Tt = ht(7360),
      Ot = ht(7362),
      rt = ht(1504);

    function ft(tt) {
      let {
        busy: pt,
        disabled: ht,
        onFiles: Lt
      } = tt;
      const {
        t: Rt
      } = (0, et.A)(), {
        getRootProps: kt,
        getInputProps: mt,
        isDragActive: Tt,
        open: ft
      } = (0, bt.d)({
        onDrop: Lt,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ht
      });
      return (0, rt.jsxs)("div", {
        ...kt({
          className: At()("ShaderPackDropZone", {
            ActiveDrag: Tt,
            Disabled: ht
          })
        }),
        children: [(0, rt.jsx)("input", {
          ...mt({
            webkitdirectory: "true"
          })
        }), pt && (0, rt.jsx)(Ut.b, {}), !pt && (0, rt.jsxs)(rt.Fragment, {
          children: [(0, rt.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, rt.jsx)(Gt.e, {
              name: "up-from-bracket"
            })
          }), (0, rt.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Rt((0, Ot.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, rt.jsx)(Ot.c, {
            disabled: ht,
            openFolderPicker: ft,
            onFiles: Lt
          })]
        })]
      })
    }

    function Kt(tt) {
      const {
        t: pt
      } = (0, et.A)(), [ht, Rt] = (0, Lt.useState)(!1), [At, bt] = (0, Lt.useState)(null), Ut = (0, Lt.useRef)(!1);
      return {
        loading: ht,
        error: At,
        setError: bt,
        onFiles: async function(ht) {
          if (!Ut.current) {
            Ut.current = !0, Rt(!0), bt(null);
            try {
              await tt(await (0, kt.e)(ht))
            } catch (Lt) {
              Lt instanceof mt.c ? bt((0, Tt.i)(pt, Lt.translationKey, Lt.params)) : (console.error("Failed to load the shader pack", Lt), bt(pt("shaderPack:unexpectedError")))
            } finally {
              Ut.current = !1, Rt(!1)
            }
          }
        }
      }
    }
  },
  7360: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      g: () => bt,
      i: () => At
    });
    var Lt = ht(5203);
    const Rt = [tt => tt.strict ? "strict" : "nonStrict", tt => tt.program];

    function At(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Lt = {};
      for (const Rt in ht) Lt[Rt] = `\0${Rt}\0`;
      return tt(pt, Lt).replace(/\0(\w+)\0/g, ((tt, pt) => ht[pt]))
    }

    function bt(tt) {
      return null === tt.file ? null : tt.line > 0 ? `${tt.file}:${tt.line}` : tt.file
    }

    function Ut(tt) {
      const pt = new Map(tt.map((tt => [Gt(tt).join("."), tt])));
      if (0 === pt.size) return [];
      const ht = kt([...pt.values()]);
      return 0 === ht[0].length ? [] : ht
    }

    function Gt(tt) {
      return Rt.map((pt => pt(tt)))
    }
    const et = Rt.map((tt => new Set(Lt.e.map(tt)).size));

    function kt(tt) {
      const pt = Rt.map((pt => new Set(tt.map(pt)))),
        ht = pt.reduce(((tt, pt) => tt * pt.size), 1),
        Lt = pt.every(((tt, pt) => 1 === tt.size || tt.size === et[pt]));
      if (ht === tt.length && Lt) return [Rt.filter(((tt, ht) => 1 === pt[ht].size)).map((pt => pt(tt[0])))];
      let At = null;
      for (let bt = 0; bt < Rt.length; bt++) {
        if (1 === pt[bt].size) continue;
        const ht = mt(tt, Rt[bt]).flatMap(kt);
        (null === At || ht.length < At.length) && (At = ht)
      }
      return At
    }

    function mt(tt, pt) {
      const ht = new Map;
      for (const Rt of tt) {
        var Lt;
        const tt = pt(Rt);
        ht.set(tt, [...null !== (Lt = ht.get(tt)) && void 0 !== Lt ? Lt : [], Rt])
      }
      return [...ht.values()]
    }
  },
  8973: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      ShaderPackPublishForm: () => ot
    });
    var Lt = ht(64),
      Rt = ht(8950),
      At = ht(388),
      bt = ht(5210),
      Ut = ht(1679),
      Gt = ht(1762),
      et = ht(2084),
      kt = ht(1345),
      mt = ht(8979),
      Tt = ht(8982),
      Ot = ht(1823),
      rt = ht(1418),
      ft = ht(8993),
      Kt = ht(9016),
      it = ht(8947),
      qt = ht(1504);

    function ot(tt) {
      var pt, ht, mt;
      let {
        existing: ot,
        onPublished: Qt
      } = tt;
      const {
        t: Bt
      } = (0, rt.A)(), {
        userContext: Dt,
        isUserContextUpdating: Mt
      } = (0, kt.d)(), [Ct, jt] = (0, Lt.useState)(null), [lt, Xt] = (0, Lt.useState)(0), [st, dt] = (0, Lt.useState)(null !== (pt = null === ot || void 0 === ot ? void 0 : ot.name) && void 0 !== pt ? pt : ""), Wt = (0, Lt.useRef)(st), ut = (0, Lt.useRef)(""), Pt = tt => {
        Wt.current = tt, dt(tt)
      }, [gt, Ft] = (0, Lt.useState)(null !== (ht = null === ot || void 0 === ot ? void 0 : ot.description) && void 0 !== ht ? ht : ""), nt = (0, Lt.useRef)(gt), vt = (0, Lt.useRef)(""), Zt = tt => {
        nt.current = tt, Ft(tt)
      }, [yt, Nt] = (0, Lt.useState)(!1), {
        loading: wt,
        error: xt,
        setError: Ht,
        onFiles: Vt
      } = (0, Tt.e)((async tt => {
        const pt = await (0, ft.loadPageShaderPackCompiler)();
        if (!pt) return void Ht(Bt("shaderPack:compilerUnavailable"));
        const ht = await (0, Kt.h)(pt, tt.files, !1);
        if (jt({
            pack: tt,
            validation: ht,
            sourceBytes: (0, bt.G)(tt.files)
          }), !ot) {
          var Lt;
          if ("" !== Wt.current.trim() && Wt.current !== ut.current || (ut.current = (0, Rt.R)(tt.manifest.name.trim(), Rt.z), Pt(ut.current)), "" === nt.current.trim() || nt.current === vt.current) vt.current = (0, Rt.R)((null !== (Lt = tt.manifest.description) && void 0 !== Lt ? Lt : "").trim(), Rt.s), Zt(vt.current);
          Xt((tt => tt + 1))
        }
      })), ct = !Mt && !Dt.isLoggedIn() && !At.d.offlineMode, zt = st.trim(), Et = zt.length < Rt.B, St = null !== Ct && !1 !== (null === (mt = Ct.validation) || void 0 === mt ? void 0 : mt.ok) && !wt && !Et && !ct && !Mt;
      return (0, qt.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, qt.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: ot ? Bt("shaderPackListing:uploadIntro", {
            minutes: String(Rt.I / 6e4)
          }) : Bt("shaderPackListing:publishIntro")
        }), (0, qt.jsx)(Yt, {}), ct && (0, qt.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Bt("shaderPackListing:publishNeedsLogin")
        }), (0, qt.jsx)(Tt.b, {
          busy: wt,
          disabled: wt || yt,
          onFiles: tt => {
            jt(null), Vt(tt)
          }
        }), Ct && (0, qt.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, qt.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Ct.pack.manifest.name
          }), (0, qt.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Bt("shaderPackListing:sizeValue", {
              kilobytes: String((0, it.K)(Ct.sourceBytes))
            }), " \xb7", " ", Bt("shaderPackListing:filesValue", {
              files: String(Ct.pack.files.length)
            })]
          }), (0, qt.jsx)(It, {
            picked: Ct
          })]
        }), !ot && (0, qt.jsxs)(qt.Fragment, {
          children: [(0, qt.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, qt.jsx)("span", {
              children: Bt("general:name")
            }), (0, qt.jsx)(et.b, {
              className: "ShaderPackPublishInput",
              defaultValue: st,
              maxLength: Rt.z,
              onValueChange: Pt
            }, lt), Ct && Et && (0, qt.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Bt("shaderPackListing:nameTooShort", {
                min: String(Rt.B)
              })
            })]
          }), (0, qt.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, qt.jsx)("span", {
              children: Bt("general:description")
            }), (0, qt.jsx)(et.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: gt,
              maxLength: Rt.s,
              onValueChange: Zt,
              useTextarea: !0
            }, lt)]
          })]
        }), xt && (0, qt.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: xt
        }), (0, qt.jsxs)(Gt.m, {
          className: "ShaderPackPublishButton",
          disabled: !St,
          loading: yt,
          onClick: () => {
            !async function() {
              var tt;
              if (!Ct) return;
              const {
                name: pt,
                description: ht
              } = null !== ot && void 0 !== ot ? ot : {
                name: zt,
                description: gt.trim()
              }, Lt = {
                packId: null !== (tt = null === ot || void 0 === ot ? void 0 : ot.packId) && void 0 !== tt ? tt : null,
                name: pt,
                description: ht,
                apiVersion: Ct.pack.manifest.apiVersion,
                files: (0, bt.C)(Ct.pack.files),
                keepCircleShadows: !0 === Ct.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Lt)).byteLength > 1024 * Rt.Q) Ht(Bt("shaderPackListing:publishTooBig", {
                kilobytes: String(Rt.Q)
              }));
              else {
                Nt(!0), Ht(null);
                try {
                  Qt(await Ot.d.publishShaderPack(Dt, Lt))
                } catch (At) {
                  console.error("Failed to publish the shader pack", At), Ht((0, it.v)(At, Bt, "shaderPackListing:publishFailed"))
                } finally {
                  Nt(!1)
                }
              }
            }()
          },
          children: [(0, qt.jsx)(Ut.e, {
            name: "upload"
          }), " ", Bt(ot ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function It(tt) {
      var pt;
      let {
        picked: ht
      } = tt;
      const {
        t: Lt
      } = (0, rt.A)(), {
        validation: Rt
      } = ht;
      if (null === Rt) return (0, qt.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Lt("shaderPackListing:publishUnchecked")
      });
      if (!Rt.ok) {
        const {
          forWarnings: tt,
          errors: pt,
          warnings: ht
        } = (0, Kt.c)(Rt);
        return (0, qt.jsxs)(qt.Fragment, {
          children: [(0, qt.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, qt.jsx)(Ut.e, {
              name: "triangle-exclamation"
            }), " ", Lt(tt ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, qt.jsx)(mt.d, {
            diagnostics: pt,
            more: Rt.moreErrors,
            t: Lt
          }), (0, qt.jsx)(mt.e, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: ht,
            t: Lt
          })]
        })
      }
      return (0, qt.jsxs)(qt.Fragment, {
        children: [(0, qt.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, qt.jsx)(Ut.e, {
            name: "circle-check"
          }), " ", Lt("shaderPackListing:publishReady")]
        }), (0, qt.jsx)(mt.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Rt.offInStrict,
          t: Lt
        }), (0, qt.jsx)(mt.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (pt = Rt.warnings) && void 0 !== pt ? pt : [],
          t: Lt
        })]
      })
    }
    const Qt = "\0";

    function Yt() {
      const {
        t: tt
      } = (0, rt.A)(), [pt, ht] = tt("shaderPackListing:bloxdhubHelp", {
        site: Qt
      }).split(Qt);
      return (0, qt.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [pt, (0, qt.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: Rt.g,
          target: "_blank",
          rel: "noopener noreferrer",
          children: Rt.b
        }), ht]
      })
    }
  },
  8968: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => kt
    });
    var Lt = ht(1847),
      Rt = ht(1762),
      At = ht(1418),
      bt = ht(8973),
      Ut = ht(8959),
      Gt = ht(8947),
      et = ht(1504);

    function kt() {
      const {
        t: tt
      } = (0, At.A)(), pt = (0, Lt.useNavigatePreserveSearch)();
      return (0, Ut.e)(), (0, et.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, et.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, et.jsx)(Rt.c, {
            onClick: () => {
              pt(Gt.Q)
            },
            children: tt("shaderPackListing:backToPacks")
          })
        }), (0, et.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: tt("shaderPackListing:publishTitle")
        }), (0, et.jsx)(bt.ShaderPackPublishForm, {
          existing: null,
          onPublished: tt => {
            pt((0, Gt.V)(tt.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);