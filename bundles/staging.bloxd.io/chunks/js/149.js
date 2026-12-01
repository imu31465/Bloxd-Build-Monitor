export const id = 149;
export const ids = [149, 155, 156];
export const modules = {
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
  54645: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      followListingUpdates: () => ix
    });
    var rx = Ox(224),
      Kx = Ox(17),
      hx = Ox(1824),
      cx = Ox(1294),
      Jx = Ox(7933),
      tx = Ox(6239),
      Sx = Ox(43252),
      Dx = Ox(7978);
    const ox = ["apiVersion", "invalid", "errors"];
    async function ix(xx, Hx) {
      const Ox = await cx.userContextManager.getCurrentUserContext(),
        ix = await hx.b.getShaderPackVersions(Ox, [Hx.packId]),
        Xx = function(xx, Hx, Ox) {
          var rx;
          if (void 0 === Ox || "unlisted" === Ox.status) return {
            kind: "none"
          };
          if ("banned" === Ox.status) return {
            kind: "remove"
          };
          if (!(0, tx.j)(Ox.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Kx,
            name: hx,
            ownerName: cx,
            description: Jx
          } = Ox;
          return Kx !== Hx.sourceHash && Kx !== Hx.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Kx,
            name: hx,
            ownerName: cx,
            description: Jx
          } : hx !== xx.manifest.name || cx !== xx.manifest.author || (Jx || null) !== (null !== (rx = xx.manifest.description) && void 0 !== rx ? rx : null) ? {
            kind: "rename",
            name: hx,
            ownerName: cx,
            description: Jx
          } : {
            kind: "none"
          }
        }(xx, Hx, (0, rx.b)(ix, Hx.packId));
      if ("update" === Xx.kind && "landingPage" !== Kx.b.get("gameState")) return !1;
      const Ix = "update" === Xx.kind || "rename" === Xx.kind,
        jx = Ix ? await (0, Jx.loadPageShaderPackCompiler)() : null;
      if (Ix && null === jx) return console.warn(`Didn't follow shader pack ${Hx.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Nx = await async function(xx, Hx, Ox, rx) {
        switch (Ox.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...xx, manifest: {
                ...xx.manifest,
                name: Ox.name,
                author: Ox.ownerName,
                description: Ox.description || null
              }
            };
          case "update": {
            if (null === rx) return;
            const {
              sourceHash: Kx,
              name: hx,
              ownerName: cx,
              description: Jx
            } = Ox, tx = await (0, Sx.b)({
              packId: Hx.packId,
              sourceHash: Kx,
              name: hx,
              ownerName: cx,
              description: Jx
            }, rx);
            if ("loaded" === tx.kind && null !== tx.stored.validation) return tx.stored;
            const Dx = "failed" === tx.kind ? tx.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Hx.packId}: ${Dx}`), "failed" === tx.kind && ox.includes(tx.reason) ? {
              ...xx,
              listing: {
                ...Hx,
                rejectedSourceHash: Kx
              }
            } : void 0
          }
        }
      }(xx, Hx, Xx, jx);
      return void 0 === Nx || (await (0, Dx.replaceShaderPack)(xx, Nx, jx) ? (null !== Nx && Nx.files === xx.files || (0, Dx.markShaderPackChangePending)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), !0))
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
  7884: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => cx,
      C: () => rx,
      E: () => ix,
      H: () => Dx,
      L: () => ax,
      O: () => ox,
      Q: () => Sx,
      e: () => Ix,
      f: () => Nx,
      i: () => jx,
      j: () => Xx,
      k: () => Tx,
      o: () => zx,
      p: () => tx,
      s: () => Kx,
      v: () => Px,
      x: () => hx,
      z: () => Jx
    });
    const rx = ["forest", "desert", "water", "night", "cave"];
    const Kx = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      hx = ["popular", "updated", "newest"],
      cx = 3,
      Jx = 32,
      tx = 300;

    function Sx(xx, Hx) {
      return xx.slice(0, Hx).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Dx = 64,
      ox = 512,
      ix = 18e5;

    function Xx(xx) {
      const Hx = xx,
        Ox = null === Hx || void 0 === Hx ? void 0 : Hx.files;
      return "number" === typeof(null === Hx || void 0 === Hx ? void 0 : Hx.apiVersion) && "string" === typeof Hx.name && (null === Hx.author || "string" === typeof Hx.author) && (void 0 === Hx.keepCircleShadows || "boolean" === typeof Hx.keepCircleShadows) && "object" === typeof Ox && null !== Ox && Object.values(Ox).every((xx => "string" === typeof xx))
    }
    const Ix = "Bloxdhub",
      jx = "https://bloxdhub.com/shaders";

    function Nx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const Ax = "Screenshot generation failed.",
      fx = "Its screenshots couldn't be generated:";

    function Tx(xx) {
      var Hx;
      return xx === Ax || null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.startsWith(fx)) && void 0 !== Hx && Hx
    }

    function ax(xx, Hx) {
      return `shaderPacks/${xx}/${Hx}.json`
    }

    function Px(xx, Hx, Ox, rx) {
      return null === Hx.renderId ? zx(xx, Hx.baselineVersion, Ox, rx) : `${xx}/${function(xx,Hx,Ox,rx){return`shaderPacks/${xx}/${Hx}/${Ox}-${rx}.webp`}(Hx.packId,Hx.renderId,Ox,rx)}`
    }

    function zx(xx, Hx, Ox, rx) {
      return `${xx}/${function(xx,Hx,Ox){return`shaderPacks/baseline/${xx}/${Hx}-${Ox}.webp`}(Hx,Ox,rx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);