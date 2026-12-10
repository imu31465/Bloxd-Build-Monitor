export const id = 160;
export const ids = [160, 341];
export const modules = {
  45002: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps,
      installListedShaderPack: () => Us
    });
    var us = Gs(8819),
      ns = Gs(5168),
      cs = Gs(1396),
      Es = Gs(8875),
      Ks = Gs(5165),
      bs = Gs(5156),
      os = Gs(8924),
      Zs = Gs(8909);
    async function Us(ss) {
      const ws = await (0, Es.loadPageShaderPackCompiler)();
      if (null === ws) return {
        kind: "failed",
        reason: "compiler"
      };
      const Gs = await Ps(ss, ws);
      return "failed" === Gs.kind ? Gs : await (0, os.saveShaderPack)(Gs.stored, ws) ? ((0, bs.c)(), Gs) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Ps(ss, ws) {
      const Gs = await async function(ss) {
        let {
          packId: ws,
          sourceHash: Gs
        } = ss;
        try {
          const ss = await fetch(`${cs.clientSideServerUrls.s3Url}/${(0,us.K)(ws,Gs)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ss.ok) return console.error(`Failed to download shader pack ${ws} (${ss.status})`), null;
          const ns = await ss.json();
          return "object" !== typeof ns || null === ns ? (console.error(`Shader pack ${ws}'s source isn't an object`), null) : ns
        } catch (ns) {
          return console.error(`Failed to download shader pack ${ws}`, ns), null
        }
      }(ss);
      if (null === Gs) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Es,
        keepCircleShadows: bs
      } = Gs;
      if (!(0, Ks.k)(Es)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Us = (0, ns.s)(Gs.files);
      if ("string" === typeof Us) return console.error(`A listed shader pack breaks the pack rules: ${Us}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Ps = await (0, Zs.h)(ws, Us, !1);
      if (!1 === (null === Ps || void 0 === Ps ? void 0 : Ps.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const xs = {
        manifest: (0, us.p)(ss, {
          apiVersion: Es,
          keepCircleShadows: bs
        }),
        files: Us
      };
      return {
        kind: "loaded",
        stored: (0, os.toStoredShaderPack)(xs, Ps, {
          packId: ss.packId,
          sourceHash: ss.sourceHash
        })
      }
    }
  },
  57004: (ss, ws, Gs) => {
    Gs.d(ws, {
      followListingUpdates: () => qs
    });
    var us = Gs(129),
      ns = Gs(22),
      cs = Gs(1798),
      Es = Gs(1315),
      Ks = Gs(8875),
      bs = Gs(5165),
      os = Gs(5156),
      Zs = Gs(45002),
      Us = Gs(8924),
      Ps = Gs(5180);
    const xs = ["apiVersion", "invalid", "errors"];
    async function qs(ss, ws) {
      const Gs = await Es.userContextManager.getCurrentUserContext(),
        qs = await cs.e.getShaderPackVersions(Gs, [ws.packId]),
        ks = function(ss, ws, Gs) {
          var us;
          if (void 0 === Gs || "unlisted" === Gs.status) return {
            kind: "none"
          };
          if ("banned" === Gs.status) return {
            kind: "remove"
          };
          if (!(0, bs.k)(Gs.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: ns,
            name: cs,
            ownerName: Es,
            description: Ks
          } = Gs;
          return ns !== ws.sourceHash && ns !== ws.rejectedSourceHash ? {
            kind: "update",
            sourceHash: ns,
            name: cs,
            ownerName: Es,
            description: Ks
          } : cs !== ss.manifest.name || Es !== ss.manifest.author || (Ks || null) !== (null !== (us = ss.manifest.description) && void 0 !== us ? us : null) ? {
            kind: "rename",
            name: cs,
            ownerName: Es,
            description: Ks
          } : {
            kind: "none"
          }
        }(ss, ws, (0, us.b)(qs, ws.packId));
      if ("update" === ks.kind && "landingPage" !== ns.e.get("gameState")) return !1;
      const Qs = "update" === ks.kind || "rename" === ks.kind,
        Ms = Qs ? await (0, Ks.loadPageShaderPackCompiler)() : null;
      if (Qs && null === Ms) return console.warn(`Didn't follow shader pack ${ws.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const ls = await async function(ss, ws, Gs, us) {
        switch (Gs.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ss, manifest: {
                ...ss.manifest,
                name: Gs.name,
                author: Gs.ownerName,
                description: Gs.description || null
              }
            };
          case "update": {
            if (null === us) return;
            const {
              sourceHash: ns,
              name: cs,
              ownerName: Es,
              description: Ks
            } = Gs, bs = await (0, Zs.e)({
              packId: ws.packId,
              sourceHash: ns,
              name: cs,
              ownerName: Es,
              description: Ks
            }, us);
            if ("loaded" === bs.kind && null !== bs.stored.validation) return bs.stored;
            const os = "failed" === bs.kind ? bs.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${ws.packId}: ${os}`), "failed" === bs.kind && xs.includes(bs.reason) ? {
              ...ss,
              listing: {
                ...ws,
                rejectedSourceHash: ns
              }
            } : void 0
          }
        }
      }(ss, ws, ks, Ms);
      return void 0 === ls || (await (0, Us.replaceShaderPack)(ss, ls, Ms) ? (null !== ls && ls.files === ss.files || (0, os.c)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Ps.c)()) === JSON.stringify(ss)))
    }
  },
  8819: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Ks,
      D: () => Es,
      E: () => us,
      G: () => Ps,
      J: () => Zs,
      K: () => gs,
      M: () => Us,
      Q: () => os,
      e: () => ks,
      g: () => Ms,
      i: () => Qs,
      l: () => xs,
      m: () => ms,
      p: () => qs,
      r: () => Ds,
      s: () => bs,
      u: () => ns,
      v: () => rs,
      y: () => cs
    });
    const us = ["forest", "desert", "water", "night", "cave"];
    const ns = {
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
      cs = ["popular", "updated", "newest"],
      Es = 3,
      Ks = 32,
      bs = 300;

    function os(ss, ws) {
      return ss.slice(0, ws).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Zs = 64,
      Us = 512,
      Ps = 18e5;

    function xs(ss) {
      const ws = ss,
        Gs = null === ws || void 0 === ws ? void 0 : ws.files;
      return "number" === typeof(null === ws || void 0 === ws ? void 0 : ws.apiVersion) && "string" === typeof ws.name && (null === ws.author || "string" === typeof ws.author) && (void 0 === ws.keepCircleShadows || "boolean" === typeof ws.keepCircleShadows) && "object" === typeof Gs && null !== Gs && Object.values(Gs).every((ss => "string" === typeof ss))
    }

    function qs(ss, ws) {
      return {
        apiVersion: ws.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === ws.keepCircleShadows
      }
    }
    const ks = "Bloxdhub",
      Qs = "https://bloxdhub.com/shaders";

    function Ms(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ls = "Screenshot generation failed.",
      Cs = "Its screenshots couldn't be generated:";

    function ms(ss) {
      var ws;
      return ss === ls || null !== (ws = null === ss || void 0 === ss ? void 0 : ss.startsWith(Cs)) && void 0 !== ws && ws
    }

    function gs(ss, ws) {
      return `shaderPacks/${ss}/${ws}.json`
    }

    function rs(ss, ws, Gs, us) {
      return null === ws.renderId ? Ds(ss, ws.baselineVersion, Gs, us) : `${ss}/${function(ss,ws,Gs,us){return`shaderPacks/${ss}/${ws}/${Gs}-${us}.webp`}(ws.packId,ws.renderId,Gs,us)}`
    }

    function Ds(ss, ws, Gs, us) {
      return `${ss}/${function(ss,ws,Gs){return`shaderPacks/baseline/${ss}/${ws}-${Gs}.webp`}(ws,Gs,us)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);