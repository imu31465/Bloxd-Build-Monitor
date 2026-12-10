export const id = 170;
export const ids = [170, 176];
export const modules = {
  8864: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      SHADER_PACK_PRESETS: () => dr,
      isShaderPackPreset: () => Rr,
      loadShaderPackPreset: () => gr,
      toStoredPreset: () => Xr,
      turnOffFailedPreset: () => Sr,
      withCurrentPreset: () => nr
    });
    var mr = or(8821),
      xr = or(8866),
      Vr = or(5223),
      Zr = or(1144);
    const dr = ["low", "high", "ultra"];

    function Rr(rr) {
      return dr.includes(rr)
    }
    async function gr(rr) {
      const {
        PRESET_SOURCES: Wr
      } = await or.e(244).then((() => or(37130)));
      return (0, mr.i)(Wr[rr])
    }

    function Xr(rr, Wr, or) {
      return {
        ...(0, xr.toStoredShaderPack)(rr, Wr),
        preset: or
      }
    }
    async function nr(rr, Wr) {
      var or;
      if (!Rr(rr.preset)) return rr;
      let mr;
      try {
        mr = Xr(await gr(rr.preset), null, rr.preset)
      } catch (nr) {
        return console.error(`Failed to load shader pack preset ${rr.preset}`, nr), rr
      }
      const Vr = null === (or = rr.validation) || void 0 === or ? void 0 : or.failedInGame,
        dr = void 0 !== Vr && (!0 === Vr || Vr.clientBuild !== (0, Zr.g)());
      return Er(rr, mr) && !dr ? rr : await (0, xr.replaceShaderPack)(rr, mr, Wr) ? mr : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), rr)
    }
    async function Sr(rr) {
      var Wr;
      const or = await (0, Vr.f)(!0);
      Rr(rr.preset) && (null === or || void 0 === or ? void 0 : or.preset) === rr.preset && !0 === (null === (Wr = or.validation) || void 0 === Wr ? void 0 : Wr.ok) && Er(or, rr) && await (0, xr.replaceShaderPack)(or, {
        ...or,
        validation: {
          ...or.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, Zr.g)()
          }
        }
      }, null)
    }

    function Er(rr, Wr) {
      const or = Object.keys(rr.files);
      return JSON.stringify(rr.manifest) === JSON.stringify(Wr.manifest) && or.length === Object.keys(Wr.files).length && or.every((or => Object.hasOwn(Wr.files, or) && rr.files[or] === Wr.files[or]))
    }
  },
  8821: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr,
      i: () => Xr
    });
    var mr = or(5211),
      xr = or(5205),
      Vr = or(5515);
    const Zr = 33554432,
      dr = 1024,
      Rr = 65536;
    async function gr(rr) {
      const Wr = (0, Vr.p)(rr);
      if (Wr) {
        if (Wr.size > Zr) throw new Vr.b("shaderPack:loadZipTooBig", {
          megabytes: String(Zr / 1048576)
        });
        return async function(rr) {
          return nr((0, Vr.e)(rr, dr).map((Wr => ({
            path: Wr.path,
            read: or => (0, Vr.m)(rr, Wr, or)
          }))))
        }(new Uint8Array(await Wr.arrayBuffer()))
      }
      return nr(rr.map((rr => ({
        path: (0, Vr.i)(rr),
        read: Wr => async function(rr, Wr) {
          return rr.size > Wr ? null : new Uint8Array(await rr.arrayBuffer())
        }(rr, Wr)
      }))))
    }
    async function Xr(rr) {
      return nr(Object.keys(rr).map((Wr => {
        const or = (new TextEncoder).encode(rr[Wr]);
        return {
          path: Wr,
          read: async rr => or.byteLength > rr ? null : or
        }
      })))
    }
    async function nr(rr) {
      const Wr = function(rr) {
          const Wr = rr.length > 0 ? rr[0].path.indexOf("/") : -1;
          if (-1 === Wr) return rr;
          const or = rr[0].path.slice(0, Wr + 1);
          if (!rr.every((rr => rr.path.startsWith(or)))) return rr;
          return rr.map((rr => ({
            ...rr,
            path: rr.path.slice(or.length)
          })))
        }(rr.filter((rr => !(0, Vr.c)(rr.path)))),
        or = Wr.filter((rr => "pack.json" === rr.path.toLowerCase()));
      if (0 === or.length) throw new Vr.b("shaderPack:loadNoManifest");
      if (or.length > 1) throw new Vr.b("shaderPack:loadDuplicateManifest");
      const Zr = or[0],
        dr = await Zr.read(Rr);
      if (null === dr) throw new Vr.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(Rr / 1024)
      });
      const gr = function(rr) {
          let Wr;
          try {
            Wr = JSON.parse(rr)
          } catch (gr) {
            throw new Vr.b("shaderPack:loadManifestNotJson", {
              error: gr.message
            }, {
              cause: gr
            })
          }
          if ("object" !== typeof Wr || null === Wr || Array.isArray(Wr)) throw new Vr.b("shaderPack:loadManifestNotObject");
          const {
            apiVersion: or,
            name: mr,
            author: Zr,
            description: dr,
            keepCircleShadows: Rr
          } = Wr;
          if (void 0 === or) throw new Vr.b("shaderPack:loadNoApiVersion", {
            version: String(xr.c)
          });
          if (!(0, xr.j)(or)) throw new Vr.b("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(or),
            version: String(xr.c)
          });
          if ("string" !== typeof mr || "" === mr.trim()) throw new Vr.b("shaderPack:loadNoName");
          if (void 0 !== Zr && null !== Zr && "string" !== typeof Zr) throw new Vr.b("shaderPack:loadAuthorNotString");
          if (void 0 !== dr && null !== dr && "string" !== typeof dr) throw new Vr.b("shaderPack:loadDescriptionNotString");
          if (void 0 !== Rr && "boolean" !== typeof Rr) throw new Vr.b("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: or,
            name: mr,
            author: "string" === typeof Zr ? Zr : null,
            description: "string" === typeof dr && "" !== dr.trim() ? dr : null,
            keepCircleShadows: !0 === Rr
          }
        }(Sr(dr, Zr.path)),
        Xr = Wr.filter((rr => rr.path.toLowerCase().endsWith(".wgsl"))).sort(((rr, Wr) => (0, mr.i)(rr.path, Wr.path)));
      if (0 === Xr.length) throw new Vr.b("shaderPack:loadNoWgsl");
      if (Xr.length > mr.b) throw new Vr.b("shaderPack:loadTooManyWgsl", {
        count: String(mr.b)
      });
      const nr = Xr.find(((rr, Wr) => Wr > 0 && rr.path === Xr[Wr - 1].path));
      if (nr) throw new Vr.b("shaderPack:loadDuplicatePath", {
        path: nr.path
      });
      const Er = [];
      let Br = mr.c;
      for (const xr of Xr) {
        const rr = await xr.read(Br);
        if (null === rr) throw new Vr.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(mr.c / 1024)
        });
        Br -= rr.byteLength, Er.push({
          path: xr.path,
          source: Sr(rr, xr.path)
        })
      }
      return {
        manifest: gr,
        files: Er
      }
    }

    function Sr(rr, Wr) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(rr)
      } catch (or) {
        throw new Vr.b("shaderPack:loadNotUtf8", {
          path: Wr
        }, {
          cause: or
        })
      }
    }
  },
  8866: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      forgetOwnShaderPack: () => Kr,
      forgetShaderPackActiveHint: () => hr,
      isOtherApiVersion: () => fr,
      isShaderPackActive: () => Cr,
      loadOwnShaderPack: () => pr,
      pageShaderPackValidationVersion: () => wr,
      reconcileStoredShaderPackHint: () => kr,
      removeShaderPack: () => ar,
      replaceShaderPack: () => lr,
      restoreOwnShaderPack: () => Dr,
      saveShaderPack: () => Ur,
      saveShaderPackIfNone: () => Lr,
      shaderPackNeedsCheck: () => Or,
      storedPackOutcome: () => Ar,
      storedShaderPackFiles: () => Er,
      switchShaderPack: () => zr,
      toStoredShaderPack: () => Sr
    });
    var mr = or(5211),
      xr = or(5205),
      Vr = or(37),
      Zr = or(1034),
      dr = or(5227),
      Rr = or(5223),
      gr = or(5236);
    const Xr = "shaderPackOwn";
    let nr = null;

    function Sr(rr, Wr, or) {
      return {
        manifest: rr.manifest,
        files: (0, mr.r)(rr.files),
        validation: Wr,
        ...or && {
          listing: or
        }
      }
    }

    function Er(rr) {
      return Object.keys(rr.files).map((Wr => ({
        path: Wr,
        source: rr.files[Wr]
      })))
    }
    let Br = Promise.resolve();

    function Nr(rr) {
      const Wr = Br.then(rr);
      return Br = Wr.catch((() => {})), Wr
    }

    function Ur(rr, Wr) {
      return Nr((async () => {
        const or = await Qr(rr, Wr);
        return or && void 0 === rr.preset && await Vr.f.removeItem(Xr), or
      }))
    }

    function zr(rr, Wr) {
      return Nr((async () => {
        const or = await (0, Rr.f)(!0);
        return !(null !== or && void 0 === or.preset && !await Vr.f.setItem(Xr, or)) && (null === rr ? (await Fr(), !0) : Qr(rr, Wr))
      }))
    }

    function Dr(rr) {
      return Nr((async () => {
        var Wr;
        const or = null !== (Wr = await Vr.f.getItem(Xr)) && void 0 !== Wr ? Wr : null;
        return null !== or && await Qr(or, rr) ? (await Vr.f.removeItem(Xr), or) : null
      }))
    }
    async function pr() {
      var rr;
      return null !== (rr = await Vr.f.getItem(Xr)) && void 0 !== rr ? rr : null
    }

    function Kr() {
      return Nr((async () => {
        await Vr.f.removeItem(Xr)
      }))
    }

    function Lr(rr, Wr) {
      return Nr((async () => null === await (0, Rr.f)(!0) && Qr(rr, Wr)))
    }

    function lr(rr, Wr, or) {
      return Nr((async () => JSON.stringify(await (0, Rr.f)()) === JSON.stringify(rr) && (null === Wr ? (await Fr(), !0) : Qr(Wr, or))))
    }
    async function Qr(rr, Wr) {
      const or = await Vr.f.setItem(Rr.b, rr);
      return or && cr(rr, Wr), or
    }
    async function Fr() {
      await Vr.f.removeItem(Rr.b), Vr.g.removeItem(Zr.d)
    }

    function ar() {
      return Nr(Fr)
    }

    function Cr(rr, Wr) {
      return "active" === Ar(rr, Wr).kind
    }

    function Ar(rr, Wr) {
      var or;
      if (null === rr) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (fr(rr)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (or = rr.validation) || void 0 === or ? void 0 : or.ok) && (rr.validation.failedInGame || !rr.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Wr) return {
        kind: "none",
        reason: "noCompiler"
      };
      const mr = Or(rr, Wr);
      return !mr && rr.validation.ok ? {
        kind: "active"
      } : void 0 !== rr.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: mr ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function fr(rr) {
      return !(0, xr.j)(rr.manifest.apiVersion)
    }

    function wr(rr) {
      return nr ??= rr.mq((0, gr.shaderPackTextures)()), nr
    }

    function Or(rr, Wr) {
      var or;
      return (null === (or = rr.validation) || void 0 === or ? void 0 : or.headerVersion) !== wr(Wr)
    }

    function kr(rr) {
      return Nr((async () => {
        cr(await (0, Rr.f)(!0), rr)
      }))
    }

    function hr() {
      return Nr((async () => {
        Vr.g.removeItem(Zr.d)
      }))
    }

    function cr(rr, Wr) {
      null !== rr && Cr(rr, Wr) && !(0, dr.shaderPackPresetTestStopsForcing)(rr) ? Vr.g.setItem(Zr.d, !0) : Vr.g.removeItem(Zr.d)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);