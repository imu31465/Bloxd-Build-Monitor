export const id = 152;
export const ids = [152, 155, 156];
export const modules = {
  7917: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(6236),
      Kx = Ox(1484);
    const hx = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel"
    };

    function cx(xx) {
      let {
        diagnostics: Hx,
        more: Ox = 0,
        t: cx
      } = xx;
      return (0, Kx.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Hx.map(((xx, Hx) => {
          const Ox = (0, rx.c)(xx),
            Jx = function(xx, Hx) {
              const Ox = (0, rx.b)(null !== xx && void 0 !== xx ? xx : []);
              if (0 === Ox.length) return null;
              return Ox.map((xx => xx.map((xx => Hx(hx[xx]))).join(", "))).join("; ")
            }(xx.variants, cx);
          return (0, Kx.jsxs)("li", {
            children: [Ox && (0, Kx.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Ox
            }), xx.message, Jx && (0, Kx.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: cx("shaderPack:onlyIn", {
                variants: Jx
              })
            })]
          }, Hx)
        })), Ox > 0 && (0, Kx.jsx)("li", {
          children: cx("shaderPack:moreErrors", {
            count: String(Ox)
          })
        })]
      })
    }
  },
  7925: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => zx,
      f: () => Wx
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(6155),
      Jx = Ox(1636),
      tx = Ox(1641),
      Sx = Ox(1360),
      Dx = Ox(6243),
      ox = Ox(6239),
      ix = Ox(4678);
    const Xx = 33554432,
      Ix = 1024,
      jx = 65536;
    async function Nx(xx) {
      const Hx = (0, ix.q)(xx);
      if (Hx) {
        if (Hx.size > Xx) throw new ix.e("shaderPack:loadZipTooBig", {
          megabytes: String(Xx / 1048576)
        });
        return async function(xx) {
          return Ax((0, ix.j)(xx, Ix).map((Hx => ({
            path: Hx.path,
            read: Ox => (0, ix.p)(xx, Hx, Ox)
          }))))
        }(new Uint8Array(await Hx.arrayBuffer()))
      }
      return Ax(xx.map((xx => ({
        path: (0, ix.m)(xx),
        read: Hx => async function(xx, Hx) {
          return xx.size > Hx ? null : new Uint8Array(await xx.arrayBuffer())
        }(xx, Hx)
      }))))
    }
    async function Ax(xx) {
      const Hx = function(xx) {
          const Hx = xx.length > 0 ? xx[0].path.indexOf("/") : -1;
          if (-1 === Hx) return xx;
          const Ox = xx[0].path.slice(0, Hx + 1);
          if (!xx.every((xx => xx.path.startsWith(Ox)))) return xx;
          return xx.map((xx => ({
            ...xx,
            path: xx.path.slice(Ox.length)
          })))
        }(xx.filter((xx => !(0, ix.g)(xx.path)))),
        Ox = Hx.filter((xx => "pack.json" === xx.path.toLowerCase()));
      if (0 === Ox.length) throw new ix.e("shaderPack:loadNoManifest");
      if (Ox.length > 1) throw new ix.e("shaderPack:loadDuplicateManifest");
      const rx = Ox[0],
        Kx = await rx.read(jx);
      if (null === Kx) throw new ix.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(jx / 1024)
      });
      const hx = function(xx) {
          let Hx;
          try {
            Hx = JSON.parse(xx)
          } catch (Jx) {
            throw new ix.e("shaderPack:loadManifestNotJson", {
              error: Jx.message
            }, {
              cause: Jx
            })
          }
          if ("object" !== typeof Hx || null === Hx || Array.isArray(Hx)) throw new ix.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Ox,
            name: rx,
            author: Kx,
            description: hx,
            keepCircleShadows: cx
          } = Hx;
          if (void 0 === Ox) throw new ix.e("shaderPack:loadNoApiVersion", {
            version: String(ox.e)
          });
          if (!(0, ox.j)(Ox)) throw new ix.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Ox),
            version: String(ox.e)
          });
          if ("string" !== typeof rx || "" === rx.trim()) throw new ix.e("shaderPack:loadNoName");
          if (void 0 !== Kx && null !== Kx && "string" !== typeof Kx) throw new ix.e("shaderPack:loadAuthorNotString");
          if (void 0 !== hx && null !== hx && "string" !== typeof hx) throw new ix.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== cx && "boolean" !== typeof cx) throw new ix.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Ox,
            name: rx,
            author: "string" === typeof Kx ? Kx : null,
            description: "string" === typeof hx && "" !== hx.trim() ? hx : null,
            keepCircleShadows: !0 === cx
          }
        }(fx(Kx, rx.path)),
        cx = Hx.filter((xx => xx.path.toLowerCase().endsWith(".wgsl"))).sort(((xx, Hx) => (0, Dx.l)(xx.path, Hx.path)));
      if (0 === cx.length) throw new ix.e("shaderPack:loadNoWgsl");
      if (cx.length > Dx.e) throw new ix.e("shaderPack:loadTooManyWgsl", {
        count: String(Dx.e)
      });
      const Jx = cx.find(((xx, Hx) => Hx > 0 && xx.path === cx[Hx - 1].path));
      if (Jx) throw new ix.e("shaderPack:loadDuplicatePath", {
        path: Jx.path
      });
      const tx = [];
      let Sx = Dx.g;
      for (const ox of cx) {
        const xx = await ox.read(Sx);
        if (null === xx) throw new ix.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(Dx.g / 1024)
        });
        Sx -= xx.byteLength, tx.push({
          path: ox.path,
          source: fx(xx, ox.path)
        })
      }
      return {
        manifest: hx,
        files: tx
      }
    }

    function fx(xx, Hx) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(xx)
      } catch (Ox) {
        throw new ix.e("shaderPack:loadNotUtf8", {
          path: Hx
        }, {
          cause: Ox
        })
      }
    }
    var Tx = Ox(6236),
      ax = Ox(6252),
      Px = Ox(1484);

    function zx(xx) {
      let {
        busy: Hx,
        disabled: Ox,
        onFiles: rx
      } = xx;
      const {
        t: Kx
      } = (0, Sx.D)(), {
        getRootProps: Dx,
        getInputProps: ox,
        isDragActive: ix,
        open: Xx
      } = (0, cx.b)({
        onDrop: rx,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ox
      });
      return (0, Px.jsxs)("div", {
        ...Dx({
          className: hx()("ShaderPackDropZone", {
            ActiveDrag: ix,
            Disabled: Ox
          })
        }),
        children: [(0, Px.jsx)("input", {
          ...ox({
            webkitdirectory: "true"
          })
        }), Hx && (0, Px.jsx)(Jx.c, {}), !Hx && (0, Px.jsxs)(Px.Fragment, {
          children: [(0, Px.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Px.jsx)(tx.e, {
              name: "up-from-bracket"
            })
          }), (0, Px.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Kx((0, ax.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Px.jsx)(ax.c, {
            disabled: Ox,
            openFolderPicker: Xx,
            onFiles: rx
          })]
        })]
      })
    }

    function Wx(xx) {
      const {
        t: Hx
      } = (0, Sx.D)(), [Ox, Kx] = (0, rx.useState)(!1), [hx, cx] = (0, rx.useState)(null), Jx = (0, rx.useRef)(!1);
      return {
        loading: Ox,
        error: hx,
        setError: cx,
        onFiles: async function(Ox) {
          if (!Jx.current) {
            Jx.current = !0, Kx(!0), cx(null);
            try {
              await xx(await Nx(Ox))
            } catch (rx) {
              rx instanceof ix.e ? cx((0, Tx.g)(Hx, rx.translationKey, rx.params)) : (console.error("Failed to load the shader pack", rx), cx(Hx("shaderPack:unexpectedError")))
            } finally {
              Jx.current = !1, Kx(!1)
            }
          }
        }
      }
    }
  },
  7978: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      forgetShaderPackActiveHint: () => bx,
      isOtherApiVersion: () => Fx,
      isShaderPackActive: () => Px,
      isShaderPackChangePending: () => Yx,
      markShaderPackChangePending: () => Wx,
      pageShaderPackValidationVersion: () => ux,
      reconcileStoredShaderPackHint: () => Gx,
      removeShaderPack: () => ax,
      replaceShaderPack: () => Ax,
      saveShaderPack: () => Nx,
      shaderPackNeedsCheck: () => dx,
      storedPackOutcome: () => zx,
      storedShaderPackFiles: () => Xx,
      toStoredShaderPack: () => ix
    });
    var rx = Ox(6243),
      Kx = Ox(6239),
      hx = Ox(29),
      cx = Ox(842),
      Jx = Ox(7981),
      tx = Ox(7953),
      Sx = Ox(840);
    const Dx = "shaderPackChangePending";
    let ox = null;

    function ix(xx, Hx, Ox) {
      return {
        manifest: xx.manifest,
        files: (0, rx.t)(xx.files),
        validation: Hx,
        ...Ox && {
          listing: Ox
        }
      }
    }

    function Xx(xx) {
      return Object.keys(xx.files).map((Hx => ({
        path: Hx,
        source: xx.files[Hx]
      })))
    }
    let Ix = Promise.resolve();

    function jx(xx) {
      const Hx = Ix.then(xx);
      return Ix = Hx.catch((() => {})), Hx
    }

    function Nx(xx, Hx) {
      return jx((async () => {
        const Ox = await fx(xx, Hx);
        return Ox && (0, Sx.p)(), Ox
      }))
    }

    function Ax(xx, Hx, Ox) {
      return jx((async () => JSON.stringify(await (0, Jx.e)()) === JSON.stringify(xx) && (null === Hx ? (await Tx(), !0) : fx(Hx, Ox))))
    }
    async function fx(xx, Hx) {
      const Ox = await hx.e.setItem(Jx.d, xx);
      return Ox && Mx(xx, Hx), Ox
    }
    async function Tx() {
      await hx.e.removeItem(Jx.d), hx.g.removeItem(cx.c)
    }

    function ax() {
      return jx(Tx)
    }

    function Px(xx, Hx) {
      return "active" === zx(xx, Hx).kind
    }

    function zx(xx, Hx) {
      var Ox;
      return null === xx ? {
        kind: "none",
        reason: "nothingStored"
      } : Fx(xx) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (Ox = xx.validation) || void 0 === Ox ? void 0 : Ox.ok) || xx.validation.fromRecheck ? null === Hx ? {
        kind: "none",
        reason: "noCompiler"
      } : dx(xx, Hx) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : xx.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function Wx() {
      hx.j.setItem(Dx, performance.timeOrigin)
    }

    function Yx() {
      return hx.j.getItem(Dx) === performance.timeOrigin
    }

    function Fx(xx) {
      return !(0, Kx.j)(xx.manifest.apiVersion)
    }

    function ux(xx) {
      return ox ??= xx.tL((0, tx.shaderPackTextures)()), ox
    }

    function dx(xx, Hx) {
      var Ox;
      return (null === (Ox = xx.validation) || void 0 === Ox ? void 0 : Ox.headerVersion) !== ux(Hx)
    }

    function Gx(xx) {
      return jx((async () => {
        Mx(await (0, Jx.e)(!0), xx)
      }))
    }

    function bx() {
      return jx((async () => {
        hx.g.removeItem(cx.c)
      }))
    }

    function Mx(xx, Hx) {
      Px(xx, Hx) ? hx.g.setItem(cx.c, !0) : hx.g.removeItem(cx.c)
    }
  },
  7953: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      loadShaderPackTextures: () => cx,
      shaderPackTextures: () => Jx
    });
    var rx = Ox(6243);
    let Kx = null,
      hx = null;

    function cx() {
      return hx ??= Promise.all([Ox.e(86), Ox.e(215)]).then((() => Ox(43250))).then((xx => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Hx,
          textureNameToIndex: Ox,
          textureAnimationData: hx
        } = xx;
        return Kx ??= (0, rx.k)(Ox, hx, Hx), Kx
      })), hx
    }

    function Jx() {
      if (null === Kx) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Kx
    }
  },
  7971: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => tx,
      d: () => Jx
    });
    var rx = Ox(7978),
      Kx = Ox(7953),
      hx = Ox(120);
    const cx = 100;
    async function Jx(xx, Hx) {
      var Ox;
      let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ox = navigator.gpu) && void 0 !== Ox ? Ox : null;
      const cx = xx.HOx(Hx, (0, Kx.shaderPackTextures)());
      if (cx.errors.length > 0) return Sx(xx, cx.errors, cx.offInStrict);
      const Jx = await async function(xx) {
        if (!xx) return null;
        try {
          const Hx = await (0, hx.v)(xx);
          return Hx ? await Hx.requestDevice() : null
        } catch (Hx) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Hx), null
        }
      }(rx);
      if (!Jx) return null;
      let tx = !1;
      Jx.lost.then((() => {
        tx = !0
      }));
      try {
        const Hx = await Promise.all(cx.validationModules.map((Hx => async function(xx, Hx, Ox) {
          Hx.pushErrorScope("validation");
          const rx = Hx.createShaderModule({
              code: Ox.code
            }),
            Kx = Hx.popErrorScope(),
            {
              messages: hx
            } = await rx.getCompilationInfo(),
            cx = hx.filter((xx => "error" === xx.type)).map((Hx => xx.mapValidationMessage(Ox, Hx))),
            Jx = await Kx;
          Jx && 0 === cx.length && cx.push({
            file: null,
            line: 0,
            message: Jx.message,
            variants: [Ox.key]
          });
          return cx
        }(xx, Jx, Hx))));
        return tx ? null : Sx(xx, xx.ZKx(Hx.flat()), cx.offInStrict)
      } catch (Dx) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Dx), null
      } finally {
        Jx.destroy()
      }
    }
    async function tx(xx, Hx) {
      var Ox;
      if (!(0, rx.shaderPackNeedsCheck)(xx, Hx) || (0, rx.isOtherApiVersion)(xx)) return xx;
      const Kx = await Jx(Hx, (0, rx.storedShaderPackFiles)(xx));
      if (!Kx) return xx;
      const hx = !1 === (null === (Ox = xx.validation) || void 0 === Ox ? void 0 : Ox.ok) && !xx.validation.fromRecheck,
        cx = {
          ...xx,
          validation: hx ? Kx : {
            ...Kx,
            fromRecheck: !0
          }
        };
      return await (0, rx.replaceShaderPack)(xx, cx, Hx) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), cx
    }

    function Sx(xx, Hx, Ox) {
      return {
        headerVersion: (0, rx.pageShaderPackValidationVersion)(xx),
        ok: 0 === Hx.length,
        errors: Hx.slice(0, cx),
        moreErrors: Math.max(0, Hx.length - cx),
        offInStrict: Ox
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);