export const id = 131;
export const ids = [131, 134, 155, 156];
export const modules = {
  6239: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.j,
      i: () => Kx,
      j: () => rx.m
    });
    var rx = Ox(6243);
    const Kx = [!1, !0].flatMap((xx => ["terrain", "liquid", "model"].map((Hx => ({
      strict: xx,
      program: Hx
    })))))
  },
  43252: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ox,
      installListedShaderPack: () => Dx
    });
    var rx = Ox(7884),
      Kx = Ox(6243),
      hx = Ox(1373),
      cx = Ox(7933),
      Jx = Ox(6239),
      tx = Ox(7978),
      Sx = Ox(7971);
    async function Dx(xx) {
      const Hx = await (0, cx.loadPageShaderPackCompiler)();
      if (null === Hx) return {
        kind: "failed",
        reason: "compiler"
      };
      const Ox = await ox(xx, Hx);
      return "failed" === Ox.kind ? Ox : await (0, tx.saveShaderPack)(Ox.stored, Hx) ? ((0, tx.markShaderPackChangePending)(), Ox) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function ox(xx, Hx) {
      const Ox = await async function(xx) {
        let {
          packId: Hx,
          sourceHash: Ox
        } = xx;
        try {
          const xx = await fetch(`${hx.clientSideServerUrls.s3Url}/${(0,rx.L)(Hx,Ox)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!xx.ok) return console.error(`Failed to download shader pack ${Hx} (${xx.status})`), null;
          const Kx = await xx.json();
          return "object" !== typeof Kx || null === Kx ? (console.error(`Shader pack ${Hx}'s source isn't an object`), null) : Kx
        } catch (Kx) {
          return console.error(`Failed to download shader pack ${Hx}`, Kx), null
        }
      }(xx);
      if (null === Ox) return {
        kind: "failed",
        reason: "download"
      };
      if (!(0, Jx.j)(Ox.apiVersion)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const cx = (0, Kx.s)(Ox.files);
      if ("string" === typeof cx) return console.error(`A listed shader pack breaks the pack rules: ${cx}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Dx = await (0, Sx.d)(Hx, cx);
      if (!1 === (null === Dx || void 0 === Dx ? void 0 : Dx.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const ox = {
        manifest: {
          apiVersion: Ox.apiVersion,
          name: xx.name,
          author: xx.ownerName,
          description: xx.description || null,
          keepCircleShadows: !0 === Ox.keepCircleShadows
        },
        files: cx
      };
      return {
        kind: "loaded",
        stored: (0, tx.toStoredShaderPack)(ox, Dx, {
          packId: xx.packId,
          sourceHash: xx.sourceHash
        })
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
  },
  6243: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => cx,
      j: () => rx,
      k: () => jx,
      l: () => ox,
      m: () => Kx,
      q: () => hx,
      s: () => Sx,
      t: () => Dx,
      u: () => ix
    });
    const rx = 5;

    function Kx(xx) {
      return xx === rx
    }

    function hx(xx) {
      return [...xx.features]
    }
    const cx = 262144,
      Jx = 256,
      tx = 256;

    function Sx(xx) {
      if ("object" !== typeof xx || null === xx || Array.isArray(xx)) return "The pack has no files.";
      const Hx = [];
      for (const [Ox, rx] of Object.entries(xx)) {
        if ("string" !== typeof rx) return `${Ox} isn't text.`;
        Hx.push({
          path: Ox,
          source: rx
        })
      }
      return Hx.sort(((xx, Hx) => ox(xx.path, Hx.path))),
        function(xx) {
          if (0 === xx.length) return "The pack has no .wgsl files.";
          if (xx.length > Jx) return `The pack has more than ${Jx} .wgsl files.`;
          const Hx = new Set;
          for (const {
              path: Ox
            }
            of xx) {
            const xx = Xx(Ox);
            if (null !== xx) return xx;
            if (Hx.has(Ox)) return `The pack has two files at ${Ox}.`;
            Hx.add(Ox)
          }
          return ix(xx) > cx ? `The pack's .wgsl files are over ${cx/1024} KB in total.` : null
        }(Hx) ?? Hx
    }

    function Dx(xx) {
      const Hx = {};
      for (const Ox of xx) Hx[Ox.path] = Ox.source;
      return Hx
    }

    function ox(xx, Hx) {
      return xx < Hx ? -1 : xx > Hx ? 1 : 0
    }

    function ix(xx) {
      const Hx = new TextEncoder;
      let Ox = 0;
      for (const {
          source: rx
        }
        of xx) Ox += Hx.encode(rx).byteLength;
      return Ox
    }

    function Xx(xx) {
      if (!xx.toLowerCase().endsWith(".wgsl")) return `${xx} isn't a .wgsl file.`;
      if (xx.length > tx) return `A file path is over ${tx} characters.`;
      if (xx.includes("\\") || /[\u0000-\u001f]/.test(xx)) return `${xx} isn't a valid file path.`;
      return xx.split("/").some((xx => "" === xx || "." === xx || ".." === xx)) ? `${xx} isn't a valid file path.` : null
    }
    const Ix = /^(.*)\[rot\[([1-4])$/;

    function jx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const rx = new Map;
      Hx.forEach(((xx, Hx) => {
        let {
          numAnimStates: Ox,
          animStartIdx: Kx
        } = xx;
        for (let hx = 1; hx < Ox; hx++) rx.set(Kx + hx - 1, Hx)
      }));
      const Kx = Object.entries(xx),
        hx = new Map;
      for (const [jx, Nx] of Kx) {
        const xx = Ix.exec(jx);
        "1" === xx?.[2] && hx.set(xx[1], Nx + 1)
      }
      const cx = xx => {
          const Hx = Ix.exec(xx);
          return Hx && hx.has(Hx[1]) ? {
            root: Hx[1],
            rotation: Number(Hx[2]) - 1
          } : null
        },
        Jx = new Set(Kx.map((xx => {
          let [Hx] = xx;
          return cx(Hx)?.root ?? Hx
        }))),
        tx = (xx, Ox) => {
          const rx = xx.replace(/_?0$/, "");
          return (Hx[Ox]?.numAnimStates ?? 0) > 1 && !Jx.has(rx) ? rx : xx
        },
        Sx = new Map;
      for (const [Ix, jx] of Kx) Sx.set(jx, tx(cx(Ix)?.root ?? Ix, jx));
      const Dx = Kx.reduce(((xx, Hx) => {
          let [, Ox] = Hx;
          return Math.max(xx, Ox + 1)
        }), 0),
        ox = Array.from({
          length: Dx
        }, ((xx, Hx) => ({
          id: Hx + 1,
          rotation: 0
        }))),
        ix = new Map,
        Xx = new Map;
      for (const [Ix, jx] of Kx) {
        const xx = cx(Ix),
          Hx = rx.get(jx);
        if (void 0 !== Hx) {
          const Ox = Sx.get(Hx);
          Xx.set(Ix, {
            name: Ix,
            texture: Ox,
            kind: "frame"
          }), xx && !Xx.has(xx.root) && Xx.set(xx.root, {
            name: xx.root,
            texture: Ox,
            kind: "frame"
          });
          continue
        }
        const Ox = Sx.get(jx),
          Kx = xx?.root ?? Ix;
        if (Ox !== Kx && Xx.set(Kx, {
            name: Kx,
            texture: Ox,
            kind: "frame"
          }), xx) {
          const Hx = hx.get(xx.root);
          ox[jx] = {
            id: Hx,
            rotation: xx.rotation
          }, ix.set(Ox, Hx), Xx.set(Ix, {
            name: Ix,
            texture: Ox,
            kind: "rotation"
          })
        } else ix.set(Ox, jx + 1)
      }
      for (const Ix of ix.keys()) Xx.delete(Ix);
      for (const [Ix, jx] of Ox) {
        const xx = ix.get(jx);
        void 0 === xx || ix.has(Ix) || (ix.set(Ix, xx), Xx.delete(Ix))
      }
      return {
        named: [...ix].sort(((xx, Hx) => {
          let [Ox] = xx, [rx] = Hx;
          return Ox < rx ? -1 : Ox > rx ? 1 : 0
        })).map((xx => {
          let [Hx, Ox] = xx;
          return {
            name: Hx,
            id: Ox
          }
        })),
        aliases: [...Xx.values()],
        layers: ox
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);