export const id = 136;
export const ids = [136, 141];
export const modules = {
  7e3: (bb, Lb, Qb) => {
    var Yb = Qb(7006);

    function Vb() {}

    function Hb() {}
    Hb.resetWarningCache = Vb, bb.exports = function() {
      function bb(bb, Lb, Qb, Vb, Hb, Sb) {
        if (Sb !== Yb) {
          var rb = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw rb.name = "Invariant Violation", rb
        }
      }

      function Lb() {
        return bb
      }
      bb.isRequired = bb;
      var Qb = {
        array: bb,
        bigint: bb,
        bool: bb,
        func: bb,
        number: bb,
        object: bb,
        string: bb,
        symbol: bb,
        any: bb,
        arrayOf: Lb,
        element: bb,
        elementType: bb,
        instanceOf: Lb,
        node: bb,
        objectOf: Lb,
        oneOf: Lb,
        oneOfType: Lb,
        shape: Lb,
        exact: Lb,
        checkPropTypes: Hb,
        resetWarningCache: Vb
      };
      return Qb.PropTypes = Qb, Qb
    }
  },
  6997: (bb, Lb, Qb) => {
    bb.exports = Qb(7e3)()
  },
  7006: bb => {
    bb.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7070: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      c: () => mb
    });
    var Yb = Qb(73),
      Vb = Qb(1811),
      Hb = Qb(1477),
      Sb = Qb(111),
      rb = Qb(5178),
      fb = Qb(1569);

    function mb() {
      return !(0, Sb.isMobile)()
    }

    function Ab(bb) {
      let {
        disabled: Lb,
        openFolderPicker: Qb,
        onFiles: Sb
      } = bb;
      const {
        t: Ab
      } = (0, Hb.F)(), Fb = (0, Yb.useRef)(null);
      return (0, fb.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, fb.jsx)("input", {
          ref: Fb,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(bb) {
            const Lb = Array.from(bb.target.files);
            bb.target.value = "", Sb(Lb)
          }
        }), mb() && (0, fb.jsx)(Vb.e, {
          disabled: Lb,
          onClick: Qb,
          children: Ab("general:chooseFolder")
        }), (0, fb.jsx)(Vb.e, {
          disabled: Lb,
          onClick: () => {
            (0, rb.g)(Fb.current)
          },
          children: Ab("general:chooseZip")
        })]
      })
    }
  },
  8613: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      e: () => fb
    });
    var Yb = Qb(1729),
      Vb = Qb(7066),
      Hb = Qb(1569);
    const Sb = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function rb(bb) {
      let {
        diagnostics: Lb,
        more: Qb = 0,
        t: Yb
      } = bb;
      return (0, Hb.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Lb.map(((bb, Lb) => {
          const Qb = (0, Vb.e)(bb),
            rb = function(bb, Lb) {
              const Qb = (0, Vb.b)(null !== bb && void 0 !== bb ? bb : []);
              if (0 === Qb.length) return null;
              return Qb.map((bb => bb.map((bb => Lb(Sb[bb]))).join(", "))).join("; ")
            }(bb.variants, Yb);
          return (0, Hb.jsxs)("li", {
            children: [Qb && (0, Hb.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Qb
            }), bb.message, rb && (0, Hb.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Yb("shaderPack:onlyIn", {
                variants: rb
              })
            })]
          }, Lb)
        })), Qb > 0 && (0, Hb.jsx)("li", {
          children: Yb("shaderPack:moreErrors", {
            count: String(Qb)
          })
        })]
      })
    }

    function fb(bb) {
      let {
        className: Lb,
        label: Qb,
        diagnostics: Vb,
        t: Sb
      } = bb;
      return 0 === Vb.length ? null : (0, Hb.jsxs)(Hb.Fragment, {
        children: [(0, Hb.jsxs)("div", {
          className: Lb,
          children: [(0, Hb.jsx)(Yb.b, {
            name: "triangle-exclamation"
          }), " ", Sb(Qb)]
        }), (0, Hb.jsx)(rb, {
          diagnostics: Vb,
          t: Sb
        })]
      })
    }
  },
  8620: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Tb,
      f: () => kb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(6988),
      rb = Qb(1821),
      fb = Qb(1729),
      mb = Qb(1477),
      Ab = Qb(8628),
      Fb = Qb(5238),
      wb = Qb(7066),
      Xb = Qb(7070),
      Gb = Qb(1569);

    function Tb(bb) {
      let {
        busy: Lb,
        disabled: Qb,
        onFiles: Yb
      } = bb;
      const {
        t: Vb
      } = (0, mb.F)(), {
        getRootProps: Ab,
        getInputProps: Fb,
        isDragActive: wb,
        open: Tb
      } = (0, Sb.c)({
        onDrop: Yb,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Qb
      });
      return (0, Gb.jsxs)("div", {
        ...Ab({
          className: Hb()("ShaderPackDropZone", {
            ActiveDrag: wb,
            Disabled: Qb
          })
        }),
        children: [(0, Gb.jsx)("input", {
          ...Fb({
            webkitdirectory: "true"
          })
        }), Lb && (0, Gb.jsx)(rb.c, {}), !Lb && (0, Gb.jsxs)(Gb.Fragment, {
          children: [(0, Gb.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Gb.jsx)(fb.b, {
              name: "up-from-bracket"
            })
          }), (0, Gb.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Vb((0, Xb.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Gb.jsx)(Xb.b, {
            disabled: Qb,
            openFolderPicker: Tb,
            onFiles: Yb
          })]
        })]
      })
    }

    function kb(bb) {
      const {
        t: Lb
      } = (0, mb.F)(), [Qb, Vb] = (0, Yb.useState)(!1), [Hb, Sb] = (0, Yb.useState)(null), rb = (0, Yb.useRef)(!1);
      return {
        loading: Qb,
        error: Hb,
        setError: Sb,
        onFiles: async function(Qb) {
          if (!rb.current) {
            rb.current = !0, Vb(!0), Sb(null);
            try {
              await bb(await (0, Ab.d)(Qb))
            } catch (Yb) {
              Yb instanceof Fb.e ? Sb((0, wb.i)(Lb, Yb.translationKey, Yb.params)) : (console.error("Failed to load the shader pack", Yb), Sb(Lb("shaderPack:unexpectedError")))
            } finally {
              rb.current = !1, Vb(!1)
            }
          }
        }
      }
    }
  },
  7066: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => Sb,
      i: () => Hb
    });
    var Yb = Qb(4869);
    const Vb = [bb => bb.strict ? "strict" : "nonStrict", bb => bb.program];

    function Hb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Yb = {};
      for (const Vb in Qb) Yb[Vb] = `\0${Vb}\0`;
      return bb(Lb, Yb).replace(/\0(\w+)\0/g, ((bb, Lb) => Qb[Lb]))
    }

    function Sb(bb) {
      return null === bb.file ? null : bb.line > 0 ? `${bb.file}:${bb.line}` : bb.file
    }

    function rb(bb) {
      const Lb = new Map(bb.map((bb => [fb(bb).join("."), bb])));
      if (0 === Lb.size) return [];
      const Qb = Ab([...Lb.values()]);
      return 0 === Qb[0].length ? [] : Qb
    }

    function fb(bb) {
      return Vb.map((Lb => Lb(bb)))
    }
    const mb = Vb.map((bb => new Set(Yb.e.map(bb)).size));

    function Ab(bb) {
      const Lb = Vb.map((Lb => new Set(bb.map(Lb)))),
        Qb = Lb.reduce(((bb, Lb) => bb * Lb.size), 1),
        Yb = Lb.every(((bb, Lb) => 1 === bb.size || bb.size === mb[Lb]));
      if (Qb === bb.length && Yb) return [Vb.filter(((bb, Qb) => 1 === Lb[Qb].size)).map((Lb => Lb(bb[0])))];
      let Hb = null;
      for (let Sb = 0; Sb < Vb.length; Sb++) {
        if (1 === Lb[Sb].size) continue;
        const Qb = Fb(bb, Vb[Sb]).flatMap(Ab);
        (null === Hb || Qb.length < Hb.length) && (Hb = Qb)
      }
      return Hb
    }

    function Fb(bb, Lb) {
      const Qb = new Map;
      for (const Vb of bb) {
        var Yb;
        const bb = Lb(Vb);
        Qb.set(bb, [...null !== (Yb = Qb.get(bb)) && void 0 !== Yb ? Yb : [], Vb])
      }
      return [...Qb.values()]
    }
  },
  8610: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      ShaderPackPublishForm: () => lb
    });
    var Yb = Qb(73),
      Vb = Qb(8572),
      Hb = Qb(391),
      Sb = Qb(4877),
      rb = Qb(1729),
      fb = Qb(1811),
      mb = Qb(2100),
      Ab = Qb(1400),
      Fb = Qb(8613),
      wb = Qb(8620),
      Xb = Qb(1868),
      Gb = Qb(1477),
      Tb = Qb(8637),
      kb = Qb(8671),
      ib = Qb(8567),
      ab = Qb(1569);

    function lb(bb) {
      var Lb, Qb, Fb;
      let {
        existing: lb,
        onPublished: sb
      } = bb;
      const {
        t: zb
      } = (0, Gb.F)(), {
        userContext: Pb,
        isUserContextUpdating: gb
      } = (0, Ab.e)(), [Jb, eb] = (0, Yb.useState)(null), [Kb, pb] = (0, Yb.useState)(0), [Mb, ob] = (0, Yb.useState)(null !== (Lb = null === lb || void 0 === lb ? void 0 : lb.name) && void 0 !== Lb ? Lb : ""), jb = (0, Yb.useRef)(Mb), Ib = (0, Yb.useRef)(""), Eb = bb => {
        jb.current = bb, ob(bb)
      }, [Ob, Bb] = (0, Yb.useState)(null !== (Qb = null === lb || void 0 === lb ? void 0 : lb.description) && void 0 !== Qb ? Qb : ""), hb = (0, Yb.useRef)(Ob), tb = (0, Yb.useRef)(""), Cb = bb => {
        hb.current = bb, Bb(bb)
      }, [qb, ub] = (0, Yb.useState)(!1), {
        loading: cb,
        error: yb,
        setError: Wb,
        onFiles: Db
      } = (0, wb.f)((async bb => {
        const Lb = await (0, Tb.loadPageShaderPackCompiler)();
        if (!Lb) return void Wb(zb("shaderPack:compilerUnavailable"));
        const Qb = await (0, kb.g)(Lb, bb.files, !1);
        if (eb({
            pack: bb,
            validation: Qb,
            sourceBytes: (0, Sb.t)(bb.files)
          }), !lb) {
          var Yb;
          if ("" !== jb.current.trim() && jb.current !== Ib.current || (Ib.current = (0, Vb.W)(bb.manifest.name.trim(), Vb.H), Eb(Ib.current)), "" === hb.current.trim() || hb.current === tb.current) tb.current = (0, Vb.W)((null !== (Yb = bb.manifest.description) && void 0 !== Yb ? Yb : "").trim(), Vb.s), Cb(tb.current);
          pb((bb => bb + 1))
        }
      })), Ub = !gb && !Pb.isLoggedIn() && !Hb.d.offlineMode, Zb = Mb.trim(), nb = Zb.length < Vb.K, vb = null !== Jb && !1 !== (null === (Fb = Jb.validation) || void 0 === Fb ? void 0 : Fb.ok) && !cb && !nb && !Ub && !gb;
      return (0, ab.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, ab.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: lb ? zb("shaderPackListing:uploadIntro", {
            minutes: String(Vb.P / 6e4)
          }) : zb("shaderPackListing:publishIntro")
        }), (0, ab.jsx)(xb, {}), Ub && (0, ab.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: zb("shaderPackListing:publishNeedsLogin")
        }), (0, ab.jsx)(wb.d, {
          busy: cb,
          disabled: cb || qb,
          onFiles: bb => {
            eb(null), Db(bb)
          }
        }), Jb && (0, ab.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, ab.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Jb.pack.manifest.name
          }), (0, ab.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [zb("shaderPackListing:sizeValue", {
              kilobytes: String((0, ib.P)(Jb.sourceBytes))
            }), " \xb7", " ", zb("shaderPackListing:filesValue", {
              files: String(Jb.pack.files.length)
            })]
          }), (0, ab.jsx)(Nb, {
            picked: Jb
          })]
        }), !lb && (0, ab.jsxs)(ab.Fragment, {
          children: [(0, ab.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, ab.jsx)("span", {
              children: zb("general:name")
            }), (0, ab.jsx)(mb.d, {
              className: "ShaderPackPublishInput",
              defaultValue: Mb,
              maxLength: Vb.H,
              onValueChange: Eb
            }, Kb), Jb && nb && (0, ab.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: zb("shaderPackListing:nameTooShort", {
                min: String(Vb.K)
              })
            })]
          }), (0, ab.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, ab.jsx)("span", {
              children: zb("general:description")
            }), (0, ab.jsx)(mb.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Ob,
              maxLength: Vb.s,
              onValueChange: Cb,
              useTextarea: !0
            }, Kb)]
          })]
        }), yb && (0, ab.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: yb
        }), (0, ab.jsxs)(fb.m, {
          className: "ShaderPackPublishButton",
          disabled: !vb,
          loading: qb,
          onClick: () => {
            !async function() {
              var bb;
              if (!Jb) return;
              const {
                name: Lb,
                description: Qb
              } = null !== lb && void 0 !== lb ? lb : {
                name: Zb,
                description: Ob.trim()
              }, Yb = {
                packId: null !== (bb = null === lb || void 0 === lb ? void 0 : lb.packId) && void 0 !== bb ? bb : null,
                name: Lb,
                description: Qb,
                apiVersion: Jb.pack.manifest.apiVersion,
                files: (0, Sb.p)(Jb.pack.files),
                keepCircleShadows: !0 === Jb.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Yb)).byteLength > 1024 * Vb.V) Wb(zb("shaderPackListing:publishTooBig", {
                kilobytes: String(Vb.V)
              }));
              else {
                ub(!0), Wb(null);
                try {
                  sb(await Xb.c.publishShaderPack(Pb, Yb))
                } catch (Hb) {
                  console.error("Failed to publish the shader pack", Hb), Wb((0, ib.A)(Hb, zb, "shaderPackListing:publishFailed"))
                } finally {
                  ub(!1)
                }
              }
            }()
          },
          children: [(0, ab.jsx)(rb.b, {
            name: "upload"
          }), " ", zb(lb ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Nb(bb) {
      var Lb;
      let {
        picked: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Gb.F)(), {
        validation: Vb
      } = Qb;
      if (null === Vb) return (0, ab.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Yb("shaderPackListing:publishUnchecked")
      });
      if (!Vb.ok) {
        const {
          forWarnings: bb,
          errors: Lb,
          warnings: Qb
        } = (0, kb.c)(Vb);
        return (0, ab.jsxs)(ab.Fragment, {
          children: [(0, ab.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, ab.jsx)(rb.b, {
              name: "triangle-exclamation"
            }), " ", Yb(bb ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, ab.jsx)(Fb.d, {
            diagnostics: Lb,
            more: Vb.moreErrors,
            t: Yb
          }), (0, ab.jsx)(Fb.e, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Qb,
            t: Yb
          })]
        })
      }
      return (0, ab.jsxs)(ab.Fragment, {
        children: [(0, ab.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, ab.jsx)(rb.b, {
            name: "circle-check"
          }), " ", Yb("shaderPackListing:publishReady")]
        }), (0, ab.jsx)(Fb.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Vb.offInStrict,
          t: Yb
        }), (0, ab.jsx)(Fb.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (Lb = Vb.warnings) && void 0 !== Lb ? Lb : [],
          t: Yb
        })]
      })
    }
    const sb = "\0";

    function xb() {
      const {
        t: bb
      } = (0, Gb.F)(), [Lb, Qb] = bb("shaderPackListing:bloxdhubHelp", {
        site: sb
      }).split(sb);
      return (0, ab.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [Lb, (0, ab.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: Vb.g,
          target: "_blank",
          rel: "noopener noreferrer",
          children: Vb.c
        }), Qb]
      })
    }
  },
  8602: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Ab
    });
    var Yb = Qb(1889),
      Vb = Qb(1811),
      Hb = Qb(1477),
      Sb = Qb(8610),
      rb = Qb(8588),
      fb = Qb(8567),
      mb = Qb(1569);

    function Ab() {
      const {
        t: bb
      } = (0, Hb.F)(), Lb = (0, Yb.useNavigatePreserveSearch)();
      return (0, rb.e)(), (0, mb.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, mb.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, mb.jsx)(Vb.c, {
            onClick: () => {
              Lb(fb.T)
            },
            children: bb("shaderPackListing:backToPacks")
          })
        }), (0, mb.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: bb("shaderPackListing:publishTitle")
        }), (0, mb.jsx)(Sb.ShaderPackPublishForm, {
          existing: null,
          onPublished: bb => {
            Lb((0, fb.Y)(bb.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);