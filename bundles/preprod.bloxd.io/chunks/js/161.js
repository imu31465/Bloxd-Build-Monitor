export const id = 161;
export const ids = [161, 162, 167];
export const modules = {
  8678: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      SHADER_PACK_PRESETS: () => rb,
      isShaderPackPreset: () => fb,
      loadShaderPackPreset: () => mb,
      toStoredPreset: () => Ab,
      turnOffFailedPreset: () => wb,
      withCurrentPreset: () => Fb
    });
    var Yb = Qb(8628),
      Vb = Qb(8682),
      Hb = Qb(4886),
      Sb = Qb(1080);
    const rb = ["low", "high", "ultra"];

    function fb(bb) {
      return rb.includes(bb)
    }
    async function mb(bb) {
      const {
        PRESET_SOURCES: Lb
      } = await Qb.e(235).then((() => Qb(36553)));
      return (0, Yb.g)(Lb[bb])
    }

    function Ab(bb, Lb, Qb) {
      return {
        ...(0, Vb.toStoredShaderPack)(bb, Lb),
        preset: Qb
      }
    }
    async function Fb(bb, Lb) {
      var Qb;
      if (!fb(bb.preset)) return bb;
      let Yb;
      try {
        Yb = Ab(await mb(bb.preset), null, bb.preset)
      } catch (Fb) {
        return console.error(`Failed to load shader pack preset ${bb.preset}`, Fb), bb
      }
      const Hb = null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.failedInGame,
        rb = void 0 !== Hb && (!0 === Hb || Hb.clientBuild !== (0, Sb.d)());
      return Xb(bb, Yb) && !rb ? bb : await (0, Vb.replaceShaderPack)(bb, Yb, Lb) ? Yb : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), bb)
    }
    async function wb(bb) {
      var Lb;
      const Qb = await (0, Hb.f)(!0);
      fb(bb.preset) && (null === Qb || void 0 === Qb ? void 0 : Qb.preset) === bb.preset && !0 === (null === (Lb = Qb.validation) || void 0 === Lb ? void 0 : Lb.ok) && Xb(Qb, bb) && await (0, Vb.replaceShaderPack)(Qb, {
        ...Qb,
        validation: {
          ...Qb.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, Sb.d)()
          }
        }
      }, null)
    }

    function Xb(bb, Lb) {
      const Qb = Object.keys(bb.files);
      return JSON.stringify(bb.manifest) === JSON.stringify(Lb.manifest) && Qb.length === Object.keys(Lb.files).length && Qb.every((Qb => Object.hasOwn(Lb.files, Qb) && bb.files[Qb] === Lb.files[Qb]))
    }
  },
  8628: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb,
      g: () => Ab
    });
    var Yb = Qb(4877),
      Vb = Qb(4869),
      Hb = Qb(5238);
    const Sb = 33554432,
      rb = 1024,
      fb = 65536;
    async function mb(bb) {
      const Lb = (0, Hb.r)(bb);
      if (Lb) {
        if (Lb.size > Sb) throw new Hb.e("shaderPack:loadZipTooBig", {
          megabytes: String(Sb / 1048576)
        });
        return async function(bb) {
          return Fb((0, Hb.i)(bb, rb).map((Lb => ({
            path: Lb.path,
            read: Qb => (0, Hb.o)(bb, Lb, Qb)
          }))))
        }(new Uint8Array(await Lb.arrayBuffer()))
      }
      return Fb(bb.map((bb => ({
        path: (0, Hb.k)(bb),
        read: Lb => async function(bb, Lb) {
          return bb.size > Lb ? null : new Uint8Array(await bb.arrayBuffer())
        }(bb, Lb)
      }))))
    }
    async function Ab(bb) {
      return Fb(Object.keys(bb).map((Lb => {
        const Qb = (new TextEncoder).encode(bb[Lb]);
        return {
          path: Lb,
          read: async bb => Qb.byteLength > bb ? null : Qb
        }
      })))
    }
    async function Fb(bb) {
      const Lb = function(bb) {
          const Lb = bb.length > 0 ? bb[0].path.indexOf("/") : -1;
          if (-1 === Lb) return bb;
          const Qb = bb[0].path.slice(0, Lb + 1);
          if (!bb.every((bb => bb.path.startsWith(Qb)))) return bb;
          return bb.map((bb => ({
            ...bb,
            path: bb.path.slice(Qb.length)
          })))
        }(bb.filter((bb => !(0, Hb.h)(bb.path)))),
        Qb = Lb.filter((bb => "pack.json" === bb.path.toLowerCase()));
      if (0 === Qb.length) throw new Hb.e("shaderPack:loadNoManifest");
      if (Qb.length > 1) throw new Hb.e("shaderPack:loadDuplicateManifest");
      const Sb = Qb[0],
        rb = await Sb.read(fb);
      if (null === rb) throw new Hb.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(fb / 1024)
      });
      const mb = function(bb) {
          let Lb;
          try {
            Lb = JSON.parse(bb)
          } catch (mb) {
            throw new Hb.e("shaderPack:loadManifestNotJson", {
              error: mb.message
            }, {
              cause: mb
            })
          }
          if ("object" !== typeof Lb || null === Lb || Array.isArray(Lb)) throw new Hb.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Qb,
            name: Yb,
            author: Sb,
            description: rb,
            keepCircleShadows: fb
          } = Lb;
          if (void 0 === Qb) throw new Hb.e("shaderPack:loadNoApiVersion", {
            version: String(Vb.d)
          });
          if (!(0, Vb.h)(Qb)) throw new Hb.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Qb),
            version: String(Vb.d)
          });
          if ("string" !== typeof Yb || "" === Yb.trim()) throw new Hb.e("shaderPack:loadNoName");
          if (void 0 !== Sb && null !== Sb && "string" !== typeof Sb) throw new Hb.e("shaderPack:loadAuthorNotString");
          if (void 0 !== rb && null !== rb && "string" !== typeof rb) throw new Hb.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== fb && "boolean" !== typeof fb) throw new Hb.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Qb,
            name: Yb,
            author: "string" === typeof Sb ? Sb : null,
            description: "string" === typeof rb && "" !== rb.trim() ? rb : null,
            keepCircleShadows: !0 === fb
          }
        }(wb(rb, Sb.path)),
        Ab = Lb.filter((bb => bb.path.toLowerCase().endsWith(".wgsl"))).sort(((bb, Lb) => (0, Yb.j)(bb.path, Lb.path)));
      if (0 === Ab.length) throw new Hb.e("shaderPack:loadNoWgsl");
      if (Ab.length > Yb.b) throw new Hb.e("shaderPack:loadTooManyWgsl", {
        count: String(Yb.b)
      });
      const Fb = Ab.find(((bb, Lb) => Lb > 0 && bb.path === Ab[Lb - 1].path));
      if (Fb) throw new Hb.e("shaderPack:loadDuplicatePath", {
        path: Fb.path
      });
      const Xb = [];
      let Gb = Yb.f;
      for (const Vb of Ab) {
        const bb = await Vb.read(Gb);
        if (null === bb) throw new Hb.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(Yb.f / 1024)
        });
        Gb -= bb.byteLength, Xb.push({
          path: Vb.path,
          source: wb(bb, Vb.path)
        })
      }
      return {
        manifest: mb,
        files: Xb
      }
    }

    function wb(bb, Lb) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(bb)
      } catch (Qb) {
        throw new Hb.e("shaderPack:loadNotUtf8", {
          path: Lb
        }, {
          cause: Qb
        })
      }
    }
  },
  8682: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      forgetOwnShaderPack: () => Nb,
      forgetShaderPackActiveHint: () => jb,
      isOtherApiVersion: () => Kb,
      isShaderPackActive: () => Jb,
      loadOwnShaderPack: () => lb,
      pageShaderPackValidationVersion: () => pb,
      reconcileStoredShaderPackHint: () => ob,
      removeShaderPack: () => gb,
      replaceShaderPack: () => xb,
      restoreOwnShaderPack: () => ab,
      saveShaderPack: () => kb,
      saveShaderPackIfNone: () => sb,
      shaderPackNeedsCheck: () => Mb,
      storedPackOutcome: () => eb,
      storedShaderPackFiles: () => Xb,
      switchShaderPack: () => ib,
      toStoredShaderPack: () => wb
    });
    var Yb = Qb(4877),
      Vb = Qb(4869),
      Hb = Qb(40),
      Sb = Qb(1179),
      rb = Qb(4892),
      fb = Qb(4886),
      mb = Qb(4895);
    const Ab = "shaderPackOwn";
    let Fb = null;

    function wb(bb, Lb, Qb) {
      return {
        manifest: bb.manifest,
        files: (0, Yb.p)(bb.files),
        validation: Lb,
        ...Qb && {
          listing: Qb
        }
      }
    }

    function Xb(bb) {
      return Object.keys(bb.files).map((Lb => ({
        path: Lb,
        source: bb.files[Lb]
      })))
    }
    let Gb = Promise.resolve();

    function Tb(bb) {
      const Lb = Gb.then(bb);
      return Gb = Lb.catch((() => {})), Lb
    }

    function kb(bb, Lb) {
      return Tb((async () => {
        const Qb = await zb(bb, Lb);
        return Qb && void 0 === bb.preset && await Hb.f.removeItem(Ab), Qb
      }))
    }

    function ib(bb, Lb) {
      return Tb((async () => {
        const Qb = await (0, fb.f)(!0);
        return !(null !== Qb && void 0 === Qb.preset && !await Hb.f.setItem(Ab, Qb)) && (null === bb ? (await Pb(), !0) : zb(bb, Lb))
      }))
    }

    function ab(bb) {
      return Tb((async () => {
        var Lb;
        const Qb = null !== (Lb = await Hb.f.getItem(Ab)) && void 0 !== Lb ? Lb : null;
        return null !== Qb && await zb(Qb, bb) ? (await Hb.f.removeItem(Ab), Qb) : null
      }))
    }
    async function lb() {
      var bb;
      return null !== (bb = await Hb.f.getItem(Ab)) && void 0 !== bb ? bb : null
    }

    function Nb() {
      return Tb((async () => {
        await Hb.f.removeItem(Ab)
      }))
    }

    function sb(bb, Lb) {
      return Tb((async () => null === await (0, fb.f)(!0) && zb(bb, Lb)))
    }

    function xb(bb, Lb, Qb) {
      return Tb((async () => JSON.stringify(await (0, fb.f)()) === JSON.stringify(bb) && (null === Lb ? (await Pb(), !0) : zb(Lb, Qb))))
    }
    async function zb(bb, Lb) {
      const Qb = await Hb.f.setItem(fb.c, bb);
      return Qb && Ib(bb, Lb), Qb
    }
    async function Pb() {
      await Hb.f.removeItem(fb.c), Hb.j.removeItem(Sb.e)
    }

    function gb() {
      return Tb(Pb)
    }

    function Jb(bb, Lb) {
      return "active" === eb(bb, Lb).kind
    }

    function eb(bb, Lb) {
      var Qb;
      if (null === bb) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Kb(bb)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.ok) && (bb.validation.failedInGame || !bb.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Lb) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Yb = Mb(bb, Lb);
      return !Yb && bb.validation.ok ? {
        kind: "active"
      } : void 0 !== bb.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Yb ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Kb(bb) {
      return !(0, Vb.h)(bb.manifest.apiVersion)
    }

    function pb(bb) {
      return Fb ??= bb.o4((0, mb.shaderPackTextures)()), Fb
    }

    function Mb(bb, Lb) {
      var Qb;
      return (null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.headerVersion) !== pb(Lb)
    }

    function ob(bb) {
      return Tb((async () => {
        Ib(await (0, fb.f)(!0), bb)
      }))
    }

    function jb() {
      return Tb((async () => {
        Hb.j.removeItem(Sb.e)
      }))
    }

    function Ib(bb, Lb) {
      null !== bb && Jb(bb, Lb) && !(0, rb.shaderPackPresetTestStopsForcing)(bb) ? Hb.j.setItem(Sb.e, !0) : Hb.j.removeItem(Sb.e)
    }
  },
  8671: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab,
      e: () => Xb,
      g: () => Fb
    });
    var Yb = Qb(8678),
      Vb = Qb(8682),
      Hb = Qb(4895),
      Sb = Qb(5125),
      rb = Qb(789);
    const fb = 100,
      mb = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Ab(bb) {
      var Lb;
      const Qb = null !== (Lb = bb.warnings) && void 0 !== Lb ? Lb : [],
        Yb = bb.errors.length > 0 && 0 === bb.moreErrors && bb.errors.every((bb => null !== bb.file && mb.some((Lb => bb.message.includes(Lb))) && Qb.some((Lb => Lb.file === bb.file && Lb.line === bb.line))));
      return Yb ? {
        forWarnings: Yb,
        errors: Qb,
        warnings: []
      } : {
        forWarnings: Yb,
        errors: bb.errors,
        warnings: Qb
      }
    }

    function Fb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Gb();
      return wb(bb, bb.f4(Lb, (0, Hb.shaderPackTextures)()), Qb, Yb)
    }
    async function wb(bb, Lb, Qb, Yb) {
      if (Lb.errors.length > 0) return Tb(bb, Lb.errors, Lb);
      const Vb = await async function(bb) {
        try {
          return bb ? await (0, rb.B)(bb) : null
        } catch (Lb) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", Lb), null
        }
      }(Yb);
      if (!Vb) return null;
      if (Qb && "blink" === (0, Sb.b)()) return Tb(bb, [], Lb);
      const Hb = await async function(bb) {
        try {
          return await bb.requestDevice()
        } catch (Lb) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Lb), null
        }
      }(Vb);
      if (!Hb) return null;
      let fb = !1;
      Hb.lost.then((() => {
        fb = !0
      }));
      try {
        const Qb = await Promise.all(Lb.validationModules.map((Lb => async function(bb, Lb, Qb) {
          Lb.pushErrorScope("validation");
          const Yb = Lb.createShaderModule({
              code: Qb.code
            }),
            Vb = Lb.popErrorScope(),
            {
              messages: Hb
            } = await Yb.getCompilationInfo(),
            Sb = Hb.filter((bb => "error" === bb.type)).map((Lb => bb.mapValidationMessage(Qb, Lb))),
            rb = await Vb;
          rb && 0 === Sb.length && Sb.push({
            file: null,
            line: 0,
            message: rb.message,
            variants: [Qb.key]
          });
          return Sb
        }(bb, Hb, Lb))));
        return fb ? null : Tb(bb, bb.srb(Qb.flat()), Lb)
      } catch (mb) {
        return console.error("Couldn't validate the shader pack on WebGPU.", mb), null
      } finally {
        Hb.destroy()
      }
    }
    async function Xb(bb, Lb) {
      var Qb, Sb;
      let rb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Lb.f4((0, Vb.storedShaderPackFiles)(bb), (0, Hb.shaderPackTextures)());
      if (!(0, Vb.shaderPackNeedsCheck)(bb, Lb) || (0, Vb.isOtherApiVersion)(bb) || null !== (Qb = bb.validation) && void 0 !== Qb && Qb.failedInGame) return bb;
      const fb = await wb(Lb, rb(), (0, Yb.isShaderPackPreset)(bb.preset), Gb());
      if (!fb) return bb;
      const mb = !1 === (null === (Sb = bb.validation) || void 0 === Sb ? void 0 : Sb.ok) && !bb.validation.fromRecheck,
        Ab = {
          ...bb,
          validation: mb ? fb : {
            ...fb,
            fromRecheck: !0
          }
        };
      return await (0, Vb.replaceShaderPack)(bb, Ab, Lb) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ab
    }

    function Gb() {
      var bb;
      return null !== (bb = navigator.gpu) && void 0 !== bb ? bb : null
    }

    function Tb(bb, Lb, Qb) {
      return {
        headerVersion: (0, Vb.pageShaderPackValidationVersion)(bb),
        ok: 0 === Lb.length,
        errors: Lb.slice(0, fb),
        moreErrors: Math.max(0, Lb.length - fb),
        offInStrict: Qb.offInStrict,
        warnings: Qb.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);