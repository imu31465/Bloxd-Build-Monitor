export const id = 136;
export const ids = [136, 141];
export const modules = {
  7025: (xx, px, gx) => {
    var Zx = gx(7027);

    function Px() {}

    function Ux() {}
    Ux.resetWarningCache = Px, xx.exports = function() {
      function xx(xx, px, gx, Px, Ux, bx) {
        if (bx !== Zx) {
          var Fx = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Fx.name = "Invariant Violation", Fx
        }
      }

      function px() {
        return xx
      }
      xx.isRequired = xx;
      var gx = {
        array: xx,
        bigint: xx,
        bool: xx,
        func: xx,
        number: xx,
        object: xx,
        string: xx,
        symbol: xx,
        any: xx,
        arrayOf: px,
        element: xx,
        elementType: xx,
        instanceOf: px,
        node: xx,
        objectOf: px,
        oneOf: px,
        oneOfType: px,
        shape: px,
        exact: px,
        checkPropTypes: Ux,
        resetWarningCache: Px
      };
      return gx.PropTypes = gx, gx
    }
  },
  7019: (xx, px, gx) => {
    xx.exports = gx(7025)()
  },
  7027: xx => {
    xx.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7090: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx,
      g: () => zx
    });
    var Zx = gx(74),
      Px = gx(1770),
      Ux = gx(1429),
      bx = gx(110),
      Fx = gx(5164),
      fx = gx(1526);

    function zx() {
      return !(0, bx.isMobile)()
    }

    function kx(xx) {
      let {
        disabled: px,
        openFolderPicker: gx,
        onFiles: bx
      } = xx;
      const {
        t: kx
      } = (0, Ux.D)(), sx = (0, Zx.useRef)(null);
      return (0, fx.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, fx.jsx)("input", {
          ref: sx,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(xx) {
            const px = Array.from(xx.target.files);
            xx.target.value = "", bx(px)
          }
        }), zx() && (0, fx.jsx)(Px.g, {
          disabled: px,
          onClick: gx,
          children: kx("general:chooseFolder")
        }), (0, fx.jsx)(Px.g, {
          disabled: px,
          onClick: () => {
            (0, Fx.f)(sx.current)
          },
          children: kx("general:chooseZip")
        })]
      })
    }
  },
  8673: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      c: () => fx
    });
    var Zx = gx(1693),
      Px = gx(7083),
      Ux = gx(1526);
    const bx = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Fx(xx) {
      let {
        diagnostics: px,
        more: gx = 0,
        t: Zx
      } = xx;
      return (0, Ux.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [px.map(((xx, px) => {
          const gx = (0, Px.h)(xx),
            Fx = function(xx, px) {
              const gx = (0, Px.e)(null !== xx && void 0 !== xx ? xx : []);
              if (0 === gx.length) return null;
              return gx.map((xx => xx.map((xx => px(bx[xx]))).join(", "))).join("; ")
            }(xx.variants, Zx);
          return (0, Ux.jsxs)("li", {
            children: [gx && (0, Ux.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: gx
            }), xx.message, Fx && (0, Ux.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Zx("shaderPack:onlyIn", {
                variants: Fx
              })
            })]
          }, px)
        })), gx > 0 && (0, Ux.jsx)("li", {
          children: Zx("shaderPack:moreErrors", {
            count: String(gx)
          })
        })]
      })
    }

    function fx(xx) {
      let {
        className: px,
        label: gx,
        diagnostics: Px,
        t: bx
      } = xx;
      return 0 === Px.length ? null : (0, Ux.jsxs)(Ux.Fragment, {
        children: [(0, Ux.jsxs)("div", {
          className: px,
          children: [(0, Ux.jsx)(Zx.b, {
            name: "triangle-exclamation"
          }), " ", bx(gx)]
        }), (0, Ux.jsx)(Fx, {
          diagnostics: Px,
          t: bx
        })]
      })
    }
  },
  8682: (xx, px, gx) => {
    gx.d(px, {
      b: () => lx,
      d: () => Ix
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(7013),
      Fx = gx(1780),
      fx = gx(1693),
      zx = gx(1429),
      kx = gx(8687),
      sx = gx(5217),
      ax = gx(7083),
      wx = gx(7090),
      Nx = gx(1526);

    function lx(xx) {
      let {
        busy: px,
        disabled: gx,
        onFiles: Zx
      } = xx;
      const {
        t: Px
      } = (0, zx.D)(), {
        getRootProps: kx,
        getInputProps: sx,
        isDragActive: ax,
        open: lx
      } = (0, bx.d)({
        onDrop: Zx,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: gx
      });
      return (0, Nx.jsxs)("div", {
        ...kx({
          className: Ux()("ShaderPackDropZone", {
            ActiveDrag: ax,
            Disabled: gx
          })
        }),
        children: [(0, Nx.jsx)("input", {
          ...sx({
            webkitdirectory: "true"
          })
        }), px && (0, Nx.jsx)(Fx.e, {}), !px && (0, Nx.jsxs)(Nx.Fragment, {
          children: [(0, Nx.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Nx.jsx)(fx.b, {
              name: "up-from-bracket"
            })
          }), (0, Nx.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Px((0, wx.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Nx.jsx)(wx.d, {
            disabled: gx,
            openFolderPicker: lx,
            onFiles: Zx
          })]
        })]
      })
    }

    function Ix(xx) {
      const {
        t: px
      } = (0, zx.D)(), [gx, Px] = (0, Zx.useState)(!1), [Ux, bx] = (0, Zx.useState)(null), Fx = (0, Zx.useRef)(!1);
      return {
        loading: gx,
        error: Ux,
        setError: bx,
        onFiles: async function(gx) {
          if (!Fx.current) {
            Fx.current = !0, Px(!0), bx(null);
            try {
              await xx(await (0, kx.b)(gx))
            } catch (Zx) {
              Zx instanceof sx.d ? bx((0, ax.k)(px, Zx.translationKey, Zx.params)) : (console.error("Failed to load the shader pack", Zx), bx(px("shaderPack:unexpectedError")))
            } finally {
              Fx.current = !1, Px(!1)
            }
          }
        }
      }
    }
  },
  7083: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      h: () => bx,
      k: () => Ux
    });
    var Zx = gx(4890);
    const Px = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];

    function Ux(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zx = {};
      for (const Px in gx) Zx[Px] = `\0${Px}\0`;
      return xx(px, Zx).replace(/\0(\w+)\0/g, ((xx, px) => gx[px]))
    }

    function bx(xx) {
      return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
    }

    function Fx(xx) {
      const px = new Map(xx.map((xx => [fx(xx).join("."), xx])));
      if (0 === px.size) return [];
      const gx = kx([...px.values()]);
      return 0 === gx[0].length ? [] : gx
    }

    function fx(xx) {
      return Px.map((px => px(xx)))
    }
    const zx = Px.map((xx => new Set(Zx.h.map(xx)).size));

    function kx(xx) {
      const px = Px.map((px => new Set(xx.map(px)))),
        gx = px.reduce(((xx, px) => xx * px.size), 1),
        Zx = px.every(((xx, px) => 1 === xx.size || xx.size === zx[px]));
      if (gx === xx.length && Zx) return [Px.filter(((xx, gx) => 1 === px[gx].size)).map((px => px(xx[0])))];
      let Ux = null;
      for (let bx = 0; bx < Px.length; bx++) {
        if (1 === px[bx].size) continue;
        const gx = sx(xx, Px[bx]).flatMap(kx);
        (null === Ux || gx.length < Ux.length) && (Ux = gx)
      }
      return Ux
    }

    function sx(xx, px) {
      const gx = new Map;
      for (const Px of xx) {
        var Zx;
        const xx = px(Px);
        gx.set(xx, [...null !== (Zx = gx.get(xx)) && void 0 !== Zx ? Zx : [], Px])
      }
      return [...gx.values()]
    }
  },
  8671: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      ShaderPackPublishForm: () => dx
    });
    var Zx = gx(74),
      Px = gx(8645),
      Ux = gx(441),
      bx = gx(4897),
      Fx = gx(1693),
      fx = gx(1770),
      zx = gx(2074),
      kx = gx(1369),
      sx = gx(8673),
      ax = gx(8682),
      wx = gx(1834),
      Nx = gx(1429),
      lx = gx(8695),
      Ix = gx(8715),
      cx = gx(8642),
      vx = gx(1526);

    function dx(xx) {
      var px, gx, sx;
      let {
        existing: dx,
        onPublished: qx
      } = xx;
      const {
        t: nx
      } = (0, Nx.D)(), {
        userContext: ox,
        isUserContextUpdating: Lx
      } = (0, kx.c)(), [Tx, Cx] = (0, Zx.useState)(null), [Hx, Bx] = (0, Zx.useState)(0), [ex, Xx] = (0, Zx.useState)(null !== (px = null === dx || void 0 === dx ? void 0 : dx.name) && void 0 !== px ? px : ""), yx = (0, Zx.useRef)(ex), Dx = (0, Zx.useRef)(""), Jx = xx => {
        yx.current = xx, Xx(xx)
      }, [Qx, Kx] = (0, Zx.useState)(null !== (gx = null === dx || void 0 === dx ? void 0 : dx.description) && void 0 !== gx ? gx : ""), Wx = (0, Zx.useRef)(Qx), tx = (0, Zx.useRef)(""), Ox = xx => {
        Wx.current = xx, Kx(xx)
      }, [Vx, Mx] = (0, Zx.useState)(!1), {
        loading: Gx,
        error: Sx,
        setError: ux,
        onFiles: ix
      } = (0, ax.d)((async xx => {
        const px = await (0, lx.loadPageShaderPackCompiler)();
        if (!px) return void ux(nx("shaderPack:compilerUnavailable"));
        const gx = await (0, Ix.g)(px, xx.files, !1);
        if (Cx({
            pack: xx,
            validation: gx,
            sourceBytes: (0, bx.A)(xx.files)
          }), !dx) {
          var Zx;
          if ("" !== yx.current.trim() && yx.current !== Dx.current || (Dx.current = (0, Px.Y)(xx.manifest.name.trim(), Px.E), Jx(Dx.current)), "" === Wx.current.trim() || Wx.current === tx.current) tx.current = (0, Px.Y)((null !== (Zx = xx.manifest.description) && void 0 !== Zx ? Zx : "").trim(), Px.u), Ox(tx.current);
          Bx((xx => xx + 1))
        }
      })), rx = !Lx && !ox.isLoggedIn() && !Ux.b.offlineMode, mx = ex.trim(), Ex = mx.length < Px.F, jx = null !== Tx && !1 !== (null === (sx = Tx.validation) || void 0 === sx ? void 0 : sx.ok) && !Gx && !Ex && !rx && !Lx;
      return (0, vx.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, vx.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: dx ? nx("shaderPackListing:uploadIntro", {
            minutes: String(Px.K / 6e4)
          }) : nx("shaderPackListing:publishIntro")
        }), (0, vx.jsx)(hx, {}), rx && (0, vx.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: nx("shaderPackListing:publishNeedsLogin")
        }), (0, vx.jsx)(ax.b, {
          busy: Gx,
          disabled: Gx || Vx,
          onFiles: xx => {
            Cx(null), ix(xx)
          }
        }), Tx && (0, vx.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, vx.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Tx.pack.manifest.name
          }), (0, vx.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [nx("shaderPackListing:sizeValue", {
              kilobytes: String((0, cx.W)(Tx.sourceBytes))
            }), " \xb7", " ", nx("shaderPackListing:filesValue", {
              files: String(Tx.pack.files.length)
            })]
          }), (0, vx.jsx)(Yx, {
            picked: Tx
          })]
        }), !dx && (0, vx.jsxs)(vx.Fragment, {
          children: [(0, vx.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, vx.jsx)("span", {
              children: nx("general:name")
            }), (0, vx.jsx)(zx.d, {
              className: "ShaderPackPublishInput",
              defaultValue: ex,
              maxLength: Px.E,
              onValueChange: Jx
            }, Hx), Tx && Ex && (0, vx.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: nx("shaderPackListing:nameTooShort", {
                min: String(Px.F)
              })
            })]
          }), (0, vx.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, vx.jsx)("span", {
              children: nx("general:description")
            }), (0, vx.jsx)(zx.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Qx,
              maxLength: Px.u,
              onValueChange: Ox,
              useTextarea: !0
            }, Hx)]
          })]
        }), Sx && (0, vx.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Sx
        }), (0, vx.jsxs)(fx.p, {
          className: "ShaderPackPublishButton",
          disabled: !jx,
          loading: Vx,
          onClick: () => {
            !async function() {
              var xx;
              if (!Tx) return;
              const {
                name: px,
                description: gx
              } = null !== dx && void 0 !== dx ? dx : {
                name: mx,
                description: Qx.trim()
              }, Zx = {
                packId: null !== (xx = null === dx || void 0 === dx ? void 0 : dx.packId) && void 0 !== xx ? xx : null,
                name: px,
                description: gx,
                apiVersion: Tx.pack.manifest.apiVersion,
                files: (0, bx.w)(Tx.pack.files),
                keepCircleShadows: !0 === Tx.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Zx)).byteLength > 1024 * Px.U) ux(nx("shaderPackListing:publishTooBig", {
                kilobytes: String(Px.U)
              }));
              else {
                Mx(!0), ux(null);
                try {
                  qx(await wx.e.publishShaderPack(ox, Zx))
                } catch (Ux) {
                  console.error("Failed to publish the shader pack", Ux), ux((0, cx.y)(Ux, nx, "shaderPackListing:publishFailed"))
                } finally {
                  Mx(!1)
                }
              }
            }()
          },
          children: [(0, vx.jsx)(Fx.b, {
            name: "upload"
          }), " ", nx(dx ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Yx(xx) {
      var px;
      let {
        picked: gx
      } = xx;
      const {
        t: Zx
      } = (0, Nx.D)(), {
        validation: Px
      } = gx;
      if (null === Px) return (0, vx.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Zx("shaderPackListing:publishUnchecked")
      });
      if (!Px.ok) {
        const {
          forWarnings: xx,
          errors: px,
          warnings: gx
        } = (0, Ix.e)(Px);
        return (0, vx.jsxs)(vx.Fragment, {
          children: [(0, vx.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, vx.jsx)(Fx.b, {
              name: "triangle-exclamation"
            }), " ", Zx(xx ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, vx.jsx)(sx.b, {
            diagnostics: px,
            more: Px.moreErrors,
            t: Zx
          }), (0, vx.jsx)(sx.c, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: gx,
            t: Zx
          })]
        })
      }
      return (0, vx.jsxs)(vx.Fragment, {
        children: [(0, vx.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, vx.jsx)(Fx.b, {
            name: "circle-check"
          }), " ", Zx("shaderPackListing:publishReady")]
        }), (0, vx.jsx)(sx.c, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Px.offInStrict,
          t: Zx
        }), (0, vx.jsx)(sx.c, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (px = Px.warnings) && void 0 !== px ? px : [],
          t: Zx
        })]
      })
    }
    const qx = "\0";

    function hx() {
      const {
        t: xx
      } = (0, Nx.D)(), [px, gx] = xx("shaderPackListing:bloxdhubHelp", {
        site: qx
      }).split(qx);
      return (0, vx.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [px, (0, vx.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: Px.j,
          target: "_blank",
          rel: "noopener noreferrer",
          children: Px.e
        }), gx]
      })
    }
  },
  8664: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => kx
    });
    var Zx = gx(1844),
      Px = gx(1770),
      Ux = gx(1429),
      bx = gx(8671),
      Fx = gx(8652),
      fx = gx(8642),
      zx = gx(1526);

    function kx() {
      const {
        t: xx
      } = (0, Ux.D)(), px = (0, Zx.useNavigatePreserveSearch)();
      return (0, Fx.b)(), (0, zx.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, zx.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, zx.jsx)(Px.e, {
            onClick: () => {
              px(fx.$)
            },
            children: xx("shaderPackListing:backToPacks")
          })
        }), (0, zx.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: xx("shaderPackListing:publishTitle")
        }), (0, zx.jsx)(bx.ShaderPackPublishForm, {
          existing: null,
          onPublished: xx => {
            px((0, fx.bb)(xx.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);