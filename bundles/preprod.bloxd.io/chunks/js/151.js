export const id = 151;
export const ids = [151];
export const modules = {
  7402: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Tx,
      i: () => cx
    });
    var Kx = Hx(76),
      rx = Hx(1772),
      vx = Hx(1391),
      Bx = Hx(113),
      ox = Hx(5569),
      fx = Hx(1482);

    function cx() {
      return !(0, Bx.isMobile)()
    }

    function Tx(xx) {
      let {
        disabled: Ex,
        openFolderPicker: Hx,
        onFiles: Bx
      } = xx;
      const {
        t: Tx
      } = (0, vx.J)(), px = (0, Kx.useRef)(null);
      return (0, fx.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, fx.jsx)("input", {
          ref: px,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(xx) {
            const Ex = Array.from(xx.target.files);
            xx.target.value = "", Bx(Ex)
          }
        }), cx() && (0, fx.jsx)(rx.f, {
          disabled: Ex,
          onClick: Hx,
          children: Tx("general:chooseFolder")
        }), (0, fx.jsx)(rx.f, {
          disabled: Ex,
          onClick: () => {
            (0, ox.e)(px.current)
          },
          children: Tx("general:chooseZip")
        })]
      })
    }
  },
  9018: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      h: () => fx
    });
    var Kx = Hx(1700),
      rx = Hx(7398),
      vx = Hx(1482);
    const Bx = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function ox(xx) {
      let {
        diagnostics: Ex,
        more: Hx = 0,
        t: Kx
      } = xx;
      return (0, vx.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Ex.map(((xx, Ex) => {
          const Hx = (0, rx.d)(xx),
            ox = function(xx, Ex) {
              const Hx = (0, rx.c)(null !== xx && void 0 !== xx ? xx : []);
              if (0 === Hx.length) return null;
              return Hx.map((xx => xx.map((xx => Ex(Bx[xx]))).join(", "))).join("; ")
            }(xx.variants, Kx);
          return (0, vx.jsxs)("li", {
            children: [Hx && (0, vx.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Hx
            }), xx.message, ox && (0, vx.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Kx("shaderPack:onlyIn", {
                variants: ox
              })
            })]
          }, Ex)
        })), Hx > 0 && (0, vx.jsx)("li", {
          children: Kx("shaderPack:moreErrors", {
            count: String(Hx)
          })
        })]
      })
    }

    function fx(xx) {
      let {
        className: Ex,
        label: Hx,
        diagnostics: rx,
        t: Bx
      } = xx;
      return 0 === rx.length ? null : (0, vx.jsxs)(vx.Fragment, {
        children: [(0, vx.jsxs)("div", {
          className: Ex,
          children: [(0, vx.jsx)(Kx.c, {
            name: "triangle-exclamation"
          }), " ", Bx(Hx)]
        }), (0, vx.jsx)(ox, {
          diagnostics: rx,
          t: Bx
        })]
      })
    }
  },
  9025: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => jx,
      f: () => Yx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(7351),
      ox = Hx(1781),
      fx = Hx(1700),
      cx = Hx(1391),
      Tx = Hx(9029),
      px = Hx(5625),
      hx = Hx(7398),
      Px = Hx(7402),
      Zx = Hx(1482);

    function jx(xx) {
      let {
        busy: Ex,
        disabled: Hx,
        onFiles: Kx
      } = xx;
      const {
        t: rx
      } = (0, cx.J)(), {
        getRootProps: Tx,
        getInputProps: px,
        isDragActive: hx,
        open: jx
      } = (0, Bx.d)({
        onDrop: Kx,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Hx
      });
      return (0, Zx.jsxs)("div", {
        ...Tx({
          className: vx()("ShaderPackDropZone", {
            ActiveDrag: hx,
            Disabled: Hx
          })
        }),
        children: [(0, Zx.jsx)("input", {
          ...px({
            webkitdirectory: "true"
          })
        }), Ex && (0, Zx.jsx)(ox.d, {}), !Ex && (0, Zx.jsxs)(Zx.Fragment, {
          children: [(0, Zx.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Zx.jsx)(fx.c, {
              name: "up-from-bracket"
            })
          }), (0, Zx.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: rx((0, Px.i)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Zx.jsx)(Px.e, {
            disabled: Hx,
            openFolderPicker: jx,
            onFiles: Kx
          })]
        })]
      })
    }

    function Yx(xx) {
      const {
        t: Ex
      } = (0, cx.J)(), [Hx, rx] = (0, Kx.useState)(!1), [vx, Bx] = (0, Kx.useState)(null), ox = (0, Kx.useRef)(!1);
      return {
        loading: Hx,
        error: vx,
        setError: Bx,
        onFiles: async function(Hx) {
          if (!ox.current) {
            ox.current = !0, rx(!0), Bx(null);
            try {
              await xx(await (0, Tx.d)(Hx))
            } catch (Kx) {
              Kx instanceof px.c ? Bx((0, hx.h)(Ex, Kx.translationKey, Kx.params)) : (console.error("Failed to load the shader pack", Kx), Bx(Ex("shaderPack:unexpectedError")))
            } finally {
              ox.current = !1, rx(!1)
            }
          }
        }
      }
    }
  },
  7398: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      d: () => Bx,
      h: () => vx
    });
    var Kx = Hx(5312);
    const rx = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];

    function vx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Kx = {};
      for (const rx in Hx) Kx[rx] = `\0${rx}\0`;
      return xx(Ex, Kx).replace(/\0(\w+)\0/g, ((xx, Ex) => Hx[Ex]))
    }

    function Bx(xx) {
      return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
    }

    function ox(xx) {
      const Ex = new Map(xx.map((xx => [fx(xx).join("."), xx])));
      if (0 === Ex.size) return [];
      const Hx = Tx([...Ex.values()]);
      return 0 === Hx[0].length ? [] : Hx
    }

    function fx(xx) {
      return rx.map((Ex => Ex(xx)))
    }
    const cx = rx.map((xx => new Set(Kx.d.map(xx)).size));

    function Tx(xx) {
      const Ex = rx.map((Ex => new Set(xx.map(Ex)))),
        Hx = Ex.reduce(((xx, Ex) => xx * Ex.size), 1),
        Kx = Ex.every(((xx, Ex) => 1 === xx.size || xx.size === cx[Ex]));
      if (Hx === xx.length && Kx) return [rx.filter(((xx, Hx) => 1 === Ex[Hx].size)).map((Ex => Ex(xx[0])))];
      let vx = null;
      for (let Bx = 0; Bx < rx.length; Bx++) {
        if (1 === Ex[Bx].size) continue;
        const Hx = px(xx, rx[Bx]).flatMap(Tx);
        (null === vx || Hx.length < vx.length) && (vx = Hx)
      }
      return vx
    }

    function px(xx, Ex) {
      const Hx = new Map;
      for (const rx of xx) {
        var Kx;
        const xx = Ex(rx);
        Hx.set(xx, [...null !== (Kx = Hx.get(xx)) && void 0 !== Kx ? Kx : [], rx])
      }
      return [...Hx.values()]
    }
  },
  9013: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      ShaderPackPublishForm: () => ux
    });
    var Kx = Hx(76),
      rx = Hx(8978),
      vx = Hx(412),
      Bx = Hx(5315),
      ox = Hx(1700),
      fx = Hx(1772),
      cx = Hx(2105),
      Tx = Hx(1326),
      px = Hx(9018),
      hx = Hx(9025),
      Px = Hx(1834),
      Zx = Hx(1391),
      jx = Hx(2116),
      Yx = Hx(9037),
      Sx = Hx(9060),
      dx = Hx(8972),
      Gx = Hx(1482);

    function ux(xx) {
      var Ex, Hx, px;
      let {
        existing: jx,
        onPublished: ux
      } = xx;
      const {
        t: tx
      } = (0, Zx.J)(), {
        userContext: Ax,
        isUserContextUpdating: bx
      } = (0, Tx.c)(), [Qx, nx] = (0, Kx.useState)(null), [wx, Dx] = (0, Kx.useState)(0), [Fx, Xx] = (0, Kx.useState)(null !== (Ex = null === jx || void 0 === jx ? void 0 : jx.name) && void 0 !== Ex ? Ex : ""), qx = (0, Kx.useRef)(Fx), gx = (0, Kx.useRef)(""), Vx = xx => {
        qx.current = xx, Xx(xx)
      }, [Ix, lx] = (0, Kx.useState)(null !== (Hx = null === jx || void 0 === jx ? void 0 : jx.description) && void 0 !== Hx ? Hx : ""), yx = (0, Kx.useRef)(Ix), Ux = (0, Kx.useRef)(""), kx = xx => {
        yx.current = xx, lx(xx)
      }, [Mx, Jx] = (0, Kx.useState)(!1), {
        loading: ex,
        error: mx,
        setError: Lx,
        onFiles: Ox
      } = (0, hx.f)((async xx => {
        const Ex = await (0, Yx.loadPageShaderPackCompiler)();
        if (!Ex) return void Lx(tx("shaderPack:compilerUnavailable"));
        const Hx = await (0, Sx.g)(Ex, xx.files);
        if (nx({
            pack: xx,
            validation: Hx,
            sourceBytes: (0, Bx.G)(xx.files)
          }), !jx) {
          var Kx;
          if ("" !== qx.current.trim() && qx.current !== gx.current || (gx.current = (0, rx.W)(xx.manifest.name.trim(), rx.D), Vx(gx.current)), "" === yx.current.trim() || yx.current === Ux.current) Ux.current = (0, rx.W)((null !== (Kx = xx.manifest.description) && void 0 !== Kx ? Kx : "").trim(), rx.u), kx(Ux.current);
          Dx((xx => xx + 1))
        }
      })), Wx = !bx && !Ax.isLoggedIn() && !vx.b.offlineMode, ix = Fx.trim(), zx = ix.length < rx.G, Nx = null !== Qx && !1 !== (null === (px = Qx.validation) || void 0 === px ? void 0 : px.ok) && !ex && !zx && !Wx && !bx;
      return (0, Gx.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, Gx.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: jx ? tx("shaderPackListing:uploadIntro", {
            minutes: String(rx.M / 6e4)
          }) : tx("shaderPackListing:publishIntro")
        }), (0, Gx.jsx)(Rx, {}), Wx && (0, Gx.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: tx("shaderPackListing:publishNeedsLogin")
        }), (0, Gx.jsx)(hx.b, {
          busy: ex,
          disabled: ex || Mx,
          onFiles: xx => {
            nx(null), Ox(xx)
          }
        }), Qx && (0, Gx.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, Gx.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Qx.pack.manifest.name
          }), (0, Gx.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [tx("shaderPackListing:sizeValue", {
              kilobytes: String((0, dx.Z)(Qx.sourceBytes))
            }), " \xb7", " ", tx("shaderPackListing:filesValue", {
              files: String(Qx.pack.files.length)
            })]
          }), (0, Gx.jsx)(ax, {
            picked: Qx
          })]
        }), !jx && (0, Gx.jsxs)(Gx.Fragment, {
          children: [(0, Gx.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Gx.jsx)("span", {
              children: tx("general:name")
            }), (0, Gx.jsx)(cx.b, {
              className: "ShaderPackPublishInput",
              defaultValue: Fx,
              maxLength: rx.D,
              onValueChange: Vx
            }, wx), Qx && zx && (0, Gx.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: tx("shaderPackListing:nameTooShort", {
                min: String(rx.G)
              })
            })]
          }), (0, Gx.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Gx.jsx)("span", {
              children: tx("general:description")
            }), (0, Gx.jsx)(cx.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Ix,
              maxLength: rx.u,
              onValueChange: kx,
              useTextarea: !0
            }, wx)]
          })]
        }), mx && (0, Gx.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: mx
        }), (0, Gx.jsxs)(fx.m, {
          className: "ShaderPackPublishButton",
          disabled: !Nx,
          loading: Mx,
          onClick: () => {
            !async function() {
              var xx;
              if (!Qx) return;
              const {
                name: Ex,
                description: Hx
              } = null !== jx && void 0 !== jx ? jx : {
                name: ix,
                description: Ix.trim()
              }, Kx = {
                packId: null !== (xx = null === jx || void 0 === jx ? void 0 : jx.packId) && void 0 !== xx ? xx : null,
                name: Ex,
                description: Hx,
                apiVersion: Qx.pack.manifest.apiVersion,
                files: (0, Bx.C)(Qx.pack.files),
                keepCircleShadows: !0 === Qx.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Kx)).byteLength > 1024 * rx.T) Lx(tx("shaderPackListing:publishTooBig", {
                kilobytes: String(rx.T)
              }));
              else {
                Jx(!0), Lx(null);
                try {
                  ux(await Px.d.publishShaderPack(Ax, Kx))
                } catch (vx) {
                  console.error("Failed to publish the shader pack", vx), Lx((0, dx.D)(vx, tx, "shaderPackListing:publishFailed"))
                } finally {
                  Jx(!1)
                }
              }
            }()
          },
          children: [(0, Gx.jsx)(ox.c, {
            name: "upload"
          }), " ", tx(jx ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function ax(xx) {
      var Ex;
      let {
        picked: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Zx.J)(), {
        validation: rx
      } = Hx;
      if (null === rx) return (0, Gx.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Kx("shaderPackListing:publishUnchecked")
      });
      if (!rx.ok) {
        const {
          forWarnings: xx,
          errors: Ex,
          warnings: Hx
        } = (0, Sx.b)(rx);
        return (0, Gx.jsxs)(Gx.Fragment, {
          children: [(0, Gx.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, Gx.jsx)(ox.c, {
              name: "triangle-exclamation"
            }), " ", Kx(xx ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, Gx.jsx)(px.d, {
            diagnostics: Ex,
            more: rx.moreErrors,
            t: Kx
          }), (0, Gx.jsx)(px.h, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Hx,
            t: Kx
          })]
        })
      }
      return (0, Gx.jsxs)(Gx.Fragment, {
        children: [(0, Gx.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, Gx.jsx)(ox.c, {
            name: "circle-check"
          }), " ", Kx("shaderPackListing:publishReady")]
        }), (0, Gx.jsx)(px.h, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: rx.offInStrict,
          t: Kx
        }), (0, Gx.jsx)(px.h, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (Ex = rx.warnings) && void 0 !== Ex ? Ex : [],
          t: Kx
        })]
      })
    }

    function Rx() {
      const {
        t: xx
      } = (0, Zx.J)(), [Ex, Hx] = (0, jx.b)(xx, "shaderPackListing:bloxdhubHelp", "site");
      return (0, Gx.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [Ex, (0, Gx.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: rx.j,
          target: "_blank",
          rel: "noopener noreferrer",
          children: rx.e
        }), Hx]
      })
    }
  },
  9060: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx,
      c: () => Px,
      g: () => px
    });
    var Kx = Hx(5283),
      rx = Hx(9069),
      vx = Hx(9076),
      Bx = Hx(5339),
      ox = Hx(776);
    const fx = 100,
      cx = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Tx(xx) {
      var Ex;
      const Hx = null !== (Ex = xx.warnings) && void 0 !== Ex ? Ex : [],
        Kx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && cx.some((Ex => xx.message.includes(Ex))) && Hx.some((Ex => Ex.file === xx.file && Ex.line === xx.line))));
      return Kx ? {
        forWarnings: Kx,
        errors: Hx,
        warnings: []
      } : {
        forWarnings: Kx,
        errors: xx.errors,
        warnings: Hx
      }
    }

    function px(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.z)();
      return hx(xx, xx.Zk(Ex, (0, Bx.shaderPackTextures)()), Hx, Kx)
    }
    async function hx(xx, Ex, Hx, rx) {
      if (Ex.errors.length > 0) return Zx(xx, Ex.errors, Ex);
      const vx = await
      function(xx) {
        return (0, ox.e)(xx, "validate the shader pack")
      }(rx);
      if (!vx) return null;
      if (void 0 !== Hx && (0, Kx.n)(Hx)) return Zx(xx, [], Ex);
      const Bx = await async function(xx) {
        try {
          return await xx.requestDevice()
        } catch (Ex) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Ex), null
        }
      }(vx);
      if (!Bx) return null;
      let fx = !1;
      Bx.lost.then((() => {
        fx = !0
      }));
      try {
        const Hx = await Promise.all(Ex.validationModules.map((Ex => async function(xx, Ex, Hx) {
          Ex.pushErrorScope("validation");
          const Kx = Ex.createShaderModule({
              code: Hx.code
            }),
            rx = Ex.popErrorScope(),
            {
              messages: vx
            } = await Kx.getCompilationInfo(),
            Bx = vx.filter((xx => "error" === xx.type)).map((Ex => xx.mapValidationMessage(Hx, Ex))),
            ox = await rx;
          ox && 0 === Bx.length && Bx.push({
            file: null,
            line: 0,
            message: ox.message,
            variants: [Hx.key]
          });
          return Bx
        }(xx, Bx, Ex))));
        return fx ? null : Zx(xx, xx.Yk(Hx.flat()), Ex)
      } catch (cx) {
        return console.error("Couldn't validate the shader pack on WebGPU.", cx), null
      } finally {
        Bx.destroy()
      }
    }
    async function Px(xx, Ex) {
      var Hx, Kx;
      let fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Ex.Zk((0, vx.storedShaderPackFiles)(xx), (0, Bx.shaderPackTextures)());
      if (!(0, vx.shaderPackNeedsCheck)(xx, Ex) || (0, vx.isOtherApiVersion)(xx) || null !== (Hx = xx.validation) && void 0 !== Hx && Hx.failedInGame) return xx;
      const cx = await hx(Ex, fx(), (0, rx.shippedPresetOf)(xx), (0, ox.z)());
      if (!cx) return xx;
      const Tx = !1 === (null === (Kx = xx.validation) || void 0 === Kx ? void 0 : Kx.ok) && !xx.validation.fromRecheck,
        px = {
          ...xx,
          validation: Tx ? cx : {
            ...cx,
            fromRecheck: !0
          }
        };
      return await (0, vx.replaceShaderPack)(xx, px, Ex) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), px
    }

    function Zx(xx, Ex, Hx) {
      return {
        headerVersion: (0, vx.pageShaderPackValidationVersion)(xx),
        ok: 0 === Ex.length,
        errors: Ex.slice(0, fx),
        moreErrors: Math.max(0, Ex.length - fx),
        offInStrict: Hx.offInStrict,
        warnings: Hx.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);