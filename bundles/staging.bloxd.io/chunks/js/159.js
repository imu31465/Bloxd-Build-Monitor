export const id = 159;
export const ids = [159, 335];
export const modules = {
  44689: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => wb,
      installListedShaderPack: () => Fb
    });
    var Yb = Qb(8572),
      Vb = Qb(4877),
      Hb = Qb(1484),
      Sb = Qb(8637),
      rb = Qb(4869),
      fb = Qb(4862),
      mb = Qb(8682),
      Ab = Qb(8671);
    async function Fb(bb) {
      const Lb = await (0, Sb.loadPageShaderPackCompiler)();
      if (null === Lb) return {
        kind: "failed",
        reason: "compiler"
      };
      const Qb = await wb(bb, Lb);
      return "failed" === Qb.kind ? Qb : await (0, mb.saveShaderPack)(Qb.stored, Lb) ? ((0, fb.f)(), Qb) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function wb(bb, Lb) {
      const Qb = await async function(bb) {
        let {
          packId: Lb,
          sourceHash: Qb
        } = bb;
        try {
          const bb = await fetch(`${Hb.clientSideServerUrls.s3Url}/${(0,Yb.U)(Lb,Qb)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!bb.ok) return console.error(`Failed to download shader pack ${Lb} (${bb.status})`), null;
          const Vb = await bb.json();
          return "object" !== typeof Vb || null === Vb ? (console.error(`Shader pack ${Lb}'s source isn't an object`), null) : Vb
        } catch (Vb) {
          return console.error(`Failed to download shader pack ${Lb}`, Vb), null
        }
      }(bb);
      if (null === Qb) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Sb,
        keepCircleShadows: fb
      } = Qb;
      if (!(0, rb.h)(Sb)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Fb = (0, Vb.o)(Qb.files);
      if ("string" === typeof Fb) return console.error(`A listed shader pack breaks the pack rules: ${Fb}`), {
        kind: "failed",
        reason: "invalid"
      };
      const wb = await (0, Ab.g)(Lb, Fb, !1);
      if (!1 === (null === wb || void 0 === wb ? void 0 : wb.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Xb = {
        manifest: (0, Yb.n)(bb, {
          apiVersion: Sb,
          keepCircleShadows: fb
        }),
        files: Fb
      };
      return {
        kind: "loaded",
        stored: (0, mb.toStoredShaderPack)(Xb, wb, {
          packId: bb.packId,
          sourceHash: bb.sourceHash
        })
      }
    }
  },
  56733: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      followListingUpdates: () => Gb
    });
    var Yb = Qb(134),
      Vb = Qb(23),
      Hb = Qb(1868),
      Sb = Qb(1403),
      rb = Qb(8637),
      fb = Qb(4869),
      mb = Qb(4862),
      Ab = Qb(44689),
      Fb = Qb(8682),
      wb = Qb(4886);
    const Xb = ["apiVersion", "invalid", "errors"];
    async function Gb(bb, Lb) {
      const Qb = await Sb.userContextManager.getCurrentUserContext(),
        Gb = await Hb.c.getShaderPackVersions(Qb, [Lb.packId]),
        Tb = function(bb, Lb, Qb) {
          var Yb;
          if (void 0 === Qb || "unlisted" === Qb.status) return {
            kind: "none"
          };
          if ("banned" === Qb.status) return {
            kind: "remove"
          };
          if (!(0, fb.h)(Qb.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Vb,
            name: Hb,
            ownerName: Sb,
            description: rb
          } = Qb;
          return Vb !== Lb.sourceHash && Vb !== Lb.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Vb,
            name: Hb,
            ownerName: Sb,
            description: rb
          } : Hb !== bb.manifest.name || Sb !== bb.manifest.author || (rb || null) !== (null !== (Yb = bb.manifest.description) && void 0 !== Yb ? Yb : null) ? {
            kind: "rename",
            name: Hb,
            ownerName: Sb,
            description: rb
          } : {
            kind: "none"
          }
        }(bb, Lb, (0, Yb.b)(Gb, Lb.packId));
      if ("update" === Tb.kind && "landingPage" !== Vb.c.get("gameState")) return !1;
      const kb = "update" === Tb.kind || "rename" === Tb.kind,
        ib = kb ? await (0, rb.loadPageShaderPackCompiler)() : null;
      if (kb && null === ib) return console.warn(`Didn't follow shader pack ${Lb.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const ab = await async function(bb, Lb, Qb, Yb) {
        switch (Qb.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...bb, manifest: {
                ...bb.manifest,
                name: Qb.name,
                author: Qb.ownerName,
                description: Qb.description || null
              }
            };
          case "update": {
            if (null === Yb) return;
            const {
              sourceHash: Vb,
              name: Hb,
              ownerName: Sb,
              description: rb
            } = Qb, fb = await (0, Ab.b)({
              packId: Lb.packId,
              sourceHash: Vb,
              name: Hb,
              ownerName: Sb,
              description: rb
            }, Yb);
            if ("loaded" === fb.kind && null !== fb.stored.validation) return fb.stored;
            const mb = "failed" === fb.kind ? fb.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Lb.packId}: ${mb}`), "failed" === fb.kind && Xb.includes(fb.reason) ? {
              ...bb,
              listing: {
                ...Lb,
                rejectedSourceHash: Vb
              }
            } : void 0
          }
        }
      }(bb, Lb, Tb, ib);
      return void 0 === ab || (await (0, Fb.replaceShaderPack)(bb, ab, ib) ? (null !== ab && ab.files === bb.files || (0, mb.f)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, wb.f)()) === JSON.stringify(bb)))
    }
  },
  8572: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => xb,
      D: () => Hb,
      H: () => rb,
      K: () => Sb,
      L: () => Yb,
      P: () => wb,
      R: () => Ab,
      U: () => sb,
      V: () => Fb,
      W: () => mb,
      c: () => Tb,
      d: () => ib,
      g: () => kb,
      h: () => Xb,
      k: () => Nb,
      n: () => Gb,
      o: () => zb,
      s: () => fb,
      w: () => Vb
    });
    const Yb = ["forest", "desert", "water", "night", "cave"];
    const Vb = {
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
      Hb = ["popular", "updated", "newest"],
      Sb = 3,
      rb = 32,
      fb = 300;

    function mb(bb, Lb) {
      return bb.slice(0, Lb).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ab = 64,
      Fb = 512,
      wb = 18e5;

    function Xb(bb) {
      const Lb = bb,
        Qb = null === Lb || void 0 === Lb ? void 0 : Lb.files;
      return "number" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.apiVersion) && "string" === typeof Lb.name && (null === Lb.author || "string" === typeof Lb.author) && (void 0 === Lb.keepCircleShadows || "boolean" === typeof Lb.keepCircleShadows) && "object" === typeof Qb && null !== Qb && Object.values(Qb).every((bb => "string" === typeof bb))
    }

    function Gb(bb, Lb) {
      return {
        apiVersion: Lb.apiVersion,
        name: bb.name,
        author: bb.ownerName,
        description: bb.description || null,
        keepCircleShadows: !0 === Lb.keepCircleShadows
      }
    }
    const Tb = "Bloxdhub",
      kb = "https://bloxdhub.com/shaders";

    function ib(bb) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
    }
    const ab = "Screenshot generation failed.",
      lb = "Its screenshots couldn't be generated:";

    function Nb(bb) {
      var Lb;
      return bb === ab || null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.startsWith(lb)) && void 0 !== Lb && Lb
    }

    function sb(bb, Lb) {
      return `shaderPacks/${bb}/${Lb}.json`
    }

    function xb(bb, Lb, Qb, Yb) {
      return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
    }

    function zb(bb, Lb, Qb, Yb) {
      return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);