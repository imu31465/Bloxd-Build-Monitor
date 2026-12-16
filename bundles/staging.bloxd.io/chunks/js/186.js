export const id = 186;
export const ids = [186, 194];
export const modules = {
  9891: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      SHADER_PACK_PRESETS: () => wI,
      isShaderPackPreset: () => MI,
      loadShaderPackPreset: () => xI,
      shippedPresetOf: () => uI,
      toStoredPreset: () => kI,
      turnOffFailedPreset: () => PI,
      withCurrentPreset: () => eI
    });
    var pI = iI(9857),
      rI = iI(9895),
      mI = iI(5850),
      EI = iI(1270),
      gI = iI(5809);
    const wI = ["low", "high", "ultra"];

    function MI(II) {
      return wI.includes(II)
    }

    function uI(II) {
      return MI(II.preset) ? II.preset : void 0
    }
    async function xI(II) {
      const {
        PRESET_SOURCES: JI
      } = await iI.e(280).then((() => iI(38486)));
      return (0, pI.e)(JI[II])
    }

    function kI(II, JI, iI) {
      return {
        ...(0, rI.toStoredShaderPack)(II, JI),
        preset: iI
      }
    }
    async function eI(II, JI) {
      if (!MI(II.preset)) return II;
      const iI = await DI(II.preset);
      return null === iI || LI(II, iI) && !(0, gI.j)(II.validation) ? II : await (0, rI.replaceShaderPack)(II, iI, JI) ? iI : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), II)
    }
    async function PI(II) {
      var JI, iI;
      if (!MI(II.preset)) return;
      const pI = null !== (0, gI.f)(II),
        wI = pI ? await DI(II.preset) : null,
        uI = await (0, mI.i)(!0);
      if ((null === uI || void 0 === uI ? void 0 : uI.preset) !== II.preset) return;
      if (!pI && (!0 !== (null === (JI = uI.validation) || void 0 === JI ? void 0 : JI.ok) || !LI(uI, II))) return;
      const xI = null !== wI && void 0 !== wI ? wI : uI,
        kI = {
          clientBuild: (0, EI.f)()
        };
      await (0, rI.replaceShaderPack)(uI, {
        ...xI,
        validation: {
          ...null !== (iI = uI.validation) && void 0 !== iI ? iI : gI.d,
          ok: !1,
          failedInGame: kI
        }
      }, null)
    }
    async function DI(II) {
      try {
        return kI(await xI(II), null, II)
      } catch (JI) {
        return console.error(`Failed to load shader pack preset ${II}`, JI), null
      }
    }

    function LI(II, JI) {
      const iI = Object.keys(II.files);
      return JSON.stringify(II.manifest) === JSON.stringify(JI.manifest) && iI.length === Object.keys(JI.files).length && iI.every((iI => Object.hasOwn(JI.files, iI) && II.files[iI] === JI.files[iI]))
    }
  },
  9857: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MI,
      e: () => uI
    });
    var pI = iI(5841),
      rI = iI(5837),
      mI = iI(6187);
    const EI = 33554432,
      gI = 1024,
      wI = 65536;
    async function MI(II) {
      const JI = (0, mI.n)(II);
      if (JI) {
        if (JI.size > EI) throw new mI.e("shaderPack:loadZipTooBig", {
          megabytes: String(EI / 1048576)
        });
        return async function(II) {
          return xI((0, mI.g)(II, gI).map((JI => ({
            path: JI.path,
            read: iI => (0, mI.l)(II, JI, iI)
          }))))
        }(new Uint8Array(await JI.arrayBuffer()))
      }
      return xI(II.map((II => ({
        path: (0, mI.k)(II),
        read: JI => async function(II, JI) {
          return II.size > JI ? null : new Uint8Array(await II.arrayBuffer())
        }(II, JI)
      }))))
    }
    async function uI(II) {
      return xI(Object.keys(II).map((JI => {
        const iI = (new TextEncoder).encode(II[JI]);
        return {
          path: JI,
          read: async II => iI.byteLength > II ? null : iI
        }
      })))
    }
    async function xI(II) {
      const JI = function(II) {
          const JI = II.length > 0 ? II[0].path.indexOf("/") : -1;
          if (-1 === JI) return II;
          const iI = II[0].path.slice(0, JI + 1);
          if (!II.every((II => II.path.startsWith(iI)))) return II;
          return II.map((II => ({
            ...II,
            path: II.path.slice(iI.length)
          })))
        }(II.filter((II => !(0, mI.f)(II.path)))),
        iI = JI.filter((II => "pack.json" === II.path.toLowerCase()));
      if (0 === iI.length) throw new mI.e("shaderPack:loadNoManifest");
      if (iI.length > 1) throw new mI.e("shaderPack:loadDuplicateManifest");
      const EI = iI[0],
        gI = await EI.read(wI);
      if (null === gI) throw new mI.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(wI / 1024)
      });
      const MI = function(II) {
          let JI;
          try {
            JI = JSON.parse(II)
          } catch (MI) {
            throw new mI.e("shaderPack:loadManifestNotJson", {
              error: MI.message
            }, {
              cause: MI
            })
          }
          if ("object" !== typeof JI || null === JI || Array.isArray(JI)) throw new mI.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: iI,
            name: pI,
            author: EI,
            description: gI,
            keepCircleShadows: wI
          } = JI;
          if (void 0 === iI) throw new mI.e("shaderPack:loadNoApiVersion", {
            version: String(rI.c)
          });
          if (!(0, rI.h)(iI)) throw new mI.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(iI),
            version: String(rI.c)
          });
          if ("string" !== typeof pI || "" === pI.trim()) throw new mI.e("shaderPack:loadNoName");
          if (void 0 !== EI && null !== EI && "string" !== typeof EI) throw new mI.e("shaderPack:loadAuthorNotString");
          if (void 0 !== gI && null !== gI && "string" !== typeof gI) throw new mI.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== wI && "boolean" !== typeof wI) throw new mI.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: iI,
            name: pI,
            author: "string" === typeof EI ? EI : null,
            description: "string" === typeof gI && "" !== gI.trim() ? gI : null,
            keepCircleShadows: !0 === wI
          }
        }(kI(gI, EI.path)),
        uI = JI.filter((II => II.path.toLowerCase().endsWith(".wgsl"))).sort(((II, JI) => (0, pI.k)(II.path, JI.path)));
      if (0 === uI.length) throw new mI.e("shaderPack:loadNoWgsl");
      if (uI.length > pI.b) throw new mI.e("shaderPack:loadTooManyWgsl", {
        count: String(pI.b)
      });
      const xI = uI.find(((II, JI) => JI > 0 && II.path === uI[JI - 1].path));
      if (xI) throw new mI.e("shaderPack:loadDuplicatePath", {
        path: xI.path
      });
      const eI = [];
      let PI = pI.f;
      for (const rI of uI) {
        const II = await rI.read(PI);
        if (null === II) throw new mI.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(pI.f / 1024)
        });
        PI -= II.byteLength, eI.push({
          path: rI.path,
          source: kI(II, rI.path)
        })
      }
      return {
        manifest: MI,
        files: eI
      }
    }

    function kI(II, JI) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(II)
      } catch (iI) {
        throw new mI.e("shaderPack:loadNotUtf8", {
          path: JI
        }, {
          cause: iI
        })
      }
    }
  },
  9895: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      forgetOwnShaderPack: () => ZI,
      forgetShaderPackActiveHint: () => jI,
      isOtherApiVersion: () => VI,
      isShaderPackActive: () => NI,
      loadOwnShaderPack: () => hI,
      pageShaderPackValidationVersion: () => bI,
      reconcileStoredShaderPackHint: () => GI,
      removeShaderPack: () => CI,
      removeShaderPackIf: () => FI,
      replaceShaderPack: () => yI,
      restoreOwnShaderPack: () => qI,
      saveShaderPack: () => XI,
      saveShaderPackIfNone: () => KI,
      shaderPackNeedsCheck: () => WI,
      storedPackOutcome: () => AI,
      storedShaderPackFiles: () => PI,
      switchShaderPack: () => HI,
      toStoredShaderPack: () => eI
    });
    var pI = iI(5841),
      rI = iI(5837),
      mI = iI(32),
      EI = iI(5809),
      gI = iI(1118),
      wI = iI(5853),
      MI = iI(5850),
      uI = iI(5858);
    const xI = "shaderPackOwn";
    let kI = null;

    function eI(II, JI, iI) {
      return {
        manifest: II.manifest,
        files: (0, pI.t)(II.files),
        validation: JI,
        ...iI && {
          listing: iI
        }
      }
    }

    function PI(II) {
      return Object.keys(II.files).map((JI => ({
        path: JI,
        source: II.files[JI]
      })))
    }
    let DI = Promise.resolve();

    function LI(II) {
      const JI = DI.then(II);
      return DI = JI.catch((() => {})), JI
    }

    function XI(II, JI) {
      return LI((async () => {
        const iI = await cI(II, JI);
        return iI && void 0 === II.preset && await mI.d.removeItem(xI), iI
      }))
    }

    function HI(II, JI) {
      return LI((async () => {
        const iI = await (0, MI.i)(!0);
        return !(null !== iI && void 0 === iI.preset && !await mI.d.setItem(xI, iI)) && (null === II ? (await nI(), !0) : cI(II, JI))
      }))
    }

    function qI(II) {
      return LI((async () => {
        var JI;
        const iI = null !== (JI = await mI.d.getItem(xI)) && void 0 !== JI ? JI : null;
        return null !== iI && await cI(iI, II) ? (await mI.d.removeItem(xI), iI) : null
      }))
    }
    async function hI() {
      var II;
      return null !== (II = await mI.d.getItem(xI)) && void 0 !== II ? II : null
    }

    function ZI() {
      return LI((async () => {
        await mI.d.removeItem(xI)
      }))
    }

    function KI(II, JI) {
      return LI((async () => null === await (0, MI.i)(!0) && cI(II, JI)))
    }

    function yI(II, JI, iI) {
      return LI((async () => JSON.stringify(await (0, MI.i)()) === JSON.stringify(II) && (null === JI ? (await nI(), !0) : cI(JI, iI))))
    }
    async function cI(II, JI) {
      const iI = await mI.d.setItem(MI.e, II);
      return iI && oI(II, JI), iI
    }
    async function nI() {
      await mI.d.removeItem(MI.e), (0, gI.f)(null)
    }

    function CI() {
      return LI(nI)
    }

    function FI(II) {
      return LI((async () => {
        const JI = await (0, MI.i)(!0);
        return !(null === JI || !II(JI)) && (await nI(), !0)
      }))
    }

    function NI(II, JI) {
      return "active" === AI(II, JI).kind
    }

    function AI(II, JI) {
      var iI;
      if (null === II) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, EI.e)(II)) return {
        kind: "active"
      };
      if (VI(II)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (iI = II.validation) || void 0 === iI ? void 0 : iI.ok) && (II.validation.failedInGame || !II.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === JI) return {
        kind: "none",
        reason: "noCompiler"
      };
      const pI = WI(II, JI);
      return !pI && II.validation.ok ? {
        kind: "active"
      } : void 0 !== II.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: pI ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function VI(II) {
      return !(0, rI.h)(II.manifest.apiVersion)
    }

    function bI(II) {
      return kI ??= II.uG((0, uI.shaderPackTextures)()), kI
    }

    function WI(II, JI) {
      var iI;
      return (null === (iI = II.validation) || void 0 === iI ? void 0 : iI.headerVersion) !== bI(JI)
    }

    function GI(II) {
      return LI((async () => {
        const JI = await (0, MI.i)(!0);
        (null !== II || null !== JI && null !== (0, EI.f)(JI)) && oI(JI, II)
      }))
    }

    function jI() {
      return LI((async () => {
        (0, gI.f)(null)
      }))
    }

    function oI(II, JI) {
      null !== II && NI(II, JI) && !(0, wI.shaderPackPresetTestStopsForcing)(II) ? (0, gI.f)(null !== (0, EI.f)(II) ? "builtIn" : "active") : (0, gI.f)(null)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);