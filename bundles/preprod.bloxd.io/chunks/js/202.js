export const id = 202;
export const ids = [202, 210];
export const modules = {
  11193: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      SHADER_PACK_PRESETS: () => Gk,
      isShaderPackPreset: () => Vk,
      loadShaderPackPreset: () => dk,
      shippedPresetOf: () => Yk,
      toStoredPreset: () => uk,
      turnOffFailedPreset: () => Qk,
      withCurrentPreset: () => Kk
    });
    var Xk = Ck(11162),
      Sk = Ck(11200),
      Tk = Ck(11207),
      wk = Ck(1244),
      ik = Ck(6471);
    const Gk = ["low", "high", "ultra"];

    function Vk(kk) {
      return Gk.includes(kk)
    }

    function Yk(kk) {
      return Vk(kk.preset) ? kk.preset : void 0
    }
    async function dk(kk) {
      const {
        PRESET_SOURCES: ek
      } = await Ck.e(341).then((() => Ck(44569)));
      return (0, Xk.c)(ek[kk])
    }

    function uk(kk, ek, Ck) {
      return {
        ...(0, Sk.toStoredShaderPack)(kk, ek),
        preset: Ck
      }
    }
    async function Kk(kk, ek) {
      if (!Vk(kk.preset)) return kk;
      const Ck = await Jk(kk.preset);
      return null === Ck || Pk(kk, Ck) && !(0, ik.s)(kk.validation) ? kk : await (0, Sk.replaceShaderPack)(kk, Ck, ek) ? Ck : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), kk)
    }
    async function Qk(kk) {
      var ek, Ck;
      if (!Vk(kk.preset)) return;
      const Xk = null !== (0, ik.k)(kk),
        Gk = Xk ? await Jk(kk.preset) : null,
        Yk = await (0, Tk.e)(!0);
      if ((null === Yk || void 0 === Yk ? void 0 : Yk.preset) !== kk.preset) return;
      if (!Xk && (!0 !== (null === (ek = Yk.validation) || void 0 === ek ? void 0 : ek.ok) || !Pk(Yk, kk))) return;
      const dk = null !== Gk && void 0 !== Gk ? Gk : Yk,
        uk = {
          clientBuild: (0, wk.h)()
        };
      await (0, Sk.replaceShaderPack)(Yk, {
        ...dk,
        validation: {
          ...null !== (Ck = Yk.validation) && void 0 !== Ck ? Ck : ik.c,
          ok: !1,
          failedInGame: uk
        }
      }, null)
    }
    async function Jk(kk) {
      try {
        return uk(await dk(kk), null, kk)
      } catch (ek) {
        return console.error(`Failed to load shader pack preset ${kk}`, ek), null
      }
    }

    function Pk(kk, ek) {
      const Ck = Object.keys(kk.files);
      return JSON.stringify(kk.manifest) === JSON.stringify(ek.manifest) && Ck.length === Object.keys(ek.files).length && Ck.every((Ck => Object.hasOwn(ek.files, Ck) && kk.files[Ck] === ek.files[Ck]))
    }
  },
  11162: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Vk,
      c: () => Yk
    });
    var Xk = Ck(8863),
      Sk = Ck(8856),
      Tk = Ck(6782);
    const wk = 33554432,
      ik = 1024,
      Gk = 65536;
    async function Vk(kk) {
      const ek = (0, Tk.p)(kk);
      if (ek) {
        if (ek.size > wk) throw new Tk.c("shaderPack:loadZipTooBig", {
          megabytes: String(wk / 1048576)
        });
        return async function(kk) {
          return dk((0, Tk.f)(kk, ik).map((ek => ({
            path: ek.path,
            read: Ck => (0, Tk.l)(kk, ek, Ck)
          }))))
        }(new Uint8Array(await ek.arrayBuffer()))
      }
      return dk(kk.map((kk => ({
        path: (0, Tk.j)(kk),
        read: ek => async function(kk, ek) {
          return kk.size > ek ? null : new Uint8Array(await kk.arrayBuffer())
        }(kk, ek)
      }))))
    }
    async function Yk(kk) {
      return dk(Object.keys(kk).map((ek => {
        const Ck = (new TextEncoder).encode(kk[ek]);
        return {
          path: ek,
          read: async kk => Ck.byteLength > kk ? null : Ck
        }
      })))
    }
    async function dk(kk) {
      const ek = function(kk) {
          const ek = kk.length > 0 ? kk[0].path.indexOf("/") : -1;
          if (-1 === ek) return kk;
          const Ck = kk[0].path.slice(0, ek + 1);
          if (!kk.every((kk => kk.path.startsWith(Ck)))) return kk;
          return kk.map((kk => ({
            ...kk,
            path: kk.path.slice(Ck.length)
          })))
        }(kk.filter((kk => !(0, Tk.d)(kk.path)))),
        Ck = ek.filter((kk => "pack.json" === kk.path.toLowerCase()));
      if (0 === Ck.length) throw new Tk.c("shaderPack:loadNoManifest");
      if (Ck.length > 1) throw new Tk.c("shaderPack:loadDuplicateManifest");
      const wk = Ck[0],
        ik = await wk.read(Gk);
      if (null === ik) throw new Tk.c("shaderPack:loadManifestTooBig", {
        kilobytes: String(Gk / 1024)
      });
      const Vk = function(kk) {
          let ek;
          try {
            ek = JSON.parse(kk)
          } catch (Vk) {
            throw new Tk.c("shaderPack:loadManifestNotJson", {
              error: Vk.message
            }, {
              cause: Vk
            })
          }
          if ("object" !== typeof ek || null === ek || Array.isArray(ek)) throw new Tk.c("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Ck,
            name: Xk,
            author: wk,
            description: ik,
            keepCircleShadows: Gk
          } = ek;
          if (void 0 === Ck) throw new Tk.c("shaderPack:loadNoApiVersion", {
            version: String(Sk.b)
          });
          if (!(0, Sk.e)(Ck)) throw new Tk.c("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Ck),
            version: String(Sk.b)
          });
          if ("string" !== typeof Xk || "" === Xk.trim()) throw new Tk.c("shaderPack:loadNoName");
          if (void 0 !== wk && null !== wk && "string" !== typeof wk) throw new Tk.c("shaderPack:loadAuthorNotString");
          if (void 0 !== ik && null !== ik && "string" !== typeof ik) throw new Tk.c("shaderPack:loadDescriptionNotString");
          if (void 0 !== Gk && "boolean" !== typeof Gk) throw new Tk.c("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Ck,
            name: Xk,
            author: "string" === typeof wk ? wk : null,
            description: "string" === typeof ik && "" !== ik.trim() ? ik : null,
            keepCircleShadows: !0 === Gk
          }
        }(uk(ik, wk.path)),
        Yk = ek.filter((kk => kk.path.toLowerCase().endsWith(".wgsl"))).sort(((kk, ek) => (0, Xk.o)(kk.path, ek.path)));
      if (0 === Yk.length) throw new Tk.c("shaderPack:loadNoWgsl");
      if (Yk.length > Xk.d) throw new Tk.c("shaderPack:loadTooManyWgsl", {
        count: String(Xk.d)
      });
      const dk = Yk.find(((kk, ek) => ek > 0 && kk.path === Yk[ek - 1].path));
      if (dk) throw new Tk.c("shaderPack:loadDuplicatePath", {
        path: dk.path
      });
      const Kk = [];
      let Qk = Xk.h;
      for (const Sk of Yk) {
        const kk = await Sk.read(Qk);
        if (null === kk) throw new Tk.c("shaderPack:loadSourceTooBig", {
          kilobytes: String(Xk.h / 1024)
        });
        Qk -= kk.byteLength, Kk.push({
          path: Sk.path,
          source: uk(kk, Sk.path)
        })
      }
      return {
        manifest: Vk,
        files: Kk
      }
    }

    function uk(kk, ek) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(kk)
      } catch (Ck) {
        throw new Tk.c("shaderPack:loadNotUtf8", {
          path: ek
        }, {
          cause: Ck
        })
      }
    }
  },
  11200: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      forgetOwnShaderPack: () => Uk,
      forgetShaderPackActiveHint: () => jk,
      isOtherApiVersion: () => qk,
      isShaderPackActive: () => Zk,
      loadOwnShaderPack: () => yk,
      pageShaderPackValidationVersion: () => bk,
      reconcileStoredShaderPackHint: () => Mk,
      removeShaderPack: () => nk,
      removeShaderPackIf: () => fk,
      replaceShaderPack: () => Rk,
      restoreOwnShaderPack: () => Ak,
      saveShaderPack: () => xk,
      shaderPackNeedsCheck: () => rk,
      storedPackOutcome: () => ak,
      storedShaderPackFiles: () => Qk,
      switchShaderPack: () => ck,
      toStoredShaderPack: () => Kk
    });
    var Xk = Ck(8863),
      Sk = Ck(8856),
      Tk = Ck(34),
      wk = Ck(6471),
      ik = Ck(1108),
      Gk = Ck(6439),
      Vk = Ck(11207),
      Yk = Ck(11176);
    const dk = "shaderPackOwn";
    let uk = null;

    function Kk(kk, ek, Ck) {
      return {
        manifest: kk.manifest,
        files: (0, Xk.z)(kk.files),
        validation: ek,
        ...Ck && {
          listing: Ck
        }
      }
    }

    function Qk(kk) {
      return Object.keys(kk.files).map((ek => ({
        path: ek,
        source: kk.files[ek]
      })))
    }
    let Jk = Promise.resolve();

    function Pk(kk) {
      const ek = Jk.then(kk);
      return Jk = ek.catch((() => {})), ek
    }

    function xk(kk, ek) {
      return Pk((async () => {
        const Ck = await lk(kk, ek);
        return Ck && void 0 === kk.preset && await Tk.d.removeItem(dk), Ck
      }))
    }

    function ck(kk, ek) {
      return Pk((async () => {
        const Ck = await (0, Vk.e)(!0);
        return !(null !== Ck && void 0 === Ck.preset && !await Tk.d.setItem(dk, Ck)) && (null === kk ? (await pk(), !0) : lk(kk, ek))
      }))
    }

    function Ak(kk) {
      return Pk((async () => {
        var ek;
        const Ck = null !== (ek = await Tk.d.getItem(dk)) && void 0 !== ek ? ek : null;
        return null !== Ck && await lk(Ck, kk) ? (await Tk.d.removeItem(dk), Ck) : null
      }))
    }
    async function yk() {
      var kk;
      return null !== (kk = await Tk.d.getItem(dk)) && void 0 !== kk ? kk : null
    }

    function Uk() {
      return Pk((async () => {
        await Tk.d.removeItem(dk)
      }))
    }

    function Rk(kk, ek, Ck) {
      return Pk((async () => JSON.stringify(await (0, Vk.e)()) === JSON.stringify(kk) && (null === ek ? (await pk(), !0) : lk(ek, Ck))))
    }
    async function lk(kk, ek) {
      const Ck = await Tk.d.setItem(Vk.c, kk);
      return Ck && Lk(kk, ek), Ck
    }
    async function pk() {
      await Tk.d.removeItem(Vk.c), (0, ik.j)(null)
    }

    function nk() {
      return Pk(pk)
    }

    function fk(kk) {
      return Pk((async () => {
        const ek = await (0, Vk.e)(!0);
        return !(null === ek || !kk(ek)) && (await pk(), !0)
      }))
    }

    function Zk(kk, ek) {
      return "active" === ak(kk, ek).kind
    }

    function ak(kk, ek) {
      var Ck;
      if (null === kk) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, wk.h)(kk)) return {
        kind: "active"
      };
      if (qk(kk)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Ck = kk.validation) || void 0 === Ck ? void 0 : Ck.ok) && (kk.validation.failedInGame || !kk.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ek) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Xk = rk(kk, ek);
      return !Xk && kk.validation.ok ? {
        kind: "active"
      } : void 0 !== kk.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Xk ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function qk(kk) {
      return !(0, Sk.e)(kk.manifest.apiVersion)
    }

    function bk(kk) {
      return uk ??= kk.lE((0, Yk.shaderPackTextures)()), uk
    }

    function rk(kk, ek) {
      var Ck;
      return (null === (Ck = kk.validation) || void 0 === Ck ? void 0 : Ck.headerVersion) !== bk(ek)
    }

    function Mk(kk) {
      return Pk((async () => {
        const ek = await (0, Vk.e)(!0);
        (null !== kk || null !== ek && null !== (0, wk.k)(ek)) && Lk(ek, kk)
      }))
    }

    function jk() {
      return Pk((async () => {
        (0, ik.j)(null)
      }))
    }

    function Lk(kk, ek) {
      null !== kk && Zk(kk, ek) && !(0, Gk.shaderPackPresetTestStopsForcing)(kk) ? (0, ik.j)(null !== (0, wk.k)(kk) ? "builtIn" : "active") : (0, ik.j)(null)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);