export const id = 181;
export const ids = [181, 189];
export const modules = {
  9509: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      SHADER_PACK_PRESETS: () => uD,
      isShaderPackPreset: () => pD,
      loadShaderPackPreset: () => jD,
      shippedPresetOf: () => zD,
      toStoredPreset: () => tD,
      turnOffFailedPreset: () => yD,
      withCurrentPreset: () => eD
    });
    var kD = FD(9476),
      sD = FD(9517),
      UD = FD(5597),
      xD = FD(1200),
      dD = FD(5564);
    const uD = ["low", "high", "ultra"];

    function pD(DD) {
      return uD.includes(DD)
    }

    function zD(DD) {
      return pD(DD.preset) ? DD.preset : void 0
    }
    async function jD(DD) {
      const {
        PRESET_SOURCES: JD
      } = await FD.e(274).then((() => FD(38112)));
      return (0, kD.f)(JD[DD])
    }

    function tD(DD, JD, FD) {
      return {
        ...(0, sD.toStoredShaderPack)(DD, JD),
        preset: FD
      }
    }
    async function eD(DD, JD) {
      if (!pD(DD.preset)) return DD;
      const FD = await hD(DD.preset);
      return null === FD || rD(DD, FD) && !(0, dD.n)(DD.validation) ? DD : await (0, sD.replaceShaderPack)(DD, FD, JD) ? FD : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), DD)
    }
    async function yD(DD) {
      var JD, FD;
      if (!pD(DD.preset)) return;
      const kD = null !== (0, dD.i)(DD),
        uD = kD ? await hD(DD.preset) : null,
        zD = await (0, UD.i)(!0);
      if ((null === zD || void 0 === zD ? void 0 : zD.preset) !== DD.preset) return;
      if (!kD && (!0 !== (null === (JD = zD.validation) || void 0 === JD ? void 0 : JD.ok) || !rD(zD, DD))) return;
      const jD = null !== uD && void 0 !== uD ? uD : zD,
        tD = {
          clientBuild: (0, xD.f)()
        };
      await (0, sD.replaceShaderPack)(zD, {
        ...jD,
        validation: {
          ...null !== (FD = zD.validation) && void 0 !== FD ? FD : dD.d,
          ok: !1,
          failedInGame: tD
        }
      }, null)
    }
    async function hD(DD) {
      try {
        return tD(await jD(DD), null, DD)
      } catch (JD) {
        return console.error(`Failed to load shader pack preset ${DD}`, JD), null
      }
    }

    function rD(DD, JD) {
      const FD = Object.keys(DD.files);
      return JSON.stringify(DD.manifest) === JSON.stringify(JD.manifest) && FD.length === Object.keys(JD.files).length && FD.every((FD => Object.hasOwn(JD.files, FD) && DD.files[FD] === JD.files[FD]))
    }
  },
  9476: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      f: () => zD
    });
    var kD = FD(5586),
      sD = FD(5579),
      UD = FD(5924);
    const xD = 33554432,
      dD = 1024,
      uD = 65536;
    async function pD(DD) {
      const JD = (0, UD.q)(DD);
      if (JD) {
        if (JD.size > xD) throw new UD.d("shaderPack:loadZipTooBig", {
          megabytes: String(xD / 1048576)
        });
        return async function(DD) {
          return jD((0, UD.l)(DD, dD).map((JD => ({
            path: JD.path,
            read: FD => (0, UD.p)(DD, JD, FD)
          }))))
        }(new Uint8Array(await JD.arrayBuffer()))
      }
      return jD(DD.map((DD => ({
        path: (0, UD.n)(DD),
        read: JD => async function(DD, JD) {
          return DD.size > JD ? null : new Uint8Array(await DD.arrayBuffer())
        }(DD, JD)
      }))))
    }
    async function zD(DD) {
      return jD(Object.keys(DD).map((JD => {
        const FD = (new TextEncoder).encode(DD[JD]);
        return {
          path: JD,
          read: async DD => FD.byteLength > DD ? null : FD
        }
      })))
    }
    async function jD(DD) {
      const JD = function(DD) {
          const JD = DD.length > 0 ? DD[0].path.indexOf("/") : -1;
          if (-1 === JD) return DD;
          const FD = DD[0].path.slice(0, JD + 1);
          if (!DD.every((DD => DD.path.startsWith(FD)))) return DD;
          return DD.map((DD => ({
            ...DD,
            path: DD.path.slice(FD.length)
          })))
        }(DD.filter((DD => !(0, UD.h)(DD.path)))),
        FD = JD.filter((DD => "pack.json" === DD.path.toLowerCase()));
      if (0 === FD.length) throw new UD.d("shaderPack:loadNoManifest");
      if (FD.length > 1) throw new UD.d("shaderPack:loadDuplicateManifest");
      const xD = FD[0],
        dD = await xD.read(uD);
      if (null === dD) throw new UD.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(uD / 1024)
      });
      const pD = function(DD) {
          let JD;
          try {
            JD = JSON.parse(DD)
          } catch (pD) {
            throw new UD.d("shaderPack:loadManifestNotJson", {
              error: pD.message
            }, {
              cause: pD
            })
          }
          if ("object" !== typeof JD || null === JD || Array.isArray(JD)) throw new UD.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: FD,
            name: kD,
            author: xD,
            description: dD,
            keepCircleShadows: uD
          } = JD;
          if (void 0 === FD) throw new UD.d("shaderPack:loadNoApiVersion", {
            version: String(sD.b)
          });
          if (!(0, sD.g)(FD)) throw new UD.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(FD),
            version: String(sD.b)
          });
          if ("string" !== typeof kD || "" === kD.trim()) throw new UD.d("shaderPack:loadNoName");
          if (void 0 !== xD && null !== xD && "string" !== typeof xD) throw new UD.d("shaderPack:loadAuthorNotString");
          if (void 0 !== dD && null !== dD && "string" !== typeof dD) throw new UD.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== uD && "boolean" !== typeof uD) throw new UD.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: FD,
            name: kD,
            author: "string" === typeof xD ? xD : null,
            description: "string" === typeof dD && "" !== dD.trim() ? dD : null,
            keepCircleShadows: !0 === uD
          }
        }(tD(dD, xD.path)),
        zD = JD.filter((DD => DD.path.toLowerCase().endsWith(".wgsl"))).sort(((DD, JD) => (0, kD.o)(DD.path, JD.path)));
      if (0 === zD.length) throw new UD.d("shaderPack:loadNoWgsl");
      if (zD.length > kD.c) throw new UD.d("shaderPack:loadTooManyWgsl", {
        count: String(kD.c)
      });
      const jD = zD.find(((DD, JD) => JD > 0 && DD.path === zD[JD - 1].path));
      if (jD) throw new UD.d("shaderPack:loadDuplicatePath", {
        path: jD.path
      });
      const eD = [];
      let yD = kD.e;
      for (const sD of zD) {
        const DD = await sD.read(yD);
        if (null === DD) throw new UD.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(kD.e / 1024)
        });
        yD -= DD.byteLength, eD.push({
          path: sD.path,
          source: tD(DD, sD.path)
        })
      }
      return {
        manifest: pD,
        files: eD
      }
    }

    function tD(DD, JD) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(DD)
      } catch (FD) {
        throw new UD.d("shaderPack:loadNotUtf8", {
          path: JD
        }, {
          cause: FD
        })
      }
    }
  },
  9517: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      forgetOwnShaderPack: () => fD,
      forgetShaderPackActiveHint: () => ED,
      isOtherApiVersion: () => TD,
      isShaderPackActive: () => VD,
      loadOwnShaderPack: () => SD,
      pageShaderPackValidationVersion: () => iD,
      reconcileStoredShaderPackHint: () => KD,
      removeShaderPack: () => CD,
      removeShaderPackIf: () => ZD,
      replaceShaderPack: () => qD,
      restoreOwnShaderPack: () => LD,
      saveShaderPack: () => GD,
      saveShaderPackIfNone: () => nD,
      shaderPackNeedsCheck: () => mD,
      storedPackOutcome: () => bD,
      storedShaderPackFiles: () => yD,
      switchShaderPack: () => BD,
      toStoredShaderPack: () => eD
    });
    var kD = FD(5586),
      sD = FD(5579),
      UD = FD(27),
      xD = FD(5564),
      dD = FD(1062),
      uD = FD(5601),
      pD = FD(5597),
      zD = FD(5606);
    const jD = "shaderPackOwn";
    let tD = null;

    function eD(DD, JD, FD) {
      return {
        manifest: DD.manifest,
        files: (0, kD.B)(DD.files),
        validation: JD,
        ...FD && {
          listing: FD
        }
      }
    }

    function yD(DD) {
      return Object.keys(DD.files).map((JD => ({
        path: JD,
        source: DD.files[JD]
      })))
    }
    let hD = Promise.resolve();

    function rD(DD) {
      const JD = hD.then(DD);
      return hD = JD.catch((() => {})), JD
    }

    function GD(DD, JD) {
      return rD((async () => {
        const FD = await ID(DD, JD);
        return FD && void 0 === DD.preset && await UD.d.removeItem(jD), FD
      }))
    }

    function BD(DD, JD) {
      return rD((async () => {
        const FD = await (0, pD.i)(!0);
        return !(null !== FD && void 0 === FD.preset && !await UD.d.setItem(jD, FD)) && (null === DD ? (await cD(), !0) : ID(DD, JD))
      }))
    }

    function LD(DD) {
      return rD((async () => {
        var JD;
        const FD = null !== (JD = await UD.d.getItem(jD)) && void 0 !== JD ? JD : null;
        return null !== FD && await ID(FD, DD) ? (await UD.d.removeItem(jD), FD) : null
      }))
    }
    async function SD() {
      var DD;
      return null !== (DD = await UD.d.getItem(jD)) && void 0 !== DD ? DD : null
    }

    function fD() {
      return rD((async () => {
        await UD.d.removeItem(jD)
      }))
    }

    function nD(DD, JD) {
      return rD((async () => null === await (0, pD.i)(!0) && ID(DD, JD)))
    }

    function qD(DD, JD, FD) {
      return rD((async () => JSON.stringify(await (0, pD.i)()) === JSON.stringify(DD) && (null === JD ? (await cD(), !0) : ID(JD, FD))))
    }
    async function ID(DD, JD) {
      const FD = await UD.d.setItem(pD.e, DD);
      return FD && YD(DD, JD), FD
    }
    async function cD() {
      await UD.d.removeItem(pD.e), (0, dD.h)(null)
    }

    function CD() {
      return rD(cD)
    }

    function ZD(DD) {
      return rD((async () => {
        const JD = await (0, pD.i)(!0);
        return !(null === JD || !DD(JD)) && (await cD(), !0)
      }))
    }

    function VD(DD, JD) {
      return "active" === bD(DD, JD).kind
    }

    function bD(DD, JD) {
      var FD;
      if (null === DD) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, xD.h)(DD)) return {
        kind: "active"
      };
      if (TD(DD)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (FD = DD.validation) || void 0 === FD ? void 0 : FD.ok) && (DD.validation.failedInGame || !DD.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === JD) return {
        kind: "none",
        reason: "noCompiler"
      };
      const kD = mD(DD, JD);
      return !kD && DD.validation.ok ? {
        kind: "active"
      } : void 0 !== DD.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: kD ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function TD(DD) {
      return !(0, sD.g)(DD.manifest.apiVersion)
    }

    function iD(DD) {
      return tD ??= DD.VY((0, zD.shaderPackTextures)()), tD
    }

    function mD(DD, JD) {
      var FD;
      return (null === (FD = DD.validation) || void 0 === FD ? void 0 : FD.headerVersion) !== iD(JD)
    }

    function KD(DD) {
      return rD((async () => {
        const JD = await (0, pD.i)(!0);
        (null !== DD || null !== JD && null !== (0, xD.i)(JD)) && YD(JD, DD)
      }))
    }

    function ED() {
      return rD((async () => {
        (0, dD.h)(null)
      }))
    }

    function YD(DD, JD) {
      null !== DD && VD(DD, JD) && !(0, uD.shaderPackPresetTestStopsForcing)(DD) ? (0, dD.h)(null !== (0, xD.i)(DD) ? "builtIn" : "active") : (0, dD.h)(null)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);