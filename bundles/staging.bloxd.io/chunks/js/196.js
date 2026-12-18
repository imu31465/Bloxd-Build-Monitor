export const id = 196;
export const ids = [196, 204];
export const modules = {
  10251: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      SHADER_PACK_PRESETS: () => le,
      isShaderPackPreset: () => se,
      loadShaderPackPreset: () => xe,
      shippedPresetOf: () => Qe,
      toStoredPreset: () => Re,
      turnOffFailedPreset: () => me,
      withCurrentPreset: () => Le
    });
    var Me = Ne(10212),
      qe = Ne(10258),
      ye = Ne(5822),
      Ye = Ne(1244),
      te = Ne(5773);
    const le = ["low", "high", "ultra"];

    function se(ee) {
      return le.includes(ee)
    }

    function Qe(ee) {
      return se(ee.preset) ? ee.preset : void 0
    }
    async function xe(ee) {
      const {
        PRESET_SOURCES: Pe
      } = await Ne.e(284).then((() => Ne(38555)));
      return (0, Me.f)(Pe[ee])
    }

    function Re(ee, Pe, Ne) {
      return {
        ...(0, qe.toStoredShaderPack)(ee, Pe),
        preset: Ne
      }
    }
    async function Le(ee, Pe) {
      if (!se(ee.preset)) return ee;
      const Ne = await he(ee.preset);
      return null === Ne || ue(ee, Ne) && !(0, te.s)(ee.validation) ? ee : await (0, qe.replaceShaderPack)(ee, Ne, Pe) ? Ne : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ee)
    }
    async function me(ee) {
      var Pe, Ne;
      if (!se(ee.preset)) return;
      const Me = null !== (0, te.m)(ee),
        le = Me ? await he(ee.preset) : null,
        Qe = await (0, ye.f)(!0);
      if ((null === Qe || void 0 === Qe ? void 0 : Qe.preset) !== ee.preset) return;
      if (!Me && (!0 !== (null === (Pe = Qe.validation) || void 0 === Pe ? void 0 : Pe.ok) || !ue(Qe, ee))) return;
      const xe = null !== le && void 0 !== le ? le : Qe,
        Re = {
          clientBuild: (0, Ye.f)()
        };
      await (0, qe.replaceShaderPack)(Qe, {
        ...xe,
        validation: {
          ...null !== (Ne = Qe.validation) && void 0 !== Ne ? Ne : te.e,
          ok: !1,
          failedInGame: Re
        }
      }, null)
    }
    async function he(ee) {
      try {
        return Re(await xe(ee), null, ee)
      } catch (Pe) {
        return console.error(`Failed to load shader pack preset ${ee}`, Pe), null
      }
    }

    function ue(ee, Pe) {
      const Ne = Object.keys(ee.files);
      return JSON.stringify(ee.manifest) === JSON.stringify(Pe.manifest) && Ne.length === Object.keys(Pe.files).length && Ne.every((Ne => Object.hasOwn(Pe.files, Ne) && ee.files[Ne] === Pe.files[Ne]))
    }
  },
  10212: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => se,
      f: () => Qe
    });
    var Me = Ne(5816),
      qe = Ne(5808),
      ye = Ne(6202);
    const Ye = 33554432,
      te = 1024,
      le = 65536;
    async function se(ee) {
      const Pe = (0, ye.o)(ee);
      if (Pe) {
        if (Pe.size > Ye) throw new ye.d("shaderPack:loadZipTooBig", {
          megabytes: String(Ye / 1048576)
        });
        return async function(ee) {
          return xe((0, ye.h)(ee, te).map((Pe => ({
            path: Pe.path,
            read: Ne => (0, ye.l)(ee, Pe, Ne)
          }))))
        }(new Uint8Array(await Pe.arrayBuffer()))
      }
      return xe(ee.map((ee => ({
        path: (0, ye.k)(ee),
        read: Pe => async function(ee, Pe) {
          return ee.size > Pe ? null : new Uint8Array(await ee.arrayBuffer())
        }(ee, Pe)
      }))))
    }
    async function Qe(ee) {
      return xe(Object.keys(ee).map((Pe => {
        const Ne = (new TextEncoder).encode(ee[Pe]);
        return {
          path: Pe,
          read: async ee => Ne.byteLength > ee ? null : Ne
        }
      })))
    }
    async function xe(ee) {
      const Pe = function(ee) {
          const Pe = ee.length > 0 ? ee[0].path.indexOf("/") : -1;
          if (-1 === Pe) return ee;
          const Ne = ee[0].path.slice(0, Pe + 1);
          if (!ee.every((ee => ee.path.startsWith(Ne)))) return ee;
          return ee.map((ee => ({
            ...ee,
            path: ee.path.slice(Ne.length)
          })))
        }(ee.filter((ee => !(0, ye.e)(ee.path)))),
        Ne = Pe.filter((ee => "pack.json" === ee.path.toLowerCase()));
      if (0 === Ne.length) throw new ye.d("shaderPack:loadNoManifest");
      if (Ne.length > 1) throw new ye.d("shaderPack:loadDuplicateManifest");
      const Ye = Ne[0],
        te = await Ye.read(le);
      if (null === te) throw new ye.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(le / 1024)
      });
      const se = function(ee) {
          let Pe;
          try {
            Pe = JSON.parse(ee)
          } catch (se) {
            throw new ye.d("shaderPack:loadManifestNotJson", {
              error: se.message
            }, {
              cause: se
            })
          }
          if ("object" !== typeof Pe || null === Pe || Array.isArray(Pe)) throw new ye.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Ne,
            name: Me,
            author: Ye,
            description: te,
            keepCircleShadows: le
          } = Pe;
          if (void 0 === Ne) throw new ye.d("shaderPack:loadNoApiVersion", {
            version: String(qe.e)
          });
          if (!(0, qe.i)(Ne)) throw new ye.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Ne),
            version: String(qe.e)
          });
          if ("string" !== typeof Me || "" === Me.trim()) throw new ye.d("shaderPack:loadNoName");
          if (void 0 !== Ye && null !== Ye && "string" !== typeof Ye) throw new ye.d("shaderPack:loadAuthorNotString");
          if (void 0 !== te && null !== te && "string" !== typeof te) throw new ye.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== le && "boolean" !== typeof le) throw new ye.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Ne,
            name: Me,
            author: "string" === typeof Ye ? Ye : null,
            description: "string" === typeof te && "" !== te.trim() ? te : null,
            keepCircleShadows: !0 === le
          }
        }(Re(te, Ye.path)),
        Qe = Pe.filter((ee => ee.path.toLowerCase().endsWith(".wgsl"))).sort(((ee, Pe) => (0, Me.l)(ee.path, Pe.path)));
      if (0 === Qe.length) throw new ye.d("shaderPack:loadNoWgsl");
      if (Qe.length > Me.c) throw new ye.d("shaderPack:loadTooManyWgsl", {
        count: String(Me.c)
      });
      const xe = Qe.find(((ee, Pe) => Pe > 0 && ee.path === Qe[Pe - 1].path));
      if (xe) throw new ye.d("shaderPack:loadDuplicatePath", {
        path: xe.path
      });
      const Le = [];
      let me = Me.e;
      for (const qe of Qe) {
        const ee = await qe.read(me);
        if (null === ee) throw new ye.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(Me.e / 1024)
        });
        me -= ee.byteLength, Le.push({
          path: qe.path,
          source: Re(ee, qe.path)
        })
      }
      return {
        manifest: se,
        files: Le
      }
    }

    function Re(ee, Pe) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ee)
      } catch (Ne) {
        throw new ye.d("shaderPack:loadNotUtf8", {
          path: Pe
        }, {
          cause: Ne
        })
      }
    }
  },
  10258: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      forgetOwnShaderPack: () => Fe,
      forgetShaderPackActiveHint: () => Ae,
      isOtherApiVersion: () => De,
      isShaderPackActive: () => We,
      loadOwnShaderPack: () => Ve,
      pageShaderPackValidationVersion: () => Je,
      reconcileStoredShaderPackHint: () => pe,
      removeShaderPack: () => Ke,
      removeShaderPackIf: () => ze,
      replaceShaderPack: () => Se,
      restoreOwnShaderPack: () => de,
      saveShaderPack: () => He,
      shaderPackNeedsCheck: () => ve,
      storedPackOutcome: () => ke,
      storedShaderPackFiles: () => me,
      switchShaderPack: () => Xe,
      toStoredShaderPack: () => Le
    });
    var Me = Ne(5816),
      qe = Ne(5808),
      ye = Ne(37),
      Ye = Ne(5773),
      te = Ne(1091),
      le = Ne(5829),
      se = Ne(5822),
      Qe = Ne(5842);
    const xe = "shaderPackOwn";
    let Re = null;

    function Le(ee, Pe, Ne) {
      return {
        manifest: ee.manifest,
        files: (0, Me.v)(ee.files),
        validation: Pe,
        ...Ne && {
          listing: Ne
        }
      }
    }

    function me(ee) {
      return Object.keys(ee.files).map((Pe => ({
        path: Pe,
        source: ee.files[Pe]
      })))
    }
    let he = Promise.resolve();

    function ue(ee) {
      const Pe = he.then(ee);
      return he = Pe.catch((() => {})), Pe
    }

    function He(ee, Pe) {
      return ue((async () => {
        const Ne = await Ze(ee, Pe);
        return Ne && void 0 === ee.preset && await ye.i.removeItem(xe), Ne
      }))
    }

    function Xe(ee, Pe) {
      return ue((async () => {
        const Ne = await (0, se.f)(!0);
        return !(null !== Ne && void 0 === Ne.preset && !await ye.i.setItem(xe, Ne)) && (null === ee ? (await je(), !0) : Ze(ee, Pe))
      }))
    }

    function de(ee) {
      return ue((async () => {
        var Pe;
        const Ne = null !== (Pe = await ye.i.getItem(xe)) && void 0 !== Pe ? Pe : null;
        return null !== Ne && await Ze(Ne, ee) ? (await ye.i.removeItem(xe), Ne) : null
      }))
    }
    async function Ve() {
      var ee;
      return null !== (ee = await ye.i.getItem(xe)) && void 0 !== ee ? ee : null
    }

    function Fe() {
      return ue((async () => {
        await ye.i.removeItem(xe)
      }))
    }

    function Se(ee, Pe, Ne) {
      return ue((async () => JSON.stringify(await (0, se.f)()) === JSON.stringify(ee) && (null === Pe ? (await je(), !0) : Ze(Pe, Ne))))
    }
    async function Ze(ee, Pe) {
      const Ne = await ye.i.setItem(se.d, ee);
      return Ne && ne(ee, Pe), Ne
    }
    async function je() {
      await ye.i.removeItem(se.d), (0, te.l)(null)
    }

    function Ke() {
      return ue(je)
    }

    function ze(ee) {
      return ue((async () => {
        const Pe = await (0, se.f)(!0);
        return !(null === Pe || !ee(Pe)) && (await je(), !0)
      }))
    }

    function We(ee, Pe) {
      return "active" === ke(ee, Pe).kind
    }

    function ke(ee, Pe) {
      var Ne;
      if (null === ee) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, Ye.l)(ee)) return {
        kind: "active"
      };
      if (De(ee)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Ne = ee.validation) || void 0 === Ne ? void 0 : Ne.ok) && (ee.validation.failedInGame || !ee.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Pe) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Me = ve(ee, Pe);
      return !Me && ee.validation.ok ? {
        kind: "active"
      } : void 0 !== ee.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Me ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function De(ee) {
      return !(0, qe.i)(ee.manifest.apiVersion)
    }

    function Je(ee) {
      return Re ??= ee.jU((0, Qe.shaderPackTextures)()), Re
    }

    function ve(ee, Pe) {
      var Ne;
      return (null === (Ne = ee.validation) || void 0 === Ne ? void 0 : Ne.headerVersion) !== Je(Pe)
    }

    function pe(ee) {
      return ue((async () => {
        const Pe = await (0, se.f)(!0);
        (null !== ee || null !== Pe && null !== (0, Ye.m)(Pe)) && ne(Pe, ee)
      }))
    }

    function Ae() {
      return ue((async () => {
        (0, te.l)(null)
      }))
    }

    function ne(ee, Pe) {
      null !== ee && We(ee, Pe) && !(0, le.shaderPackPresetTestStopsForcing)(ee) ? (0, te.l)(null !== (0, Ye.m)(ee) ? "builtIn" : "active") : (0, te.l)(null)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);