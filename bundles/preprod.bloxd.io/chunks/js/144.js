export const id = 144;
export const ids = [144, 203];
export const modules = {
  43720: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => zO,
      installListedShaderPack: () => gO
    });
    var TO = MO(7822),
      SO = MO(5677),
      HO = MO(1501),
      IO = MO(10060),
      uO = MO(5672),
      kO = MO(5667),
      aO = MO(5711),
      QO = MO(10096),
      LO = MO(10081);
    async function gO(OO) {
      const DO = await (0, IO.loadPageShaderPackCompiler)();
      if (null === DO) return {
        kind: "failed",
        reason: "compiler"
      };
      const MO = await zO(OO, DO);
      return "failed" === MO.kind ? MO : await (0, QO.saveShaderPack)(MO.stored, DO) ? ((0, kO.f)(), (0, aO.noteShaderPackPresetV2Changed)(), MO) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function zO(OO, DO) {
      const MO = await async function(OO) {
        let {
          packId: DO,
          sourceHash: MO
        } = OO;
        try {
          const OO = await fetch(`${HO.clientSideServerUrls.s3Url}/${(0,TO.M)(DO,MO)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!OO.ok) return console.error(`Failed to download shader pack ${DO} (${OO.status})`), null;
          const SO = await OO.json();
          return "object" !== typeof SO || null === SO ? (console.error(`Shader pack ${DO}'s source isn't an object`), null) : SO
        } catch (SO) {
          return console.error(`Failed to download shader pack ${DO}`, SO), null
        }
      }(OO);
      if (null === MO) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: IO,
        keepCircleShadows: kO
      } = MO;
      if (!(0, uO.k)(IO)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const aO = (0, SO.r)(MO.files);
      if ("string" === typeof aO) return console.error(`A listed shader pack breaks the pack rules: ${aO}`), {
        kind: "failed",
        reason: "invalid"
      };
      const gO = await (0, LO.i)(DO, aO);
      if (!1 === (null === gO || void 0 === gO ? void 0 : gO.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const zO = {
        manifest: (0, TO.p)(OO, {
          apiVersion: IO,
          keepCircleShadows: kO
        }),
        files: aO
      };
      return {
        kind: "loaded",
        stored: (0, QO.toStoredShaderPack)(zO, gO, {
          packId: OO.packId,
          sourceHash: OO.sourceHash
        })
      }
    }
  },
  55439: (OO, DO, MO) => {
    MO.d(DO, {
      followListingUpdates: () => EO
    });
    var TO = MO(115),
      SO = MO(13),
      HO = MO(1989),
      IO = MO(1415),
      uO = MO(10060),
      kO = MO(5672),
      aO = MO(5667),
      QO = MO(43720),
      LO = MO(10096),
      gO = MO(5689);
    const zO = ["apiVersion", "invalid", "errors"];
    async function EO(OO, DO) {
      const MO = await IO.userContextManager.getCurrentUserContext(),
        EO = await HO.d.getShaderPackVersions(MO, [DO.packId]),
        PO = function(OO, DO, MO) {
          var TO;
          if (void 0 === MO || "unlisted" === MO.status) return {
            kind: "none"
          };
          if ("banned" === MO.status) return {
            kind: "remove"
          };
          if (!(0, kO.k)(MO.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: SO,
            name: HO,
            ownerName: IO,
            description: uO
          } = MO;
          return SO !== DO.sourceHash && SO !== DO.rejectedSourceHash ? {
            kind: "update",
            sourceHash: SO,
            name: HO,
            ownerName: IO,
            description: uO
          } : HO !== OO.manifest.name || IO !== OO.manifest.author || (uO || null) !== (null !== (TO = OO.manifest.description) && void 0 !== TO ? TO : null) ? {
            kind: "rename",
            name: HO,
            ownerName: IO,
            description: uO
          } : {
            kind: "none"
          }
        }(OO, DO, (0, TO.e)(EO, DO.packId));
      if ("update" === PO.kind && "landingPage" !== SO.e.get("gameState")) return !1;
      const xO = "update" === PO.kind || "rename" === PO.kind,
        XO = xO ? await (0, uO.loadPageShaderPackCompiler)() : null;
      if (xO && null === XO) return console.warn(`Didn't follow shader pack ${DO.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const pO = await async function(OO, DO, MO, TO) {
        switch (MO.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...OO, manifest: {
                ...OO.manifest,
                name: MO.name,
                author: MO.ownerName,
                description: MO.description || null
              }
            };
          case "update": {
            if (null === TO) return;
            const {
              sourceHash: SO,
              name: HO,
              ownerName: IO,
              description: uO
            } = MO, kO = await (0, QO.c)({
              packId: DO.packId,
              sourceHash: SO,
              name: HO,
              ownerName: IO,
              description: uO
            }, TO);
            if ("loaded" === kO.kind && null !== kO.stored.validation) return kO.stored;
            const aO = "failed" === kO.kind ? kO.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${DO.packId}: ${aO}`), "failed" === kO.kind && zO.includes(kO.reason) ? {
              ...OO,
              listing: {
                ...DO,
                rejectedSourceHash: SO
              }
            } : void 0
          }
        }
      }(OO, DO, PO, XO);
      return void 0 === pO || (await (0, LO.replaceShaderPack)(OO, pO, XO) ? (null !== pO && pO.files === OO.files || (0, aO.f)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, gO.f)()) === JSON.stringify(OO)))
    }
  },
  10081: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO,
      g: () => zO,
      i: () => LO
    });
    var TO = MO(5641),
      SO = MO(10088),
      HO = MO(10096),
      IO = MO(5714),
      uO = MO(720);
    const kO = 100,
      aO = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function QO(OO) {
      var DO;
      const MO = null !== (DO = OO.warnings) && void 0 !== DO ? DO : [],
        TO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && aO.some((DO => OO.message.includes(DO))) && MO.some((DO => DO.file === OO.file && DO.line === OO.line))));
      return TO ? {
        forWarnings: TO,
        errors: MO,
        warnings: []
      } : {
        forWarnings: TO,
        errors: OO.errors,
        warnings: MO
      }
    }

    function LO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
      return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
    }
    async function gO(OO, DO, MO, SO) {
      if (DO.errors.length > 0) return EO(OO, DO.errors, DO);
      const HO = await
      function(OO) {
        return (0, uO.e)(OO, "validate the shader pack")
      }(SO);
      if (!HO) return null;
      if (void 0 !== MO && (0, TO.s)(MO)) return EO(OO, [], DO);
      const IO = await async function(OO) {
        try {
          return await OO.requestDevice()
        } catch (DO) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", DO), null
        }
      }(HO);
      if (!IO) return null;
      let kO = !1;
      IO.lost.then((() => {
        kO = !0
      }));
      try {
        const MO = await Promise.all(DO.validationModules.map((DO => async function(OO, DO, MO) {
          DO.pushErrorScope("validation");
          const TO = DO.createShaderModule({
              code: MO.code
            }),
            SO = DO.popErrorScope(),
            {
              messages: HO
            } = await TO.getCompilationInfo(),
            IO = HO.filter((OO => "error" === OO.type)).map((DO => OO.mapValidationMessage(MO, DO))),
            uO = await SO;
          uO && 0 === IO.length && IO.push({
            file: null,
            line: 0,
            message: uO.message,
            variants: [MO.key]
          });
          return IO
        }(OO, IO, DO))));
        return kO ? null : EO(OO, OO.jW(MO.flat()), DO)
      } catch (aO) {
        return console.error("Couldn't validate the shader pack on WebGPU.", aO), null
      } finally {
        IO.destroy()
      }
    }
    async function zO(OO, DO) {
      var MO, TO;
      let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => DO.UW((0, HO.storedShaderPackFiles)(OO), (0, IO.shaderPackTextures)());
      if (!(0, HO.shaderPackNeedsCheck)(OO, DO) || (0, HO.isOtherApiVersion)(OO) || null !== (MO = OO.validation) && void 0 !== MO && MO.failedInGame) return OO;
      const aO = await gO(DO, kO(), (0, SO.shippedPresetOf)(OO), (0, uO.z)());
      if (!aO) return OO;
      const QO = !1 === (null === (TO = OO.validation) || void 0 === TO ? void 0 : TO.ok) && !OO.validation.fromRecheck,
        LO = {
          ...OO,
          validation: QO ? aO : {
            ...aO,
            fromRecheck: !0
          }
        };
      return await (0, HO.replaceShaderPack)(OO, LO, DO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), LO
    }

    function EO(OO, DO, MO) {
      return {
        headerVersion: (0, HO.pageShaderPackValidationVersion)(OO),
        ok: 0 === DO.length,
        errors: DO.slice(0, kO),
        moreErrors: Math.max(0, DO.length - kO),
        offInStrict: MO.offInStrict,
        warnings: MO.warnings
      }
    }
  },
  7822: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => KO,
      B: () => HO,
      D: () => uO,
      F: () => IO,
      G: () => TO,
      K: () => gO,
      L: () => QO,
      M: () => ZO,
      N: () => LO,
      O: () => aO,
      e: () => PO,
      i: () => XO,
      j: () => xO,
      l: () => zO,
      n: () => CO,
      p: () => EO,
      s: () => UO,
      w: () => kO,
      y: () => SO
    });
    const TO = ["forest", "desert", "water", "night", "cave"];
    const SO = {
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
      HO = ["popular", "updated", "newest"],
      IO = 3,
      uO = 32,
      kO = 300;

    function aO(OO, DO) {
      return OO.slice(0, DO).replace(/[\uD800-\uDBFF]$/, "")
    }
    const QO = 64,
      LO = 512,
      gO = 18e5;

    function zO(OO) {
      const DO = OO,
        MO = null === DO || void 0 === DO ? void 0 : DO.files;
      return "number" === typeof(null === DO || void 0 === DO ? void 0 : DO.apiVersion) && "string" === typeof DO.name && (null === DO.author || "string" === typeof DO.author) && (void 0 === DO.keepCircleShadows || "boolean" === typeof DO.keepCircleShadows) && "object" === typeof MO && null !== MO && Object.values(MO).every((OO => "string" === typeof OO))
    }

    function EO(OO, DO) {
      return {
        apiVersion: DO.apiVersion,
        name: OO.name,
        author: OO.ownerName,
        description: OO.description || null,
        keepCircleShadows: !0 === DO.keepCircleShadows
      }
    }
    const PO = "Bloxdhub",
      xO = "https://bloxdhub.com/shaders";

    function XO(OO) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
    }
    const pO = "Screenshot generation failed.",
      wO = "Its screenshots couldn't be generated:";

    function CO(OO) {
      var DO;
      return OO === pO || null !== (DO = null === OO || void 0 === OO ? void 0 : OO.startsWith(wO)) && void 0 !== DO && DO
    }

    function ZO(OO, DO) {
      return `shaderPacks/${OO}/${DO}.json`
    }

    function KO(OO, DO, MO, TO) {
      return null === DO.renderId ? UO(OO, DO.baselineVersion, MO, TO) : `${OO}/${function(OO,DO,MO,TO){return`shaderPacks/${OO}/${DO}/${MO}-${TO}.webp`}(DO.packId,DO.renderId,MO,TO)}`
    }

    function UO(OO, DO, MO, TO) {
      return `${OO}/${function(OO,DO,MO){return`shaderPacks/baseline/${OO}/${DO}-${MO}.webp`}(DO,MO,TO)}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);