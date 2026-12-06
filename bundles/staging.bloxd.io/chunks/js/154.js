export const id = 154;
export const ids = [154, 328];
export const modules = {
  44060: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds,
      installListedShaderPack: () => xs
    });
    var ks = ts(8486),
      os = ts(4560),
      Es = ts(1438),
      Ps = ts(8550),
      Os = ts(4557),
      zs = ts(4548),
      hs = ts(8592),
      ps = ts(8579);
    async function xs(ss) {
      const Cs = await (0, Ps.loadPageShaderPackCompiler)();
      if (null === Cs) return {
        kind: "failed",
        reason: "compiler"
      };
      const ts = await Ds(ss, Cs);
      return "failed" === ts.kind ? ts : await (0, hs.saveShaderPack)(ts.stored, Cs) ? ((0, zs.h)(), ts) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Ds(ss, Cs) {
      const ts = await async function(ss) {
        let {
          packId: Cs,
          sourceHash: ts
        } = ss;
        try {
          const ss = await fetch(`${Es.clientSideServerUrls.s3Url}/${(0,ks.O)(Cs,ts)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ss.ok) return console.error(`Failed to download shader pack ${Cs} (${ss.status})`), null;
          const os = await ss.json();
          return "object" !== typeof os || null === os ? (console.error(`Shader pack ${Cs}'s source isn't an object`), null) : os
        } catch (os) {
          return console.error(`Failed to download shader pack ${Cs}`, os), null
        }
      }(ss);
      if (null === ts) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Ps,
        keepCircleShadows: zs
      } = ts;
      if (!(0, Os.g)(Ps)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const xs = (0, os.v)(ts.files);
      if ("string" === typeof xs) return console.error(`A listed shader pack breaks the pack rules: ${xs}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Ds = await (0, ps.g)(Cs, xs, !1);
      if (!1 === (null === Ds || void 0 === Ds ? void 0 : Ds.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const qs = {
        manifest: (0, ks.q)(ss, {
          apiVersion: Ps,
          keepCircleShadows: zs
        }),
        files: xs
      };
      return {
        kind: "loaded",
        stored: (0, hs.toStoredShaderPack)(qs, Ds, {
          packId: ss.packId,
          sourceHash: ss.sourceHash
        })
      }
    }
  },
  55981: (ss, Cs, ts) => {
    ts.d(Cs, {
      followListingUpdates: () => fs
    });
    var ks = ts(110),
      os = ts(12),
      Es = ts(1824),
      Ps = ts(1350),
      Os = ts(8550),
      zs = ts(4557),
      hs = ts(4548),
      ps = ts(44060),
      xs = ts(8592),
      Ds = ts(4570);
    const qs = ["apiVersion", "invalid", "errors"];
    async function fs(ss, Cs) {
      const ts = await Ps.userContextManager.getCurrentUserContext(),
        fs = await Es.e.getShaderPackVersions(ts, [Cs.packId]),
        Hs = function(ss, Cs, ts) {
          var ks;
          if (void 0 === ts || "unlisted" === ts.status) return {
            kind: "none"
          };
          if ("banned" === ts.status) return {
            kind: "remove"
          };
          if (!(0, zs.g)(ts.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: os,
            name: Es,
            ownerName: Ps,
            description: Os
          } = ts;
          return os !== Cs.sourceHash && os !== Cs.rejectedSourceHash ? {
            kind: "update",
            sourceHash: os,
            name: Es,
            ownerName: Ps,
            description: Os
          } : Es !== ss.manifest.name || Ps !== ss.manifest.author || (Os || null) !== (null !== (ks = ss.manifest.description) && void 0 !== ks ? ks : null) ? {
            kind: "rename",
            name: Es,
            ownerName: Ps,
            description: Os
          } : {
            kind: "none"
          }
        }(ss, Cs, (0, ks.b)(fs, Cs.packId));
      if ("update" === Hs.kind && "landingPage" !== os.c.get("gameState")) return !1;
      const Ts = "update" === Hs.kind || "rename" === Hs.kind,
        Ms = Ts ? await (0, Os.loadPageShaderPackCompiler)() : null;
      if (Ts && null === Ms) return console.warn(`Didn't follow shader pack ${Cs.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const ws = await async function(ss, Cs, ts, ks) {
        switch (ts.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ss, manifest: {
                ...ss.manifest,
                name: ts.name,
                author: ts.ownerName,
                description: ts.description || null
              }
            };
          case "update": {
            if (null === ks) return;
            const {
              sourceHash: os,
              name: Es,
              ownerName: Ps,
              description: Os
            } = ts, zs = await (0, ps.c)({
              packId: Cs.packId,
              sourceHash: os,
              name: Es,
              ownerName: Ps,
              description: Os
            }, ks);
            if ("loaded" === zs.kind && null !== zs.stored.validation) return zs.stored;
            const hs = "failed" === zs.kind ? zs.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Cs.packId}: ${hs}`), "failed" === zs.kind && qs.includes(zs.reason) ? {
              ...ss,
              listing: {
                ...Cs,
                rejectedSourceHash: os
              }
            } : void 0
          }
        }
      }(ss, Cs, Hs, Ms);
      return void 0 === ws || (await (0, xs.replaceShaderPack)(ss, ws, Ms) ? (null !== ws && ws.files === ss.files || (0, hs.h)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Ds.g)()) === JSON.stringify(ss)))
    }
  },
  8486: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => us,
      D: () => Es,
      F: () => Os,
      G: () => Ps,
      I: () => ks,
      L: () => Ds,
      M: () => ps,
      O: () => Ss,
      R: () => xs,
      S: () => hs,
      c: () => Hs,
      e: () => Ms,
      h: () => Ts,
      i: () => qs,
      m: () => As,
      q: () => fs,
      s: () => ns,
      t: () => zs,
      x: () => os
    });
    const ks = ["forest", "desert", "water", "night", "cave"];
    const os = {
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
      Es = ["popular", "updated", "newest"],
      Ps = 3,
      Os = 32,
      zs = 300;

    function hs(ss, Cs) {
      return ss.slice(0, Cs).replace(/[\uD800-\uDBFF]$/, "")
    }
    const ps = 64,
      xs = 512,
      Ds = 18e5;

    function qs(ss) {
      const Cs = ss,
        ts = null === Cs || void 0 === Cs ? void 0 : Cs.files;
      return "number" === typeof(null === Cs || void 0 === Cs ? void 0 : Cs.apiVersion) && "string" === typeof Cs.name && (null === Cs.author || "string" === typeof Cs.author) && (void 0 === Cs.keepCircleShadows || "boolean" === typeof Cs.keepCircleShadows) && "object" === typeof ts && null !== ts && Object.values(ts).every((ss => "string" === typeof ss))
    }

    function fs(ss, Cs) {
      return {
        apiVersion: Cs.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === Cs.keepCircleShadows
      }
    }
    const Hs = "Bloxdhub",
      Ts = "https://bloxdhub.com/shaders";

    function Ms(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ws = "Screenshot generation failed.",
      Xs = "Its screenshots couldn't be generated:";

    function As(ss) {
      var Cs;
      return ss === ws || null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.startsWith(Xs)) && void 0 !== Cs && Cs
    }

    function Ss(ss, Cs) {
      return `shaderPacks/${ss}/${Cs}.json`
    }

    function us(ss, Cs, ts, ks) {
      return null === Cs.renderId ? ns(ss, Cs.baselineVersion, ts, ks) : `${ss}/${function(ss,Cs,ts,ks){return`shaderPacks/${ss}/${Cs}/${ts}-${ks}.webp`}(Cs.packId,Cs.renderId,ts,ks)}`
    }

    function ns(ss, Cs, ts, ks) {
      return `${ss}/${function(ss,Cs,ts){return`shaderPacks/baseline/${ss}/${Cs}-${ts}.webp`}(Cs,ts,ks)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);