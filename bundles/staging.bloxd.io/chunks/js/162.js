export const id = 162;
export const ids = [162, 163, 168];
export const modules = {
  8691: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      SHADER_PACK_PRESETS: () => ne,
      isShaderPackPreset: () => Ye,
      loadShaderPackPreset: () => re,
      toStoredPreset: () => oe,
      turnOffFailedPreset: () => ie,
      withCurrentPreset: () => Ke
    });
    var le = je(8645),
      Me = je(8699),
      ae = je(5e3),
      Re = je(1048);
    const ne = ["low", "high", "ultra"];

    function Ye(ee) {
      return ne.includes(ee)
    }
    async function re(ee) {
      const {
        PRESET_SOURCES: Qe
      } = await je.e(236).then((() => je(36857)));
      return (0, le.c)(Qe[ee])
    }

    function oe(ee, Qe, je) {
      return {
        ...(0, Me.toStoredShaderPack)(ee, Qe),
        preset: je
      }
    }
    async function Ke(ee, Qe) {
      var je;
      if (!Ye(ee.preset)) return ee;
      let le;
      try {
        le = oe(await re(ee.preset), null, ee.preset)
      } catch (Ke) {
        return console.error(`Failed to load shader pack preset ${ee.preset}`, Ke), ee
      }
      const ae = null === (je = ee.validation) || void 0 === je ? void 0 : je.failedInGame,
        ne = void 0 !== ae && (!0 === ae || ae.clientBuild !== (0, Re.c)());
      return Ae(ee, le) && !ne ? ee : await (0, Me.replaceShaderPack)(ee, le, Qe) ? le : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ee)
    }
    async function ie(ee) {
      var Qe;
      const je = await (0, ae.h)(!0);
      Ye(ee.preset) && (null === je || void 0 === je ? void 0 : je.preset) === ee.preset && !0 === (null === (Qe = je.validation) || void 0 === Qe ? void 0 : Qe.ok) && Ae(je, ee) && await (0, Me.replaceShaderPack)(je, {
        ...je,
        validation: {
          ...je.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, Re.c)()
          }
        }
      }, null)
    }

    function Ae(ee, Qe) {
      const je = Object.keys(ee.files);
      return JSON.stringify(ee.manifest) === JSON.stringify(Qe.manifest) && je.length === Object.keys(Qe.files).length && je.every((je => Object.hasOwn(Qe.files, je) && ee.files[je] === Qe.files[je]))
    }
  },
  8645: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re,
      c: () => oe
    });
    var le = je(4986),
      Me = je(4982),
      ae = je(5324);
    const Re = 33554432,
      ne = 1024,
      Ye = 65536;
    async function re(ee) {
      const Qe = (0, ae.p)(ee);
      if (Qe) {
        if (Qe.size > Re) throw new ae.b("shaderPack:loadZipTooBig", {
          megabytes: String(Re / 1048576)
        });
        return async function(ee) {
          return Ke((0, ae.g)(ee, ne).map((Qe => ({
            path: Qe.path,
            read: je => (0, ae.m)(ee, Qe, je)
          }))))
        }(new Uint8Array(await Qe.arrayBuffer()))
      }
      return Ke(ee.map((ee => ({
        path: (0, ae.k)(ee),
        read: Qe => async function(ee, Qe) {
          return ee.size > Qe ? null : new Uint8Array(await ee.arrayBuffer())
        }(ee, Qe)
      }))))
    }
    async function oe(ee) {
      return Ke(Object.keys(ee).map((Qe => {
        const je = (new TextEncoder).encode(ee[Qe]);
        return {
          path: Qe,
          read: async ee => je.byteLength > ee ? null : je
        }
      })))
    }
    async function Ke(ee) {
      const Qe = function(ee) {
          const Qe = ee.length > 0 ? ee[0].path.indexOf("/") : -1;
          if (-1 === Qe) return ee;
          const je = ee[0].path.slice(0, Qe + 1);
          if (!ee.every((ee => ee.path.startsWith(je)))) return ee;
          return ee.map((ee => ({
            ...ee,
            path: ee.path.slice(je.length)
          })))
        }(ee.filter((ee => !(0, ae.f)(ee.path)))),
        je = Qe.filter((ee => "pack.json" === ee.path.toLowerCase()));
      if (0 === je.length) throw new ae.b("shaderPack:loadNoManifest");
      if (je.length > 1) throw new ae.b("shaderPack:loadDuplicateManifest");
      const Re = je[0],
        ne = await Re.read(Ye);
      if (null === ne) throw new ae.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(Ye / 1024)
      });
      const re = function(ee) {
          let Qe;
          try {
            Qe = JSON.parse(ee)
          } catch (re) {
            throw new ae.b("shaderPack:loadManifestNotJson", {
              error: re.message
            }, {
              cause: re
            })
          }
          if ("object" !== typeof Qe || null === Qe || Array.isArray(Qe)) throw new ae.b("shaderPack:loadManifestNotObject");
          const {
            apiVersion: je,
            name: le,
            author: Re,
            description: ne,
            keepCircleShadows: Ye
          } = Qe;
          if (void 0 === je) throw new ae.b("shaderPack:loadNoApiVersion", {
            version: String(Me.e)
          });
          if (!(0, Me.g)(je)) throw new ae.b("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(je),
            version: String(Me.e)
          });
          if ("string" !== typeof le || "" === le.trim()) throw new ae.b("shaderPack:loadNoName");
          if (void 0 !== Re && null !== Re && "string" !== typeof Re) throw new ae.b("shaderPack:loadAuthorNotString");
          if (void 0 !== ne && null !== ne && "string" !== typeof ne) throw new ae.b("shaderPack:loadDescriptionNotString");
          if (void 0 !== Ye && "boolean" !== typeof Ye) throw new ae.b("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: je,
            name: le,
            author: "string" === typeof Re ? Re : null,
            description: "string" === typeof ne && "" !== ne.trim() ? ne : null,
            keepCircleShadows: !0 === Ye
          }
        }(ie(ne, Re.path)),
        oe = Qe.filter((ee => ee.path.toLowerCase().endsWith(".wgsl"))).sort(((ee, Qe) => (0, le.p)(ee.path, Qe.path)));
      if (0 === oe.length) throw new ae.b("shaderPack:loadNoWgsl");
      if (oe.length > le.e) throw new ae.b("shaderPack:loadTooManyWgsl", {
        count: String(le.e)
      });
      const Ke = oe.find(((ee, Qe) => Qe > 0 && ee.path === oe[Qe - 1].path));
      if (Ke) throw new ae.b("shaderPack:loadDuplicatePath", {
        path: Ke.path
      });
      const Ae = [];
      let we = le.h;
      for (const Me of oe) {
        const ee = await Me.read(we);
        if (null === ee) throw new ae.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(le.h / 1024)
        });
        we -= ee.byteLength, Ae.push({
          path: Me.path,
          source: ie(ee, Me.path)
        })
      }
      return {
        manifest: re,
        files: Ae
      }
    }

    function ie(ee, Qe) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ee)
      } catch (je) {
        throw new ae.b("shaderPack:loadNotUtf8", {
          path: Qe
        }, {
          cause: je
        })
      }
    }
  },
  8699: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      forgetOwnShaderPack: () => ce,
      forgetShaderPackActiveHint: () => Ue,
      isOtherApiVersion: () => Be,
      isShaderPackActive: () => ge,
      loadOwnShaderPack: () => pe,
      pageShaderPackValidationVersion: () => ze,
      reconcileStoredShaderPackHint: () => Te,
      removeShaderPack: () => Fe,
      replaceShaderPack: () => Se,
      restoreOwnShaderPack: () => me,
      saveShaderPack: () => Ne,
      saveShaderPackIfNone: () => ve,
      shaderPackNeedsCheck: () => Le,
      storedPackOutcome: () => te,
      storedShaderPackFiles: () => Ae,
      switchShaderPack: () => Pe,
      toStoredShaderPack: () => ie
    });
    var le = je(4986),
      Me = je(4982),
      ae = je(42),
      Re = je(1122),
      ne = je(5008),
      Ye = je(5e3),
      re = je(5014);
    const oe = "shaderPackOwn";
    let Ke = null;

    function ie(ee, Qe, je) {
      return {
        manifest: ee.manifest,
        files: (0, le.C)(ee.files),
        validation: Qe,
        ...je && {
          listing: je
        }
      }
    }

    function Ae(ee) {
      return Object.keys(ee.files).map((Qe => ({
        path: Qe,
        source: ee.files[Qe]
      })))
    }
    let we = Promise.resolve();

    function fe(ee) {
      const Qe = we.then(ee);
      return we = Qe.catch((() => {})), Qe
    }

    function Ne(ee, Qe) {
      return fe((async () => {
        const je = await he(ee, Qe);
        return je && void 0 === ee.preset && await ae.f.removeItem(oe), je
      }))
    }

    function Pe(ee, Qe) {
      return fe((async () => {
        const je = await (0, Ye.h)(!0);
        return !(null !== je && void 0 === je.preset && !await ae.f.setItem(oe, je)) && (null === ee ? (await Ge(), !0) : he(ee, Qe))
      }))
    }

    function me(ee) {
      return fe((async () => {
        var Qe;
        const je = null !== (Qe = await ae.f.getItem(oe)) && void 0 !== Qe ? Qe : null;
        return null !== je && await he(je, ee) ? (await ae.f.removeItem(oe), je) : null
      }))
    }
    async function pe() {
      var ee;
      return null !== (ee = await ae.f.getItem(oe)) && void 0 !== ee ? ee : null
    }

    function ce() {
      return fe((async () => {
        await ae.f.removeItem(oe)
      }))
    }

    function ve(ee, Qe) {
      return fe((async () => null === await (0, Ye.h)(!0) && he(ee, Qe)))
    }

    function Se(ee, Qe, je) {
      return fe((async () => JSON.stringify(await (0, Ye.h)()) === JSON.stringify(ee) && (null === Qe ? (await Ge(), !0) : he(Qe, je))))
    }
    async function he(ee, Qe) {
      const je = await ae.f.setItem(Ye.d, ee);
      return je && qe(ee, Qe), je
    }
    async function Ge() {
      await ae.f.removeItem(Ye.d), ae.i.removeItem(Re.d)
    }

    function Fe() {
      return fe(Ge)
    }

    function ge(ee, Qe) {
      return "active" === te(ee, Qe).kind
    }

    function te(ee, Qe) {
      var je;
      if (null === ee) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Be(ee)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (je = ee.validation) || void 0 === je ? void 0 : je.ok) && (ee.validation.failedInGame || !ee.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Qe) return {
        kind: "none",
        reason: "noCompiler"
      };
      const le = Le(ee, Qe);
      return !le && ee.validation.ok ? {
        kind: "active"
      } : void 0 !== ee.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: le ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Be(ee) {
      return !(0, Me.g)(ee.manifest.apiVersion)
    }

    function ze(ee) {
      return Ke ??= ee.Zk((0, re.shaderPackTextures)()), Ke
    }

    function Le(ee, Qe) {
      var je;
      return (null === (je = ee.validation) || void 0 === je ? void 0 : je.headerVersion) !== ze(Qe)
    }

    function Te(ee) {
      return fe((async () => {
        qe(await (0, Ye.h)(!0), ee)
      }))
    }

    function Ue() {
      return fe((async () => {
        ae.i.removeItem(Re.d)
      }))
    }

    function qe(ee, Qe) {
      null !== ee && ge(ee, Qe) && !(0, ne.shaderPackPresetTestStopsForcing)(ee) ? ae.i.setItem(Re.d, !0) : ae.i.removeItem(Re.d)
    }
  },
  8683: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => oe,
      f: () => Ae,
      h: () => Ke
    });
    var le = je(8691),
      Me = je(8699),
      ae = je(5014),
      Re = je(5225),
      ne = je(788);
    const Ye = 100,
      re = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function oe(ee) {
      var Qe;
      const je = null !== (Qe = ee.warnings) && void 0 !== Qe ? Qe : [],
        le = ee.errors.length > 0 && 0 === ee.moreErrors && ee.errors.every((ee => null !== ee.file && re.some((Qe => ee.message.includes(Qe))) && je.some((Qe => Qe.file === ee.file && Qe.line === ee.line))));
      return le ? {
        forWarnings: le,
        errors: je,
        warnings: []
      } : {
        forWarnings: le,
        errors: ee.errors,
        warnings: je
      }
    }

    function Ke(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : we();
      return ie(ee, ee.Wk(Qe, (0, ae.shaderPackTextures)()), je, le)
    }
    async function ie(ee, Qe, je, le) {
      if (Qe.errors.length > 0) return fe(ee, Qe.errors, Qe);
      const Me = await async function(ee) {
        try {
          return ee ? await (0, ne.O)(ee) : null
        } catch (Qe) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", Qe), null
        }
      }(le);
      if (!Me) return null;
      if (je && "blink" === (0, Re.e)()) return fe(ee, [], Qe);
      const ae = await async function(ee) {
        try {
          return await ee.requestDevice()
        } catch (Qe) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Qe), null
        }
      }(Me);
      if (!ae) return null;
      let Ye = !1;
      ae.lost.then((() => {
        Ye = !0
      }));
      try {
        const je = await Promise.all(Qe.validationModules.map((Qe => async function(ee, Qe, je) {
          Qe.pushErrorScope("validation");
          const le = Qe.createShaderModule({
              code: je.code
            }),
            Me = Qe.popErrorScope(),
            {
              messages: ae
            } = await le.getCompilationInfo(),
            Re = ae.filter((ee => "error" === ee.type)).map((Qe => ee.mapValidationMessage(je, Qe))),
            ne = await Me;
          ne && 0 === Re.length && Re.push({
            file: null,
            line: 0,
            message: ne.message,
            variants: [je.key]
          });
          return Re
        }(ee, ae, Qe))));
        return Ye ? null : fe(ee, ee.JRe(je.flat()), Qe)
      } catch (re) {
        return console.error("Couldn't validate the shader pack on WebGPU.", re), null
      } finally {
        ae.destroy()
      }
    }
    async function Ae(ee, Qe) {
      var je, Re;
      let ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Qe.Wk((0, Me.storedShaderPackFiles)(ee), (0, ae.shaderPackTextures)());
      if (!(0, Me.shaderPackNeedsCheck)(ee, Qe) || (0, Me.isOtherApiVersion)(ee) || null !== (je = ee.validation) && void 0 !== je && je.failedInGame) return ee;
      const Ye = await ie(Qe, ne(), (0, le.isShaderPackPreset)(ee.preset), we());
      if (!Ye) return ee;
      const re = !1 === (null === (Re = ee.validation) || void 0 === Re ? void 0 : Re.ok) && !ee.validation.fromRecheck,
        oe = {
          ...ee,
          validation: re ? Ye : {
            ...Ye,
            fromRecheck: !0
          }
        };
      return await (0, Me.replaceShaderPack)(ee, oe, Qe) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), oe
    }

    function we() {
      var ee;
      return null !== (ee = navigator.gpu) && void 0 !== ee ? ee : null
    }

    function fe(ee, Qe, je) {
      return {
        headerVersion: (0, Me.pageShaderPackValidationVersion)(ee),
        ok: 0 === Qe.length,
        errors: Qe.slice(0, Ye),
        moreErrors: Math.max(0, Qe.length - Ye),
        offInStrict: je.offInStrict,
        warnings: je.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);