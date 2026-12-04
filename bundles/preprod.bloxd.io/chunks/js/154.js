export const id = 154;
export const ids = [154, 329];
export const modules = {
  44246: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      installListedShaderPack: () => Ns
    });
    var fs = xs(8337),
      Bs = xs(4511),
      Gs = xs(1429),
      Ys = xs(8393),
      Xs = xs(4507),
      rs = xs(4500),
      Es = xs(8428),
      qs = xs(8416);
    async function Ns(ss) {
      const ds = await (0, Ys.loadPageShaderPackCompiler)();
      if (null === ds) return {
        kind: "failed",
        reason: "compiler"
      };
      const xs = await Ks(ss, ds);
      return "failed" === xs.kind ? xs : await (0, Es.saveShaderPack)(xs.stored, ds) ? ((0, rs.h)(), xs) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Ks(ss, ds) {
      const xs = await async function(ss) {
        let {
          packId: ds,
          sourceHash: xs
        } = ss;
        try {
          const ss = await fetch(`${Gs.clientSideServerUrls.s3Url}/${(0,fs.S)(ds,xs)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ss.ok) return console.error(`Failed to download shader pack ${ds} (${ss.status})`), null;
          const Bs = await ss.json();
          return "object" !== typeof Bs || null === Bs ? (console.error(`Shader pack ${ds}'s source isn't an object`), null) : Bs
        } catch (Bs) {
          return console.error(`Failed to download shader pack ${ds}`, Bs), null
        }
      }(ss);
      if (null === xs) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Ys,
        keepCircleShadows: rs
      } = xs;
      if (!(0, Xs.i)(Ys)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Ns = (0, Bs.v)(xs.files);
      if ("string" === typeof Ns) return console.error(`A listed shader pack breaks the pack rules: ${Ns}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Ks = await (0, qs.i)(ds, Ns, !1);
      if (!1 === (null === Ks || void 0 === Ks ? void 0 : Ks.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const ws = {
        manifest: (0, fs.n)(ss, {
          apiVersion: Ys,
          keepCircleShadows: rs
        }),
        files: Ns
      };
      return {
        kind: "loaded",
        stored: (0, Es.toStoredShaderPack)(ws, Ks, {
          packId: ss.packId,
          sourceHash: ss.sourceHash
        })
      }
    }
  },
  56008: (ss, ds, xs) => {
    xs.d(ds, {
      followListingUpdates: () => Ls
    });
    var fs = xs(139),
      Bs = xs(16),
      Gs = xs(1831),
      Ys = xs(1339),
      Xs = xs(8393),
      rs = xs(4507),
      Es = xs(4500),
      qs = xs(44246),
      Ns = xs(8428),
      Ks = xs(4523);
    const ws = ["apiVersion", "invalid", "errors"];
    async function Ls(ss, ds) {
      const xs = await Ys.userContextManager.getCurrentUserContext(),
        Ls = await Gs.b.getShaderPackVersions(xs, [ds.packId]),
        Vs = function(ss, ds, xs) {
          var fs;
          if (void 0 === xs || "unlisted" === xs.status) return {
            kind: "none"
          };
          if ("banned" === xs.status) return {
            kind: "remove"
          };
          if (!(0, rs.i)(xs.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Bs,
            name: Gs,
            ownerName: Ys,
            description: Xs
          } = xs;
          return Bs !== ds.sourceHash && Bs !== ds.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Bs,
            name: Gs,
            ownerName: Ys,
            description: Xs
          } : Gs !== ss.manifest.name || Ys !== ss.manifest.author || (Xs || null) !== (null !== (fs = ss.manifest.description) && void 0 !== fs ? fs : null) ? {
            kind: "rename",
            name: Gs,
            ownerName: Ys,
            description: Xs
          } : {
            kind: "none"
          }
        }(ss, ds, (0, fs.b)(Ls, ds.packId));
      if ("update" === Vs.kind && "landingPage" !== Bs.c.get("gameState")) return !1;
      const Fs = "update" === Vs.kind || "rename" === Vs.kind,
        is = Fs ? await (0, Xs.loadPageShaderPackCompiler)() : null;
      if (Fs && null === is) return console.warn(`Didn't follow shader pack ${ds.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Os = await async function(ss, ds, xs, fs) {
        switch (xs.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ss, manifest: {
                ...ss.manifest,
                name: xs.name,
                author: xs.ownerName,
                description: xs.description || null
              }
            };
          case "update": {
            if (null === fs) return;
            const {
              sourceHash: Bs,
              name: Gs,
              ownerName: Ys,
              description: Xs
            } = xs, rs = await (0, qs.e)({
              packId: ds.packId,
              sourceHash: Bs,
              name: Gs,
              ownerName: Ys,
              description: Xs
            }, fs);
            if ("loaded" === rs.kind && null !== rs.stored.validation) return rs.stored;
            const Es = "failed" === rs.kind ? rs.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${ds.packId}: ${Es}`), "failed" === rs.kind && ws.includes(rs.reason) ? {
              ...ss,
              listing: {
                ...ds,
                rejectedSourceHash: Bs
              }
            } : void 0
          }
        }
      }(ss, ds, Vs, is);
      return void 0 === Os || (await (0, Ns.replaceShaderPack)(ss, Os, is) ? (null !== Os && Os.files === ss.files || (0, Es.h)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Ks.f)()) === JSON.stringify(ss)))
    }
  },
  8337: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => es,
      C: () => Gs,
      G: () => Xs,
      I: () => Ys,
      M: () => fs,
      P: () => Ks,
      R: () => qs,
      S: () => gs,
      T: () => Ns,
      X: () => Es,
      b: () => Vs,
      d: () => is,
      h: () => Fs,
      i: () => ws,
      m: () => us,
      n: () => Ls,
      r: () => Rs,
      t: () => rs,
      w: () => Bs
    });
    const fs = ["forest", "desert", "water", "night", "cave"];
    const Bs = {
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
      Gs = ["popular", "updated", "newest"],
      Ys = 3,
      Xs = 32,
      rs = 300;

    function Es(ss, ds) {
      return ss.slice(0, ds).replace(/[\uD800-\uDBFF]$/, "")
    }
    const qs = 64,
      Ns = 512,
      Ks = 18e5;

    function ws(ss) {
      const ds = ss,
        xs = null === ds || void 0 === ds ? void 0 : ds.files;
      return "number" === typeof(null === ds || void 0 === ds ? void 0 : ds.apiVersion) && "string" === typeof ds.name && (null === ds.author || "string" === typeof ds.author) && (void 0 === ds.keepCircleShadows || "boolean" === typeof ds.keepCircleShadows) && "object" === typeof xs && null !== xs && Object.values(xs).every((ss => "string" === typeof ss))
    }

    function Ls(ss, ds) {
      return {
        apiVersion: ds.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === ds.keepCircleShadows
      }
    }
    const Vs = "Bloxdhub",
      Fs = "https://bloxdhub.com/shaders";

    function is(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const Os = "Screenshot generation failed.",
      ps = "Its screenshots couldn't be generated:";

    function us(ss) {
      var ds;
      return ss === Os || null !== (ds = null === ss || void 0 === ss ? void 0 : ss.startsWith(ps)) && void 0 !== ds && ds
    }

    function gs(ss, ds) {
      return `shaderPacks/${ss}/${ds}.json`
    }

    function es(ss, ds, xs, fs) {
      return null === ds.renderId ? Rs(ss, ds.baselineVersion, xs, fs) : `${ss}/${function(ss,ds,xs,fs){return`shaderPacks/${ss}/${ds}/${xs}-${fs}.webp`}(ds.packId,ds.renderId,xs,fs)}`
    }

    function Rs(ss, ds, xs, fs) {
      return `${ss}/${function(ss,ds,xs){return`shaderPacks/baseline/${ss}/${ds}-${xs}.webp`}(ds,xs,fs)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);