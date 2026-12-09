export const id = 163;
export const ids = [163, 168];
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);