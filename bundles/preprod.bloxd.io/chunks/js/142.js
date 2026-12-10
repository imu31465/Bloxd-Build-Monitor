export const id = 142;
export const ids = [142, 150];
export const modules = {
  7176: (rr, Wr, or) => {
    var mr = or(7179);

    function xr() {}

    function Vr() {}
    Vr.resetWarningCache = xr, rr.exports = function() {
      function rr(rr, Wr, or, xr, Vr, Zr) {
        if (Zr !== mr) {
          var dr = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dr.name = "Invariant Violation", dr
        }
      }

      function Wr() {
        return rr
      }
      rr.isRequired = rr;
      var or = {
        array: rr,
        bigint: rr,
        bool: rr,
        func: rr,
        number: rr,
        object: rr,
        string: rr,
        symbol: rr,
        any: rr,
        arrayOf: Wr,
        element: rr,
        elementType: rr,
        instanceOf: Wr,
        node: rr,
        objectOf: Wr,
        oneOf: Wr,
        oneOfType: Wr,
        shape: Wr,
        exact: Wr,
        checkPropTypes: Vr,
        resetWarningCache: xr
      };
      return or.PropTypes = or, or
    }
  },
  7174: (rr, Wr, or) => {
    rr.exports = or(7176)()
  },
  7179: rr => {
    rr.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7218: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr,
      d: () => gr
    });
    var mr = or(68),
      xr = or(1733),
      Vr = or(1329),
      Zr = or(103),
      dr = or(5465),
      Rr = or(1425);

    function gr() {
      return !(0, Zr.isMobile)()
    }

    function Xr(rr) {
      let {
        disabled: Wr,
        openFolderPicker: or,
        onFiles: Zr
      } = rr;
      const {
        t: Xr
      } = (0, Vr.v)(), nr = (0, mr.useRef)(null);
      return (0, Rr.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Rr.jsx)("input", {
          ref: nr,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(rr) {
            const Wr = Array.from(rr.target.files);
            rr.target.value = "", Zr(Wr)
          }
        }), gr() && (0, Rr.jsx)(xr.e, {
          disabled: Wr,
          onClick: or,
          children: Xr("general:chooseFolder")
        }), (0, Rr.jsx)(xr.e, {
          disabled: Wr,
          onClick: () => {
            (0, dr.g)(nr.current)
          },
          children: Xr("general:chooseZip")
        })]
      })
    }
  },
  8812: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      h: () => Rr
    });
    var mr = or(1644),
      xr = or(7210),
      Vr = or(1425);
    const Zr = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function dr(rr) {
      let {
        diagnostics: Wr,
        more: or = 0,
        t: mr
      } = rr;
      return (0, Vr.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Wr.map(((rr, Wr) => {
          const or = (0, xr.g)(rr),
            dr = function(rr, Wr) {
              const or = (0, xr.d)(null !== rr && void 0 !== rr ? rr : []);
              if (0 === or.length) return null;
              return or.map((rr => rr.map((rr => Wr(Zr[rr]))).join(", "))).join("; ")
            }(rr.variants, mr);
          return (0, Vr.jsxs)("li", {
            children: [or && (0, Vr.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: or
            }), rr.message, dr && (0, Vr.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: mr("shaderPack:onlyIn", {
                variants: dr
              })
            })]
          }, Wr)
        })), or > 0 && (0, Vr.jsx)("li", {
          children: mr("shaderPack:moreErrors", {
            count: String(or)
          })
        })]
      })
    }

    function Rr(rr) {
      let {
        className: Wr,
        label: or,
        diagnostics: xr,
        t: Zr
      } = rr;
      return 0 === xr.length ? null : (0, Vr.jsxs)(Vr.Fragment, {
        children: [(0, Vr.jsxs)("div", {
          className: Wr,
          children: [(0, Vr.jsx)(mr.e, {
            name: "triangle-exclamation"
          }), " ", Zr(or)]
        }), (0, Vr.jsx)(dr, {
          diagnostics: xr,
          t: Zr
        })]
      })
    }
  },
  8817: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Nr,
      f: () => Ur
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(7172),
      dr = or(1743),
      Rr = or(1644),
      gr = or(1329),
      Xr = or(8821),
      nr = or(5515),
      Sr = or(7210),
      Er = or(7218),
      Br = or(1425);

    function Nr(rr) {
      let {
        busy: Wr,
        disabled: or,
        onFiles: mr
      } = rr;
      const {
        t: xr
      } = (0, gr.v)(), {
        getRootProps: Xr,
        getInputProps: nr,
        isDragActive: Sr,
        open: Nr
      } = (0, Zr.e)({
        onDrop: mr,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: or
      });
      return (0, Br.jsxs)("div", {
        ...Xr({
          className: Vr()("ShaderPackDropZone", {
            ActiveDrag: Sr,
            Disabled: or
          })
        }),
        children: [(0, Br.jsx)("input", {
          ...nr({
            webkitdirectory: "true"
          })
        }), Wr && (0, Br.jsx)(dr.d, {}), !Wr && (0, Br.jsxs)(Br.Fragment, {
          children: [(0, Br.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Br.jsx)(Rr.e, {
              name: "up-from-bracket"
            })
          }), (0, Br.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: xr((0, Er.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Br.jsx)(Er.c, {
            disabled: or,
            openFolderPicker: Nr,
            onFiles: mr
          })]
        })]
      })
    }

    function Ur(rr) {
      const {
        t: Wr
      } = (0, gr.v)(), [or, xr] = (0, mr.useState)(!1), [Vr, Zr] = (0, mr.useState)(null), dr = (0, mr.useRef)(!1);
      return {
        loading: or,
        error: Vr,
        setError: Zr,
        onFiles: async function(or) {
          if (!dr.current) {
            dr.current = !0, xr(!0), Zr(null);
            try {
              await rr(await (0, Xr.e)(or))
            } catch (mr) {
              mr instanceof nr.b ? Zr((0, Sr.i)(Wr, mr.translationKey, mr.params)) : (console.error("Failed to load the shader pack", mr), Zr(Wr("shaderPack:unexpectedError")))
            } finally {
              dr.current = !1, xr(!1)
            }
          }
        }
      }
    }
  },
  7210: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      g: () => Zr,
      i: () => Vr
    });
    var mr = or(5205);
    const xr = [rr => rr.strict ? "strict" : "nonStrict", rr => rr.program];

    function Vr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const mr = {};
      for (const xr in or) mr[xr] = `\0${xr}\0`;
      return rr(Wr, mr).replace(/\0(\w+)\0/g, ((rr, Wr) => or[Wr]))
    }

    function Zr(rr) {
      return null === rr.file ? null : rr.line > 0 ? `${rr.file}:${rr.line}` : rr.file
    }

    function dr(rr) {
      const Wr = new Map(rr.map((rr => [Rr(rr).join("."), rr])));
      if (0 === Wr.size) return [];
      const or = Xr([...Wr.values()]);
      return 0 === or[0].length ? [] : or
    }

    function Rr(rr) {
      return xr.map((Wr => Wr(rr)))
    }
    const gr = xr.map((rr => new Set(mr.f.map(rr)).size));

    function Xr(rr) {
      const Wr = xr.map((Wr => new Set(rr.map(Wr)))),
        or = Wr.reduce(((rr, Wr) => rr * Wr.size), 1),
        mr = Wr.every(((rr, Wr) => 1 === rr.size || rr.size === gr[Wr]));
      if (or === rr.length && mr) return [xr.filter(((rr, or) => 1 === Wr[or].size)).map((Wr => Wr(rr[0])))];
      let Vr = null;
      for (let Zr = 0; Zr < xr.length; Zr++) {
        if (1 === Wr[Zr].size) continue;
        const or = nr(rr, xr[Zr]).flatMap(Xr);
        (null === Vr || or.length < Vr.length) && (Vr = or)
      }
      return Vr
    }

    function nr(rr, Wr) {
      const or = new Map;
      for (const xr of rr) {
        var mr;
        const rr = Wr(xr);
        or.set(rr, [...null !== (mr = or.get(rr)) && void 0 !== mr ? mr : [], xr])
      }
      return [...or.values()]
    }
  },
  8807: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      ShaderPackPublishForm: () => Kr
    });
    var mr = or(68),
      xr = or(8783),
      Vr = or(380),
      Zr = or(5211),
      dr = or(1644),
      Rr = or(1733),
      gr = or(2016),
      Xr = or(1267),
      nr = or(8812),
      Sr = or(8817),
      Er = or(1793),
      Br = or(1329),
      Nr = or(2026),
      Ur = or(8823),
      zr = or(8858),
      Dr = or(8778),
      pr = or(1425);

    function Kr(rr) {
      var Wr, or, nr;
      let {
        existing: Nr,
        onPublished: Kr
      } = rr;
      const {
        t: Qr
      } = (0, Br.v)(), {
        userContext: Fr,
        isUserContextUpdating: ar
      } = (0, Xr.d)(), [Cr, Ar] = (0, mr.useState)(null), [fr, wr] = (0, mr.useState)(0), [Or, kr] = (0, mr.useState)(null !== (Wr = null === Nr || void 0 === Nr ? void 0 : Nr.name) && void 0 !== Wr ? Wr : ""), hr = (0, mr.useRef)(Or), cr = (0, mr.useRef)(""), br = rr => {
        hr.current = rr, kr(rr)
      }, [Gr, tr] = (0, mr.useState)(null !== (or = null === Nr || void 0 === Nr ? void 0 : Nr.description) && void 0 !== or ? or : ""), er = (0, mr.useRef)(Gr), Ir = (0, mr.useRef)(""), vr = rr => {
        er.current = rr, tr(rr)
      }, [Mr, Jr] = (0, mr.useState)(!1), {
        loading: qr,
        error: Hr,
        setError: ur,
        onFiles: Tr
      } = (0, Sr.f)((async rr => {
        const Wr = await (0, Ur.loadPageShaderPackCompiler)();
        if (!Wr) return void ur(Qr("shaderPack:compilerUnavailable"));
        const or = await (0, zr.g)(Wr, rr.files, !1);
        if (Ar({
            pack: rr,
            validation: or,
            sourceBytes: (0, Zr.v)(rr.files)
          }), !Nr) {
          var mr;
          if ("" !== hr.current.trim() && hr.current !== cr.current || (cr.current = (0, xr.T)(rr.manifest.name.trim(), xr.E), br(cr.current)), "" === er.current.trim() || er.current === Ir.current) Ir.current = (0, xr.T)((null !== (mr = rr.manifest.description) && void 0 !== mr ? mr : "").trim(), xr.u), vr(Ir.current);
          wr((rr => rr + 1))
        }
      })), Yr = !ar && !Fr.isLoggedIn() && !Vr.d.offlineMode, sr = Or.trim(), yr = sr.length < xr.G, ir = null !== Cr && !1 !== (null === (nr = Cr.validation) || void 0 === nr ? void 0 : nr.ok) && !qr && !yr && !Yr && !ar;
      return (0, pr.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, pr.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Nr ? Qr("shaderPackListing:uploadIntro", {
            minutes: String(xr.K / 6e4)
          }) : Qr("shaderPackListing:publishIntro")
        }), (0, pr.jsx)(lr, {}), Yr && (0, pr.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Qr("shaderPackListing:publishNeedsLogin")
        }), (0, pr.jsx)(Sr.b, {
          busy: qr,
          disabled: qr || Mr,
          onFiles: rr => {
            Ar(null), Tr(rr)
          }
        }), Cr && (0, pr.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, pr.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Cr.pack.manifest.name
          }), (0, pr.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Qr("shaderPackListing:sizeValue", {
              kilobytes: String((0, Dr.H)(Cr.sourceBytes))
            }), " \xb7", " ", Qr("shaderPackListing:filesValue", {
              files: String(Cr.pack.files.length)
            })]
          }), (0, pr.jsx)(Lr, {
            picked: Cr
          })]
        }), !Nr && (0, pr.jsxs)(pr.Fragment, {
          children: [(0, pr.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, pr.jsx)("span", {
              children: Qr("general:name")
            }), (0, pr.jsx)(gr.e, {
              className: "ShaderPackPublishInput",
              defaultValue: Or,
              maxLength: xr.E,
              onValueChange: br
            }, fr), Cr && yr && (0, pr.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Qr("shaderPackListing:nameTooShort", {
                min: String(xr.G)
              })
            })]
          }), (0, pr.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, pr.jsx)("span", {
              children: Qr("general:description")
            }), (0, pr.jsx)(gr.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Gr,
              maxLength: xr.u,
              onValueChange: vr,
              useTextarea: !0
            }, fr)]
          })]
        }), Hr && (0, pr.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Hr
        }), (0, pr.jsxs)(Rr.n, {
          className: "ShaderPackPublishButton",
          disabled: !ir,
          loading: Mr,
          onClick: () => {
            !async function() {
              var rr;
              if (!Cr) return;
              const {
                name: Wr,
                description: or
              } = null !== Nr && void 0 !== Nr ? Nr : {
                name: sr,
                description: Gr.trim()
              }, mr = {
                packId: null !== (rr = null === Nr || void 0 === Nr ? void 0 : Nr.packId) && void 0 !== rr ? rr : null,
                name: Wr,
                description: or,
                apiVersion: Cr.pack.manifest.apiVersion,
                files: (0, Zr.r)(Cr.pack.files),
                keepCircleShadows: !0 === Cr.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(mr)).byteLength > 1024 * xr.Q) ur(Qr("shaderPackListing:publishTooBig", {
                kilobytes: String(xr.Q)
              }));
              else {
                Jr(!0), ur(null);
                try {
                  Kr(await Er.e.publishShaderPack(Fr, mr))
                } catch (Vr) {
                  console.error("Failed to publish the shader pack", Vr), ur((0, Dr.t)(Vr, Qr, "shaderPackListing:publishFailed"))
                } finally {
                  Jr(!1)
                }
              }
            }()
          },
          children: [(0, pr.jsx)(dr.e, {
            name: "upload"
          }), " ", Qr(Nr ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Lr(rr) {
      var Wr;
      let {
        picked: or
      } = rr;
      const {
        t: mr
      } = (0, Br.v)(), {
        validation: xr
      } = or;
      if (null === xr) return (0, pr.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: mr("shaderPackListing:publishUnchecked")
      });
      if (!xr.ok) {
        const {
          forWarnings: rr,
          errors: Wr,
          warnings: or
        } = (0, zr.d)(xr);
        return (0, pr.jsxs)(pr.Fragment, {
          children: [(0, pr.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, pr.jsx)(dr.e, {
              name: "triangle-exclamation"
            }), " ", mr(rr ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, pr.jsx)(nr.d, {
            diagnostics: Wr,
            more: xr.moreErrors,
            t: mr
          }), (0, pr.jsx)(nr.h, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: or,
            t: mr
          })]
        })
      }
      return (0, pr.jsxs)(pr.Fragment, {
        children: [(0, pr.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, pr.jsx)(dr.e, {
            name: "circle-check"
          }), " ", mr("shaderPackListing:publishReady")]
        }), (0, pr.jsx)(nr.h, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: xr.offInStrict,
          t: mr
        }), (0, pr.jsx)(nr.h, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (Wr = xr.warnings) && void 0 !== Wr ? Wr : [],
          t: mr
        })]
      })
    }

    function lr() {
      const {
        t: rr
      } = (0, Br.v)(), [Wr, or] = (0, Nr.e)(rr, "shaderPackListing:bloxdhubHelp", "site");
      return (0, pr.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [Wr, (0, pr.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: xr.h,
          target: "_blank",
          rel: "noopener noreferrer",
          children: xr.c
        }), or]
      })
    }
  },
  8800: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Xr
    });
    var mr = or(1806),
      xr = or(1733),
      Vr = or(1329),
      Zr = or(8807),
      dr = or(8788),
      Rr = or(8778),
      gr = or(1425);

    function Xr() {
      const {
        t: rr
      } = (0, Vr.v)(), Wr = (0, mr.useNavigatePreserveSearch)();
      return (0, dr.c)(), (0, gr.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, gr.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, gr.jsx)(xr.b, {
            onClick: () => {
              Wr(Rr.M)
            },
            children: rr("shaderPackListing:backToPacks")
          })
        }), (0, gr.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: rr("shaderPackListing:publishTitle")
        }), (0, gr.jsx)(Zr.ShaderPackPublishForm, {
          existing: null,
          onPublished: rr => {
            Wr((0, Rr.S)(rr.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);