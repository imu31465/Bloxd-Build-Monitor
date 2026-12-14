export const id = 175;
export const ids = [175, 183];
export const modules = {
  9465: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      SHADER_PACK_PRESETS: () => VY,
      isShaderPackPreset: () => yY,
      loadShaderPackPreset: () => ZY,
      shippedPresetOf: () => pY,
      toStoredPreset: () => fY,
      turnOffFailedPreset: () => oY,
      withCurrentPreset: () => CY
    });
    var lY = bY(9426),
      HY = bY(9471),
      vY = bY(5536),
      qY = bY(1273),
      BY = bY(5481);
    const VY = ["low", "high", "ultra"];

    function yY(YY) {
      return VY.includes(YY)
    }

    function pY(YY) {
      return yY(YY.preset) ? YY.preset : void 0
    }
    async function ZY(YY) {
      const {
        PRESET_SOURCES: QY
      } = await bY.e(261).then((() => bY(37913)));
      return (0, lY.h)(QY[YY])
    }

    function fY(YY, QY, bY) {
      return {
        ...(0, HY.toStoredShaderPack)(YY, QY),
        preset: bY
      }
    }
    async function CY(YY, QY) {
      if (!yY(YY.preset)) return YY;
      const bY = await FY(YY.preset);
      return null === bY || xY(YY, bY) && !(0, BY.k)(YY.validation) ? YY : await (0, HY.replaceShaderPack)(YY, bY, QY) ? bY : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), YY)
    }
    async function oY(YY) {
      var QY, bY;
      if (!yY(YY.preset)) return;
      const lY = null !== (0, BY.h)(YY),
        VY = lY ? await FY(YY.preset) : null,
        pY = await (0, vY.g)(!0);
      if ((null === pY || void 0 === pY ? void 0 : pY.preset) !== YY.preset) return;
      if (!lY && (!0 !== (null === (QY = pY.validation) || void 0 === QY ? void 0 : QY.ok) || !xY(pY, YY))) return;
      const ZY = null !== VY && void 0 !== VY ? VY : pY,
        fY = {
          clientBuild: (0, qY.c)()
        };
      await (0, HY.replaceShaderPack)(pY, {
        ...ZY,
        validation: {
          ...null !== (bY = pY.validation) && void 0 !== bY ? bY : BY.c,
          ok: !1,
          failedInGame: fY
        }
      }, null)
    }
    async function FY(YY) {
      try {
        return fY(await ZY(YY), null, YY)
      } catch (QY) {
        return console.error(`Failed to load shader pack preset ${YY}`, QY), null
      }
    }

    function xY(YY, QY) {
      const bY = Object.keys(YY.files);
      return JSON.stringify(YY.manifest) === JSON.stringify(QY.manifest) && bY.length === Object.keys(QY.files).length && bY.every((bY => Object.hasOwn(QY.files, bY) && YY.files[bY] === QY.files[bY]))
    }
  },
  9426: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => yY,
      h: () => pY
    });
    var lY = bY(5525),
      HY = bY(5517),
      vY = bY(5811);
    const qY = 33554432,
      BY = 1024,
      VY = 65536;
    async function yY(YY) {
      const QY = (0, vY.p)(YY);
      if (QY) {
        if (QY.size > qY) throw new vY.e("shaderPack:loadZipTooBig", {
          megabytes: String(qY / 1048576)
        });
        return async function(YY) {
          return ZY((0, vY.i)(YY, BY).map((QY => ({
            path: QY.path,
            read: bY => (0, vY.l)(YY, QY, bY)
          }))))
        }(new Uint8Array(await QY.arrayBuffer()))
      }
      return ZY(YY.map((YY => ({
        path: (0, vY.j)(YY),
        read: QY => async function(YY, QY) {
          return YY.size > QY ? null : new Uint8Array(await YY.arrayBuffer())
        }(YY, QY)
      }))))
    }
    async function pY(YY) {
      return ZY(Object.keys(YY).map((QY => {
        const bY = (new TextEncoder).encode(YY[QY]);
        return {
          path: QY,
          read: async YY => bY.byteLength > YY ? null : bY
        }
      })))
    }
    async function ZY(YY) {
      const QY = function(YY) {
          const QY = YY.length > 0 ? YY[0].path.indexOf("/") : -1;
          if (-1 === QY) return YY;
          const bY = YY[0].path.slice(0, QY + 1);
          if (!YY.every((YY => YY.path.startsWith(bY)))) return YY;
          return YY.map((YY => ({
            ...YY,
            path: YY.path.slice(bY.length)
          })))
        }(YY.filter((YY => !(0, vY.h)(YY.path)))),
        bY = QY.filter((YY => "pack.json" === YY.path.toLowerCase()));
      if (0 === bY.length) throw new vY.e("shaderPack:loadNoManifest");
      if (bY.length > 1) throw new vY.e("shaderPack:loadDuplicateManifest");
      const qY = bY[0],
        BY = await qY.read(VY);
      if (null === BY) throw new vY.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(VY / 1024)
      });
      const yY = function(YY) {
          let QY;
          try {
            QY = JSON.parse(YY)
          } catch (yY) {
            throw new vY.e("shaderPack:loadManifestNotJson", {
              error: yY.message
            }, {
              cause: yY
            })
          }
          if ("object" !== typeof QY || null === QY || Array.isArray(QY)) throw new vY.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: bY,
            name: lY,
            author: qY,
            description: BY,
            keepCircleShadows: VY
          } = QY;
          if (void 0 === bY) throw new vY.e("shaderPack:loadNoApiVersion", {
            version: String(HY.e)
          });
          if (!(0, HY.h)(bY)) throw new vY.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(bY),
            version: String(HY.e)
          });
          if ("string" !== typeof lY || "" === lY.trim()) throw new vY.e("shaderPack:loadNoName");
          if (void 0 !== qY && null !== qY && "string" !== typeof qY) throw new vY.e("shaderPack:loadAuthorNotString");
          if (void 0 !== BY && null !== BY && "string" !== typeof BY) throw new vY.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== VY && "boolean" !== typeof VY) throw new vY.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: bY,
            name: lY,
            author: "string" === typeof qY ? qY : null,
            description: "string" === typeof BY && "" !== BY.trim() ? BY : null,
            keepCircleShadows: !0 === VY
          }
        }(fY(BY, qY.path)),
        pY = QY.filter((YY => YY.path.toLowerCase().endsWith(".wgsl"))).sort(((YY, QY) => (0, lY.k)(YY.path, QY.path)));
      if (0 === pY.length) throw new vY.e("shaderPack:loadNoWgsl");
      if (pY.length > lY.c) throw new vY.e("shaderPack:loadTooManyWgsl", {
        count: String(lY.c)
      });
      const ZY = pY.find(((YY, QY) => QY > 0 && YY.path === pY[QY - 1].path));
      if (ZY) throw new vY.e("shaderPack:loadDuplicatePath", {
        path: ZY.path
      });
      const CY = [];
      let oY = lY.g;
      for (const HY of pY) {
        const YY = await HY.read(oY);
        if (null === YY) throw new vY.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(lY.g / 1024)
        });
        oY -= YY.byteLength, CY.push({
          path: HY.path,
          source: fY(YY, HY.path)
        })
      }
      return {
        manifest: yY,
        files: CY
      }
    }

    function fY(YY, QY) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(YY)
      } catch (bY) {
        throw new vY.e("shaderPack:loadNotUtf8", {
          path: QY
        }, {
          cause: bY
        })
      }
    }
  },
  9471: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      forgetOwnShaderPack: () => AY,
      forgetShaderPackActiveHint: () => uY,
      isOtherApiVersion: () => dY,
      isShaderPackActive: () => hY,
      loadOwnShaderPack: () => GY,
      pageShaderPackValidationVersion: () => gY,
      reconcileStoredShaderPackHint: () => iY,
      removeShaderPack: () => jY,
      removeShaderPackIf: () => cY,
      replaceShaderPack: () => mY,
      restoreOwnShaderPack: () => DY,
      saveShaderPack: () => KY,
      saveShaderPackIfNone: () => LY,
      shaderPackNeedsCheck: () => zY,
      storedPackOutcome: () => wY,
      storedShaderPackFiles: () => oY,
      switchShaderPack: () => eY,
      toStoredShaderPack: () => CY
    });
    var lY = bY(5525),
      HY = bY(5517),
      vY = bY(29),
      qY = bY(5481),
      BY = bY(1124),
      VY = bY(5542),
      yY = bY(5536),
      pY = bY(5552);
    const ZY = "shaderPackOwn";
    let fY = null;

    function CY(YY, QY, bY) {
      return {
        manifest: YY.manifest,
        files: (0, lY.v)(YY.files),
        validation: QY,
        ...bY && {
          listing: bY
        }
      }
    }

    function oY(YY) {
      return Object.keys(YY.files).map((QY => ({
        path: QY,
        source: YY.files[QY]
      })))
    }
    let FY = Promise.resolve();

    function xY(YY) {
      const QY = FY.then(YY);
      return FY = QY.catch((() => {})), QY
    }

    function KY(YY, QY) {
      return xY((async () => {
        const bY = await PY(YY, QY);
        return bY && void 0 === YY.preset && await vY.h.removeItem(ZY), bY
      }))
    }

    function eY(YY, QY) {
      return xY((async () => {
        const bY = await (0, yY.g)(!0);
        return !(null !== bY && void 0 === bY.preset && !await vY.h.setItem(ZY, bY)) && (null === YY ? (await rY(), !0) : PY(YY, QY))
      }))
    }

    function DY(YY) {
      return xY((async () => {
        var QY;
        const bY = null !== (QY = await vY.h.getItem(ZY)) && void 0 !== QY ? QY : null;
        return null !== bY && await PY(bY, YY) ? (await vY.h.removeItem(ZY), bY) : null
      }))
    }
    async function GY() {
      var YY;
      return null !== (YY = await vY.h.getItem(ZY)) && void 0 !== YY ? YY : null
    }

    function AY() {
      return xY((async () => {
        await vY.h.removeItem(ZY)
      }))
    }

    function LY(YY, QY) {
      return xY((async () => null === await (0, yY.g)(!0) && PY(YY, QY)))
    }

    function mY(YY, QY, bY) {
      return xY((async () => JSON.stringify(await (0, yY.g)()) === JSON.stringify(YY) && (null === QY ? (await rY(), !0) : PY(QY, bY))))
    }
    async function PY(YY, QY) {
      const bY = await vY.h.setItem(yY.c, YY);
      return bY && OY(YY, QY), bY
    }
    async function rY() {
      await vY.h.removeItem(yY.c), (0, BY.k)(null)
    }

    function jY() {
      return xY(rY)
    }

    function cY(YY) {
      return xY((async () => {
        const QY = await (0, yY.g)(!0);
        return !(null === QY || !YY(QY)) && (await rY(), !0)
      }))
    }

    function hY(YY, QY) {
      return "active" === wY(YY, QY).kind
    }

    function wY(YY, QY) {
      var bY;
      if (null === YY) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, qY.f)(YY)) return {
        kind: "active"
      };
      if (dY(YY)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (bY = YY.validation) || void 0 === bY ? void 0 : bY.ok) && (YY.validation.failedInGame || !YY.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === QY) return {
        kind: "none",
        reason: "noCompiler"
      };
      const lY = zY(YY, QY);
      return !lY && YY.validation.ok ? {
        kind: "active"
      } : void 0 !== YY.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: lY ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function dY(YY) {
      return !(0, HY.h)(YY.manifest.apiVersion)
    }

    function gY(YY) {
      return fY ??= YY.BX((0, pY.shaderPackTextures)()), fY
    }

    function zY(YY, QY) {
      var bY;
      return (null === (bY = YY.validation) || void 0 === bY ? void 0 : bY.headerVersion) !== gY(QY)
    }

    function iY(YY) {
      return xY((async () => {
        const QY = await (0, yY.g)(!0);
        (null !== YY || null !== QY && null !== (0, qY.h)(QY)) && OY(QY, YY)
      }))
    }

    function uY() {
      return xY((async () => {
        (0, BY.k)(null)
      }))
    }

    function OY(YY, QY) {
      null !== YY && hY(YY, QY) && !(0, VY.shaderPackPresetTestStopsForcing)(YY) ? (0, BY.k)(null !== (0, qY.h)(YY) ? "builtIn" : "active") : (0, BY.k)(null)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);