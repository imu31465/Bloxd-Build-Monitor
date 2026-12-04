export const id = 154;
export const ids = [154, 328];
export const modules = {
  44034: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds,
      installListedShaderPack: () => Xs
    });
    var Ps = qs(8277),
      as = qs(4472),
      Ys = qs(1480),
      bs = qs(8328),
      gs = qs(4464),
      vs = qs(4458),
      Fs = qs(8366),
      zs = qs(8355);
    async function Xs(ss) {
      const Ms = await (0, bs.loadPageShaderPackCompiler)();
      if (null === Ms) return {
        kind: "failed",
        reason: "compiler"
      };
      const qs = await ds(ss, Ms);
      return "failed" === qs.kind ? qs : await (0, Fs.saveShaderPack)(qs.stored, Ms) ? ((0, vs.e)(), qs) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function ds(ss, Ms) {
      const qs = await async function(ss) {
        let {
          packId: Ms,
          sourceHash: qs
        } = ss;
        try {
          const ss = await fetch(`${Ys.clientSideServerUrls.s3Url}/${(0,Ps.Q)(Ms,qs)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ss.ok) return console.error(`Failed to download shader pack ${Ms} (${ss.status})`), null;
          const as = await ss.json();
          return "object" !== typeof as || null === as ? (console.error(`Shader pack ${Ms}'s source isn't an object`), null) : as
        } catch (as) {
          return console.error(`Failed to download shader pack ${Ms}`, as), null
        }
      }(ss);
      if (null === qs) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: bs,
        keepCircleShadows: vs
      } = qs;
      if (!(0, gs.g)(bs)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Xs = (0, as.w)(qs.files);
      if ("string" === typeof Xs) return console.error(`A listed shader pack breaks the pack rules: ${Xs}`), {
        kind: "failed",
        reason: "invalid"
      };
      const ds = await (0, zs.g)(Ms, Xs, !1);
      if (!1 === (null === ds || void 0 === ds ? void 0 : ds.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const os = {
        manifest: (0, Ps.p)(ss, {
          apiVersion: bs,
          keepCircleShadows: vs
        }),
        files: Xs
      };
      return {
        kind: "loaded",
        stored: (0, Fs.toStoredShaderPack)(os, ds, {
          packId: ss.packId,
          sourceHash: ss.sourceHash
        })
      }
    }
  },
  56027: (ss, Ms, qs) => {
    qs.d(Ms, {
      followListingUpdates: () => Bs
    });
    var Ps = qs(110),
      as = qs(25),
      Ys = qs(1831),
      bs = qs(1377),
      gs = qs(8328),
      vs = qs(4464),
      Fs = qs(4458),
      zs = qs(44034),
      Xs = qs(8366),
      ds = qs(4481);
    const os = ["apiVersion", "invalid", "errors"];
    async function Bs(ss, Ms) {
      const qs = await bs.userContextManager.getCurrentUserContext(),
        Bs = await Ys.e.getShaderPackVersions(qs, [Ms.packId]),
        Os = function(ss, Ms, qs) {
          var Ps;
          if (void 0 === qs || "unlisted" === qs.status) return {
            kind: "none"
          };
          if ("banned" === qs.status) return {
            kind: "remove"
          };
          if (!(0, vs.g)(qs.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: as,
            name: Ys,
            ownerName: bs,
            description: gs
          } = qs;
          return as !== Ms.sourceHash && as !== Ms.rejectedSourceHash ? {
            kind: "update",
            sourceHash: as,
            name: Ys,
            ownerName: bs,
            description: gs
          } : Ys !== ss.manifest.name || bs !== ss.manifest.author || (gs || null) !== (null !== (Ps = ss.manifest.description) && void 0 !== Ps ? Ps : null) ? {
            kind: "rename",
            name: Ys,
            ownerName: bs,
            description: gs
          } : {
            kind: "none"
          }
        }(ss, Ms, (0, Ps.b)(Bs, Ms.packId));
      if ("update" === Os.kind && "landingPage" !== as.d.get("gameState")) return !1;
      const is = "update" === Os.kind || "rename" === Os.kind,
        Ds = is ? await (0, gs.loadPageShaderPackCompiler)() : null;
      if (is && null === Ds) return console.warn(`Didn't follow shader pack ${Ms.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const ts = await async function(ss, Ms, qs, Ps) {
        switch (qs.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ss, manifest: {
                ...ss.manifest,
                name: qs.name,
                author: qs.ownerName,
                description: qs.description || null
              }
            };
          case "update": {
            if (null === Ps) return;
            const {
              sourceHash: as,
              name: Ys,
              ownerName: bs,
              description: gs
            } = qs, vs = await (0, zs.e)({
              packId: Ms.packId,
              sourceHash: as,
              name: Ys,
              ownerName: bs,
              description: gs
            }, Ps);
            if ("loaded" === vs.kind && null !== vs.stored.validation) return vs.stored;
            const Fs = "failed" === vs.kind ? vs.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Ms.packId}: ${Fs}`), "failed" === vs.kind && os.includes(vs.reason) ? {
              ...ss,
              listing: {
                ...Ms,
                rejectedSourceHash: as
              }
            } : void 0
          }
        }
      }(ss, Ms, Os, Ds);
      return void 0 === ts || (await (0, Xs.replaceShaderPack)(ss, ts, Ds) ? (null !== ts && ts.files === ss.files || (0, Fs.e)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, ds.c)()) === JSON.stringify(ss)))
    }
  },
  8277: (ss, Ms, qs) => {
    qs.d(Ms, {
      B: () => gs,
      F: () => bs,
      G: () => Ps,
      I: () => ds,
      M: () => zs,
      Q: () => Us,
      T: () => Xs,
      W: () => Fs,
      d: () => Os,
      g: () => Ds,
      h: () => is,
      i: () => os,
      m: () => Zs,
      p: () => Bs,
      q: () => Ws,
      r: () => vs,
      s: () => as,
      t: () => Qs,
      x: () => Ys
    });
    const Ps = ["forest", "desert", "water", "night", "cave"];
    const as = {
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
      Ys = ["popular", "updated", "newest"],
      bs = 3,
      gs = 32,
      vs = 300;

    function Fs(ss, Ms) {
      return ss.slice(0, Ms).replace(/[\uD800-\uDBFF]$/, "")
    }
    const zs = 64,
      Xs = 512,
      ds = 18e5;

    function os(ss) {
      const Ms = ss,
        qs = null === Ms || void 0 === Ms ? void 0 : Ms.files;
      return "number" === typeof(null === Ms || void 0 === Ms ? void 0 : Ms.apiVersion) && "string" === typeof Ms.name && (null === Ms.author || "string" === typeof Ms.author) && (void 0 === Ms.keepCircleShadows || "boolean" === typeof Ms.keepCircleShadows) && "object" === typeof qs && null !== qs && Object.values(qs).every((ss => "string" === typeof ss))
    }

    function Bs(ss, Ms) {
      return {
        apiVersion: Ms.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === Ms.keepCircleShadows
      }
    }
    const Os = "Bloxdhub",
      is = "https://bloxdhub.com/shaders";

    function Ds(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ts = "Screenshot generation failed.",
      Gs = "Its screenshots couldn't be generated:";

    function Zs(ss) {
      var Ms;
      return ss === ts || null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.startsWith(Gs)) && void 0 !== Ms && Ms
    }

    function Us(ss, Ms) {
      return `shaderPacks/${ss}/${Ms}.json`
    }

    function Qs(ss, Ms, qs, Ps) {
      return null === Ms.renderId ? Ws(ss, Ms.baselineVersion, qs, Ps) : `${ss}/${function(ss,Ms,qs,Ps){return`shaderPacks/${ss}/${Ms}/${qs}-${Ps}.webp`}(Ms.packId,Ms.renderId,qs,Ps)}`
    }

    function Ws(ss, Ms, qs, Ps) {
      return `${ss}/${function(ss,Ms,qs){return`shaderPacks/baseline/${ss}/${Ms}-${qs}.webp`}(Ms,qs,Ps)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);