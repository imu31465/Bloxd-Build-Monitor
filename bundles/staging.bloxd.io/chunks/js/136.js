export const id = 136;
export const ids = [136, 139, 159, 160];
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
  42476: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => hJ,
      installListedShaderPack: () => iJ
    });
    var eJ = cJ(7638),
      sJ = cJ(6045),
      nJ = cJ(1215),
      WJ = cJ(7683),
      PJ = cJ(6039),
      xJ = cJ(7726),
      FJ = cJ(7717);
    async function iJ(JJ) {
      const ZJ = await (0, WJ.loadPageShaderPackCompiler)();
      if (null === ZJ) return {
        kind: "failed",
        reason: "compiler"
      };
      const cJ = await hJ(JJ, ZJ);
      return "failed" === cJ.kind ? cJ : await (0, xJ.saveShaderPack)(cJ.stored, ZJ) ? ((0, xJ.markShaderPackChangePending)(), cJ) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function hJ(JJ, ZJ) {
      const cJ = await async function(JJ) {
        let {
          packId: ZJ,
          sourceHash: cJ
        } = JJ;
        try {
          const JJ = await fetch(`${nJ.clientSideServerUrls.s3Url}/${(0,eJ.J)(ZJ,cJ)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!JJ.ok) return console.error(`Failed to download shader pack ${ZJ} (${JJ.status})`), null;
          const sJ = await JJ.json();
          return "object" !== typeof sJ || null === sJ ? (console.error(`Shader pack ${ZJ}'s source isn't an object`), null) : sJ
        } catch (sJ) {
          return console.error(`Failed to download shader pack ${ZJ}`, sJ), null
        }
      }(JJ);
      if (null === cJ) return {
        kind: "failed",
        reason: "download"
      };
      if (!(0, PJ.g)(cJ.apiVersion)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const WJ = (0, sJ.q)(cJ.files);
      if ("string" === typeof WJ) return console.error(`A listed shader pack breaks the pack rules: ${WJ}`), {
        kind: "failed",
        reason: "invalid"
      };
      const iJ = await (0, FJ.g)(ZJ, WJ);
      if (!1 === (null === iJ || void 0 === iJ ? void 0 : iJ.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const hJ = {
        manifest: {
          apiVersion: cJ.apiVersion,
          name: JJ.name,
          author: JJ.ownerName,
          description: JJ.description || null,
          keepCircleShadows: !0 === cJ.keepCircleShadows
        },
        files: WJ
      };
      return {
        kind: "loaded",
        stored: (0, xJ.toStoredShaderPack)(hJ, iJ, {
          packId: JJ.packId,
          sourceHash: JJ.sourceHash
        })
      }
    }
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
  7717: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ,
      g: () => PJ
    });
    var eJ = cJ(7726),
      sJ = cJ(7701),
      nJ = cJ(101);
    const WJ = 100;
    async function PJ(JJ, ZJ) {
      var cJ;
      let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (cJ = navigator.gpu) && void 0 !== cJ ? cJ : null;
      const WJ = JJ.KJJ(ZJ, (0, sJ.shaderPackTextures)());
      if (WJ.errors.length > 0) return FJ(JJ, WJ.errors, WJ.offInStrict);
      const PJ = await async function(JJ) {
        if (!JJ) return null;
        try {
          const ZJ = await (0, nJ.u)(JJ);
          return ZJ ? await ZJ.requestDevice() : null
        } catch (ZJ) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ZJ), null
        }
      }(eJ);
      if (!PJ) return null;
      let xJ = !1;
      PJ.lost.then((() => {
        xJ = !0
      }));
      try {
        const ZJ = await Promise.all(WJ.validationModules.map((ZJ => async function(JJ, ZJ, cJ) {
          ZJ.pushErrorScope("validation");
          const eJ = ZJ.createShaderModule({
              code: cJ.code
            }),
            sJ = ZJ.popErrorScope(),
            {
              messages: nJ
            } = await eJ.getCompilationInfo(),
            WJ = nJ.filter((JJ => "error" === JJ.type)).map((ZJ => JJ.mapValidationMessage(cJ, ZJ))),
            PJ = await sJ;
          PJ && 0 === WJ.length && WJ.push({
            file: null,
            line: 0,
            message: PJ.message,
            variants: [cJ.key]
          });
          return WJ
        }(JJ, PJ, ZJ))));
        return xJ ? null : FJ(JJ, JJ.HeJ(ZJ.flat()), WJ.offInStrict)
      } catch (iJ) {
        return console.error("Couldn't validate the shader pack on WebGPU.", iJ), null
      } finally {
        PJ.destroy()
      }
    }
    async function xJ(JJ, ZJ) {
      var cJ;
      if (!(0, eJ.shaderPackNeedsCheck)(JJ, ZJ) || (0, eJ.isOtherApiVersion)(JJ)) return JJ;
      const sJ = await PJ(ZJ, (0, eJ.storedShaderPackFiles)(JJ));
      if (!sJ) return JJ;
      const nJ = !1 === (null === (cJ = JJ.validation) || void 0 === cJ ? void 0 : cJ.ok) && !JJ.validation.fromRecheck,
        WJ = {
          ...JJ,
          validation: nJ ? sJ : {
            ...sJ,
            fromRecheck: !0
          }
        };
      return await (0, eJ.replaceShaderPack)(JJ, WJ, ZJ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), WJ
    }

    function FJ(JJ, ZJ, cJ) {
      return {
        headerVersion: (0, eJ.pageShaderPackValidationVersion)(JJ),
        ok: 0 === ZJ.length,
        errors: ZJ.slice(0, WJ),
        moreErrors: Math.max(0, ZJ.length - WJ),
        offInStrict: cJ
      }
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