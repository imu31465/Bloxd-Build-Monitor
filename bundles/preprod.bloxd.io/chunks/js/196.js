export const id = 196;
export const ids = [196, 204];
export const modules = {
  10088: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      SHADER_PACK_PRESETS: () => kO,
      isShaderPackPreset: () => aO,
      loadShaderPackPreset: () => LO,
      shippedPresetOf: () => QO,
      toStoredPreset: () => gO,
      turnOffFailedPreset: () => EO,
      withCurrentPreset: () => zO
    });
    var TO = MO(10053),
      SO = MO(10096),
      HO = MO(5689),
      IO = MO(1186),
      uO = MO(5641);
    const kO = ["low", "high", "ultra"];

    function aO(OO) {
      return kO.includes(OO)
    }

    function QO(OO) {
      return aO(OO.preset) ? OO.preset : void 0
    }
    async function LO(OO) {
      const {
        PRESET_SOURCES: DO
      } = await MO.e(284).then((() => MO(38604)));
      return (0, TO.d)(DO[OO])
    }

    function gO(OO, DO, MO) {
      return {
        ...(0, SO.toStoredShaderPack)(OO, DO),
        preset: MO
      }
    }
    async function zO(OO, DO) {
      if (!aO(OO.preset)) return OO;
      const MO = await PO(OO.preset);
      return null === MO || xO(OO, MO) && !(0, uO.o)(OO.validation) ? OO : await (0, SO.replaceShaderPack)(OO, MO, DO) ? MO : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), OO)
    }
    async function EO(OO) {
      var DO, MO;
      if (!aO(OO.preset)) return;
      const TO = null !== (0, uO.j)(OO),
        kO = TO ? await PO(OO.preset) : null,
        QO = await (0, HO.f)(!0);
      if ((null === QO || void 0 === QO ? void 0 : QO.preset) !== OO.preset) return;
      if (!TO && (!0 !== (null === (DO = QO.validation) || void 0 === DO ? void 0 : DO.ok) || !xO(QO, OO))) return;
      const LO = null !== kO && void 0 !== kO ? kO : QO,
        gO = {
          clientBuild: (0, IO.c)()
        };
      await (0, SO.replaceShaderPack)(QO, {
        ...LO,
        validation: {
          ...null !== (MO = QO.validation) && void 0 !== MO ? MO : uO.b,
          ok: !1,
          failedInGame: gO
        }
      }, null)
    }
    async function PO(OO) {
      try {
        return gO(await LO(OO), null, OO)
      } catch (DO) {
        return console.error(`Failed to load shader pack preset ${OO}`, DO), null
      }
    }

    function xO(OO, DO) {
      const MO = Object.keys(OO.files);
      return JSON.stringify(OO.manifest) === JSON.stringify(DO.manifest) && MO.length === Object.keys(DO.files).length && MO.every((MO => Object.hasOwn(DO.files, MO) && OO.files[MO] === DO.files[MO]))
    }
  },
  10053: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO,
      d: () => QO
    });
    var TO = MO(5677),
      SO = MO(5672),
      HO = MO(6073);
    const IO = 33554432,
      uO = 1024,
      kO = 65536;
    async function aO(OO) {
      const DO = (0, HO.k)(OO);
      if (DO) {
        if (DO.size > IO) throw new HO.b("shaderPack:loadZipTooBig", {
          megabytes: String(IO / 1048576)
        });
        return async function(OO) {
          return LO((0, HO.e)(OO, uO).map((DO => ({
            path: DO.path,
            read: MO => (0, HO.h)(OO, DO, MO)
          }))))
        }(new Uint8Array(await DO.arrayBuffer()))
      }
      return LO(OO.map((OO => ({
        path: (0, HO.g)(OO),
        read: DO => async function(OO, DO) {
          return OO.size > DO ? null : new Uint8Array(await OO.arrayBuffer())
        }(OO, DO)
      }))))
    }
    async function QO(OO) {
      return LO(Object.keys(OO).map((DO => {
        const MO = (new TextEncoder).encode(OO[DO]);
        return {
          path: DO,
          read: async OO => MO.byteLength > OO ? null : MO
        }
      })))
    }
    async function LO(OO) {
      const DO = function(OO) {
          const DO = OO.length > 0 ? OO[0].path.indexOf("/") : -1;
          if (-1 === DO) return OO;
          const MO = OO[0].path.slice(0, DO + 1);
          if (!OO.every((OO => OO.path.startsWith(MO)))) return OO;
          return OO.map((OO => ({
            ...OO,
            path: OO.path.slice(MO.length)
          })))
        }(OO.filter((OO => !(0, HO.d)(OO.path)))),
        MO = DO.filter((OO => "pack.json" === OO.path.toLowerCase()));
      if (0 === MO.length) throw new HO.b("shaderPack:loadNoManifest");
      if (MO.length > 1) throw new HO.b("shaderPack:loadDuplicateManifest");
      const IO = MO[0],
        uO = await IO.read(kO);
      if (null === uO) throw new HO.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(kO / 1024)
      });
      const aO = function(OO) {
          let DO;
          try {
            DO = JSON.parse(OO)
          } catch (aO) {
            throw new HO.b("shaderPack:loadManifestNotJson", {
              error: aO.message
            }, {
              cause: aO
            })
          }
          if ("object" !== typeof DO || null === DO || Array.isArray(DO)) throw new HO.b("shaderPack:loadManifestNotObject");
          const {
            apiVersion: MO,
            name: TO,
            author: IO,
            description: uO,
            keepCircleShadows: kO
          } = DO;
          if (void 0 === MO) throw new HO.b("shaderPack:loadNoApiVersion", {
            version: String(SO.e)
          });
          if (!(0, SO.k)(MO)) throw new HO.b("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(MO),
            version: String(SO.e)
          });
          if ("string" !== typeof TO || "" === TO.trim()) throw new HO.b("shaderPack:loadNoName");
          if (void 0 !== IO && null !== IO && "string" !== typeof IO) throw new HO.b("shaderPack:loadAuthorNotString");
          if (void 0 !== uO && null !== uO && "string" !== typeof uO) throw new HO.b("shaderPack:loadDescriptionNotString");
          if (void 0 !== kO && "boolean" !== typeof kO) throw new HO.b("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: MO,
            name: TO,
            author: "string" === typeof IO ? IO : null,
            description: "string" === typeof uO && "" !== uO.trim() ? uO : null,
            keepCircleShadows: !0 === kO
          }
        }(gO(uO, IO.path)),
        QO = DO.filter((OO => OO.path.toLowerCase().endsWith(".wgsl"))).sort(((OO, DO) => (0, TO.j)(OO.path, DO.path)));
      if (0 === QO.length) throw new HO.b("shaderPack:loadNoWgsl");
      if (QO.length > TO.b) throw new HO.b("shaderPack:loadTooManyWgsl", {
        count: String(TO.b)
      });
      const LO = QO.find(((OO, DO) => DO > 0 && OO.path === QO[DO - 1].path));
      if (LO) throw new HO.b("shaderPack:loadDuplicatePath", {
        path: LO.path
      });
      const zO = [];
      let EO = TO.c;
      for (const SO of QO) {
        const OO = await SO.read(EO);
        if (null === OO) throw new HO.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(TO.c / 1024)
        });
        EO -= OO.byteLength, zO.push({
          path: SO.path,
          source: gO(OO, SO.path)
        })
      }
      return {
        manifest: aO,
        files: zO
      }
    }

    function gO(OO, DO) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(OO)
      } catch (MO) {
        throw new HO.b("shaderPack:loadNotUtf8", {
          path: DO
        }, {
          cause: MO
        })
      }
    }
  },
  10096: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      forgetOwnShaderPack: () => ZO,
      forgetShaderPackActiveHint: () => fO,
      isOtherApiVersion: () => yO,
      isShaderPackActive: () => jO,
      loadOwnShaderPack: () => CO,
      pageShaderPackValidationVersion: () => iO,
      reconcileStoredShaderPackHint: () => WO,
      removeShaderPack: () => AO,
      removeShaderPackIf: () => RO,
      replaceShaderPack: () => KO,
      restoreOwnShaderPack: () => wO,
      saveShaderPack: () => XO,
      shaderPackNeedsCheck: () => YO,
      storedPackOutcome: () => eO,
      storedShaderPackFiles: () => EO,
      switchShaderPack: () => pO,
      toStoredShaderPack: () => zO
    });
    var TO = MO(5677),
      SO = MO(5672),
      HO = MO(27),
      IO = MO(5641),
      uO = MO(1039),
      kO = MO(5691),
      aO = MO(5689),
      QO = MO(5714);
    const LO = "shaderPackOwn";
    let gO = null;

    function zO(OO, DO, MO) {
      return {
        manifest: OO.manifest,
        files: (0, TO.v)(OO.files),
        validation: DO,
        ...MO && {
          listing: MO
        }
      }
    }

    function EO(OO) {
      return Object.keys(OO.files).map((DO => ({
        path: DO,
        source: OO.files[DO]
      })))
    }
    let PO = Promise.resolve();

    function xO(OO) {
      const DO = PO.then(OO);
      return PO = DO.catch((() => {})), DO
    }

    function XO(OO, DO) {
      return xO((async () => {
        const MO = await UO(OO, DO);
        return MO && void 0 === OO.preset && await HO.f.removeItem(LO), MO
      }))
    }

    function pO(OO, DO) {
      return xO((async () => {
        const MO = await (0, aO.f)(!0);
        return !(null !== MO && void 0 === MO.preset && !await HO.f.setItem(LO, MO)) && (null === OO ? (await sO(), !0) : UO(OO, DO))
      }))
    }

    function wO(OO) {
      return xO((async () => {
        var DO;
        const MO = null !== (DO = await HO.f.getItem(LO)) && void 0 !== DO ? DO : null;
        return null !== MO && await UO(MO, OO) ? (await HO.f.removeItem(LO), MO) : null
      }))
    }
    async function CO() {
      var OO;
      return null !== (OO = await HO.f.getItem(LO)) && void 0 !== OO ? OO : null
    }

    function ZO() {
      return xO((async () => {
        await HO.f.removeItem(LO)
      }))
    }

    function KO(OO, DO, MO) {
      return xO((async () => JSON.stringify(await (0, aO.f)()) === JSON.stringify(OO) && (null === DO ? (await sO(), !0) : UO(DO, MO))))
    }
    async function UO(OO, DO) {
      const MO = await HO.f.setItem(aO.c, OO);
      return MO && NO(OO, DO), MO
    }
    async function sO() {
      await HO.f.removeItem(aO.c), (0, uO.i)(null)
    }

    function AO() {
      return xO(sO)
    }

    function RO(OO) {
      return xO((async () => {
        const DO = await (0, aO.f)(!0);
        return !(null === DO || !OO(DO)) && (await sO(), !0)
      }))
    }

    function jO(OO, DO) {
      return "active" === eO(OO, DO).kind
    }

    function eO(OO, DO) {
      var MO;
      if (null === OO) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, IO.g)(OO)) return {
        kind: "active"
      };
      if (yO(OO)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (MO = OO.validation) || void 0 === MO ? void 0 : MO.ok) && (OO.validation.failedInGame || !OO.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === DO) return {
        kind: "none",
        reason: "noCompiler"
      };
      const TO = YO(OO, DO);
      return !TO && OO.validation.ok ? {
        kind: "active"
      } : void 0 !== OO.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: TO ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function yO(OO) {
      return !(0, SO.k)(OO.manifest.apiVersion)
    }

    function iO(OO) {
      return gO ??= OO.eW((0, QO.shaderPackTextures)()), gO
    }

    function YO(OO, DO) {
      var MO;
      return (null === (MO = OO.validation) || void 0 === MO ? void 0 : MO.headerVersion) !== iO(DO)
    }

    function WO(OO) {
      return xO((async () => {
        const DO = await (0, aO.f)(!0);
        (null !== OO || null !== DO && null !== (0, IO.j)(DO)) && NO(DO, OO)
      }))
    }

    function fO() {
      return xO((async () => {
        (0, uO.i)(null)
      }))
    }

    function NO(OO, DO) {
      null !== OO && jO(OO, DO) && !(0, kO.shaderPackPresetTestStopsForcing)(OO) ? (0, uO.i)(null !== (0, IO.j)(OO) ? "builtIn" : "active") : (0, uO.i)(null)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);