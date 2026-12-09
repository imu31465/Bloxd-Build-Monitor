export const id = 160;
export const ids = [160, 337];
export const modules = {
  44937: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ie,
      installListedShaderPack: () => Ke
    });
    var le = je(8588),
      Me = je(4986),
      ae = je(1426),
      Re = je(8649),
      ne = je(4982),
      Ye = je(4978),
      re = je(8699),
      oe = je(8683);
    async function Ke(ee) {
      const Qe = await (0, Re.loadPageShaderPackCompiler)();
      if (null === Qe) return {
        kind: "failed",
        reason: "compiler"
      };
      const je = await ie(ee, Qe);
      return "failed" === je.kind ? je : await (0, re.saveShaderPack)(je.stored, Qe) ? ((0, Ye.g)(), je) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function ie(ee, Qe) {
      const je = await async function(ee) {
        let {
          packId: Qe,
          sourceHash: je
        } = ee;
        try {
          const ee = await fetch(`${ae.clientSideServerUrls.s3Url}/${(0,le.U)(Qe,je)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ee.ok) return console.error(`Failed to download shader pack ${Qe} (${ee.status})`), null;
          const Me = await ee.json();
          return "object" !== typeof Me || null === Me ? (console.error(`Shader pack ${Qe}'s source isn't an object`), null) : Me
        } catch (Me) {
          return console.error(`Failed to download shader pack ${Qe}`, Me), null
        }
      }(ee);
      if (null === je) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Re,
        keepCircleShadows: Ye
      } = je;
      if (!(0, ne.g)(Re)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Ke = (0, Me.y)(je.files);
      if ("string" === typeof Ke) return console.error(`A listed shader pack breaks the pack rules: ${Ke}`), {
        kind: "failed",
        reason: "invalid"
      };
      const ie = await (0, oe.h)(Qe, Ke, !1);
      if (!1 === (null === ie || void 0 === ie ? void 0 : ie.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Ae = {
        manifest: (0, le.o)(ee, {
          apiVersion: Re,
          keepCircleShadows: Ye
        }),
        files: Ke
      };
      return {
        kind: "loaded",
        stored: (0, re.toStoredShaderPack)(Ae, ie, {
          packId: ee.packId,
          sourceHash: ee.sourceHash
        })
      }
    }
  },
  56901: (ee, Qe, je) => {
    je.d(Qe, {
      followListingUpdates: () => we
    });
    var le = je(151),
      Me = je(20),
      ae = je(1837),
      Re = je(1336),
      ne = je(8649),
      Ye = je(4982),
      re = je(4978),
      oe = je(44937),
      Ke = je(8699),
      ie = je(5e3);
    const Ae = ["apiVersion", "invalid", "errors"];
    async function we(ee, Qe) {
      const je = await Re.userContextManager.getCurrentUserContext(),
        we = await ae.b.getShaderPackVersions(je, [Qe.packId]),
        fe = function(ee, Qe, je) {
          var le;
          if (void 0 === je || "unlisted" === je.status) return {
            kind: "none"
          };
          if ("banned" === je.status) return {
            kind: "remove"
          };
          if (!(0, Ye.g)(je.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Me,
            name: ae,
            ownerName: Re,
            description: ne
          } = je;
          return Me !== Qe.sourceHash && Me !== Qe.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Me,
            name: ae,
            ownerName: Re,
            description: ne
          } : ae !== ee.manifest.name || Re !== ee.manifest.author || (ne || null) !== (null !== (le = ee.manifest.description) && void 0 !== le ? le : null) ? {
            kind: "rename",
            name: ae,
            ownerName: Re,
            description: ne
          } : {
            kind: "none"
          }
        }(ee, Qe, (0, le.c)(we, Qe.packId));
      if ("update" === fe.kind && "landingPage" !== Me.d.get("gameState")) return !1;
      const Ne = "update" === fe.kind || "rename" === fe.kind,
        Pe = Ne ? await (0, ne.loadPageShaderPackCompiler)() : null;
      if (Ne && null === Pe) return console.warn(`Didn't follow shader pack ${Qe.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const me = await async function(ee, Qe, je, le) {
        switch (je.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ee, manifest: {
                ...ee.manifest,
                name: je.name,
                author: je.ownerName,
                description: je.description || null
              }
            };
          case "update": {
            if (null === le) return;
            const {
              sourceHash: Me,
              name: ae,
              ownerName: Re,
              description: ne
            } = je, Ye = await (0, oe.e)({
              packId: Qe.packId,
              sourceHash: Me,
              name: ae,
              ownerName: Re,
              description: ne
            }, le);
            if ("loaded" === Ye.kind && null !== Ye.stored.validation) return Ye.stored;
            const re = "failed" === Ye.kind ? Ye.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Qe.packId}: ${re}`), "failed" === Ye.kind && Ae.includes(Ye.reason) ? {
              ...ee,
              listing: {
                ...Qe,
                rejectedSourceHash: Me
              }
            } : void 0
          }
        }
      }(ee, Qe, fe, Pe);
      return void 0 === me || (await (0, Ke.replaceShaderPack)(ee, me, Pe) ? (null !== me && me.files === ee.files || (0, re.g)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, ie.h)()) === JSON.stringify(ee)))
    }
  },
  8588: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => ae,
      F: () => ne,
      I: () => Re,
      K: () => le,
      N: () => ie,
      R: () => oe,
      U: () => ve,
      W: () => Ke,
      _: () => re,
      d: () => fe,
      f: () => Pe,
      i: () => Ne,
      l: () => Ae,
      n: () => ce,
      o: () => we,
      q: () => he,
      r: () => Ye,
      u: () => Me,
      y: () => Se
    });
    const le = ["forest", "desert", "water", "night", "cave"];
    const Me = {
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
      ae = ["popular", "updated", "newest"],
      Re = 3,
      ne = 32,
      Ye = 300;

    function re(ee, Qe) {
      return ee.slice(0, Qe).replace(/[\uD800-\uDBFF]$/, "")
    }
    const oe = 64,
      Ke = 512,
      ie = 18e5;

    function Ae(ee) {
      const Qe = ee,
        je = null === Qe || void 0 === Qe ? void 0 : Qe.files;
      return "number" === typeof(null === Qe || void 0 === Qe ? void 0 : Qe.apiVersion) && "string" === typeof Qe.name && (null === Qe.author || "string" === typeof Qe.author) && (void 0 === Qe.keepCircleShadows || "boolean" === typeof Qe.keepCircleShadows) && "object" === typeof je && null !== je && Object.values(je).every((ee => "string" === typeof ee))
    }

    function we(ee, Qe) {
      return {
        apiVersion: Qe.apiVersion,
        name: ee.name,
        author: ee.ownerName,
        description: ee.description || null,
        keepCircleShadows: !0 === Qe.keepCircleShadows
      }
    }
    const fe = "Bloxdhub",
      Ne = "https://bloxdhub.com/shaders";

    function Pe(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const me = "Screenshot generation failed.",
      pe = "Its screenshots couldn't be generated:";

    function ce(ee) {
      var Qe;
      return ee === me || null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.startsWith(pe)) && void 0 !== Qe && Qe
    }

    function ve(ee, Qe) {
      return `shaderPacks/${ee}/${Qe}.json`
    }

    function Se(ee, Qe, je, le) {
      return null === Qe.renderId ? he(ee, Qe.baselineVersion, je, le) : `${ee}/${function(ee,Qe,je,le){return`shaderPacks/${ee}/${Qe}/${je}-${le}.webp`}(Qe.packId,Qe.renderId,je,le)}`
    }

    function he(ee, Qe, je, le) {
      return `${ee}/${function(ee,Qe,je){return`shaderPacks/baseline/${ee}/${Qe}-${je}.webp`}(Qe,je,le)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);