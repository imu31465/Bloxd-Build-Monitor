export const id = 196;
export const ids = [196, 204];
export const modules = {
  10138: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      SHADER_PACK_PRESETS: () => ck,
      isShaderPackPreset: () => yk,
      loadShaderPackPreset: () => Ak,
      shippedPresetOf: () => Uk,
      toStoredPreset: () => Ck,
      turnOffFailedPreset: () => Gk,
      withCurrentPreset: () => Ek
    });
    var rk = jk(10109),
      Yk = jk(10144),
      Qk = jk(5775),
      wk = jk(1249),
      Tk = jk(5727);
    const ck = ["low", "high", "ultra"];

    function yk(kk) {
      return ck.includes(kk)
    }

    function Uk(kk) {
      return yk(kk.preset) ? kk.preset : void 0
    }
    async function Ak(kk) {
      const {
        PRESET_SOURCES: Rk
      } = await jk.e(284).then((() => jk(38780)));
      return (0, rk.g)(Rk[kk])
    }

    function Ck(kk, Rk, jk) {
      return {
        ...(0, Yk.toStoredShaderPack)(kk, Rk),
        preset: jk
      }
    }
    async function Ek(kk, Rk) {
      if (!yk(kk.preset)) return kk;
      const jk = await Lk(kk.preset);
      return null === jk || Dk(kk, jk) && !(0, Tk.p)(kk.validation) ? kk : await (0, Yk.replaceShaderPack)(kk, jk, Rk) ? jk : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), kk)
    }
    async function Gk(kk) {
      var Rk, jk;
      if (!yk(kk.preset)) return;
      const rk = null !== (0, Tk.m)(kk),
        ck = rk ? await Lk(kk.preset) : null,
        Uk = await (0, Qk.h)(!0);
      if ((null === Uk || void 0 === Uk ? void 0 : Uk.preset) !== kk.preset) return;
      if (!rk && (!0 !== (null === (Rk = Uk.validation) || void 0 === Rk ? void 0 : Rk.ok) || !Dk(Uk, kk))) return;
      const Ak = null !== ck && void 0 !== ck ? ck : Uk,
        Ck = {
          clientBuild: (0, wk.h)()
        };
      await (0, Yk.replaceShaderPack)(Uk, {
        ...Ak,
        validation: {
          ...null !== (jk = Uk.validation) && void 0 !== jk ? jk : Tk.c,
          ok: !1,
          failedInGame: Ck
        }
      }, null)
    }
    async function Lk(kk) {
      try {
        return Ck(await Ak(kk), null, kk)
      } catch (Rk) {
        return console.error(`Failed to load shader pack preset ${kk}`, Rk), null
      }
    }

    function Dk(kk, Rk) {
      const jk = Object.keys(kk.files);
      return JSON.stringify(kk.manifest) === JSON.stringify(Rk.manifest) && jk.length === Object.keys(Rk.files).length && jk.every((jk => Object.hasOwn(Rk.files, jk) && kk.files[jk] === Rk.files[jk]))
    }
  },
  10109: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      g: () => Uk
    });
    var rk = jk(5760),
      Yk = jk(5754),
      Qk = jk(6178);
    const wk = 33554432,
      Tk = 1024,
      ck = 65536;
    async function yk(kk) {
      const Rk = (0, Qk.m)(kk);
      if (Rk) {
        if (Rk.size > wk) throw new Qk.b("shaderPack:loadZipTooBig", {
          megabytes: String(wk / 1048576)
        });
        return async function(kk) {
          return Ak((0, Qk.d)(kk, Tk).map((Rk => ({
            path: Rk.path,
            read: jk => (0, Qk.i)(kk, Rk, jk)
          }))))
        }(new Uint8Array(await Rk.arrayBuffer()))
      }
      return Ak(kk.map((kk => ({
        path: (0, Qk.f)(kk),
        read: Rk => async function(kk, Rk) {
          return kk.size > Rk ? null : new Uint8Array(await kk.arrayBuffer())
        }(kk, Rk)
      }))))
    }
    async function Uk(kk) {
      return Ak(Object.keys(kk).map((Rk => {
        const jk = (new TextEncoder).encode(kk[Rk]);
        return {
          path: Rk,
          read: async kk => jk.byteLength > kk ? null : jk
        }
      })))
    }
    async function Ak(kk) {
      const Rk = function(kk) {
          const Rk = kk.length > 0 ? kk[0].path.indexOf("/") : -1;
          if (-1 === Rk) return kk;
          const jk = kk[0].path.slice(0, Rk + 1);
          if (!kk.every((kk => kk.path.startsWith(jk)))) return kk;
          return kk.map((kk => ({
            ...kk,
            path: kk.path.slice(jk.length)
          })))
        }(kk.filter((kk => !(0, Qk.c)(kk.path)))),
        jk = Rk.filter((kk => "pack.json" === kk.path.toLowerCase()));
      if (0 === jk.length) throw new Qk.b("shaderPack:loadNoManifest");
      if (jk.length > 1) throw new Qk.b("shaderPack:loadDuplicateManifest");
      const wk = jk[0],
        Tk = await wk.read(ck);
      if (null === Tk) throw new Qk.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(ck / 1024)
      });
      const yk = function(kk) {
          let Rk;
          try {
            Rk = JSON.parse(kk)
          } catch (yk) {
            throw new Qk.b("shaderPack:loadManifestNotJson", {
              error: yk.message
            }, {
              cause: yk
            })
          }
          if ("object" !== typeof Rk || null === Rk || Array.isArray(Rk)) throw new Qk.b("shaderPack:loadManifestNotObject");
          const {
            apiVersion: jk,
            name: rk,
            author: wk,
            description: Tk,
            keepCircleShadows: ck
          } = Rk;
          if (void 0 === jk) throw new Qk.b("shaderPack:loadNoApiVersion", {
            version: String(Yk.e)
          });
          if (!(0, Yk.l)(jk)) throw new Qk.b("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(jk),
            version: String(Yk.e)
          });
          if ("string" !== typeof rk || "" === rk.trim()) throw new Qk.b("shaderPack:loadNoName");
          if (void 0 !== wk && null !== wk && "string" !== typeof wk) throw new Qk.b("shaderPack:loadAuthorNotString");
          if (void 0 !== Tk && null !== Tk && "string" !== typeof Tk) throw new Qk.b("shaderPack:loadDescriptionNotString");
          if (void 0 !== ck && "boolean" !== typeof ck) throw new Qk.b("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: jk,
            name: rk,
            author: "string" === typeof wk ? wk : null,
            description: "string" === typeof Tk && "" !== Tk.trim() ? Tk : null,
            keepCircleShadows: !0 === ck
          }
        }(Ck(Tk, wk.path)),
        Uk = Rk.filter((kk => kk.path.toLowerCase().endsWith(".wgsl"))).sort(((kk, Rk) => (0, rk.m)(kk.path, Rk.path)));
      if (0 === Uk.length) throw new Qk.b("shaderPack:loadNoWgsl");
      if (Uk.length > rk.d) throw new Qk.b("shaderPack:loadTooManyWgsl", {
        count: String(rk.d)
      });
      const Ak = Uk.find(((kk, Rk) => Rk > 0 && kk.path === Uk[Rk - 1].path));
      if (Ak) throw new Qk.b("shaderPack:loadDuplicatePath", {
        path: Ak.path
      });
      const Ek = [];
      let Gk = rk.h;
      for (const Yk of Uk) {
        const kk = await Yk.read(Gk);
        if (null === kk) throw new Qk.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(rk.h / 1024)
        });
        Gk -= kk.byteLength, Ek.push({
          path: Yk.path,
          source: Ck(kk, Yk.path)
        })
      }
      return {
        manifest: yk,
        files: Ek
      }
    }

    function Ck(kk, Rk) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(kk)
      } catch (jk) {
        throw new Qk.b("shaderPack:loadNotUtf8", {
          path: Rk
        }, {
          cause: jk
        })
      }
    }
  },
  10144: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      forgetOwnShaderPack: () => lk,
      forgetShaderPackActiveHint: () => Xk,
      isOtherApiVersion: () => Fk,
      isShaderPackActive: () => pk,
      loadOwnShaderPack: () => dk,
      pageShaderPackValidationVersion: () => Hk,
      reconcileStoredShaderPackHint: () => tk,
      removeShaderPack: () => Kk,
      removeShaderPackIf: () => ak,
      replaceShaderPack: () => Sk,
      restoreOwnShaderPack: () => Ik,
      saveShaderPack: () => bk,
      shaderPackNeedsCheck: () => Zk,
      storedPackOutcome: () => zk,
      storedShaderPackFiles: () => Gk,
      switchShaderPack: () => Bk,
      toStoredShaderPack: () => Ek
    });
    var rk = jk(5760),
      Yk = jk(5754),
      Qk = jk(39),
      wk = jk(5727),
      Tk = jk(1103),
      ck = jk(5784),
      yk = jk(5775),
      Uk = jk(5810);
    const Ak = "shaderPackOwn";
    let Ck = null;

    function Ek(kk, Rk, jk) {
      return {
        manifest: kk.manifest,
        files: (0, rk.x)(kk.files),
        validation: Rk,
        ...jk && {
          listing: jk
        }
      }
    }

    function Gk(kk) {
      return Object.keys(kk.files).map((Rk => ({
        path: Rk,
        source: kk.files[Rk]
      })))
    }
    let Lk = Promise.resolve();

    function Dk(kk) {
      const Rk = Lk.then(kk);
      return Lk = Rk.catch((() => {})), Rk
    }

    function bk(kk, Rk) {
      return Dk((async () => {
        const jk = await qk(kk, Rk);
        return jk && void 0 === kk.preset && await Qk.g.removeItem(Ak), jk
      }))
    }

    function Bk(kk, Rk) {
      return Dk((async () => {
        const jk = await (0, yk.h)(!0);
        return !(null !== jk && void 0 === jk.preset && !await Qk.g.setItem(Ak, jk)) && (null === kk ? (await nk(), !0) : qk(kk, Rk))
      }))
    }

    function Ik(kk) {
      return Dk((async () => {
        var Rk;
        const jk = null !== (Rk = await Qk.g.getItem(Ak)) && void 0 !== Rk ? Rk : null;
        return null !== jk && await qk(jk, kk) ? (await Qk.g.removeItem(Ak), jk) : null
      }))
    }
    async function dk() {
      var kk;
      return null !== (kk = await Qk.g.getItem(Ak)) && void 0 !== kk ? kk : null
    }

    function lk() {
      return Dk((async () => {
        await Qk.g.removeItem(Ak)
      }))
    }

    function Sk(kk, Rk, jk) {
      return Dk((async () => JSON.stringify(await (0, yk.h)()) === JSON.stringify(kk) && (null === Rk ? (await nk(), !0) : qk(Rk, jk))))
    }
    async function qk(kk, Rk) {
      const jk = await Qk.g.setItem(yk.e, kk);
      return jk && xk(kk, Rk), jk
    }
    async function nk() {
      await Qk.g.removeItem(yk.e), (0, Tk.h)(null)
    }

    function Kk() {
      return Dk(nk)
    }

    function ak(kk) {
      return Dk((async () => {
        const Rk = await (0, yk.h)(!0);
        return !(null === Rk || !kk(Rk)) && (await nk(), !0)
      }))
    }

    function pk(kk, Rk) {
      return "active" === zk(kk, Rk).kind
    }

    function zk(kk, Rk) {
      var jk;
      if (null === kk) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, wk.j)(kk)) return {
        kind: "active"
      };
      if (Fk(kk)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (jk = kk.validation) || void 0 === jk ? void 0 : jk.ok) && (kk.validation.failedInGame || !kk.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Rk) return {
        kind: "none",
        reason: "noCompiler"
      };
      const rk = Zk(kk, Rk);
      return !rk && kk.validation.ok ? {
        kind: "active"
      } : void 0 !== kk.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: rk ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Fk(kk) {
      return !(0, Yk.l)(kk.manifest.apiVersion)
    }

    function Hk(kk) {
      return Ck ??= kk.pN((0, Uk.shaderPackTextures)()), Ck
    }

    function Zk(kk, Rk) {
      var jk;
      return (null === (jk = kk.validation) || void 0 === jk ? void 0 : jk.headerVersion) !== Hk(Rk)
    }

    function tk(kk) {
      return Dk((async () => {
        const Rk = await (0, yk.h)(!0);
        (null !== kk || null !== Rk && null !== (0, wk.m)(Rk)) && xk(Rk, kk)
      }))
    }

    function Xk() {
      return Dk((async () => {
        (0, Tk.h)(null)
      }))
    }

    function xk(kk, Rk) {
      null !== kk && pk(kk, Rk) && !(0, ck.shaderPackPresetTestStopsForcing)(kk) ? (0, Tk.h)(null !== (0, wk.m)(kk) ? "builtIn" : "active") : (0, Tk.h)(null)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);