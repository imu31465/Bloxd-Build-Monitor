export const id = 137;
export const ids = [137, 139, 159, 160];
export const modules = {
  6039: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ.j,
      e: () => sJ,
      g: () => eJ.n
    });
    var eJ = cJ(6045);
    const sJ = [!1, !0].flatMap((JJ => ["terrain", "liquid", "model"].map((ZJ => ({
      strict: JJ,
      program: ZJ
    })))))
  },
  7726: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      forgetShaderPackActiveHint: () => vJ,
      isOtherApiVersion: () => bJ,
      isShaderPackActive: () => IJ,
      isShaderPackChangePending: () => AJ,
      markShaderPackChangePending: () => LJ,
      pageShaderPackValidationVersion: () => EJ,
      reconcileStoredShaderPackHint: () => aJ,
      removeShaderPack: () => jJ,
      replaceShaderPack: () => gJ,
      saveShaderPack: () => tJ,
      shaderPackNeedsCheck: () => HJ,
      storedPackOutcome: () => wJ,
      storedShaderPackFiles: () => SJ,
      toStoredShaderPack: () => hJ
    });
    var eJ = cJ(6045),
      sJ = cJ(6039),
      nJ = cJ(31),
      WJ = cJ(4775),
      PJ = cJ(7729),
      xJ = cJ(7701);
    const FJ = "shaderPackChangePending";
    let iJ = null;

    function hJ(JJ, ZJ, cJ) {
      return {
        manifest: JJ.manifest,
        files: (0, eJ.r)(JJ.files),
        validation: ZJ,
        ...cJ && {
          listing: cJ
        }
      }
    }

    function SJ(JJ) {
      return Object.keys(JJ.files).map((ZJ => ({
        path: ZJ,
        source: JJ.files[ZJ]
      })))
    }
    let RJ = Promise.resolve();

    function CJ(JJ) {
      const ZJ = RJ.then(JJ);
      return RJ = ZJ.catch((() => {})), ZJ
    }

    function tJ(JJ, ZJ) {
      return CJ((() => pJ(JJ, ZJ)))
    }

    function gJ(JJ, ZJ, cJ) {
      return CJ((async () => JSON.stringify(await (0, PJ.f)()) === JSON.stringify(JJ) && (null === ZJ ? (await qJ(), !0) : pJ(ZJ, cJ))))
    }
    async function pJ(JJ, ZJ) {
      const cJ = await nJ.h.setItem(PJ.b, JJ);
      return cJ && zJ(JJ, ZJ), cJ
    }
    async function qJ() {
      await nJ.h.removeItem(PJ.b), nJ.k.removeItem(WJ.e)
    }

    function jJ() {
      return CJ(qJ)
    }

    function IJ(JJ, ZJ) {
      return "active" === wJ(JJ, ZJ).kind
    }

    function wJ(JJ, ZJ) {
      var cJ;
      return null === JJ ? {
        kind: "none",
        reason: "nothingStored"
      } : bJ(JJ) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (cJ = JJ.validation) || void 0 === cJ ? void 0 : cJ.ok) || JJ.validation.fromRecheck ? null === ZJ ? {
        kind: "none",
        reason: "noCompiler"
      } : HJ(JJ, ZJ) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : JJ.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function LJ() {
      nJ.m.setItem(FJ, performance.timeOrigin)
    }

    function AJ() {
      return nJ.m.getItem(FJ) === performance.timeOrigin
    }

    function bJ(JJ) {
      return !(0, sJ.g)(JJ.manifest.apiVersion)
    }

    function EJ(JJ) {
      return iJ ??= JJ.Lk((0, xJ.shaderPackTextures)()), iJ
    }

    function HJ(JJ, ZJ) {
      var cJ;
      return (null === (cJ = JJ.validation) || void 0 === cJ ? void 0 : cJ.headerVersion) !== EJ(ZJ)
    }

    function aJ(JJ) {
      return CJ((async () => {
        zJ(await (0, PJ.f)(!0), JJ)
      }))
    }

    function vJ() {
      return CJ((async () => {
        nJ.k.removeItem(WJ.e)
      }))
    }

    function zJ(JJ, ZJ) {
      IJ(JJ, ZJ) ? nJ.k.setItem(WJ.e, !0) : nJ.k.removeItem(WJ.e)
    }
  },
  7729: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    var eJ = cJ(31);
    const sJ = "shaderPack";
    async function nJ() {
      var JJ;
      let ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (JJ = await eJ.h.getItem(sJ, ZJ)) && void 0 !== JJ ? JJ : null
    }
  },
  7701: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      loadShaderPackTextures: () => WJ,
      shaderPackTextures: () => PJ
    });
    var eJ = cJ(6045);
    let sJ = null,
      nJ = null;

    function WJ() {
      return nJ ??= Promise.all([cJ.e(85), cJ.e(126)]).then((() => cJ(42471))).then((JJ => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ZJ,
          textureNameToIndex: cJ,
          textureAnimationData: nJ
        } = JJ;
        return sJ ??= (0, eJ.k)(cJ, nJ, ZJ), sJ
      })), nJ
    }

    function PJ() {
      if (null === sJ) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return sJ
    }
  },
  6045: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      g: () => WJ,
      j: () => eJ,
      k: () => tJ,
      l: () => hJ,
      n: () => sJ,
      o: () => nJ,
      q: () => FJ,
      r: () => iJ,
      t: () => SJ
    });
    const eJ = 5;

    function sJ(JJ) {
      return JJ === eJ
    }

    function nJ(JJ) {
      return [...JJ.features]
    }
    const WJ = 262144,
      PJ = 256,
      xJ = 256;

    function FJ(JJ) {
      if ("object" !== typeof JJ || null === JJ || Array.isArray(JJ)) return "The pack has no files.";
      const ZJ = [];
      for (const [cJ, eJ] of Object.entries(JJ)) {
        if ("string" !== typeof eJ) return `${cJ} isn't text.`;
        ZJ.push({
          path: cJ,
          source: eJ
        })
      }
      return ZJ.sort(((JJ, ZJ) => hJ(JJ.path, ZJ.path))),
        function(JJ) {
          if (0 === JJ.length) return "The pack has no .wgsl files.";
          if (JJ.length > PJ) return `The pack has more than ${PJ} .wgsl files.`;
          const ZJ = new Set;
          for (const {
              path: cJ
            }
            of JJ) {
            const JJ = RJ(cJ);
            if (null !== JJ) return JJ;
            if (ZJ.has(cJ)) return `The pack has two files at ${cJ}.`;
            ZJ.add(cJ)
          }
          return SJ(JJ) > WJ ? `The pack's .wgsl files are over ${WJ/1024} KB in total.` : null
        }(ZJ) ?? ZJ
    }

    function iJ(JJ) {
      const ZJ = {};
      for (const cJ of JJ) ZJ[cJ.path] = cJ.source;
      return ZJ
    }

    function hJ(JJ, ZJ) {
      return JJ < ZJ ? -1 : JJ > ZJ ? 1 : 0
    }

    function SJ(JJ) {
      const ZJ = new TextEncoder;
      let cJ = 0;
      for (const {
          source: eJ
        }
        of JJ) cJ += ZJ.encode(eJ).byteLength;
      return cJ
    }

    function RJ(JJ) {
      if (!JJ.toLowerCase().endsWith(".wgsl")) return `${JJ} isn't a .wgsl file.`;
      if (JJ.length > xJ) return `A file path is over ${xJ} characters.`;
      if (JJ.includes("\\") || /[\u0000-\u001f]/.test(JJ)) return `${JJ} isn't a valid file path.`;
      return JJ.split("/").some((JJ => "" === JJ || "." === JJ || ".." === JJ)) ? `${JJ} isn't a valid file path.` : null
    }
    const CJ = /^(.*)\[rot\[([1-4])$/;

    function tJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const eJ = new Map;
      ZJ.forEach(((JJ, ZJ) => {
        let {
          numAnimStates: cJ,
          animStartIdx: sJ
        } = JJ;
        for (let nJ = 1; nJ < cJ; nJ++) eJ.set(sJ + nJ - 1, ZJ)
      }));
      const sJ = Object.entries(JJ),
        nJ = new Map;
      for (const [tJ, gJ] of sJ) {
        const JJ = CJ.exec(tJ);
        "1" === JJ?.[2] && nJ.set(JJ[1], gJ + 1)
      }
      const WJ = JJ => {
          const ZJ = CJ.exec(JJ);
          return ZJ && nJ.has(ZJ[1]) ? {
            root: ZJ[1],
            rotation: Number(ZJ[2]) - 1
          } : null
        },
        PJ = new Set(sJ.map((JJ => {
          let [ZJ] = JJ;
          return WJ(ZJ)?.root ?? ZJ
        }))),
        xJ = (JJ, cJ) => {
          const eJ = JJ.replace(/_?0$/, "");
          return (ZJ[cJ]?.numAnimStates ?? 0) > 1 && !PJ.has(eJ) ? eJ : JJ
        },
        FJ = new Map;
      for (const [CJ, tJ] of sJ) FJ.set(tJ, xJ(WJ(CJ)?.root ?? CJ, tJ));
      const iJ = sJ.reduce(((JJ, ZJ) => {
          let [, cJ] = ZJ;
          return Math.max(JJ, cJ + 1)
        }), 0),
        hJ = Array.from({
          length: iJ
        }, ((JJ, ZJ) => ({
          id: ZJ + 1,
          rotation: 0
        }))),
        SJ = new Map,
        RJ = new Map;
      for (const [CJ, tJ] of sJ) {
        const JJ = WJ(CJ),
          ZJ = eJ.get(tJ);
        if (void 0 !== ZJ) {
          const cJ = FJ.get(ZJ);
          RJ.set(CJ, {
            name: CJ,
            texture: cJ,
            kind: "frame"
          }), JJ && !RJ.has(JJ.root) && RJ.set(JJ.root, {
            name: JJ.root,
            texture: cJ,
            kind: "frame"
          });
          continue
        }
        const cJ = FJ.get(tJ),
          sJ = JJ?.root ?? CJ;
        if (cJ !== sJ && RJ.set(sJ, {
            name: sJ,
            texture: cJ,
            kind: "frame"
          }), JJ) {
          const ZJ = nJ.get(JJ.root);
          hJ[tJ] = {
            id: ZJ,
            rotation: JJ.rotation
          }, SJ.set(cJ, ZJ), RJ.set(CJ, {
            name: CJ,
            texture: cJ,
            kind: "rotation"
          })
        } else SJ.set(cJ, tJ + 1)
      }
      for (const CJ of SJ.keys()) RJ.delete(CJ);
      for (const [CJ, tJ] of cJ) {
        const JJ = SJ.get(tJ);
        void 0 === JJ || SJ.has(CJ) || (SJ.set(CJ, JJ), RJ.delete(CJ))
      }
      return {
        named: [...SJ].sort(((JJ, ZJ) => {
          let [cJ] = JJ, [eJ] = ZJ;
          return cJ < eJ ? -1 : cJ > eJ ? 1 : 0
        })).map((JJ => {
          let [ZJ, cJ] = JJ;
          return {
            name: ZJ,
            id: cJ
          }
        })),
        aliases: [...RJ.values()],
        layers: hJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);