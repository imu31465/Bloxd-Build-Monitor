export const id = 186;
export const ids = [186, 194];
export const modules = {
  9659: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      SHADER_PACK_PRESETS: () => ow,
      isShaderPackPreset: () => Lw,
      loadShaderPackPreset: () => tw,
      shippedPresetOf: () => Kw,
      toStoredPreset: () => ew,
      turnOffFailedPreset: () => hw,
      withCurrentPreset: () => Qw
    });
    var Fw = Uw(9632),
      Dw = Uw(9664),
      uw = Uw(5749),
      jw = Uw(1248),
      pw = Uw(5696);
    const ow = ["low", "high", "ultra"];

    function Lw(ww) {
      return ow.includes(ww)
    }

    function Kw(ww) {
      return Lw(ww.preset) ? ww.preset : void 0
    }
    async function tw(ww) {
      const {
        PRESET_SOURCES: Pw
      } = await Uw.e(280).then((() => Uw(38158)));
      return (0, Fw.f)(Pw[ww])
    }

    function ew(ww, Pw, Uw) {
      return {
        ...(0, Dw.toStoredShaderPack)(ww, Pw),
        preset: Uw
      }
    }
    async function Qw(ww, Pw) {
      if (!Lw(ww.preset)) return ww;
      const Uw = await Ew(ww.preset);
      return null === Uw || Zw(ww, Uw) && !(0, pw.j)(ww.validation) ? ww : await (0, Dw.replaceShaderPack)(ww, Uw, Pw) ? Uw : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ww)
    }
    async function hw(ww) {
      var Pw, Uw;
      if (!Lw(ww.preset)) return;
      const Fw = null !== (0, pw.h)(ww),
        ow = Fw ? await Ew(ww.preset) : null,
        Kw = await (0, uw.g)(!0);
      if ((null === Kw || void 0 === Kw ? void 0 : Kw.preset) !== ww.preset) return;
      if (!Fw && (!0 !== (null === (Pw = Kw.validation) || void 0 === Pw ? void 0 : Pw.ok) || !Zw(Kw, ww))) return;
      const tw = null !== ow && void 0 !== ow ? ow : Kw,
        ew = {
          clientBuild: (0, jw.g)()
        };
      await (0, Dw.replaceShaderPack)(Kw, {
        ...tw,
        validation: {
          ...null !== (Uw = Kw.validation) && void 0 !== Uw ? Uw : pw.d,
          ok: !1,
          failedInGame: ew
        }
      }, null)
    }
    async function Ew(ww) {
      try {
        return ew(await tw(ww), null, ww)
      } catch (Pw) {
        return console.error(`Failed to load shader pack preset ${ww}`, Pw), null
      }
    }

    function Zw(ww, Pw) {
      const Uw = Object.keys(ww.files);
      return JSON.stringify(ww.manifest) === JSON.stringify(Pw.manifest) && Uw.length === Object.keys(Pw.files).length && Uw.every((Uw => Object.hasOwn(Pw.files, Uw) && ww.files[Uw] === Pw.files[Uw]))
    }
  },
  9632: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw,
      f: () => Kw
    });
    var Fw = Uw(5739),
      Dw = Uw(5732),
      uw = Uw(6067);
    const jw = 33554432,
      pw = 1024,
      ow = 65536;
    async function Lw(ww) {
      const Pw = (0, uw.q)(ww);
      if (Pw) {
        if (Pw.size > jw) throw new uw.c("shaderPack:loadZipTooBig", {
          megabytes: String(jw / 1048576)
        });
        return async function(ww) {
          return tw((0, uw.h)(ww, pw).map((Pw => ({
            path: Pw.path,
            read: Uw => (0, uw.m)(ww, Pw, Uw)
          }))))
        }(new Uint8Array(await Pw.arrayBuffer()))
      }
      return tw(ww.map((ww => ({
        path: (0, uw.i)(ww),
        read: Pw => async function(ww, Pw) {
          return ww.size > Pw ? null : new Uint8Array(await ww.arrayBuffer())
        }(ww, Pw)
      }))))
    }
    async function Kw(ww) {
      return tw(Object.keys(ww).map((Pw => {
        const Uw = (new TextEncoder).encode(ww[Pw]);
        return {
          path: Pw,
          read: async ww => Uw.byteLength > ww ? null : Uw
        }
      })))
    }
    async function tw(ww) {
      const Pw = function(ww) {
          const Pw = ww.length > 0 ? ww[0].path.indexOf("/") : -1;
          if (-1 === Pw) return ww;
          const Uw = ww[0].path.slice(0, Pw + 1);
          if (!ww.every((ww => ww.path.startsWith(Uw)))) return ww;
          return ww.map((ww => ({
            ...ww,
            path: ww.path.slice(Uw.length)
          })))
        }(ww.filter((ww => !(0, uw.d)(ww.path)))),
        Uw = Pw.filter((ww => "pack.json" === ww.path.toLowerCase()));
      if (0 === Uw.length) throw new uw.c("shaderPack:loadNoManifest");
      if (Uw.length > 1) throw new uw.c("shaderPack:loadDuplicateManifest");
      const jw = Uw[0],
        pw = await jw.read(ow);
      if (null === pw) throw new uw.c("shaderPack:loadManifestTooBig", {
        kilobytes: String(ow / 1024)
      });
      const Lw = function(ww) {
          let Pw;
          try {
            Pw = JSON.parse(ww)
          } catch (Lw) {
            throw new uw.c("shaderPack:loadManifestNotJson", {
              error: Lw.message
            }, {
              cause: Lw
            })
          }
          if ("object" !== typeof Pw || null === Pw || Array.isArray(Pw)) throw new uw.c("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Uw,
            name: Fw,
            author: jw,
            description: pw,
            keepCircleShadows: ow
          } = Pw;
          if (void 0 === Uw) throw new uw.c("shaderPack:loadNoApiVersion", {
            version: String(Dw.d)
          });
          if (!(0, Dw.i)(Uw)) throw new uw.c("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Uw),
            version: String(Dw.d)
          });
          if ("string" !== typeof Fw || "" === Fw.trim()) throw new uw.c("shaderPack:loadNoName");
          if (void 0 !== jw && null !== jw && "string" !== typeof jw) throw new uw.c("shaderPack:loadAuthorNotString");
          if (void 0 !== pw && null !== pw && "string" !== typeof pw) throw new uw.c("shaderPack:loadDescriptionNotString");
          if (void 0 !== ow && "boolean" !== typeof ow) throw new uw.c("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Uw,
            name: Fw,
            author: "string" === typeof jw ? jw : null,
            description: "string" === typeof pw && "" !== pw.trim() ? pw : null,
            keepCircleShadows: !0 === ow
          }
        }(ew(pw, jw.path)),
        Kw = Pw.filter((ww => ww.path.toLowerCase().endsWith(".wgsl"))).sort(((ww, Pw) => (0, Fw.k)(ww.path, Pw.path)));
      if (0 === Kw.length) throw new uw.c("shaderPack:loadNoWgsl");
      if (Kw.length > Fw.b) throw new uw.c("shaderPack:loadTooManyWgsl", {
        count: String(Fw.b)
      });
      const tw = Kw.find(((ww, Pw) => Pw > 0 && ww.path === Kw[Pw - 1].path));
      if (tw) throw new uw.c("shaderPack:loadDuplicatePath", {
        path: tw.path
      });
      const Qw = [];
      let hw = Fw.c;
      for (const Dw of Kw) {
        const ww = await Dw.read(hw);
        if (null === ww) throw new uw.c("shaderPack:loadSourceTooBig", {
          kilobytes: String(Fw.c / 1024)
        });
        hw -= ww.byteLength, Qw.push({
          path: Dw.path,
          source: ew(ww, Dw.path)
        })
      }
      return {
        manifest: Lw,
        files: Qw
      }
    }

    function ew(ww, Pw) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ww)
      } catch (Uw) {
        throw new uw.c("shaderPack:loadNotUtf8", {
          path: Pw
        }, {
          cause: Uw
        })
      }
    }
  },
  9664: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      forgetOwnShaderPack: () => aw,
      forgetShaderPackActiveHint: () => iw,
      isOtherApiVersion: () => Bw,
      isShaderPackActive: () => mw,
      loadOwnShaderPack: () => sw,
      pageShaderPackValidationVersion: () => zw,
      reconcileStoredShaderPackHint: () => Sw,
      removeShaderPack: () => qw,
      removeShaderPackIf: () => Mw,
      replaceShaderPack: () => lw,
      restoreOwnShaderPack: () => nw,
      saveShaderPack: () => gw,
      saveShaderPackIfNone: () => Aw,
      shaderPackNeedsCheck: () => Yw,
      storedPackOutcome: () => fw,
      storedShaderPackFiles: () => hw,
      switchShaderPack: () => Ww,
      toStoredShaderPack: () => Qw
    });
    var Fw = Uw(5739),
      Dw = Uw(5732),
      uw = Uw(36),
      jw = Uw(5696),
      pw = Uw(1119),
      ow = Uw(5758),
      Lw = Uw(5749),
      Kw = Uw(5770);
    const tw = "shaderPackOwn";
    let ew = null;

    function Qw(ww, Pw, Uw) {
      return {
        manifest: ww.manifest,
        files: (0, Fw.r)(ww.files),
        validation: Pw,
        ...Uw && {
          listing: Uw
        }
      }
    }

    function hw(ww) {
      return Object.keys(ww.files).map((Pw => ({
        path: Pw,
        source: ww.files[Pw]
      })))
    }
    let Ew = Promise.resolve();

    function Zw(ww) {
      const Pw = Ew.then(ww);
      return Ew = Pw.catch((() => {})), Pw
    }

    function gw(ww, Pw) {
      return Zw((async () => {
        const Uw = await dw(ww, Pw);
        return Uw && void 0 === ww.preset && await uw.e.removeItem(tw), Uw
      }))
    }

    function Ww(ww, Pw) {
      return Zw((async () => {
        const Uw = await (0, Lw.g)(!0);
        return !(null !== Uw && void 0 === Uw.preset && !await uw.e.setItem(tw, Uw)) && (null === ww ? (await Hw(), !0) : dw(ww, Pw))
      }))
    }

    function nw(ww) {
      return Zw((async () => {
        var Pw;
        const Uw = null !== (Pw = await uw.e.getItem(tw)) && void 0 !== Pw ? Pw : null;
        return null !== Uw && await dw(Uw, ww) ? (await uw.e.removeItem(tw), Uw) : null
      }))
    }
    async function sw() {
      var ww;
      return null !== (ww = await uw.e.getItem(tw)) && void 0 !== ww ? ww : null
    }

    function aw() {
      return Zw((async () => {
        await uw.e.removeItem(tw)
      }))
    }

    function Aw(ww, Pw) {
      return Zw((async () => null === await (0, Lw.g)(!0) && dw(ww, Pw)))
    }

    function lw(ww, Pw, Uw) {
      return Zw((async () => JSON.stringify(await (0, Lw.g)()) === JSON.stringify(ww) && (null === Pw ? (await Hw(), !0) : dw(Pw, Uw))))
    }
    async function dw(ww, Pw) {
      const Uw = await uw.e.setItem(Lw.c, ww);
      return Uw && kw(ww, Pw), Uw
    }
    async function Hw() {
      await uw.e.removeItem(Lw.c), (0, pw.j)(null)
    }

    function qw() {
      return Zw(Hw)
    }

    function Mw(ww) {
      return Zw((async () => {
        const Pw = await (0, Lw.g)(!0);
        return !(null === Pw || !ww(Pw)) && (await Hw(), !0)
      }))
    }

    function mw(ww, Pw) {
      return "active" === fw(ww, Pw).kind
    }

    function fw(ww, Pw) {
      var Uw;
      if (null === ww) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, jw.e)(ww)) return {
        kind: "active"
      };
      if (Bw(ww)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Uw = ww.validation) || void 0 === Uw ? void 0 : Uw.ok) && (ww.validation.failedInGame || !ww.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Pw) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Fw = Yw(ww, Pw);
      return !Fw && ww.validation.ok ? {
        kind: "active"
      } : void 0 !== ww.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Fw ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Bw(ww) {
      return !(0, Dw.i)(ww.manifest.apiVersion)
    }

    function zw(ww) {
      return ew ??= ww.rC((0, Kw.shaderPackTextures)()), ew
    }

    function Yw(ww, Pw) {
      var Uw;
      return (null === (Uw = ww.validation) || void 0 === Uw ? void 0 : Uw.headerVersion) !== zw(Pw)
    }

    function Sw(ww) {
      return Zw((async () => {
        const Pw = await (0, Lw.g)(!0);
        (null !== ww || null !== Pw && null !== (0, jw.h)(Pw)) && kw(Pw, ww)
      }))
    }

    function iw() {
      return Zw((async () => {
        (0, pw.j)(null)
      }))
    }

    function kw(ww, Pw) {
      null !== ww && mw(ww, Pw) && !(0, ow.shaderPackPresetTestStopsForcing)(ww) ? (0, pw.j)(null !== (0, jw.h)(ww) ? "builtIn" : "active") : (0, pw.j)(null)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);