export const id = 159;
export const ids = [159, 335];
export const modules = {
  44591: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax,
      installListedShaderPack: () => sx
    });
    var Zx = gx(8645),
      Px = gx(4897),
      Ux = gx(1444),
      bx = gx(8695),
      Fx = gx(4890),
      fx = gx(4882),
      zx = gx(8724),
      kx = gx(8715);
    async function sx(xx) {
      const px = await (0, bx.loadPageShaderPackCompiler)();
      if (null === px) return {
        kind: "failed",
        reason: "compiler"
      };
      const gx = await ax(xx, px);
      return "failed" === gx.kind ? gx : await (0, zx.saveShaderPack)(gx.stored, px) ? ((0, fx.g)(), gx) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function ax(xx, px) {
      const gx = await async function(xx) {
        let {
          packId: px,
          sourceHash: gx
        } = xx;
        try {
          const xx = await fetch(`${Ux.clientSideServerUrls.s3Url}/${(0,Zx.Q)(px,gx)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!xx.ok) return console.error(`Failed to download shader pack ${px} (${xx.status})`), null;
          const Px = await xx.json();
          return "object" !== typeof Px || null === Px ? (console.error(`Shader pack ${px}'s source isn't an object`), null) : Px
        } catch (Px) {
          return console.error(`Failed to download shader pack ${px}`, Px), null
        }
      }(xx);
      if (null === gx) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: bx,
        keepCircleShadows: fx
      } = gx;
      if (!(0, Fx.l)(bx)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const sx = (0, Px.s)(gx.files);
      if ("string" === typeof sx) return console.error(`A listed shader pack breaks the pack rules: ${sx}`), {
        kind: "failed",
        reason: "invalid"
      };
      const ax = await (0, kx.g)(px, sx, !1);
      if (!1 === (null === ax || void 0 === ax ? void 0 : ax.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const wx = {
        manifest: (0, Zx.q)(xx, {
          apiVersion: bx,
          keepCircleShadows: fx
        }),
        files: sx
      };
      return {
        kind: "loaded",
        stored: (0, zx.toStoredShaderPack)(wx, ax, {
          packId: xx.packId,
          sourceHash: xx.sourceHash
        })
      }
    }
  },
  56539: (xx, px, gx) => {
    gx.d(px, {
      followListingUpdates: () => Nx
    });
    var Zx = gx(142),
      Px = gx(24),
      Ux = gx(1834),
      bx = gx(1376),
      Fx = gx(8695),
      fx = gx(4890),
      zx = gx(4882),
      kx = gx(44591),
      sx = gx(8724),
      ax = gx(4902);
    const wx = ["apiVersion", "invalid", "errors"];
    async function Nx(xx, px) {
      const gx = await bx.userContextManager.getCurrentUserContext(),
        Nx = await Ux.e.getShaderPackVersions(gx, [px.packId]),
        lx = function(xx, px, gx) {
          var Zx;
          if (void 0 === gx || "unlisted" === gx.status) return {
            kind: "none"
          };
          if ("banned" === gx.status) return {
            kind: "remove"
          };
          if (!(0, fx.l)(gx.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Px,
            name: Ux,
            ownerName: bx,
            description: Fx
          } = gx;
          return Px !== px.sourceHash && Px !== px.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Px,
            name: Ux,
            ownerName: bx,
            description: Fx
          } : Ux !== xx.manifest.name || bx !== xx.manifest.author || (Fx || null) !== (null !== (Zx = xx.manifest.description) && void 0 !== Zx ? Zx : null) ? {
            kind: "rename",
            name: Ux,
            ownerName: bx,
            description: Fx
          } : {
            kind: "none"
          }
        }(xx, px, (0, Zx.d)(Nx, px.packId));
      if ("update" === lx.kind && "landingPage" !== Px.e.get("gameState")) return !1;
      const Ix = "update" === lx.kind || "rename" === lx.kind,
        cx = Ix ? await (0, Fx.loadPageShaderPackCompiler)() : null;
      if (Ix && null === cx) return console.warn(`Didn't follow shader pack ${px.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const vx = await async function(xx, px, gx, Zx) {
        switch (gx.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...xx, manifest: {
                ...xx.manifest,
                name: gx.name,
                author: gx.ownerName,
                description: gx.description || null
              }
            };
          case "update": {
            if (null === Zx) return;
            const {
              sourceHash: Px,
              name: Ux,
              ownerName: bx,
              description: Fx
            } = gx, fx = await (0, kx.e)({
              packId: px.packId,
              sourceHash: Px,
              name: Ux,
              ownerName: bx,
              description: Fx
            }, Zx);
            if ("loaded" === fx.kind && null !== fx.stored.validation) return fx.stored;
            const zx = "failed" === fx.kind ? fx.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${px.packId}: ${zx}`), "failed" === fx.kind && wx.includes(fx.reason) ? {
              ...xx,
              listing: {
                ...px,
                rejectedSourceHash: Px
              }
            } : void 0
          }
        }
      }(xx, px, lx, cx);
      return void 0 === vx || (await (0, sx.replaceShaderPack)(xx, vx, cx) ? (null !== vx && vx.files === xx.files || (0, zx.g)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, ax.f)()) === JSON.stringify(xx)))
    }
  },
  8645: (xx, px, gx) => {
    gx.d(px, {
      A: () => Ux,
      E: () => Fx,
      F: () => bx,
      G: () => Zx,
      K: () => ax,
      M: () => kx,
      Q: () => qx,
      U: () => sx,
      Y: () => zx,
      e: () => lx,
      i: () => cx,
      j: () => Ix,
      n: () => wx,
      o: () => Yx,
      q: () => Nx,
      s: () => nx,
      u: () => fx,
      w: () => Px,
      x: () => hx
    });
    const Zx = ["forest", "desert", "water", "night", "cave"];
    const Px = {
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
      Ux = ["popular", "updated", "newest"],
      bx = 3,
      Fx = 32,
      fx = 300;

    function zx(xx, px) {
      return xx.slice(0, px).replace(/[\uD800-\uDBFF]$/, "")
    }
    const kx = 64,
      sx = 512,
      ax = 18e5;

    function wx(xx) {
      const px = xx,
        gx = null === px || void 0 === px ? void 0 : px.files;
      return "number" === typeof(null === px || void 0 === px ? void 0 : px.apiVersion) && "string" === typeof px.name && (null === px.author || "string" === typeof px.author) && (void 0 === px.keepCircleShadows || "boolean" === typeof px.keepCircleShadows) && "object" === typeof gx && null !== gx && Object.values(gx).every((xx => "string" === typeof xx))
    }

    function Nx(xx, px) {
      return {
        apiVersion: px.apiVersion,
        name: xx.name,
        author: xx.ownerName,
        description: xx.description || null,
        keepCircleShadows: !0 === px.keepCircleShadows
      }
    }
    const lx = "Bloxdhub",
      Ix = "https://bloxdhub.com/shaders";

    function cx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const vx = "Screenshot generation failed.",
      dx = "Its screenshots couldn't be generated:";

    function Yx(xx) {
      var px;
      return xx === vx || null !== (px = null === xx || void 0 === xx ? void 0 : xx.startsWith(dx)) && void 0 !== px && px
    }

    function qx(xx, px) {
      return `shaderPacks/${xx}/${px}.json`
    }

    function hx(xx, px, gx, Zx) {
      return null === px.renderId ? nx(xx, px.baselineVersion, gx, Zx) : `${xx}/${function(xx,px,gx,Zx){return`shaderPacks/${xx}/${px}/${gx}-${Zx}.webp`}(px.packId,px.renderId,gx,Zx)}`
    }

    function nx(xx, px, gx, Zx) {
      return `${xx}/${function(xx,px,gx){return`shaderPacks/baseline/${xx}/${px}-${gx}.webp`}(px,gx,Zx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);