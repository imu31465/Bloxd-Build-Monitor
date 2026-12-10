export const id = 169;
export const ids = [169, 170, 176];
export const modules = {
  8792: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      SHADER_PACK_PRESETS: () => Ef,
      isShaderPackPreset: () => af,
      loadShaderPackPreset: () => df,
      toStoredPreset: () => sf,
      turnOffFailedPreset: () => zf,
      withCurrentPreset: () => Df
    });
    var bf = If(8742),
      ef = If(8794),
      Lf = If(5194),
      nf = If(1204);
    const Ef = ["low", "high", "ultra"];

    function af(ff) {
      return Ef.includes(ff)
    }
    async function df(ff) {
      const {
        PRESET_SOURCES: tf
      } = await If.e(244).then((() => If(37129)));
      return (0, bf.e)(tf[ff])
    }

    function sf(ff, tf, If) {
      return {
        ...(0, ef.toStoredShaderPack)(ff, tf),
        preset: If
      }
    }
    async function Df(ff, tf) {
      var If;
      if (!af(ff.preset)) return ff;
      let bf;
      try {
        bf = sf(await df(ff.preset), null, ff.preset)
      } catch (Df) {
        return console.error(`Failed to load shader pack preset ${ff.preset}`, Df), ff
      }
      const Lf = null === (If = ff.validation) || void 0 === If ? void 0 : If.failedInGame,
        Ef = void 0 !== Lf && (!0 === Lf || Lf.clientBuild !== (0, nf.f)());
      return uf(ff, bf) && !Ef ? ff : await (0, ef.replaceShaderPack)(ff, bf, tf) ? bf : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ff)
    }
    async function zf(ff) {
      var tf;
      const If = await (0, Lf.e)(!0);
      af(ff.preset) && (null === If || void 0 === If ? void 0 : If.preset) === ff.preset && !0 === (null === (tf = If.validation) || void 0 === tf ? void 0 : tf.ok) && uf(If, ff) && await (0, ef.replaceShaderPack)(If, {
        ...If,
        validation: {
          ...If.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, nf.f)()
          }
        }
      }, null)
    }

    function uf(ff, tf) {
      const If = Object.keys(ff.files);
      return JSON.stringify(ff.manifest) === JSON.stringify(tf.manifest) && If.length === Object.keys(tf.files).length && If.every((If => Object.hasOwn(tf.files, If) && ff.files[If] === tf.files[If]))
    }
  },
  8742: (ff, tf, If) => {
    If.d(tf, {
      c: () => df,
      e: () => sf
    });
    var bf = If(5184),
      ef = If(5179),
      Lf = If(5474);
    const nf = 33554432,
      Ef = 1024,
      af = 65536;
    async function df(ff) {
      const tf = (0, Lf.r)(ff);
      if (tf) {
        if (tf.size > nf) throw new Lf.b("shaderPack:loadZipTooBig", {
          megabytes: String(nf / 1048576)
        });
        return async function(ff) {
          return Df((0, Lf.h)(ff, Ef).map((tf => ({
            path: tf.path,
            read: If => (0, Lf.o)(ff, tf, If)
          }))))
        }(new Uint8Array(await tf.arrayBuffer()))
      }
      return Df(ff.map((ff => ({
        path: (0, Lf.k)(ff),
        read: tf => async function(ff, tf) {
          return ff.size > tf ? null : new Uint8Array(await ff.arrayBuffer())
        }(ff, tf)
      }))))
    }
    async function sf(ff) {
      return Df(Object.keys(ff).map((tf => {
        const If = (new TextEncoder).encode(ff[tf]);
        return {
          path: tf,
          read: async ff => If.byteLength > ff ? null : If
        }
      })))
    }
    async function Df(ff) {
      const tf = function(ff) {
          const tf = ff.length > 0 ? ff[0].path.indexOf("/") : -1;
          if (-1 === tf) return ff;
          const If = ff[0].path.slice(0, tf + 1);
          if (!ff.every((ff => ff.path.startsWith(If)))) return ff;
          return ff.map((ff => ({
            ...ff,
            path: ff.path.slice(If.length)
          })))
        }(ff.filter((ff => !(0, Lf.f)(ff.path)))),
        If = tf.filter((ff => "pack.json" === ff.path.toLowerCase()));
      if (0 === If.length) throw new Lf.b("shaderPack:loadNoManifest");
      if (If.length > 1) throw new Lf.b("shaderPack:loadDuplicateManifest");
      const nf = If[0],
        Ef = await nf.read(af);
      if (null === Ef) throw new Lf.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(af / 1024)
      });
      const df = function(ff) {
          let tf;
          try {
            tf = JSON.parse(ff)
          } catch (df) {
            throw new Lf.b("shaderPack:loadManifestNotJson", {
              error: df.message
            }, {
              cause: df
            })
          }
          if ("object" !== typeof tf || null === tf || Array.isArray(tf)) throw new Lf.b("shaderPack:loadManifestNotObject");
          const {
            apiVersion: If,
            name: bf,
            author: nf,
            description: Ef,
            keepCircleShadows: af
          } = tf;
          if (void 0 === If) throw new Lf.b("shaderPack:loadNoApiVersion", {
            version: String(ef.c)
          });
          if (!(0, ef.g)(If)) throw new Lf.b("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(If),
            version: String(ef.c)
          });
          if ("string" !== typeof bf || "" === bf.trim()) throw new Lf.b("shaderPack:loadNoName");
          if (void 0 !== nf && null !== nf && "string" !== typeof nf) throw new Lf.b("shaderPack:loadAuthorNotString");
          if (void 0 !== Ef && null !== Ef && "string" !== typeof Ef) throw new Lf.b("shaderPack:loadDescriptionNotString");
          if (void 0 !== af && "boolean" !== typeof af) throw new Lf.b("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: If,
            name: bf,
            author: "string" === typeof nf ? nf : null,
            description: "string" === typeof Ef && "" !== Ef.trim() ? Ef : null,
            keepCircleShadows: !0 === af
          }
        }(zf(Ef, nf.path)),
        sf = tf.filter((ff => ff.path.toLowerCase().endsWith(".wgsl"))).sort(((ff, tf) => (0, bf.p)(ff.path, tf.path)));
      if (0 === sf.length) throw new Lf.b("shaderPack:loadNoWgsl");
      if (sf.length > bf.d) throw new Lf.b("shaderPack:loadTooManyWgsl", {
        count: String(bf.d)
      });
      const Df = sf.find(((ff, tf) => tf > 0 && ff.path === sf[tf - 1].path));
      if (Df) throw new Lf.b("shaderPack:loadDuplicatePath", {
        path: Df.path
      });
      const uf = [];
      let Xf = bf.h;
      for (const ef of sf) {
        const ff = await ef.read(Xf);
        if (null === ff) throw new Lf.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(bf.h / 1024)
        });
        Xf -= ff.byteLength, uf.push({
          path: ef.path,
          source: zf(ff, ef.path)
        })
      }
      return {
        manifest: df,
        files: uf
      }
    }

    function zf(ff, tf) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ff)
      } catch (If) {
        throw new Lf.b("shaderPack:loadNotUtf8", {
          path: tf
        }, {
          cause: If
        })
      }
    }
  },
  8794: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      forgetOwnShaderPack: () => rf,
      forgetShaderPackActiveHint: () => jf,
      isOtherApiVersion: () => Yf,
      isShaderPackActive: () => Bf,
      loadOwnShaderPack: () => Jf,
      pageShaderPackValidationVersion: () => Af,
      reconcileStoredShaderPackHint: () => Vf,
      removeShaderPack: () => lf,
      replaceShaderPack: () => Of,
      restoreOwnShaderPack: () => Uf,
      saveShaderPack: () => Cf,
      saveShaderPackIfNone: () => Tf,
      shaderPackNeedsCheck: () => Sf,
      storedPackOutcome: () => Qf,
      storedShaderPackFiles: () => uf,
      switchShaderPack: () => wf,
      toStoredShaderPack: () => zf
    });
    var bf = If(5184),
      ef = If(5179),
      Lf = If(36),
      nf = If(1056),
      Ef = If(5201),
      af = If(5194),
      df = If(5205);
    const sf = "shaderPackOwn";
    let Df = null;

    function zf(ff, tf, If) {
      return {
        manifest: ff.manifest,
        files: (0, bf.z)(ff.files),
        validation: tf,
        ...If && {
          listing: If
        }
      }
    }

    function uf(ff) {
      return Object.keys(ff.files).map((tf => ({
        path: tf,
        source: ff.files[tf]
      })))
    }
    let Xf = Promise.resolve();

    function of(ff) {
      const tf = Xf.then(ff);
      return Xf = tf.catch((() => {})), tf
    }

    function Cf(ff, tf) {
      return of((async () => {
        const If = await kf(ff, tf);
        return If && void 0 === ff.preset && await Lf.h.removeItem(sf), If
      }))
    }

    function wf(ff, tf) {
      return of((async () => {
        const If = await (0, af.e)(!0);
        return !(null !== If && void 0 === If.preset && !await Lf.h.setItem(sf, If)) && (null === ff ? (await Kf(), !0) : kf(ff, tf))
      }))
    }

    function Uf(ff) {
      return of((async () => {
        var tf;
        const If = null !== (tf = await Lf.h.getItem(sf)) && void 0 !== tf ? tf : null;
        return null !== If && await kf(If, ff) ? (await Lf.h.removeItem(sf), If) : null
      }))
    }
    async function Jf() {
      var ff;
      return null !== (ff = await Lf.h.getItem(sf)) && void 0 !== ff ? ff : null
    }

    function rf() {
      return of((async () => {
        await Lf.h.removeItem(sf)
      }))
    }

    function Tf(ff, tf) {
      return of((async () => null === await (0, af.e)(!0) && kf(ff, tf)))
    }

    function Of(ff, tf, If) {
      return of((async () => JSON.stringify(await (0, af.e)()) === JSON.stringify(ff) && (null === tf ? (await Kf(), !0) : kf(tf, If))))
    }
    async function kf(ff, tf) {
      const If = await Lf.h.setItem(af.b, ff);
      return If && Rf(ff, tf), If
    }
    async function Kf() {
      await Lf.h.removeItem(af.b), Lf.l.removeItem(nf.b)
    }

    function lf() {
      return of(Kf)
    }

    function Bf(ff, tf) {
      return "active" === Qf(ff, tf).kind
    }

    function Qf(ff, tf) {
      var If;
      if (null === ff) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Yf(ff)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (If = ff.validation) || void 0 === If ? void 0 : If.ok) && (ff.validation.failedInGame || !ff.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === tf) return {
        kind: "none",
        reason: "noCompiler"
      };
      const bf = Sf(ff, tf);
      return !bf && ff.validation.ok ? {
        kind: "active"
      } : void 0 !== ff.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: bf ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Yf(ff) {
      return !(0, ef.g)(ff.manifest.apiVersion)
    }

    function Af(ff) {
      return Df ??= ff.jR((0, df.shaderPackTextures)()), Df
    }

    function Sf(ff, tf) {
      var If;
      return (null === (If = ff.validation) || void 0 === If ? void 0 : If.headerVersion) !== Af(tf)
    }

    function Vf(ff) {
      return of((async () => {
        Rf(await (0, af.e)(!0), ff)
      }))
    }

    function jf() {
      return of((async () => {
        Lf.l.removeItem(nf.b)
      }))
    }

    function Rf(ff, tf) {
      null !== ff && Bf(ff, tf) && !(0, Ef.shaderPackPresetTestStopsForcing)(ff) ? Lf.l.setItem(nf.b, !0) : Lf.l.removeItem(nf.b)
    }
  },
  8783: (ff, tf, If) => {
    If.d(tf, {
      d: () => sf,
      f: () => uf,
      i: () => Df
    });
    var bf = If(8792),
      ef = If(8794),
      Lf = If(5205),
      nf = If(5380),
      Ef = If(775);
    const af = 100,
      df = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function sf(ff) {
      var tf;
      const If = null !== (tf = ff.warnings) && void 0 !== tf ? tf : [],
        bf = ff.errors.length > 0 && 0 === ff.moreErrors && ff.errors.every((ff => null !== ff.file && df.some((tf => ff.message.includes(tf))) && If.some((tf => tf.file === ff.file && tf.line === ff.line))));
      return bf ? {
        forWarnings: bf,
        errors: If,
        warnings: []
      } : {
        forWarnings: bf,
        errors: ff.errors,
        warnings: If
      }
    }

    function Df(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xf();
      return zf(ff, ff.rR(tf, (0, Lf.shaderPackTextures)()), If, bf)
    }
    async function zf(ff, tf, If, bf) {
      if (tf.errors.length > 0) return of(ff, tf.errors, tf);
      const ef = await async function(ff) {
        try {
          return ff ? await (0, Ef.q)(ff) : null
        } catch (tf) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", tf), null
        }
      }(bf);
      if (!ef) return null;
      if (If && "blink" === (0, nf.d)()) return of(ff, [], tf);
      const Lf = await async function(ff) {
        try {
          return await ff.requestDevice()
        } catch (tf) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", tf), null
        }
      }(ef);
      if (!Lf) return null;
      let af = !1;
      Lf.lost.then((() => {
        af = !0
      }));
      try {
        const If = await Promise.all(tf.validationModules.map((tf => async function(ff, tf, If) {
          tf.pushErrorScope("validation");
          const bf = tf.createShaderModule({
              code: If.code
            }),
            ef = tf.popErrorScope(),
            {
              messages: Lf
            } = await bf.getCompilationInfo(),
            nf = Lf.filter((ff => "error" === ff.type)).map((tf => ff.mapValidationMessage(If, tf))),
            Ef = await ef;
          Ef && 0 === nf.length && nf.push({
            file: null,
            line: 0,
            message: Ef.message,
            variants: [If.key]
          });
          return nf
        }(ff, Lf, tf))));
        return af ? null : of(ff, ff.vG(If.flat()), tf)
      } catch (df) {
        return console.error("Couldn't validate the shader pack on WebGPU.", df), null
      } finally {
        Lf.destroy()
      }
    }
    async function uf(ff, tf) {
      var If, nf;
      let Ef = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => tf.rR((0, ef.storedShaderPackFiles)(ff), (0, Lf.shaderPackTextures)());
      if (!(0, ef.shaderPackNeedsCheck)(ff, tf) || (0, ef.isOtherApiVersion)(ff) || null !== (If = ff.validation) && void 0 !== If && If.failedInGame) return ff;
      const af = await zf(tf, Ef(), (0, bf.isShaderPackPreset)(ff.preset), Xf());
      if (!af) return ff;
      const df = !1 === (null === (nf = ff.validation) || void 0 === nf ? void 0 : nf.ok) && !ff.validation.fromRecheck,
        sf = {
          ...ff,
          validation: df ? af : {
            ...af,
            fromRecheck: !0
          }
        };
      return await (0, ef.replaceShaderPack)(ff, sf, tf) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), sf
    }

    function Xf() {
      var ff;
      return null !== (ff = navigator.gpu) && void 0 !== ff ? ff : null
    }

    function of(ff, tf, If) {
      return {
        headerVersion: (0, ef.pageShaderPackValidationVersion)(ff),
        ok: 0 === tf.length,
        errors: tf.slice(0, af),
        moreErrors: Math.max(0, tf.length - af),
        offInStrict: If.offInStrict,
        warnings: If.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);