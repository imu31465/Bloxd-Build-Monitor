export const id = 172;
export const ids = [172, 181];
export const modules = {
  42008: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      installListedShaderPack: () => px
    });
    var Kx = Hx(8978),
      rx = Hx(5315),
      vx = Hx(1404),
      Bx = Hx(9037),
      ox = Hx(5312),
      fx = Hx(5307),
      cx = Hx(9076),
      Tx = Hx(9060);
    async function px(xx) {
      const Ex = await (0, Bx.loadPageShaderPackCompiler)();
      if (null === Ex) return {
        kind: "failed",
        reason: "compiler"
      };
      const Hx = await hx(xx, Ex);
      return "failed" === Hx.kind ? Hx : await (0, cx.saveShaderPack)(Hx.stored, Ex) ? ((0, fx.i)(), Hx) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function hx(xx, Ex) {
      const Hx = await async function(xx) {
        let {
          packId: Ex,
          sourceHash: Hx
        } = xx;
        try {
          const xx = await fetch(`${vx.clientSideServerUrls.s3Url}/${(0,Kx.R)(Ex,Hx)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!xx.ok) return console.error(`Failed to download shader pack ${Ex} (${xx.status})`), null;
          const rx = await xx.json();
          return "object" !== typeof rx || null === rx ? (console.error(`Shader pack ${Ex}'s source isn't an object`), null) : rx
        } catch (rx) {
          return console.error(`Failed to download shader pack ${Ex}`, rx), null
        }
      }(xx);
      if (null === Hx) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Bx,
        keepCircleShadows: fx
      } = Hx;
      if (!(0, ox.f)(Bx)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const px = (0, rx.y)(Hx.files);
      if ("string" === typeof px) return console.error(`A listed shader pack breaks the pack rules: ${px}`), {
        kind: "failed",
        reason: "invalid"
      };
      const hx = await (0, Tx.g)(Ex, px);
      if (!1 === (null === hx || void 0 === hx ? void 0 : hx.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Px = {
        manifest: (0, Kx.q)(xx, {
          apiVersion: Bx,
          keepCircleShadows: fx
        }),
        files: px
      };
      return {
        kind: "loaded",
        stored: (0, cx.toStoredShaderPack)(Px, hx, {
          packId: xx.packId,
          sourceHash: xx.sourceHash
        })
      }
    }
  },
  53375: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      followListingUpdates: () => Zx
    });
    var Kx = Hx(142),
      rx = Hx(25),
      vx = Hx(1834),
      Bx = Hx(1331),
      ox = Hx(9037),
      fx = Hx(5312),
      cx = Hx(5307),
      Tx = Hx(42008),
      px = Hx(9076),
      hx = Hx(5330);
    const Px = ["apiVersion", "invalid", "errors"];
    async function Zx(xx, Ex) {
      const Hx = await Bx.userContextManager.getCurrentUserContext(),
        Zx = await vx.d.getShaderPackVersions(Hx, [Ex.packId]),
        jx = function(xx, Ex, Hx) {
          var Kx;
          if (void 0 === Hx || "unlisted" === Hx.status) return {
            kind: "none"
          };
          if ("banned" === Hx.status) return {
            kind: "remove"
          };
          if (!(0, fx.f)(Hx.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: rx,
            name: vx,
            ownerName: Bx,
            description: ox
          } = Hx;
          return rx !== Ex.sourceHash && rx !== Ex.rejectedSourceHash ? {
            kind: "update",
            sourceHash: rx,
            name: vx,
            ownerName: Bx,
            description: ox
          } : vx !== xx.manifest.name || Bx !== xx.manifest.author || (ox || null) !== (null !== (Kx = xx.manifest.description) && void 0 !== Kx ? Kx : null) ? {
            kind: "rename",
            name: vx,
            ownerName: Bx,
            description: ox
          } : {
            kind: "none"
          }
        }(xx, Ex, (0, Kx.b)(Zx, Ex.packId));
      if ("update" === jx.kind && "landingPage" !== rx.d.get("gameState")) return !1;
      const Yx = "update" === jx.kind || "rename" === jx.kind,
        Sx = Yx ? await (0, ox.loadPageShaderPackCompiler)() : null;
      if (Yx && null === Sx) return console.warn(`Didn't follow shader pack ${Ex.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const dx = await async function(xx, Ex, Hx, Kx) {
        switch (Hx.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...xx, manifest: {
                ...xx.manifest,
                name: Hx.name,
                author: Hx.ownerName,
                description: Hx.description || null
              }
            };
          case "update": {
            if (null === Kx) return;
            const {
              sourceHash: rx,
              name: vx,
              ownerName: Bx,
              description: ox
            } = Hx, fx = await (0, Tx.d)({
              packId: Ex.packId,
              sourceHash: rx,
              name: vx,
              ownerName: Bx,
              description: ox
            }, Kx);
            if ("loaded" === fx.kind && null !== fx.stored.validation) return fx.stored;
            const cx = "failed" === fx.kind ? fx.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Ex.packId}: ${cx}`), "failed" === fx.kind && Px.includes(fx.reason) ? {
              ...xx,
              listing: {
                ...Ex,
                rejectedSourceHash: rx
              }
            } : void 0
          }
        }
      }(xx, Ex, jx, Sx);
      return void 0 === dx || (await (0, px.replaceShaderPack)(xx, dx, Sx) ? (null !== dx && dx.files === xx.files || (0, cx.i)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, hx.g)()) === JSON.stringify(xx)))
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
  },
  8978: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => vx,
      D: () => ox,
      G: () => Bx,
      K: () => Kx,
      M: () => hx,
      P: () => Tx,
      R: () => ax,
      T: () => px,
      W: () => cx,
      e: () => jx,
      i: () => Sx,
      j: () => Yx,
      n: () => Px,
      p: () => ux,
      q: () => Zx,
      s: () => tx,
      u: () => fx,
      w: () => rx,
      z: () => Rx
    });
    const Kx = ["forest", "desert", "water", "night", "cave"];
    const rx = {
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
      vx = ["popular", "updated", "newest"],
      Bx = 3,
      ox = 32,
      fx = 300;

    function cx(xx, Ex) {
      return xx.slice(0, Ex).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Tx = 64,
      px = 512,
      hx = 18e5;

    function Px(xx) {
      const Ex = xx,
        Hx = null === Ex || void 0 === Ex ? void 0 : Ex.files;
      return "number" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.apiVersion) && "string" === typeof Ex.name && (null === Ex.author || "string" === typeof Ex.author) && (void 0 === Ex.keepCircleShadows || "boolean" === typeof Ex.keepCircleShadows) && "object" === typeof Hx && null !== Hx && Object.values(Hx).every((xx => "string" === typeof xx))
    }

    function Zx(xx, Ex) {
      return {
        apiVersion: Ex.apiVersion,
        name: xx.name,
        author: xx.ownerName,
        description: xx.description || null,
        keepCircleShadows: !0 === Ex.keepCircleShadows
      }
    }
    const jx = "Bloxdhub",
      Yx = "https://bloxdhub.com/shaders";

    function Sx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const dx = "Screenshot generation failed.",
      Gx = "Its screenshots couldn't be generated:";

    function ux(xx) {
      var Ex;
      return xx === dx || null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.startsWith(Gx)) && void 0 !== Ex && Ex
    }

    function ax(xx, Ex) {
      return `shaderPacks/${xx}/${Ex}.json`
    }

    function Rx(xx, Ex, Hx, Kx) {
      return null === Ex.renderId ? tx(xx, Ex.baselineVersion, Hx, Kx) : `${xx}/${function(xx,Ex,Hx,Kx){return`shaderPacks/${xx}/${Ex}/${Hx}-${Kx}.webp`}(Ex.packId,Ex.renderId,Hx,Kx)}`
    }

    function tx(xx, Ex, Hx, Kx) {
      return `${xx}/${function(xx,Ex,Hx){return`shaderPacks/baseline/${xx}/${Ex}-${Hx}.webp`}(Ex,Hx,Kx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);