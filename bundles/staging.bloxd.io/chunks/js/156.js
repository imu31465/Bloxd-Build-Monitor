export const id = 156;
export const ids = [155, 156];
export const modules = {
  7818: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      forgetShaderPackActiveHint: () => ds,
      isOtherApiVersion: () => ks,
      isShaderPackActive: () => Ns,
      isShaderPackChangePending: () => Cs,
      markShaderPackChangePending: () => Gs,
      pageShaderPackValidationVersion: () => hs,
      reconcileStoredShaderPackHint: () => Ls,
      removeShaderPack: () => ns,
      replaceShaderPack: () => Ms,
      saveShaderPack: () => As,
      shaderPackNeedsCheck: () => Zs,
      storedPackOutcome: () => cs,
      storedShaderPackFiles: () => as,
      toStoredShaderPack: () => Hs
    });
    var Ts = fs(6175),
      ws = fs(6171),
      Ds = fs(34),
      Ks = fs(4952),
      ls = fs(7827),
      Fs = fs(7797);
    const vs = "shaderPackChangePending";
    let Us = null;

    function Hs(ss, Qs, fs) {
      return {
        manifest: ss.manifest,
        files: (0, Ts.x)(ss.files),
        validation: Qs,
        ...fs && {
          listing: fs
        }
      }
    }

    function as(ss) {
      return Object.keys(ss.files).map((Qs => ({
        path: Qs,
        source: ss.files[Qs]
      })))
    }
    let Bs = Promise.resolve();

    function Os(ss) {
      const Qs = Bs.then(ss);
      return Bs = Qs.catch((() => {})), Qs
    }

    function As(ss, Qs) {
      return Os((() => ys(ss, Qs)))
    }

    function Ms(ss, Qs, fs) {
      return Os((async () => JSON.stringify(await (0, ls.e)()) === JSON.stringify(ss) && (null === Qs ? (await es(), !0) : ys(Qs, fs))))
    }
    async function ys(ss, Qs) {
      const fs = await Ds.g.setItem(ls.d, ss);
      return fs && ts(ss, Qs), fs
    }
    async function es() {
      await Ds.g.removeItem(ls.d), Ds.k.removeItem(Ks.d)
    }

    function ns() {
      return Os(es)
    }

    function Ns(ss, Qs) {
      return "active" === cs(ss, Qs).kind
    }

    function cs(ss, Qs) {
      var fs;
      return null === ss ? {
        kind: "none",
        reason: "nothingStored"
      } : ks(ss) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (fs = ss.validation) || void 0 === fs ? void 0 : fs.ok) || ss.validation.fromRecheck ? null === Qs ? {
        kind: "none",
        reason: "noCompiler"
      } : Zs(ss, Qs) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : ss.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function Gs() {
      Ds.o.setItem(vs, performance.timeOrigin)
    }

    function Cs() {
      return Ds.o.getItem(vs) === performance.timeOrigin
    }

    function ks(ss) {
      return !(0, ws.h)(ss.manifest.apiVersion)
    }

    function hs(ss) {
      return Us ??= ss.Km((0, Fs.shaderPackTextures)()), Us
    }

    function Zs(ss, Qs) {
      var fs;
      return (null === (fs = ss.validation) || void 0 === fs ? void 0 : fs.headerVersion) !== hs(Qs)
    }

    function Ls(ss) {
      return Os((async () => {
        ts(await (0, ls.e)(!0), ss)
      }))
    }

    function ds() {
      return Os((async () => {
        Ds.k.removeItem(Ks.d)
      }))
    }

    function ts(ss, Qs) {
      Ns(ss, Qs) ? Ds.k.setItem(Ks.d, !0) : Ds.k.removeItem(Ks.d)
    }
  },
  7797: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      loadShaderPackTextures: () => Ks,
      shaderPackTextures: () => ls
    });
    var Ts = fs(6175);
    let ws = null,
      Ds = null;

    function Ks() {
      return Ds ??= Promise.all([fs.e(86), fs.e(215)]).then((() => fs(42886))).then((ss => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Qs,
          textureNameToIndex: fs,
          textureAnimationData: Ds
        } = ss;
        return ws ??= (0, Ts.m)(fs, Ds, Qs), ws
      })), Ds
    }

    function ls() {
      if (null === ws) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return ws
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);