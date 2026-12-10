export const id = 167;
export const ids = [167, 303];
export const modules = {
  41864: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr,
      installListedShaderPack: () => nr
    });
    var mr = or(8783),
      xr = or(5211),
      Vr = or(1343),
      Zr = or(8823),
      dr = or(5205),
      Rr = or(5199),
      gr = or(8866),
      Xr = or(8858);
    async function nr(rr) {
      const Wr = await (0, Zr.loadPageShaderPackCompiler)();
      if (null === Wr) return {
        kind: "failed",
        reason: "compiler"
      };
      const or = await Sr(rr, Wr);
      return "failed" === or.kind ? or : await (0, gr.saveShaderPack)(or.stored, Wr) ? ((0, Rr.e)(), or) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Sr(rr, Wr) {
      const or = await async function(rr) {
        let {
          packId: Wr,
          sourceHash: or
        } = rr;
        try {
          const rr = await fetch(`${Vr.clientSideServerUrls.s3Url}/${(0,mr.N)(Wr,or)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!rr.ok) return console.error(`Failed to download shader pack ${Wr} (${rr.status})`), null;
          const xr = await rr.json();
          return "object" !== typeof xr || null === xr ? (console.error(`Shader pack ${Wr}'s source isn't an object`), null) : xr
        } catch (xr) {
          return console.error(`Failed to download shader pack ${Wr}`, xr), null
        }
      }(rr);
      if (null === or) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Zr,
        keepCircleShadows: Rr
      } = or;
      if (!(0, dr.j)(Zr)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const nr = (0, xr.p)(or.files);
      if ("string" === typeof nr) return console.error(`A listed shader pack breaks the pack rules: ${nr}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Sr = await (0, Xr.g)(Wr, nr, !1);
      if (!1 === (null === Sr || void 0 === Sr ? void 0 : Sr.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Er = {
        manifest: (0, mr.p)(rr, {
          apiVersion: Zr,
          keepCircleShadows: Rr
        }),
        files: nr
      };
      return {
        kind: "loaded",
        stored: (0, gr.toStoredShaderPack)(Er, Sr, {
          packId: rr.packId,
          sourceHash: rr.sourceHash
        })
      }
    }
  },
  53197: (rr, Wr, or) => {
    or.d(Wr, {
      followListingUpdates: () => Br
    });
    var mr = or(128),
      xr = or(20),
      Vr = or(1793),
      Zr = or(1270),
      dr = or(8823),
      Rr = or(5205),
      gr = or(5199),
      Xr = or(41864),
      nr = or(8866),
      Sr = or(5223);
    const Er = ["apiVersion", "invalid", "errors"];
    async function Br(rr, Wr) {
      const or = await Zr.userContextManager.getCurrentUserContext(),
        Br = await Vr.e.getShaderPackVersions(or, [Wr.packId]),
        Nr = function(rr, Wr, or) {
          var mr;
          if (void 0 === or || "unlisted" === or.status) return {
            kind: "none"
          };
          if ("banned" === or.status) return {
            kind: "remove"
          };
          if (!(0, Rr.j)(or.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: xr,
            name: Vr,
            ownerName: Zr,
            description: dr
          } = or;
          return xr !== Wr.sourceHash && xr !== Wr.rejectedSourceHash ? {
            kind: "update",
            sourceHash: xr,
            name: Vr,
            ownerName: Zr,
            description: dr
          } : Vr !== rr.manifest.name || Zr !== rr.manifest.author || (dr || null) !== (null !== (mr = rr.manifest.description) && void 0 !== mr ? mr : null) ? {
            kind: "rename",
            name: Vr,
            ownerName: Zr,
            description: dr
          } : {
            kind: "none"
          }
        }(rr, Wr, (0, mr.d)(Br, Wr.packId));
      if ("update" === Nr.kind && "landingPage" !== xr.d.get("gameState")) return !1;
      const Ur = "update" === Nr.kind || "rename" === Nr.kind,
        zr = Ur ? await (0, dr.loadPageShaderPackCompiler)() : null;
      if (Ur && null === zr) return console.warn(`Didn't follow shader pack ${Wr.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Dr = await async function(rr, Wr, or, mr) {
        switch (or.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...rr, manifest: {
                ...rr.manifest,
                name: or.name,
                author: or.ownerName,
                description: or.description || null
              }
            };
          case "update": {
            if (null === mr) return;
            const {
              sourceHash: xr,
              name: Vr,
              ownerName: Zr,
              description: dr
            } = or, Rr = await (0, Xr.e)({
              packId: Wr.packId,
              sourceHash: xr,
              name: Vr,
              ownerName: Zr,
              description: dr
            }, mr);
            if ("loaded" === Rr.kind && null !== Rr.stored.validation) return Rr.stored;
            const gr = "failed" === Rr.kind ? Rr.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Wr.packId}: ${gr}`), "failed" === Rr.kind && Er.includes(Rr.reason) ? {
              ...rr,
              listing: {
                ...Wr,
                rejectedSourceHash: xr
              }
            } : void 0
          }
        }
      }(rr, Wr, Nr, zr);
      return void 0 === Dr || (await (0, nr.replaceShaderPack)(rr, Dr, zr) ? (null !== Dr && Dr.files === rr.files || (0, gr.e)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Sr.f)()) === JSON.stringify(rr)))
    }
  },
  8783: (rr, Wr, or) => {
    or.d(Wr, {
      C: () => Vr,
      E: () => dr,
      G: () => Zr,
      H: () => mr,
      K: () => Sr,
      M: () => Xr,
      N: () => Lr,
      Q: () => nr,
      T: () => gr,
      c: () => Nr,
      g: () => zr,
      h: () => Ur,
      j: () => Er,
      l: () => Kr,
      p: () => Br,
      q: () => Qr,
      u: () => Rr,
      v: () => xr,
      z: () => lr
    });
    const mr = ["forest", "desert", "water", "night", "cave"];
    const xr = {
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
      Vr = ["popular", "updated", "newest"],
      Zr = 3,
      dr = 32,
      Rr = 300;

    function gr(rr, Wr) {
      return rr.slice(0, Wr).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Xr = 64,
      nr = 512,
      Sr = 18e5;

    function Er(rr) {
      const Wr = rr,
        or = null === Wr || void 0 === Wr ? void 0 : Wr.files;
      return "number" === typeof(null === Wr || void 0 === Wr ? void 0 : Wr.apiVersion) && "string" === typeof Wr.name && (null === Wr.author || "string" === typeof Wr.author) && (void 0 === Wr.keepCircleShadows || "boolean" === typeof Wr.keepCircleShadows) && "object" === typeof or && null !== or && Object.values(or).every((rr => "string" === typeof rr))
    }

    function Br(rr, Wr) {
      return {
        apiVersion: Wr.apiVersion,
        name: rr.name,
        author: rr.ownerName,
        description: rr.description || null,
        keepCircleShadows: !0 === Wr.keepCircleShadows
      }
    }
    const Nr = "Bloxdhub",
      Ur = "https://bloxdhub.com/shaders";

    function zr(rr) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
    }
    const Dr = "Screenshot generation failed.",
      pr = "Its screenshots couldn't be generated:";

    function Kr(rr) {
      var Wr;
      return rr === Dr || null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.startsWith(pr)) && void 0 !== Wr && Wr
    }

    function Lr(rr, Wr) {
      return `shaderPacks/${rr}/${Wr}.json`
    }

    function lr(rr, Wr, or, mr) {
      return null === Wr.renderId ? Qr(rr, Wr.baselineVersion, or, mr) : `${rr}/${function(rr,Wr,or,mr){return`shaderPacks/${rr}/${Wr}/${or}-${mr}.webp`}(Wr.packId,Wr.renderId,or,mr)}`
    }

    function Qr(rr, Wr, or, mr) {
      return `${rr}/${function(rr,Wr,or){return`shaderPacks/baseline/${rr}/${Wr}-${or}.webp`}(Wr,or,mr)}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);