export const id = 175;
export const ids = [175, 183];
export const modules = {
  9309: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      SHADER_PACK_PRESETS: () => ap,
      isShaderPackPreset: () => Bp,
      loadShaderPackPreset: () => lp,
      shippedPresetOf: () => Ip,
      toStoredPreset: () => bp,
      turnOffFailedPreset: () => qp,
      withCurrentPreset: () => jp
    });
    var Zp = gp(9281),
      Tp = gp(9314),
      zp = gp(5617),
      Op = gp(1281),
      Dp = gp(5583);
    const ap = ["low", "high", "ultra"];

    function Bp(pp) {
      return ap.includes(pp)
    }

    function Ip(pp) {
      return Bp(pp.preset) ? pp.preset : void 0
    }
    async function lp(pp) {
      const {
        PRESET_SOURCES: op
      } = await gp.e(261).then((() => gp(37712)));
      return (0, Zp.h)(op[pp])
    }

    function bp(pp, op, gp) {
      return {
        ...(0, Tp.toStoredShaderPack)(pp, op),
        preset: gp
      }
    }
    async function jp(pp, op) {
      if (!Bp(pp.preset)) return pp;
      const gp = await Cp(pp.preset);
      return null === gp || ip(pp, gp) && !(0, Dp.k)(pp.validation) ? pp : await (0, Tp.replaceShaderPack)(pp, gp, op) ? gp : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), pp)
    }
    async function qp(pp) {
      var op, gp;
      if (!Bp(pp.preset)) return;
      const Zp = null !== (0, Dp.g)(pp),
        ap = Zp ? await Cp(pp.preset) : null,
        Ip = await (0, zp.c)(!0);
      if ((null === Ip || void 0 === Ip ? void 0 : Ip.preset) !== pp.preset) return;
      if (!Zp && (!0 !== (null === (op = Ip.validation) || void 0 === op ? void 0 : op.ok) || !ip(Ip, pp))) return;
      const lp = null !== ap && void 0 !== ap ? ap : Ip,
        bp = {
          clientBuild: (0, Op.f)()
        };
      await (0, Tp.replaceShaderPack)(Ip, {
        ...lp,
        validation: {
          ...null !== (gp = Ip.validation) && void 0 !== gp ? gp : Dp.b,
          ok: !1,
          failedInGame: bp
        }
      }, null)
    }
    async function Cp(pp) {
      try {
        return bp(await lp(pp), null, pp)
      } catch (op) {
        return console.error(`Failed to load shader pack preset ${pp}`, op), null
      }
    }

    function ip(pp, op) {
      const gp = Object.keys(pp.files);
      return JSON.stringify(pp.manifest) === JSON.stringify(op.manifest) && gp.length === Object.keys(op.files).length && gp.every((gp => Object.hasOwn(op.files, gp) && pp.files[gp] === op.files[gp]))
    }
  },
  9281: (pp, op, gp) => {
    gp.d(op, {
      e: () => Bp,
      h: () => Ip
    });
    var Zp = gp(5610),
      Tp = gp(5607),
      zp = gp(5942);
    const Op = 33554432,
      Dp = 1024,
      ap = 65536;
    async function Bp(pp) {
      const op = (0, zp.o)(pp);
      if (op) {
        if (op.size > Op) throw new zp.d("shaderPack:loadZipTooBig", {
          megabytes: String(Op / 1048576)
        });
        return async function(pp) {
          return lp((0, zp.f)(pp, Dp).map((op => ({
            path: op.path,
            read: gp => (0, zp.k)(pp, op, gp)
          }))))
        }(new Uint8Array(await op.arrayBuffer()))
      }
      return lp(pp.map((pp => ({
        path: (0, zp.h)(pp),
        read: op => async function(pp, op) {
          return pp.size > op ? null : new Uint8Array(await pp.arrayBuffer())
        }(pp, op)
      }))))
    }
    async function Ip(pp) {
      return lp(Object.keys(pp).map((op => {
        const gp = (new TextEncoder).encode(pp[op]);
        return {
          path: op,
          read: async pp => gp.byteLength > pp ? null : gp
        }
      })))
    }
    async function lp(pp) {
      const op = function(pp) {
          const op = pp.length > 0 ? pp[0].path.indexOf("/") : -1;
          if (-1 === op) return pp;
          const gp = pp[0].path.slice(0, op + 1);
          if (!pp.every((pp => pp.path.startsWith(gp)))) return pp;
          return pp.map((pp => ({
            ...pp,
            path: pp.path.slice(gp.length)
          })))
        }(pp.filter((pp => !(0, zp.e)(pp.path)))),
        gp = op.filter((pp => "pack.json" === pp.path.toLowerCase()));
      if (0 === gp.length) throw new zp.d("shaderPack:loadNoManifest");
      if (gp.length > 1) throw new zp.d("shaderPack:loadDuplicateManifest");
      const Op = gp[0],
        Dp = await Op.read(ap);
      if (null === Dp) throw new zp.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(ap / 1024)
      });
      const Bp = function(pp) {
          let op;
          try {
            op = JSON.parse(pp)
          } catch (Bp) {
            throw new zp.d("shaderPack:loadManifestNotJson", {
              error: Bp.message
            }, {
              cause: Bp
            })
          }
          if ("object" !== typeof op || null === op || Array.isArray(op)) throw new zp.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: gp,
            name: Zp,
            author: Op,
            description: Dp,
            keepCircleShadows: ap
          } = op;
          if (void 0 === gp) throw new zp.d("shaderPack:loadNoApiVersion", {
            version: String(Tp.b)
          });
          if (!(0, Tp.e)(gp)) throw new zp.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(gp),
            version: String(Tp.b)
          });
          if ("string" !== typeof Zp || "" === Zp.trim()) throw new zp.d("shaderPack:loadNoName");
          if (void 0 !== Op && null !== Op && "string" !== typeof Op) throw new zp.d("shaderPack:loadAuthorNotString");
          if (void 0 !== Dp && null !== Dp && "string" !== typeof Dp) throw new zp.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== ap && "boolean" !== typeof ap) throw new zp.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: gp,
            name: Zp,
            author: "string" === typeof Op ? Op : null,
            description: "string" === typeof Dp && "" !== Dp.trim() ? Dp : null,
            keepCircleShadows: !0 === ap
          }
        }(bp(Dp, Op.path)),
        Ip = op.filter((pp => pp.path.toLowerCase().endsWith(".wgsl"))).sort(((pp, op) => (0, Zp.r)(pp.path, op.path)));
      if (0 === Ip.length) throw new zp.d("shaderPack:loadNoWgsl");
      if (Ip.length > Zp.e) throw new zp.d("shaderPack:loadTooManyWgsl", {
        count: String(Zp.e)
      });
      const lp = Ip.find(((pp, op) => op > 0 && pp.path === Ip[op - 1].path));
      if (lp) throw new zp.d("shaderPack:loadDuplicatePath", {
        path: lp.path
      });
      const jp = [];
      let qp = Zp.i;
      for (const Tp of Ip) {
        const pp = await Tp.read(qp);
        if (null === pp) throw new zp.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(Zp.i / 1024)
        });
        qp -= pp.byteLength, jp.push({
          path: Tp.path,
          source: bp(pp, Tp.path)
        })
      }
      return {
        manifest: Bp,
        files: jp
      }
    }

    function bp(pp, op) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(pp)
      } catch (gp) {
        throw new zp.d("shaderPack:loadNotUtf8", {
          path: op
        }, {
          cause: gp
        })
      }
    }
  },
  9314: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      forgetOwnShaderPack: () => vp,
      forgetShaderPackActiveHint: () => mp,
      isOtherApiVersion: () => kp,
      isShaderPackActive: () => Jp,
      loadOwnShaderPack: () => Vp,
      pageShaderPackValidationVersion: () => Mp,
      reconcileStoredShaderPackHint: () => Xp,
      removeShaderPack: () => yp,
      removeShaderPackIf: () => sp,
      replaceShaderPack: () => Rp,
      restoreOwnShaderPack: () => dp,
      saveShaderPack: () => Up,
      saveShaderPackIfNone: () => Sp,
      shaderPackNeedsCheck: () => np,
      storedPackOutcome: () => Lp,
      storedShaderPackFiles: () => qp,
      switchShaderPack: () => rp,
      toStoredShaderPack: () => jp
    });
    var Zp = gp(5610),
      Tp = gp(5607),
      zp = gp(33),
      Op = gp(5583),
      Dp = gp(1150),
      ap = gp(5626),
      Bp = gp(5617),
      Ip = gp(5635);
    const lp = "shaderPackOwn";
    let bp = null;

    function jp(pp, op, gp) {
      return {
        manifest: pp.manifest,
        files: (0, Zp.C)(pp.files),
        validation: op,
        ...gp && {
          listing: gp
        }
      }
    }

    function qp(pp) {
      return Object.keys(pp.files).map((op => ({
        path: op,
        source: pp.files[op]
      })))
    }
    let Cp = Promise.resolve();

    function ip(pp) {
      const op = Cp.then(pp);
      return Cp = op.catch((() => {})), op
    }

    function Up(pp, op) {
      return ip((async () => {
        const gp = await Fp(pp, op);
        return gp && void 0 === pp.preset && await zp.h.removeItem(lp), gp
      }))
    }

    function rp(pp, op) {
      return ip((async () => {
        const gp = await (0, Bp.c)(!0);
        return !(null !== gp && void 0 === gp.preset && !await zp.h.setItem(lp, gp)) && (null === pp ? (await Ap(), !0) : Fp(pp, op))
      }))
    }

    function dp(pp) {
      return ip((async () => {
        var op;
        const gp = null !== (op = await zp.h.getItem(lp)) && void 0 !== op ? op : null;
        return null !== gp && await Fp(gp, pp) ? (await zp.h.removeItem(lp), gp) : null
      }))
    }
    async function Vp() {
      var pp;
      return null !== (pp = await zp.h.getItem(lp)) && void 0 !== pp ? pp : null
    }

    function vp() {
      return ip((async () => {
        await zp.h.removeItem(lp)
      }))
    }

    function Sp(pp, op) {
      return ip((async () => null === await (0, Bp.c)(!0) && Fp(pp, op)))
    }

    function Rp(pp, op, gp) {
      return ip((async () => JSON.stringify(await (0, Bp.c)()) === JSON.stringify(pp) && (null === op ? (await Ap(), !0) : Fp(op, gp))))
    }
    async function Fp(pp, op) {
      const gp = await zp.h.setItem(Bp.b, pp);
      return gp && Wp(pp, op), gp
    }
    async function Ap() {
      await zp.h.removeItem(Bp.b), (0, Dp.f)(null)
    }

    function yp() {
      return ip(Ap)
    }

    function sp(pp) {
      return ip((async () => {
        const op = await (0, Bp.c)(!0);
        return !(null === op || !pp(op)) && (await Ap(), !0)
      }))
    }

    function Jp(pp, op) {
      return "active" === Lp(pp, op).kind
    }

    function Lp(pp, op) {
      var gp;
      if (null === pp) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, Op.c)(pp)) return {
        kind: "active"
      };
      if (kp(pp)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (gp = pp.validation) || void 0 === gp ? void 0 : gp.ok) && (pp.validation.failedInGame || !pp.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === op) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Zp = np(pp, op);
      return !Zp && pp.validation.ok ? {
        kind: "active"
      } : void 0 !== pp.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Zp ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function kp(pp) {
      return !(0, Tp.e)(pp.manifest.apiVersion)
    }

    function Mp(pp) {
      return bp ??= pp.eW((0, Ip.shaderPackTextures)()), bp
    }

    function np(pp, op) {
      var gp;
      return (null === (gp = pp.validation) || void 0 === gp ? void 0 : gp.headerVersion) !== Mp(op)
    }

    function Xp(pp) {
      return ip((async () => {
        const op = await (0, Bp.c)(!0);
        (null !== pp || null !== op && null !== (0, Op.g)(op)) && Wp(op, pp)
      }))
    }

    function mp() {
      return ip((async () => {
        (0, Dp.f)(null)
      }))
    }

    function Wp(pp, op) {
      null !== pp && Jp(pp, op) && !(0, ap.shaderPackPresetTestStopsForcing)(pp) ? (0, Dp.f)(null !== (0, Op.g)(pp) ? "builtIn" : "active") : (0, Dp.f)(null)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);