export const id = 150;
export const ids = [150, 159, 160];
export const modules = {
  43807: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV,
      installListedShaderPack: () => ZV
    });
    var tV = PV(8046),
      pV = PV(4408),
      fV = PV(1351),
      IV = PV(8105),
      SV = PV(4400),
      gV = PV(8130),
      jV = PV(8123);
    async function ZV(VV) {
      const XV = await (0, IV.loadPageShaderPackCompiler)();
      if (null === XV) return {
        kind: "failed",
        reason: "compiler"
      };
      const PV = await cV(VV, XV);
      return "failed" === PV.kind ? PV : await (0, gV.saveShaderPack)(PV.stored, XV) ? ((0, gV.markShaderPackChangePending)(), PV) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function cV(VV, XV) {
      const PV = await async function(VV) {
        let {
          packId: XV,
          sourceHash: PV
        } = VV;
        try {
          const VV = await fetch(`${fV.clientSideServerUrls.s3Url}/${(0,tV.R)(XV,PV)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!VV.ok) return console.error(`Failed to download shader pack ${XV} (${VV.status})`), null;
          const pV = await VV.json();
          return "object" !== typeof pV || null === pV ? (console.error(`Shader pack ${XV}'s source isn't an object`), null) : pV
        } catch (pV) {
          return console.error(`Failed to download shader pack ${XV}`, pV), null
        }
      }(VV);
      if (null === PV) return {
        kind: "failed",
        reason: "download"
      };
      if (!(0, SV.f)(PV.apiVersion)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const IV = (0, pV.t)(PV.files);
      if ("string" === typeof IV) return console.error(`A listed shader pack breaks the pack rules: ${IV}`), {
        kind: "failed",
        reason: "invalid"
      };
      const ZV = await (0, jV.h)(XV, IV);
      if (!1 === (null === ZV || void 0 === ZV ? void 0 : ZV.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const cV = {
        manifest: {
          apiVersion: PV.apiVersion,
          name: VV.name,
          author: VV.ownerName,
          description: VV.description || null,
          keepCircleShadows: !0 === PV.keepCircleShadows
        },
        files: IV
      };
      return {
        kind: "loaded",
        stored: (0, gV.toStoredShaderPack)(cV, ZV, {
          packId: VV.packId,
          sourceHash: VV.sourceHash
        })
      }
    }
  },
  55073: (VV, XV, PV) => {
    PV.d(XV, {
      followListingUpdates: () => bV
    });
    var tV = PV(230),
      pV = PV(24),
      fV = PV(1786),
      IV = PV(1272),
      SV = PV(8105),
      gV = PV(4400),
      jV = PV(43807),
      ZV = PV(8130);
    const cV = ["apiVersion", "invalid", "errors"];
    async function bV(VV, XV) {
      const PV = await IV.userContextManager.getCurrentUserContext(),
        bV = await fV.e.getShaderPackVersions(PV, [XV.packId]),
        kV = function(VV, XV, PV) {
          var tV;
          if (void 0 === PV || "unlisted" === PV.status) return {
            kind: "none"
          };
          if ("banned" === PV.status) return {
            kind: "remove"
          };
          if (!(0, gV.f)(PV.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: pV,
            name: fV,
            ownerName: IV,
            description: SV
          } = PV;
          return pV !== XV.sourceHash && pV !== XV.rejectedSourceHash ? {
            kind: "update",
            sourceHash: pV,
            name: fV,
            ownerName: IV,
            description: SV
          } : fV !== VV.manifest.name || IV !== VV.manifest.author || (SV || null) !== (null !== (tV = VV.manifest.description) && void 0 !== tV ? tV : null) ? {
            kind: "rename",
            name: fV,
            ownerName: IV,
            description: SV
          } : {
            kind: "none"
          }
        }(VV, XV, (0, tV.b)(bV, XV.packId));
      if ("update" === kV.kind && "landingPage" !== pV.b.get("gameState")) return !1;
      const LV = "update" === kV.kind || "rename" === kV.kind,
        TV = LV ? await (0, SV.loadPageShaderPackCompiler)() : null;
      if (LV && null === TV) return console.warn(`Didn't follow shader pack ${XV.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const wV = await async function(VV, XV, PV, tV) {
        switch (PV.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...VV, manifest: {
                ...VV.manifest,
                name: PV.name,
                author: PV.ownerName,
                description: PV.description || null
              }
            };
          case "update": {
            if (null === tV) return;
            const {
              sourceHash: pV,
              name: fV,
              ownerName: IV,
              description: SV
            } = PV, gV = await (0, jV.d)({
              packId: XV.packId,
              sourceHash: pV,
              name: fV,
              ownerName: IV,
              description: SV
            }, tV);
            if ("loaded" === gV.kind && null !== gV.stored.validation) return gV.stored;
            const ZV = "failed" === gV.kind ? gV.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${XV.packId}: ${ZV}`), "failed" === gV.kind && cV.includes(gV.reason) ? {
              ...VV,
              listing: {
                ...XV,
                rejectedSourceHash: pV
              }
            } : void 0
          }
        }
      }(VV, XV, kV, TV);
      return void 0 === wV || (await (0, ZV.replaceShaderPack)(VV, wV, TV) ? (null !== wV && wV.files === VV.files || (0, ZV.markShaderPackChangePending)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), !0))
    }
  },
  8130: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      forgetOwnShaderPack: () => YV,
      forgetShaderPackActiveHint: () => uV,
      isOtherApiVersion: () => dV,
      isShaderPackActive: () => FV,
      isShaderPackChangePending: () => WV,
      loadOwnShaderPack: () => sV,
      markShaderPackChangePending: () => rV,
      pageShaderPackValidationVersion: () => aV,
      reconcileStoredShaderPackHint: () => zV,
      removeShaderPack: () => OV,
      replaceShaderPack: () => CV,
      restoreOwnShaderPack: () => eV,
      saveShaderPack: () => wV,
      saveShaderPackIfNone: () => UV,
      shaderPackNeedsCheck: () => iV,
      storedPackOutcome: () => KV,
      storedShaderPackFiles: () => kV,
      switchShaderPack: () => nV,
      toStoredShaderPack: () => bV
    });
    var tV = PV(4408),
      pV = PV(4400),
      fV = PV(42),
      IV = PV(820),
      SV = PV(4422),
      gV = PV(4436);
    const jV = "shaderPackChangePending",
      ZV = "shaderPackOwn";
    let cV = null;

    function bV(VV, XV, PV) {
      return {
        manifest: VV.manifest,
        files: (0, tV.x)(VV.files),
        validation: XV,
        ...PV && {
          listing: PV
        }
      }
    }

    function kV(VV) {
      return Object.keys(VV.files).map((XV => ({
        path: XV,
        source: VV.files[XV]
      })))
    }
    let LV = Promise.resolve();

    function TV(VV) {
      const XV = LV.then(VV);
      return LV = XV.catch((() => {})), XV
    }

    function wV(VV, XV) {
      return TV((async () => {
        const PV = await lV(VV, XV);
        return PV && void 0 === VV.preset && await fV.i.removeItem(ZV), PV
      }))
    }

    function nV(VV, XV) {
      return TV((async () => {
        const PV = await (0, SV.f)(!0);
        return !(null !== PV && void 0 === PV.preset && !await fV.i.setItem(ZV, PV)) && (null === VV ? (await EV(), !0) : lV(VV, XV))
      }))
    }

    function eV(VV) {
      return TV((async () => {
        var XV;
        const PV = null !== (XV = await fV.i.getItem(ZV)) && void 0 !== XV ? XV : null;
        return null !== PV && await lV(PV, VV) ? (await fV.i.removeItem(ZV), PV) : null
      }))
    }
    async function sV() {
      var VV;
      return null !== (VV = await fV.i.getItem(ZV)) && void 0 !== VV ? VV : null
    }

    function YV() {
      return TV((async () => {
        await fV.i.removeItem(ZV)
      }))
    }

    function UV(VV, XV) {
      return TV((async () => null === await (0, SV.f)(!0) && lV(VV, XV)))
    }

    function CV(VV, XV, PV) {
      return TV((async () => JSON.stringify(await (0, SV.f)()) === JSON.stringify(VV) && (null === XV ? (await EV(), !0) : lV(XV, PV))))
    }
    async function lV(VV, XV) {
      const PV = await fV.i.setItem(SV.d, VV);
      return PV && vV(VV, XV), PV
    }
    async function EV() {
      await fV.i.removeItem(SV.d), fV.l.removeItem(IV.d)
    }

    function OV() {
      return TV(EV)
    }

    function FV(VV, XV) {
      return "active" === KV(VV, XV).kind
    }

    function KV(VV, XV) {
      var PV;
      if (null === VV) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (dV(VV)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.ok) && !VV.validation.fromRecheck) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === XV) return {
        kind: "none",
        reason: "noCompiler"
      };
      const tV = iV(VV, XV);
      return !tV && VV.validation.ok ? {
        kind: "active"
      } : void 0 !== VV.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: tV ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function rV() {
      fV.p.setItem(jV, performance.timeOrigin)
    }

    function WV() {
      return fV.p.getItem(jV) === performance.timeOrigin
    }

    function dV(VV) {
      return !(0, pV.f)(VV.manifest.apiVersion)
    }

    function aV(VV) {
      return cV ??= VV.ZJ((0, gV.shaderPackTextures)()), cV
    }

    function iV(VV, XV) {
      var PV;
      return (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.headerVersion) !== aV(XV)
    }

    function zV(VV) {
      return TV((async () => {
        vV(await (0, SV.f)(!0), VV)
      }))
    }

    function uV() {
      return TV((async () => {
        fV.l.removeItem(IV.d)
      }))
    }

    function vV(VV, XV) {
      FV(VV, XV) ? fV.l.setItem(IV.d, !0) : fV.l.removeItem(IV.d)
    }
  },
  8123: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV,
      h: () => SV
    });
    var tV = PV(8130),
      pV = PV(4436),
      fV = PV(127);
    const IV = 100;
    async function SV(VV, XV) {
      var PV;
      let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (PV = navigator.gpu) && void 0 !== PV ? PV : null;
      const IV = VV.gJ(XV, (0, pV.shaderPackTextures)());
      if (IV.errors.length > 0) return jV(VV, IV.errors, IV.offInStrict);
      const SV = await async function(VV) {
        if (!VV) return null;
        try {
          const XV = await (0, fV.D)(VV);
          return XV ? await XV.requestDevice() : null
        } catch (XV) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", XV), null
        }
      }(tV);
      if (!SV) return null;
      let gV = !1;
      SV.lost.then((() => {
        gV = !0
      }));
      try {
        const XV = await Promise.all(IV.validationModules.map((XV => async function(VV, XV, PV) {
          XV.pushErrorScope("validation");
          const tV = XV.createShaderModule({
              code: PV.code
            }),
            pV = XV.popErrorScope(),
            {
              messages: fV
            } = await tV.getCompilationInfo(),
            IV = fV.filter((VV => "error" === VV.type)).map((XV => VV.mapValidationMessage(PV, XV))),
            SV = await pV;
          SV && 0 === IV.length && IV.push({
            file: null,
            line: 0,
            message: SV.message,
            variants: [PV.key]
          });
          return IV
        }(VV, SV, XV))));
        return gV ? null : jV(VV, VV.LJ(XV.flat()), IV.offInStrict)
      } catch (ZV) {
        return console.error("Couldn't validate the shader pack on WebGPU.", ZV), null
      } finally {
        SV.destroy()
      }
    }
    async function gV(VV, XV) {
      var PV;
      if (!(0, tV.shaderPackNeedsCheck)(VV, XV) || (0, tV.isOtherApiVersion)(VV)) return VV;
      const pV = await SV(XV, (0, tV.storedShaderPackFiles)(VV));
      if (!pV) return VV;
      const fV = !1 === (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.ok) && !VV.validation.fromRecheck,
        IV = {
          ...VV,
          validation: fV ? pV : {
            ...pV,
            fromRecheck: !0
          }
        };
      return await (0, tV.replaceShaderPack)(VV, IV, XV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IV
    }

    function jV(VV, XV, PV) {
      return {
        headerVersion: (0, tV.pageShaderPackValidationVersion)(VV),
        ok: 0 === XV.length,
        errors: XV.slice(0, IV),
        moreErrors: Math.max(0, XV.length - IV),
        offInStrict: PV
      }
    }
  },
  8046: (VV, XV, PV) => {
    PV.d(XV, {
      B: () => fV,
      C: () => SV,
      E: () => IV,
      F: () => tV,
      J: () => bV,
      N: () => ZV,
      R: () => YV,
      U: () => cV,
      Y: () => jV,
      b: () => LV,
      f: () => wV,
      h: () => TV,
      i: () => kV,
      m: () => sV,
      o: () => CV,
      q: () => gV,
      u: () => pV,
      x: () => UV
    });
    const tV = ["forest", "desert", "water", "night", "cave"];
    const pV = {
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
      fV = ["popular", "updated", "newest"],
      IV = 3,
      SV = 32,
      gV = 300;

    function jV(VV, XV) {
      return VV.slice(0, XV).replace(/[\uD800-\uDBFF]$/, "")
    }
    const ZV = 64,
      cV = 512,
      bV = 18e5;

    function kV(VV) {
      const XV = VV,
        PV = null === XV || void 0 === XV ? void 0 : XV.files;
      return "number" === typeof(null === XV || void 0 === XV ? void 0 : XV.apiVersion) && "string" === typeof XV.name && (null === XV.author || "string" === typeof XV.author) && (void 0 === XV.keepCircleShadows || "boolean" === typeof XV.keepCircleShadows) && "object" === typeof PV && null !== PV && Object.values(PV).every((VV => "string" === typeof VV))
    }
    const LV = "Bloxdhub",
      TV = "https://bloxdhub.com/shaders";

    function wV(VV) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
    }
    const nV = "Screenshot generation failed.",
      eV = "Its screenshots couldn't be generated:";

    function sV(VV) {
      var XV;
      return VV === nV || null !== (XV = null === VV || void 0 === VV ? void 0 : VV.startsWith(eV)) && void 0 !== XV && XV
    }

    function YV(VV, XV) {
      return `shaderPacks/${VV}/${XV}.json`
    }

    function UV(VV, XV, PV, tV) {
      return null === XV.renderId ? CV(VV, XV.baselineVersion, PV, tV) : `${VV}/${function(VV,XV,PV,tV){return`shaderPacks/${VV}/${XV}/${PV}-${tV}.webp`}(XV.packId,XV.renderId,PV,tV)}`
    }

    function CV(VV, XV, PV, tV) {
      return `${VV}/${function(VV,XV,PV){return`shaderPacks/baseline/${VV}/${XV}-${PV}.webp`}(XV,PV,tV)}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);