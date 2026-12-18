export const id = 144;
export const ids = [144, 203];
export const modules = {
  43607: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Le,
      installListedShaderPack: () => Re
    });
    var Me = Ne(7942),
      qe = Ne(5816),
      ye = Ne(1541),
      Ye = Ne(10217),
      te = Ne(5808),
      le = Ne(5800),
      se = Ne(5839),
      Qe = Ne(10258),
      xe = Ne(10244);
    async function Re(ee) {
      const Pe = await (0, Ye.loadPageShaderPackCompiler)();
      if (null === Pe) return {
        kind: "failed",
        reason: "compiler"
      };
      const Ne = await Le(ee, Pe);
      return "failed" === Ne.kind ? Ne : await (0, Qe.saveShaderPack)(Ne.stored, Pe) ? ((0, le.i)(), (0, se.noteShaderPackPresetV2Changed)(), Ne) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Le(ee, Pe) {
      const Ne = await async function(ee) {
        let {
          packId: Pe,
          sourceHash: Ne
        } = ee;
        try {
          const ee = await fetch(`${ye.clientSideServerUrls.s3Url}/${(0,Me.Q)(Pe,Ne)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ee.ok) return console.error(`Failed to download shader pack ${Pe} (${ee.status})`), null;
          const qe = await ee.json();
          return "object" !== typeof qe || null === qe ? (console.error(`Shader pack ${Pe}'s source isn't an object`), null) : qe
        } catch (qe) {
          return console.error(`Failed to download shader pack ${Pe}`, qe), null
        }
      }(ee);
      if (null === Ne) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Ye,
        keepCircleShadows: le
      } = Ne;
      if (!(0, te.i)(Ye)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const se = (0, qe.s)(Ne.files);
      if ("string" === typeof se) return console.error(`A listed shader pack breaks the pack rules: ${se}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Re = await (0, xe.l)(Pe, se);
      if (!1 === (null === Re || void 0 === Re ? void 0 : Re.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Le = {
        manifest: (0, Me.q)(ee, {
          apiVersion: Ye,
          keepCircleShadows: le
        }),
        files: se
      };
      return {
        kind: "loaded",
        stored: (0, Qe.toStoredShaderPack)(Le, Re, {
          packId: ee.packId,
          sourceHash: ee.sourceHash
        })
      }
    }
  },
  55014: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      followListingUpdates: () => me
    });
    var Me = Ne(141),
      qe = Ne(23),
      ye = Ne(2006),
      Ye = Ne(1464),
      te = Ne(10217),
      le = Ne(5808),
      se = Ne(5800),
      Qe = Ne(43607),
      xe = Ne(10258),
      Re = Ne(5822);
    const Le = ["apiVersion", "invalid", "errors"];
    async function me(ee, Pe) {
      const Ne = await Ye.userContextManager.getCurrentUserContext(),
        me = await ye.c.getShaderPackVersions(Ne, [Pe.packId]),
        he = function(ee, Pe, Ne) {
          var Me;
          if (void 0 === Ne || "unlisted" === Ne.status) return {
            kind: "none"
          };
          if ("banned" === Ne.status) return {
            kind: "remove"
          };
          if (!(0, le.i)(Ne.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: qe,
            name: ye,
            ownerName: Ye,
            description: te
          } = Ne;
          return qe !== Pe.sourceHash && qe !== Pe.rejectedSourceHash ? {
            kind: "update",
            sourceHash: qe,
            name: ye,
            ownerName: Ye,
            description: te
          } : ye !== ee.manifest.name || Ye !== ee.manifest.author || (te || null) !== (null !== (Me = ee.manifest.description) && void 0 !== Me ? Me : null) ? {
            kind: "rename",
            name: ye,
            ownerName: Ye,
            description: te
          } : {
            kind: "none"
          }
        }(ee, Pe, (0, Me.e)(me, Pe.packId));
      if ("update" === he.kind && "landingPage" !== qe.d.get("gameState")) return !1;
      const ue = "update" === he.kind || "rename" === he.kind,
        He = ue ? await (0, te.loadPageShaderPackCompiler)() : null;
      if (ue && null === He) return console.warn(`Didn't follow shader pack ${Pe.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Xe = await async function(ee, Pe, Ne, Me) {
        switch (Ne.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ee, manifest: {
                ...ee.manifest,
                name: Ne.name,
                author: Ne.ownerName,
                description: Ne.description || null
              }
            };
          case "update": {
            if (null === Me) return;
            const {
              sourceHash: qe,
              name: ye,
              ownerName: Ye,
              description: te
            } = Ne, le = await (0, Qe.d)({
              packId: Pe.packId,
              sourceHash: qe,
              name: ye,
              ownerName: Ye,
              description: te
            }, Me);
            if ("loaded" === le.kind && null !== le.stored.validation) return le.stored;
            const se = "failed" === le.kind ? le.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Pe.packId}: ${se}`), "failed" === le.kind && Le.includes(le.reason) ? {
              ...ee,
              listing: {
                ...Pe,
                rejectedSourceHash: qe
              }
            } : void 0
          }
        }
      }(ee, Pe, he, He);
      return void 0 === Xe || (await (0, xe.replaceShaderPack)(ee, Xe, He) ? (null !== Xe && Xe.files === ee.files || (0, se.i)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Re.f)()) === JSON.stringify(ee)))
    }
  },
  10244: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      h: () => Le,
      l: () => xe
    });
    var Me = Ne(5773),
      qe = Ne(10251),
      ye = Ne(10258),
      Ye = Ne(5842),
      te = Ne(806);
    const le = 100,
      se = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Qe(ee) {
      var Pe;
      const Ne = null !== (Pe = ee.warnings) && void 0 !== Pe ? Pe : [],
        Me = ee.errors.length > 0 && 0 === ee.moreErrors && ee.errors.every((ee => null !== ee.file && se.some((Pe => ee.message.includes(Pe))) && Ne.some((Pe => Pe.file === ee.file && Pe.line === ee.line))));
      return Me ? {
        forWarnings: Me,
        errors: Ne,
        warnings: []
      } : {
        forWarnings: Me,
        errors: ee.errors,
        warnings: Ne
      }
    }

    function xe(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, te.y)();
      return Re(ee, ee.fn(Pe, (0, Ye.shaderPackTextures)()), Ne, Me)
    }
    async function Re(ee, Pe, Ne, qe) {
      if (Pe.errors.length > 0) return me(ee, Pe.errors, Pe);
      const ye = await
      function(ee) {
        return (0, te.c)(ee, "validate the shader pack")
      }(qe);
      if (!ye) return null;
      if (void 0 !== Ne && (0, Me.v)(Ne)) return me(ee, [], Pe);
      const Ye = await async function(ee) {
        try {
          return await ee.requestDevice()
        } catch (Pe) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Pe), null
        }
      }(ye);
      if (!Ye) return null;
      let le = !1;
      Ye.lost.then((() => {
        le = !0
      }));
      try {
        const Ne = await Promise.all(Pe.validationModules.map((Pe => async function(ee, Pe, Ne) {
          Pe.pushErrorScope("validation");
          const Me = Pe.createShaderModule({
              code: Ne.code
            }),
            qe = Pe.popErrorScope(),
            {
              messages: ye
            } = await Me.getCompilationInfo(),
            Ye = ye.filter((ee => "error" === ee.type)).map((Pe => ee.mapValidationMessage(Ne, Pe))),
            te = await qe;
          te && 0 === Ye.length && Ye.push({
            file: null,
            line: 0,
            message: te.message,
            variants: [Ne.key]
          });
          return Ye
        }(ee, Ye, Pe))));
        return le ? null : me(ee, ee.PU(Ne.flat()), Pe)
      } catch (se) {
        return console.error("Couldn't validate the shader pack on WebGPU.", se), null
      } finally {
        Ye.destroy()
      }
    }
    async function Le(ee, Pe) {
      var Ne, Me;
      let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Pe.fn((0, ye.storedShaderPackFiles)(ee), (0, Ye.shaderPackTextures)());
      if (!(0, ye.shaderPackNeedsCheck)(ee, Pe) || (0, ye.isOtherApiVersion)(ee) || null !== (Ne = ee.validation) && void 0 !== Ne && Ne.failedInGame) return ee;
      const se = await Re(Pe, le(), (0, qe.shippedPresetOf)(ee), (0, te.y)());
      if (!se) return ee;
      const Qe = !1 === (null === (Me = ee.validation) || void 0 === Me ? void 0 : Me.ok) && !ee.validation.fromRecheck,
        xe = {
          ...ee,
          validation: Qe ? se : {
            ...se,
            fromRecheck: !0
          }
        };
      return await (0, ye.replaceShaderPack)(ee, xe, Pe) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xe
    }

    function me(ee, Pe, Ne) {
      return {
        headerVersion: (0, ye.pageShaderPackValidationVersion)(ee),
        ok: 0 === Pe.length,
        errors: Pe.slice(0, le),
        moreErrors: Math.max(0, Pe.length - le),
        offInStrict: Ne.offInStrict,
        warnings: Ne.warnings
      }
    }
  },
  7942: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => ye,
      E: () => te,
      F: () => Ye,
      J: () => Me,
      L: () => Re,
      M: () => Qe,
      Q: () => Fe,
      R: () => xe,
      S: () => se,
      e: () => he,
      f: () => He,
      j: () => ue,
      m: () => Le,
      p: () => Ve,
      q: () => me,
      r: () => Ze,
      u: () => le,
      w: () => qe,
      z: () => Se
    });
    const Me = ["forest", "desert", "water", "night", "cave"];
    const qe = {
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
      ye = ["popular", "updated", "newest"],
      Ye = 3,
      te = 32,
      le = 300;

    function se(ee, Pe) {
      return ee.slice(0, Pe).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Qe = 64,
      xe = 512,
      Re = 18e5;

    function Le(ee) {
      const Pe = ee,
        Ne = null === Pe || void 0 === Pe ? void 0 : Pe.files;
      return "number" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.apiVersion) && "string" === typeof Pe.name && (null === Pe.author || "string" === typeof Pe.author) && (void 0 === Pe.keepCircleShadows || "boolean" === typeof Pe.keepCircleShadows) && "object" === typeof Ne && null !== Ne && Object.values(Ne).every((ee => "string" === typeof ee))
    }

    function me(ee, Pe) {
      return {
        apiVersion: Pe.apiVersion,
        name: ee.name,
        author: ee.ownerName,
        description: ee.description || null,
        keepCircleShadows: !0 === Pe.keepCircleShadows
      }
    }
    const he = "Bloxdhub",
      ue = "https://bloxdhub.com/shaders";

    function He(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const Xe = "Screenshot generation failed.",
      de = "Its screenshots couldn't be generated:";

    function Ve(ee) {
      var Pe;
      return ee === Xe || null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.startsWith(de)) && void 0 !== Pe && Pe
    }

    function Fe(ee, Pe) {
      return `shaderPacks/${ee}/${Pe}.json`
    }

    function Se(ee, Pe, Ne, Me) {
      return null === Pe.renderId ? Ze(ee, Pe.baselineVersion, Ne, Me) : `${ee}/${function(ee,Pe,Ne,Me){return`shaderPacks/${ee}/${Pe}/${Ne}-${Me}.webp`}(Pe.packId,Pe.renderId,Ne,Me)}`
    }

    function Ze(ee, Pe, Ne, Me) {
      return `${ee}/${function(ee,Pe,Ne){return`shaderPacks/baseline/${ee}/${Pe}-${Ne}.webp`}(Pe,Ne,Me)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);