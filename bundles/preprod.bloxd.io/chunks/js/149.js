export const id = 149;
export const ids = [149, 160];
export const modules = {
  36223: (VV, XV, PV) => {
    PV.d(XV, {
      startHarnessShaderPack: () => cV
    });
    var tV = PV(8046),
      pV = PV(4408),
      fV = PV(8121),
      IV = PV(8105),
      SV = PV(4400),
      gV = PV(4394),
      jV = PV(4436),
      ZV = PV(8123);
    async function cV(VV, XV) {
      const {
        stored: PV,
        info: cV
      } = await async function(VV, XV) {
        const PV = await async function(VV) {
          const XV = await fetch(VV);
          if (!XV.ok) throw new Error(`Couldn't fetch the shader pack at ${VV}: HTTP ${XV.status}`);
          const PV = await XV.json();
          if (!(0, tV.i)(PV)) throw new Error(`The shader pack at ${VV} isn't a shader pack listing source`);
          return PV
        }(VV);
        if (!(0, SV.f)(PV.apiVersion)) throw new Error(`The pack is for shader pack API version ${PV.apiVersion}; this build runs version ${SV.c}`);
        const gV = {
            manifest: {
              apiVersion: PV.apiVersion,
              name: PV.name,
              author: PV.author,
              description: null,
              keepCircleShadows: !0 === PV.keepCircleShadows
            },
            files: PV.files,
            validation: null
          },
          cV = {
            url: VV,
            name: PV.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          bV = (0, pV.t)(PV.files);
        if ("string" === typeof bV) return cV.errors = [{
          file: null,
          line: 0,
          message: bV
        }], {
          stored: gV,
          info: cV
        };
        const kV = await (0, IV.loadPageShaderPackCompiler)();
        if (!kV) throw new Error("The shader pack compiler couldn't load");
        const LV = await (0, ZV.h)(kV, bV);
        if (!LV) throw new Error("No WebGPU device could validate the shader pack");
        if (cV.errors = [...LV.errors], LV.ok) {
          const VV = kV.gJ(bV, (0, jV.shaderPackTextures)());
          cV.features = (0, pV.s)(VV), cV.runsInMode = (0, fV.m)(VV.variants, XV)
        }
        return {
          stored: {
            ...gV,
            validation: LV
          },
          info: cV
        }
      }(VV, XV), [bV] = cV.errors;
      if (bV) {
        const VV = null === bV.file ? "" : `${bV.file}:${bV.line}: `,
          XV = cV.errors.length > 1 ? ` (${cV.errors.length-1} more)` : "";
        return {
          info: cV,
          problem: `The shader pack doesn't compile: ${VV}${bV.message}${XV}`
        }
      }
      return cV.runsInMode ? ((0, gV.setHarnessUrlShaderPack)(PV, XV), {
        info: cV,
        problem: null
      }) : {
        info: cV,
        problem: `The shader pack runs nothing in ${XV} mode`
      }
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