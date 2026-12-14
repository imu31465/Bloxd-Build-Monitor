export const id = 174;
export const ids = [174, 182];
export const modules = {
  9064: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      SHADER_PACK_PRESETS: () => GT,
      isShaderPackPreset: () => oT,
      loadShaderPackPreset: () => hT,
      shippedPresetOf: () => VT,
      toStoredPreset: () => mT,
      turnOffFailedPreset: () => BT,
      withCurrentPreset: () => WT
    });
    var dT = NT(9031),
      yT = NT(9068),
      rT = NT(5418),
      xT = NT(1218),
      YT = NT(5374);
    const GT = ["low", "high", "ultra"];

    function oT(TT) {
      return GT.includes(TT)
    }

    function VT(TT) {
      return oT(TT.preset) ? TT.preset : void 0
    }
    async function hT(TT) {
      const {
        PRESET_SOURCES: wT
      } = await NT.e(255).then((() => NT(37105)));
      return (0, dT.d)(wT[TT])
    }

    function mT(TT, wT, NT) {
      return {
        ...(0, yT.toStoredShaderPack)(TT, wT),
        preset: NT
      }
    }
    async function WT(TT, wT) {
      if (!oT(TT.preset)) return TT;
      const NT = await FT(TT.preset);
      return null === NT || RT(TT, NT) && !(0, YT.j)(TT.validation) ? TT : await (0, yT.replaceShaderPack)(TT, NT, wT) ? NT : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), TT)
    }
    async function BT(TT) {
      var wT, NT;
      if (!oT(TT.preset)) return;
      const dT = null !== (0, YT.h)(TT),
        GT = dT ? await FT(TT.preset) : null,
        VT = await (0, rT.g)(!0);
      if ((null === VT || void 0 === VT ? void 0 : VT.preset) !== TT.preset) return;
      if (!dT && (!0 !== (null === (wT = VT.validation) || void 0 === wT ? void 0 : wT.ok) || !RT(VT, TT))) return;
      const hT = null !== GT && void 0 !== GT ? GT : VT,
        mT = {
          clientBuild: (0, xT.f)()
        };
      await (0, yT.replaceShaderPack)(VT, {
        ...hT,
        validation: {
          ...null !== (NT = VT.validation) && void 0 !== NT ? NT : YT.b,
          ok: !1,
          failedInGame: mT
        }
      }, null)
    }
    async function FT(TT) {
      try {
        return mT(await hT(TT), null, TT)
      } catch (wT) {
        return console.error(`Failed to load shader pack preset ${TT}`, wT), null
      }
    }

    function RT(TT, wT) {
      const NT = Object.keys(TT.files);
      return JSON.stringify(TT.manifest) === JSON.stringify(wT.manifest) && NT.length === Object.keys(wT.files).length && NT.every((NT => Object.hasOwn(wT.files, NT) && TT.files[NT] === wT.files[NT]))
    }
  },
  9031: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => oT,
      d: () => VT
    });
    var dT = NT(5407),
      yT = NT(5405),
      rT = NT(5707);
    const xT = 33554432,
      YT = 1024,
      GT = 65536;
    async function oT(TT) {
      const wT = (0, rT.o)(TT);
      if (wT) {
        if (wT.size > xT) throw new rT.e("shaderPack:loadZipTooBig", {
          megabytes: String(xT / 1048576)
        });
        return async function(TT) {
          return hT((0, rT.k)(TT, YT).map((wT => ({
            path: wT.path,
            read: NT => (0, rT.n)(TT, wT, NT)
          }))))
        }(new Uint8Array(await wT.arrayBuffer()))
      }
      return hT(TT.map((TT => ({
        path: (0, rT.l)(TT),
        read: wT => async function(TT, wT) {
          return TT.size > wT ? null : new Uint8Array(await TT.arrayBuffer())
        }(TT, wT)
      }))))
    }
    async function VT(TT) {
      return hT(Object.keys(TT).map((wT => {
        const NT = (new TextEncoder).encode(TT[wT]);
        return {
          path: wT,
          read: async TT => NT.byteLength > TT ? null : NT
        }
      })))
    }
    async function hT(TT) {
      const wT = function(TT) {
          const wT = TT.length > 0 ? TT[0].path.indexOf("/") : -1;
          if (-1 === wT) return TT;
          const NT = TT[0].path.slice(0, wT + 1);
          if (!TT.every((TT => TT.path.startsWith(NT)))) return TT;
          return TT.map((TT => ({
            ...TT,
            path: TT.path.slice(NT.length)
          })))
        }(TT.filter((TT => !(0, rT.h)(TT.path)))),
        NT = wT.filter((TT => "pack.json" === TT.path.toLowerCase()));
      if (0 === NT.length) throw new rT.e("shaderPack:loadNoManifest");
      if (NT.length > 1) throw new rT.e("shaderPack:loadDuplicateManifest");
      const xT = NT[0],
        YT = await xT.read(GT);
      if (null === YT) throw new rT.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(GT / 1024)
      });
      const oT = function(TT) {
          let wT;
          try {
            wT = JSON.parse(TT)
          } catch (oT) {
            throw new rT.e("shaderPack:loadManifestNotJson", {
              error: oT.message
            }, {
              cause: oT
            })
          }
          if ("object" !== typeof wT || null === wT || Array.isArray(wT)) throw new rT.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: NT,
            name: dT,
            author: xT,
            description: YT,
            keepCircleShadows: GT
          } = wT;
          if (void 0 === NT) throw new rT.e("shaderPack:loadNoApiVersion", {
            version: String(yT.d)
          });
          if (!(0, yT.j)(NT)) throw new rT.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(NT),
            version: String(yT.d)
          });
          if ("string" !== typeof dT || "" === dT.trim()) throw new rT.e("shaderPack:loadNoName");
          if (void 0 !== xT && null !== xT && "string" !== typeof xT) throw new rT.e("shaderPack:loadAuthorNotString");
          if (void 0 !== YT && null !== YT && "string" !== typeof YT) throw new rT.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== GT && "boolean" !== typeof GT) throw new rT.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: NT,
            name: dT,
            author: "string" === typeof xT ? xT : null,
            description: "string" === typeof YT && "" !== YT.trim() ? YT : null,
            keepCircleShadows: !0 === GT
          }
        }(mT(YT, xT.path)),
        VT = wT.filter((TT => TT.path.toLowerCase().endsWith(".wgsl"))).sort(((TT, wT) => (0, dT.n)(TT.path, wT.path)));
      if (0 === VT.length) throw new rT.e("shaderPack:loadNoWgsl");
      if (VT.length > dT.c) throw new rT.e("shaderPack:loadTooManyWgsl", {
        count: String(dT.c)
      });
      const hT = VT.find(((TT, wT) => wT > 0 && TT.path === VT[wT - 1].path));
      if (hT) throw new rT.e("shaderPack:loadDuplicatePath", {
        path: hT.path
      });
      const WT = [];
      let BT = dT.e;
      for (const yT of VT) {
        const TT = await yT.read(BT);
        if (null === TT) throw new rT.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(dT.e / 1024)
        });
        BT -= TT.byteLength, WT.push({
          path: yT.path,
          source: mT(TT, yT.path)
        })
      }
      return {
        manifest: oT,
        files: WT
      }
    }

    function mT(TT, wT) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(TT)
      } catch (NT) {
        throw new rT.e("shaderPack:loadNotUtf8", {
          path: wT
        }, {
          cause: NT
        })
      }
    }
  },
  9068: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      forgetOwnShaderPack: () => uT,
      forgetShaderPackActiveHint: () => KT,
      isOtherApiVersion: () => LT,
      isShaderPackActive: () => gT,
      loadOwnShaderPack: () => MT,
      pageShaderPackValidationVersion: () => ET,
      reconcileStoredShaderPackHint: () => cT,
      removeShaderPack: () => lT,
      removeShaderPackIf: () => bT,
      replaceShaderPack: () => kT,
      restoreOwnShaderPack: () => DT,
      saveShaderPack: () => ST,
      saveShaderPackIfNone: () => fT,
      shaderPackNeedsCheck: () => iT,
      storedPackOutcome: () => eT,
      storedShaderPackFiles: () => BT,
      switchShaderPack: () => AT,
      toStoredShaderPack: () => WT
    });
    var dT = NT(5407),
      yT = NT(5405),
      rT = NT(46),
      xT = NT(5374),
      YT = NT(1074),
      GT = NT(5427),
      oT = NT(5418),
      VT = NT(5436);
    const hT = "shaderPackOwn";
    let mT = null;

    function WT(TT, wT, NT) {
      return {
        manifest: TT.manifest,
        files: (0, dT.y)(TT.files),
        validation: wT,
        ...NT && {
          listing: NT
        }
      }
    }

    function BT(TT) {
      return Object.keys(TT.files).map((wT => ({
        path: wT,
        source: TT.files[wT]
      })))
    }
    let FT = Promise.resolve();

    function RT(TT) {
      const wT = FT.then(TT);
      return FT = wT.catch((() => {})), wT
    }

    function ST(TT, wT) {
      return RT((async () => {
        const NT = await XT(TT, wT);
        return NT && void 0 === TT.preset && await rT.e.removeItem(hT), NT
      }))
    }

    function AT(TT, wT) {
      return RT((async () => {
        const NT = await (0, oT.g)(!0);
        return !(null !== NT && void 0 === NT.preset && !await rT.e.setItem(hT, NT)) && (null === TT ? (await UT(), !0) : XT(TT, wT))
      }))
    }

    function DT(TT) {
      return RT((async () => {
        var wT;
        const NT = null !== (wT = await rT.e.getItem(hT)) && void 0 !== wT ? wT : null;
        return null !== NT && await XT(NT, TT) ? (await rT.e.removeItem(hT), NT) : null
      }))
    }
    async function MT() {
      var TT;
      return null !== (TT = await rT.e.getItem(hT)) && void 0 !== TT ? TT : null
    }

    function uT() {
      return RT((async () => {
        await rT.e.removeItem(hT)
      }))
    }

    function fT(TT, wT) {
      return RT((async () => null === await (0, oT.g)(!0) && XT(TT, wT)))
    }

    function kT(TT, wT, NT) {
      return RT((async () => JSON.stringify(await (0, oT.g)()) === JSON.stringify(TT) && (null === wT ? (await UT(), !0) : XT(wT, NT))))
    }
    async function XT(TT, wT) {
      const NT = await rT.e.setItem(oT.d, TT);
      return NT && jT(TT, wT), NT
    }
    async function UT() {
      await rT.e.removeItem(oT.d), (0, YT.f)(null)
    }

    function lT() {
      return RT(UT)
    }

    function bT(TT) {
      return RT((async () => {
        const wT = await (0, oT.g)(!0);
        return !(null === wT || !TT(wT)) && (await UT(), !0)
      }))
    }

    function gT(TT, wT) {
      return "active" === eT(TT, wT).kind
    }

    function eT(TT, wT) {
      var NT;
      if (null === TT) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, xT.f)(TT)) return {
        kind: "active"
      };
      if (LT(TT)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (NT = TT.validation) || void 0 === NT ? void 0 : NT.ok) && (TT.validation.failedInGame || !TT.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === wT) return {
        kind: "none",
        reason: "noCompiler"
      };
      const dT = iT(TT, wT);
      return !dT && TT.validation.ok ? {
        kind: "active"
      } : void 0 !== TT.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: dT ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function LT(TT) {
      return !(0, yT.j)(TT.manifest.apiVersion)
    }

    function ET(TT) {
      return mT ??= TT.eZ((0, VT.shaderPackTextures)()), mT
    }

    function iT(TT, wT) {
      var NT;
      return (null === (NT = TT.validation) || void 0 === NT ? void 0 : NT.headerVersion) !== ET(wT)
    }

    function cT(TT) {
      return RT((async () => {
        const wT = await (0, oT.g)(!0);
        (null !== TT || null !== wT && null !== (0, xT.h)(wT)) && jT(wT, TT)
      }))
    }

    function KT() {
      return RT((async () => {
        (0, YT.f)(null)
      }))
    }

    function jT(TT, wT) {
      null !== TT && gT(TT, wT) && !(0, GT.shaderPackPresetTestStopsForcing)(TT) ? (0, YT.f)(null !== (0, xT.h)(TT) ? "builtIn" : "active") : (0, YT.f)(null)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);