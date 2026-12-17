export const id = 196;
export const ids = [196, 204];
export const modules = {
  10417: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      SHADER_PACK_PRESETS: () => TU,
      isShaderPackPreset: () => wU,
      loadShaderPackPreset: () => uU,
      shippedPresetOf: () => qU,
      toStoredPreset: () => AU,
      turnOffFailedPreset: () => JU,
      withCurrentPreset: () => lU
    });
    var nU = eU(10383),
      FU = eU(10423),
      OU = eU(5877),
      pU = eU(1254),
      KU = eU(5835);
    const TU = ["low", "high", "ultra"];

    function wU(UU) {
      return TU.includes(UU)
    }

    function qU(UU) {
      return wU(UU.preset) ? UU.preset : void 0
    }
    async function uU(UU) {
      const {
        PRESET_SOURCES: jU
      } = await eU.e(284).then((() => eU(39020)));
      return (0, nU.h)(jU[UU])
    }

    function AU(UU, jU, eU) {
      return {
        ...(0, FU.toStoredShaderPack)(UU, jU),
        preset: eU
      }
    }
    async function lU(UU, jU) {
      if (!wU(UU.preset)) return UU;
      const eU = await WU(UU.preset);
      return null === eU || aU(UU, eU) && !(0, KU.q)(UU.validation) ? UU : await (0, FU.replaceShaderPack)(UU, eU, jU) ? eU : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), UU)
    }
    async function JU(UU) {
      var jU, eU;
      if (!wU(UU.preset)) return;
      const nU = null !== (0, KU.j)(UU),
        TU = nU ? await WU(UU.preset) : null,
        qU = await (0, OU.e)(!0);
      if ((null === qU || void 0 === qU ? void 0 : qU.preset) !== UU.preset) return;
      if (!nU && (!0 !== (null === (jU = qU.validation) || void 0 === jU ? void 0 : jU.ok) || !aU(qU, UU))) return;
      const uU = null !== TU && void 0 !== TU ? TU : qU,
        AU = {
          clientBuild: (0, pU.f)()
        };
      await (0, FU.replaceShaderPack)(qU, {
        ...uU,
        validation: {
          ...null !== (eU = qU.validation) && void 0 !== eU ? eU : KU.c,
          ok: !1,
          failedInGame: AU
        }
      }, null)
    }
    async function WU(UU) {
      try {
        return AU(await uU(UU), null, UU)
      } catch (jU) {
        return console.error(`Failed to load shader pack preset ${UU}`, jU), null
      }
    }

    function aU(UU, jU) {
      const eU = Object.keys(UU.files);
      return JSON.stringify(UU.manifest) === JSON.stringify(jU.manifest) && eU.length === Object.keys(jU.files).length && eU.every((eU => Object.hasOwn(jU.files, eU) && UU.files[eU] === jU.files[eU]))
    }
  },
  10383: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => wU,
      h: () => qU
    });
    var nU = eU(5865),
      FU = eU(5860),
      OU = eU(6262);
    const pU = 33554432,
      KU = 1024,
      TU = 65536;
    async function wU(UU) {
      const jU = (0, OU.p)(UU);
      if (jU) {
        if (jU.size > pU) throw new OU.b("shaderPack:loadZipTooBig", {
          megabytes: String(pU / 1048576)
        });
        return async function(UU) {
          return uU((0, OU.g)(UU, KU).map((jU => ({
            path: jU.path,
            read: eU => (0, OU.l)(UU, jU, eU)
          }))))
        }(new Uint8Array(await jU.arrayBuffer()))
      }
      return uU(UU.map((UU => ({
        path: (0, OU.i)(UU),
        read: jU => async function(UU, jU) {
          return UU.size > jU ? null : new Uint8Array(await UU.arrayBuffer())
        }(UU, jU)
      }))))
    }
    async function qU(UU) {
      return uU(Object.keys(UU).map((jU => {
        const eU = (new TextEncoder).encode(UU[jU]);
        return {
          path: jU,
          read: async UU => eU.byteLength > UU ? null : eU
        }
      })))
    }
    async function uU(UU) {
      const jU = function(UU) {
          const jU = UU.length > 0 ? UU[0].path.indexOf("/") : -1;
          if (-1 === jU) return UU;
          const eU = UU[0].path.slice(0, jU + 1);
          if (!UU.every((UU => UU.path.startsWith(eU)))) return UU;
          return UU.map((UU => ({
            ...UU,
            path: UU.path.slice(eU.length)
          })))
        }(UU.filter((UU => !(0, OU.f)(UU.path)))),
        eU = jU.filter((UU => "pack.json" === UU.path.toLowerCase()));
      if (0 === eU.length) throw new OU.b("shaderPack:loadNoManifest");
      if (eU.length > 1) throw new OU.b("shaderPack:loadDuplicateManifest");
      const pU = eU[0],
        KU = await pU.read(TU);
      if (null === KU) throw new OU.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(TU / 1024)
      });
      const wU = function(UU) {
          let jU;
          try {
            jU = JSON.parse(UU)
          } catch (wU) {
            throw new OU.b("shaderPack:loadManifestNotJson", {
              error: wU.message
            }, {
              cause: wU
            })
          }
          if ("object" !== typeof jU || null === jU || Array.isArray(jU)) throw new OU.b("shaderPack:loadManifestNotObject");
          const {
            apiVersion: eU,
            name: nU,
            author: pU,
            description: KU,
            keepCircleShadows: TU
          } = jU;
          if (void 0 === eU) throw new OU.b("shaderPack:loadNoApiVersion", {
            version: String(FU.c)
          });
          if (!(0, FU.i)(eU)) throw new OU.b("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(eU),
            version: String(FU.c)
          });
          if ("string" !== typeof nU || "" === nU.trim()) throw new OU.b("shaderPack:loadNoName");
          if (void 0 !== pU && null !== pU && "string" !== typeof pU) throw new OU.b("shaderPack:loadAuthorNotString");
          if (void 0 !== KU && null !== KU && "string" !== typeof KU) throw new OU.b("shaderPack:loadDescriptionNotString");
          if (void 0 !== TU && "boolean" !== typeof TU) throw new OU.b("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: eU,
            name: nU,
            author: "string" === typeof pU ? pU : null,
            description: "string" === typeof KU && "" !== KU.trim() ? KU : null,
            keepCircleShadows: !0 === TU
          }
        }(AU(KU, pU.path)),
        qU = jU.filter((UU => UU.path.toLowerCase().endsWith(".wgsl"))).sort(((UU, jU) => (0, nU.m)(UU.path, jU.path)));
      if (0 === qU.length) throw new OU.b("shaderPack:loadNoWgsl");
      if (qU.length > nU.c) throw new OU.b("shaderPack:loadTooManyWgsl", {
        count: String(nU.c)
      });
      const uU = qU.find(((UU, jU) => jU > 0 && UU.path === qU[jU - 1].path));
      if (uU) throw new OU.b("shaderPack:loadDuplicatePath", {
        path: uU.path
      });
      const lU = [];
      let JU = nU.d;
      for (const FU of qU) {
        const UU = await FU.read(JU);
        if (null === UU) throw new OU.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(nU.d / 1024)
        });
        JU -= UU.byteLength, lU.push({
          path: FU.path,
          source: AU(UU, FU.path)
        })
      }
      return {
        manifest: wU,
        files: lU
      }
    }

    function AU(UU, jU) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(UU)
      } catch (eU) {
        throw new OU.b("shaderPack:loadNotUtf8", {
          path: jU
        }, {
          cause: eU
        })
      }
    }
  },
  10423: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      forgetOwnShaderPack: () => DU,
      forgetShaderPackActiveHint: () => YU,
      isOtherApiVersion: () => EU,
      isShaderPackActive: () => XU,
      loadOwnShaderPack: () => HU,
      pageShaderPackValidationVersion: () => BU,
      reconcileStoredShaderPackHint: () => rU,
      removeShaderPack: () => cU,
      removeShaderPackIf: () => NU,
      replaceShaderPack: () => RU,
      restoreOwnShaderPack: () => tU,
      saveShaderPack: () => zU,
      shaderPackNeedsCheck: () => ZU,
      storedPackOutcome: () => oU,
      storedShaderPackFiles: () => JU,
      switchShaderPack: () => fU,
      toStoredShaderPack: () => lU
    });
    var nU = eU(5865),
      FU = eU(5860),
      OU = eU(32),
      pU = eU(5835),
      KU = eU(1118),
      TU = eU(5881),
      wU = eU(5877),
      qU = eU(5899);
    const uU = "shaderPackOwn";
    let AU = null;

    function lU(UU, jU, eU) {
      return {
        manifest: UU.manifest,
        files: (0, nU.x)(UU.files),
        validation: jU,
        ...eU && {
          listing: eU
        }
      }
    }

    function JU(UU) {
      return Object.keys(UU.files).map((jU => ({
        path: jU,
        source: UU.files[jU]
      })))
    }
    let WU = Promise.resolve();

    function aU(UU) {
      const jU = WU.then(UU);
      return WU = jU.catch((() => {})), jU
    }

    function zU(UU, jU) {
      return aU((async () => {
        const eU = await LU(UU, jU);
        return eU && void 0 === UU.preset && await OU.d.removeItem(uU), eU
      }))
    }

    function fU(UU, jU) {
      return aU((async () => {
        const eU = await (0, wU.e)(!0);
        return !(null !== eU && void 0 === eU.preset && !await OU.d.setItem(uU, eU)) && (null === UU ? (await SU(), !0) : LU(UU, jU))
      }))
    }

    function tU(UU) {
      return aU((async () => {
        var jU;
        const eU = null !== (jU = await OU.d.getItem(uU)) && void 0 !== jU ? jU : null;
        return null !== eU && await LU(eU, UU) ? (await OU.d.removeItem(uU), eU) : null
      }))
    }
    async function HU() {
      var UU;
      return null !== (UU = await OU.d.getItem(uU)) && void 0 !== UU ? UU : null
    }

    function DU() {
      return aU((async () => {
        await OU.d.removeItem(uU)
      }))
    }

    function RU(UU, jU, eU) {
      return aU((async () => JSON.stringify(await (0, wU.e)()) === JSON.stringify(UU) && (null === jU ? (await SU(), !0) : LU(jU, eU))))
    }
    async function LU(UU, jU) {
      const eU = await OU.d.setItem(wU.c, UU);
      return eU && IU(UU, jU), eU
    }
    async function SU() {
      await OU.d.removeItem(wU.c), (0, KU.l)(null)
    }

    function cU() {
      return aU(SU)
    }

    function NU(UU) {
      return aU((async () => {
        const jU = await (0, wU.e)(!0);
        return !(null === jU || !UU(jU)) && (await SU(), !0)
      }))
    }

    function XU(UU, jU) {
      return "active" === oU(UU, jU).kind
    }

    function oU(UU, jU) {
      var eU;
      if (null === UU) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, pU.f)(UU)) return {
        kind: "active"
      };
      if (EU(UU)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (eU = UU.validation) || void 0 === eU ? void 0 : eU.ok) && (UU.validation.failedInGame || !UU.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === jU) return {
        kind: "none",
        reason: "noCompiler"
      };
      const nU = ZU(UU, jU);
      return !nU && UU.validation.ok ? {
        kind: "active"
      } : void 0 !== UU.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: nU ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function EU(UU) {
      return !(0, FU.i)(UU.manifest.apiVersion)
    }

    function BU(UU) {
      return AU ??= UU.QG((0, qU.shaderPackTextures)()), AU
    }

    function ZU(UU, jU) {
      var eU;
      return (null === (eU = UU.validation) || void 0 === eU ? void 0 : eU.headerVersion) !== BU(jU)
    }

    function rU(UU) {
      return aU((async () => {
        const jU = await (0, wU.e)(!0);
        (null !== UU || null !== jU && null !== (0, pU.j)(jU)) && IU(jU, UU)
      }))
    }

    function YU() {
      return aU((async () => {
        (0, KU.l)(null)
      }))
    }

    function IU(UU, jU) {
      null !== UU && XU(UU, jU) && !(0, TU.shaderPackPresetTestStopsForcing)(UU) ? (0, KU.l)(null !== (0, pU.j)(UU) ? "builtIn" : "active") : (0, KU.l)(null)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);