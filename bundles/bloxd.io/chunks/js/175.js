export const id = 175;
export const ids = [175, 183];
export const modules = {
  9195: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      SHADER_PACK_PRESETS: () => BO,
      isShaderPackPreset: () => HO,
      loadShaderPackPreset: () => hO,
      shippedPresetOf: () => QO,
      toStoredPreset: () => VO,
      turnOffFailedPreset: () => gO,
      withCurrentPreset: () => tO
    });
    var kO = EO(9156),
      LO = EO(9204),
      zO = EO(5411),
      nO = EO(1144),
      dO = EO(5354);
    const BO = ["low", "high", "ultra"];

    function HO(OO) {
      return BO.includes(OO)
    }

    function QO(OO) {
      return HO(OO.preset) ? OO.preset : void 0
    }
    async function hO(OO) {
      const {
        PRESET_SOURCES: yO
      } = await EO.e(261).then((() => EO(37590)));
      return (0, kO.e)(yO[OO])
    }

    function VO(OO, yO, EO) {
      return {
        ...(0, LO.toStoredShaderPack)(OO, yO),
        preset: EO
      }
    }
    async function tO(OO, yO) {
      if (!HO(OO.preset)) return OO;
      const EO = await wO(OO.preset);
      return null === EO || bO(OO, EO) && !(0, dO.l)(OO.validation) ? OO : await (0, LO.replaceShaderPack)(OO, EO, yO) ? EO : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), OO)
    }
    async function gO(OO) {
      var yO, EO;
      if (!HO(OO.preset)) return;
      const kO = null !== (0, dO.e)(OO),
        BO = kO ? await wO(OO.preset) : null,
        QO = await (0, zO.h)(!0);
      if ((null === QO || void 0 === QO ? void 0 : QO.preset) !== OO.preset) return;
      if (!kO && (!0 !== (null === (yO = QO.validation) || void 0 === yO ? void 0 : yO.ok) || !bO(QO, OO))) return;
      const hO = null !== BO && void 0 !== BO ? BO : QO,
        VO = {
          clientBuild: (0, nO.i)()
        };
      await (0, LO.replaceShaderPack)(QO, {
        ...hO,
        validation: {
          ...null !== (EO = QO.validation) && void 0 !== EO ? EO : dO.b,
          ok: !1,
          failedInGame: VO
        }
      }, null)
    }
    async function wO(OO) {
      try {
        return VO(await hO(OO), null, OO)
      } catch (yO) {
        return console.error(`Failed to load shader pack preset ${OO}`, yO), null
      }
    }

    function bO(OO, yO) {
      const EO = Object.keys(OO.files);
      return JSON.stringify(OO.manifest) === JSON.stringify(yO.manifest) && EO.length === Object.keys(yO.files).length && EO.every((EO => Object.hasOwn(yO.files, EO) && OO.files[EO] === yO.files[EO]))
    }
  },
  9156: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => HO,
      e: () => QO
    });
    var kO = EO(5400),
      LO = EO(5394),
      zO = EO(5700);
    const nO = 33554432,
      dO = 1024,
      BO = 65536;
    async function HO(OO) {
      const yO = (0, zO.o)(OO);
      if (yO) {
        if (yO.size > nO) throw new zO.d("shaderPack:loadZipTooBig", {
          megabytes: String(nO / 1048576)
        });
        return async function(OO) {
          return hO((0, zO.g)(OO, dO).map((yO => ({
            path: yO.path,
            read: EO => (0, zO.l)(OO, yO, EO)
          }))))
        }(new Uint8Array(await yO.arrayBuffer()))
      }
      return hO(OO.map((OO => ({
        path: (0, zO.j)(OO),
        read: yO => async function(OO, yO) {
          return OO.size > yO ? null : new Uint8Array(await OO.arrayBuffer())
        }(OO, yO)
      }))))
    }
    async function QO(OO) {
      return hO(Object.keys(OO).map((yO => {
        const EO = (new TextEncoder).encode(OO[yO]);
        return {
          path: yO,
          read: async OO => EO.byteLength > OO ? null : EO
        }
      })))
    }
    async function hO(OO) {
      const yO = function(OO) {
          const yO = OO.length > 0 ? OO[0].path.indexOf("/") : -1;
          if (-1 === yO) return OO;
          const EO = OO[0].path.slice(0, yO + 1);
          if (!OO.every((OO => OO.path.startsWith(EO)))) return OO;
          return OO.map((OO => ({
            ...OO,
            path: OO.path.slice(EO.length)
          })))
        }(OO.filter((OO => !(0, zO.e)(OO.path)))),
        EO = yO.filter((OO => "pack.json" === OO.path.toLowerCase()));
      if (0 === EO.length) throw new zO.d("shaderPack:loadNoManifest");
      if (EO.length > 1) throw new zO.d("shaderPack:loadDuplicateManifest");
      const nO = EO[0],
        dO = await nO.read(BO);
      if (null === dO) throw new zO.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(BO / 1024)
      });
      const HO = function(OO) {
          let yO;
          try {
            yO = JSON.parse(OO)
          } catch (HO) {
            throw new zO.d("shaderPack:loadManifestNotJson", {
              error: HO.message
            }, {
              cause: HO
            })
          }
          if ("object" !== typeof yO || null === yO || Array.isArray(yO)) throw new zO.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: EO,
            name: kO,
            author: nO,
            description: dO,
            keepCircleShadows: BO
          } = yO;
          if (void 0 === EO) throw new zO.d("shaderPack:loadNoApiVersion", {
            version: String(LO.e)
          });
          if (!(0, LO.i)(EO)) throw new zO.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(EO),
            version: String(LO.e)
          });
          if ("string" !== typeof kO || "" === kO.trim()) throw new zO.d("shaderPack:loadNoName");
          if (void 0 !== nO && null !== nO && "string" !== typeof nO) throw new zO.d("shaderPack:loadAuthorNotString");
          if (void 0 !== dO && null !== dO && "string" !== typeof dO) throw new zO.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== BO && "boolean" !== typeof BO) throw new zO.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: EO,
            name: kO,
            author: "string" === typeof nO ? nO : null,
            description: "string" === typeof dO && "" !== dO.trim() ? dO : null,
            keepCircleShadows: !0 === BO
          }
        }(VO(dO, nO.path)),
        QO = yO.filter((OO => OO.path.toLowerCase().endsWith(".wgsl"))).sort(((OO, yO) => (0, kO.j)(OO.path, yO.path)));
      if (0 === QO.length) throw new zO.d("shaderPack:loadNoWgsl");
      if (QO.length > kO.b) throw new zO.d("shaderPack:loadTooManyWgsl", {
        count: String(kO.b)
      });
      const hO = QO.find(((OO, yO) => yO > 0 && OO.path === QO[yO - 1].path));
      if (hO) throw new zO.d("shaderPack:loadDuplicatePath", {
        path: hO.path
      });
      const tO = [];
      let gO = kO.d;
      for (const LO of QO) {
        const OO = await LO.read(gO);
        if (null === OO) throw new zO.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(kO.d / 1024)
        });
        gO -= OO.byteLength, tO.push({
          path: LO.path,
          source: VO(OO, LO.path)
        })
      }
      return {
        manifest: HO,
        files: tO
      }
    }

    function VO(OO, yO) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(OO)
      } catch (EO) {
        throw new zO.d("shaderPack:loadNotUtf8", {
          path: yO
        }, {
          cause: EO
        })
      }
    }
  },
  9204: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      forgetOwnShaderPack: () => cO,
      forgetShaderPackActiveHint: () => lO,
      isOtherApiVersion: () => jO,
      isShaderPackActive: () => pO,
      loadOwnShaderPack: () => KO,
      pageShaderPackValidationVersion: () => sO,
      reconcileStoredShaderPackHint: () => iO,
      removeShaderPack: () => vO,
      removeShaderPackIf: () => JO,
      replaceShaderPack: () => fO,
      restoreOwnShaderPack: () => RO,
      saveShaderPack: () => DO,
      saveShaderPackIfNone: () => FO,
      shaderPackNeedsCheck: () => oO,
      storedPackOutcome: () => mO,
      storedShaderPackFiles: () => gO,
      switchShaderPack: () => UO,
      toStoredShaderPack: () => tO
    });
    var kO = EO(5400),
      LO = EO(5394),
      zO = EO(32),
      nO = EO(5354),
      dO = EO(1001),
      BO = EO(5416),
      HO = EO(5411),
      QO = EO(5425);
    const hO = "shaderPackOwn";
    let VO = null;

    function tO(OO, yO, EO) {
      return {
        manifest: OO.manifest,
        files: (0, kO.q)(OO.files),
        validation: yO,
        ...EO && {
          listing: EO
        }
      }
    }

    function gO(OO) {
      return Object.keys(OO.files).map((yO => ({
        path: yO,
        source: OO.files[yO]
      })))
    }
    let wO = Promise.resolve();

    function bO(OO) {
      const yO = wO.then(OO);
      return wO = yO.catch((() => {})), yO
    }

    function DO(OO, yO) {
      return bO((async () => {
        const EO = await GO(OO, yO);
        return EO && void 0 === OO.preset && await zO.g.removeItem(hO), EO
      }))
    }

    function UO(OO, yO) {
      return bO((async () => {
        const EO = await (0, HO.h)(!0);
        return !(null !== EO && void 0 === EO.preset && !await zO.g.setItem(hO, EO)) && (null === OO ? (await ZO(), !0) : GO(OO, yO))
      }))
    }

    function RO(OO) {
      return bO((async () => {
        var yO;
        const EO = null !== (yO = await zO.g.getItem(hO)) && void 0 !== yO ? yO : null;
        return null !== EO && await GO(EO, OO) ? (await zO.g.removeItem(hO), EO) : null
      }))
    }
    async function KO() {
      var OO;
      return null !== (OO = await zO.g.getItem(hO)) && void 0 !== OO ? OO : null
    }

    function cO() {
      return bO((async () => {
        await zO.g.removeItem(hO)
      }))
    }

    function FO(OO, yO) {
      return bO((async () => null === await (0, HO.h)(!0) && GO(OO, yO)))
    }

    function fO(OO, yO, EO) {
      return bO((async () => JSON.stringify(await (0, HO.h)()) === JSON.stringify(OO) && (null === yO ? (await ZO(), !0) : GO(yO, EO))))
    }
    async function GO(OO, yO) {
      const EO = await zO.g.setItem(HO.d, OO);
      return EO && TO(OO, yO), EO
    }
    async function ZO() {
      await zO.g.removeItem(HO.d), (0, dO.g)(null)
    }

    function vO() {
      return bO(ZO)
    }

    function JO(OO) {
      return bO((async () => {
        const yO = await (0, HO.h)(!0);
        return !(null === yO || !OO(yO)) && (await ZO(), !0)
      }))
    }

    function pO(OO, yO) {
      return "active" === mO(OO, yO).kind
    }

    function mO(OO, yO) {
      var EO;
      if (null === OO) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, nO.c)(OO)) return {
        kind: "active"
      };
      if (jO(OO)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (EO = OO.validation) || void 0 === EO ? void 0 : EO.ok) && (OO.validation.failedInGame || !OO.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === yO) return {
        kind: "none",
        reason: "noCompiler"
      };
      const kO = oO(OO, yO);
      return !kO && OO.validation.ok ? {
        kind: "active"
      } : void 0 !== OO.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: kO ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function jO(OO) {
      return !(0, LO.i)(OO.manifest.apiVersion)
    }

    function sO(OO) {
      return VO ??= OO.zN((0, QO.shaderPackTextures)()), VO
    }

    function oO(OO, yO) {
      var EO;
      return (null === (EO = OO.validation) || void 0 === EO ? void 0 : EO.headerVersion) !== sO(yO)
    }

    function iO(OO) {
      return bO((async () => {
        const yO = await (0, HO.h)(!0);
        (null !== OO || null !== yO && null !== (0, nO.e)(yO)) && TO(yO, OO)
      }))
    }

    function lO() {
      return bO((async () => {
        (0, dO.g)(null)
      }))
    }

    function TO(OO, yO) {
      null !== OO && pO(OO, yO) && !(0, BO.shaderPackPresetTestStopsForcing)(OO) ? (0, dO.g)(null !== (0, nO.e)(OO) ? "builtIn" : "active") : (0, dO.g)(null)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);