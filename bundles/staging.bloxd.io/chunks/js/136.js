export const id = 136;
export const ids = [136, 139, 159, 160];
export const modules = {
  5922: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX.g,
      d: () => aX,
      e: () => fX.n
    });
    var fX = CX(5929);
    const aX = [!1, !0].flatMap((XX => ["terrain", "liquid", "model"].map((RX => ({
      strict: XX,
      program: RX
    })))))
  },
  42472: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => dX,
      installListedShaderPack: () => cX
    });
    var fX = CX(7536),
      aX = CX(5929),
      nX = CX(1288),
      AX = CX(7582),
      oX = CX(5922),
      iX = CX(7633),
      LX = CX(7625);
    async function cX(XX) {
      const RX = await (0, AX.loadPageShaderPackCompiler)();
      if (null === RX) return {
        kind: "failed",
        reason: "compiler"
      };
      const CX = await dX(XX, RX);
      return "failed" === CX.kind ? CX : await (0, iX.saveShaderPack)(CX.stored, RX) ? ((0, iX.markShaderPackChangePending)(), CX) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function dX(XX, RX) {
      const CX = await async function(XX) {
        let {
          packId: RX,
          sourceHash: CX
        } = XX;
        try {
          const XX = await fetch(`${nX.clientSideServerUrls.s3Url}/${(0,fX.P)(RX,CX)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!XX.ok) return console.error(`Failed to download shader pack ${RX} (${XX.status})`), null;
          const aX = await XX.json();
          return "object" !== typeof aX || null === aX ? (console.error(`Shader pack ${RX}'s source isn't an object`), null) : aX
        } catch (aX) {
          return console.error(`Failed to download shader pack ${RX}`, aX), null
        }
      }(XX);
      if (null === CX) return {
        kind: "failed",
        reason: "download"
      };
      if (!(0, oX.e)(CX.apiVersion)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const AX = (0, aX.u)(CX.files);
      if ("string" === typeof AX) return console.error(`A listed shader pack breaks the pack rules: ${AX}`), {
        kind: "failed",
        reason: "invalid"
      };
      const cX = await (0, LX.f)(RX, AX);
      if (!1 === (null === cX || void 0 === cX ? void 0 : cX.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const dX = {
        manifest: {
          apiVersion: CX.apiVersion,
          name: XX.name,
          author: XX.ownerName,
          description: XX.description || null,
          keepCircleShadows: !0 === CX.keepCircleShadows
        },
        files: AX
      };
      return {
        kind: "loaded",
        stored: (0, iX.toStoredShaderPack)(dX, cX, {
          packId: XX.packId,
          sourceHash: XX.sourceHash
        })
      }
    }
  },
  7633: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      forgetShaderPackActiveHint: () => BX,
      isOtherApiVersion: () => WX,
      isShaderPackActive: () => uX,
      isShaderPackChangePending: () => zX,
      markShaderPackChangePending: () => SX,
      pageShaderPackValidationVersion: () => ZX,
      reconcileStoredShaderPackHint: () => pX,
      removeShaderPack: () => TX,
      replaceShaderPack: () => eX,
      saveShaderPack: () => NX,
      shaderPackNeedsCheck: () => JX,
      storedPackOutcome: () => jX,
      storedShaderPackFiles: () => hX,
      toStoredShaderPack: () => dX
    });
    var fX = CX(5929),
      aX = CX(5922),
      nX = CX(34),
      AX = CX(4694),
      oX = CX(7642),
      iX = CX(7604);
    const LX = "shaderPackChangePending";
    let cX = null;

    function dX(XX, RX, CX) {
      return {
        manifest: XX.manifest,
        files: (0, fX.y)(XX.files),
        validation: RX,
        ...CX && {
          listing: CX
        }
      }
    }

    function hX(XX) {
      return Object.keys(XX.files).map((RX => ({
        path: RX,
        source: XX.files[RX]
      })))
    }
    let PX = Promise.resolve();

    function GX(XX) {
      const RX = PX.then(XX);
      return PX = RX.catch((() => {})), RX
    }

    function NX(XX, RX) {
      return GX((() => bX(XX, RX)))
    }

    function eX(XX, RX, CX) {
      return GX((async () => JSON.stringify(await (0, oX.f)()) === JSON.stringify(XX) && (null === RX ? (await QX(), !0) : bX(RX, CX))))
    }
    async function bX(XX, RX) {
      const CX = await nX.g.setItem(oX.b, XX);
      return CX && VX(XX, RX), CX
    }
    async function QX() {
      await nX.g.removeItem(oX.b), nX.k.removeItem(AX.e)
    }

    function TX() {
      return GX(QX)
    }

    function uX(XX, RX) {
      return "active" === jX(XX, RX).kind
    }

    function jX(XX, RX) {
      var CX;
      return null === XX ? {
        kind: "none",
        reason: "nothingStored"
      } : WX(XX) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.ok) || XX.validation.fromRecheck ? null === RX ? {
        kind: "none",
        reason: "noCompiler"
      } : JX(XX, RX) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : XX.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function SX() {
      nX.m.setItem(LX, performance.timeOrigin)
    }

    function zX() {
      return nX.m.getItem(LX) === performance.timeOrigin
    }

    function WX(XX) {
      return !(0, aX.e)(XX.manifest.apiVersion)
    }

    function ZX(XX) {
      return cX ??= XX.jF((0, iX.shaderPackTextures)()), cX
    }

    function JX(XX, RX) {
      var CX;
      return (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.headerVersion) !== ZX(RX)
    }

    function pX(XX) {
      return GX((async () => {
        VX(await (0, oX.f)(!0), XX)
      }))
    }

    function BX() {
      return GX((async () => {
        nX.k.removeItem(AX.e)
      }))
    }

    function VX(XX, RX) {
      uX(XX, RX) ? nX.k.setItem(AX.e, !0) : nX.k.removeItem(AX.e)
    }
  },
  7604: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      loadShaderPackTextures: () => AX,
      shaderPackTextures: () => oX
    });
    var fX = CX(5929);
    let aX = null,
      nX = null;

    function AX() {
      return nX ??= Promise.all([CX.e(85), CX.e(126)]).then((() => CX(42469))).then((XX => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: RX,
          textureNameToIndex: CX,
          textureAnimationData: nX
        } = XX;
        return aX ??= (0, fX.i)(CX, nX, RX), aX
      })), nX
    }

    function oX() {
      if (null === aX) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aX
    }
  },
  7625: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => iX,
      f: () => oX
    });
    var fX = CX(7633),
      aX = CX(7604),
      nX = CX(127);
    const AX = 100;
    async function oX(XX, RX) {
      var CX;
      let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (CX = navigator.gpu) && void 0 !== CX ? CX : null;
      const AX = XX.bXX(RX, (0, aX.shaderPackTextures)());
      if (AX.errors.length > 0) return LX(XX, AX.errors, AX.offInStrict);
      const oX = await async function(XX) {
        if (!XX) return null;
        try {
          const RX = await (0, nX.w)(XX);
          return RX ? await RX.requestDevice() : null
        } catch (RX) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", RX), null
        }
      }(fX);
      if (!oX) return null;
      let iX = !1;
      oX.lost.then((() => {
        iX = !0
      }));
      try {
        const RX = await Promise.all(AX.validationModules.map((RX => async function(XX, RX, CX) {
          RX.pushErrorScope("validation");
          const fX = RX.createShaderModule({
              code: CX.code
            }),
            aX = RX.popErrorScope(),
            {
              messages: nX
            } = await fX.getCompilationInfo(),
            AX = nX.filter((XX => "error" === XX.type)).map((RX => XX.mapValidationMessage(CX, RX))),
            oX = await aX;
          oX && 0 === AX.length && AX.push({
            file: null,
            line: 0,
            message: oX.message,
            variants: [CX.key]
          });
          return AX
        }(XX, oX, RX))));
        return iX ? null : LX(XX, XX.ofX(RX.flat()), AX.offInStrict)
      } catch (cX) {
        return console.error("Couldn't validate the shader pack on WebGPU.", cX), null
      } finally {
        oX.destroy()
      }
    }
    async function iX(XX, RX) {
      var CX;
      if (!(0, fX.shaderPackNeedsCheck)(XX, RX) || (0, fX.isOtherApiVersion)(XX)) return XX;
      const aX = await oX(RX, (0, fX.storedShaderPackFiles)(XX));
      if (!aX) return XX;
      const nX = !1 === (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.ok) && !XX.validation.fromRecheck,
        AX = {
          ...XX,
          validation: nX ? aX : {
            ...aX,
            fromRecheck: !0
          }
        };
      return await (0, fX.replaceShaderPack)(XX, AX, RX) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AX
    }

    function LX(XX, RX, CX) {
      return {
        headerVersion: (0, fX.pageShaderPackValidationVersion)(XX),
        ok: 0 === RX.length,
        errors: RX.slice(0, AX),
        moreErrors: Math.max(0, RX.length - AX),
        offInStrict: CX
      }
    }
  },
  5929: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => hX,
      d: () => oX,
      e: () => AX,
      g: () => fX,
      i: () => NX,
      j: () => dX,
      n: () => aX,
      q: () => nX,
      u: () => LX,
      y: () => cX
    });
    const fX = 5;

    function aX(XX) {
      return XX === fX
    }

    function nX(XX) {
      return [...XX.features]
    }
    const AX = 262144,
      oX = 256,
      iX = 256;

    function LX(XX) {
      if ("object" !== typeof XX || null === XX || Array.isArray(XX)) return "The pack has no files.";
      const RX = [];
      for (const [CX, fX] of Object.entries(XX)) {
        if ("string" !== typeof fX) return `${CX} isn't text.`;
        RX.push({
          path: CX,
          source: fX
        })
      }
      return RX.sort(((XX, RX) => dX(XX.path, RX.path))),
        function(XX) {
          if (0 === XX.length) return "The pack has no .wgsl files.";
          if (XX.length > oX) return `The pack has more than ${oX} .wgsl files.`;
          const RX = new Set;
          for (const {
              path: CX
            }
            of XX) {
            const XX = PX(CX);
            if (null !== XX) return XX;
            if (RX.has(CX)) return `The pack has two files at ${CX}.`;
            RX.add(CX)
          }
          return hX(XX) > AX ? `The pack's .wgsl files are over ${AX/1024} KB in total.` : null
        }(RX) ?? RX
    }

    function cX(XX) {
      const RX = {};
      for (const CX of XX) RX[CX.path] = CX.source;
      return RX
    }

    function dX(XX, RX) {
      return XX < RX ? -1 : XX > RX ? 1 : 0
    }

    function hX(XX) {
      const RX = new TextEncoder;
      let CX = 0;
      for (const {
          source: fX
        }
        of XX) CX += RX.encode(fX).byteLength;
      return CX
    }

    function PX(XX) {
      if (!XX.toLowerCase().endsWith(".wgsl")) return `${XX} isn't a .wgsl file.`;
      if (XX.length > iX) return `A file path is over ${iX} characters.`;
      if (XX.includes("\\") || /[\u0000-\u001f]/.test(XX)) return `${XX} isn't a valid file path.`;
      return XX.split("/").some((XX => "" === XX || "." === XX || ".." === XX)) ? `${XX} isn't a valid file path.` : null
    }
    const GX = /^(.*)\[rot\[([1-4])$/;

    function NX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const fX = new Map;
      RX.forEach(((XX, RX) => {
        let {
          numAnimStates: CX,
          animStartIdx: aX
        } = XX;
        for (let nX = 1; nX < CX; nX++) fX.set(aX + nX - 1, RX)
      }));
      const aX = Object.entries(XX),
        nX = new Map;
      for (const [NX, eX] of aX) {
        const XX = GX.exec(NX);
        "1" === XX?.[2] && nX.set(XX[1], eX + 1)
      }
      const AX = XX => {
          const RX = GX.exec(XX);
          return RX && nX.has(RX[1]) ? {
            root: RX[1],
            rotation: Number(RX[2]) - 1
          } : null
        },
        oX = new Set(aX.map((XX => {
          let [RX] = XX;
          return AX(RX)?.root ?? RX
        }))),
        iX = (XX, CX) => {
          const fX = XX.replace(/_?0$/, "");
          return (RX[CX]?.numAnimStates ?? 0) > 1 && !oX.has(fX) ? fX : XX
        },
        LX = new Map;
      for (const [GX, NX] of aX) LX.set(NX, iX(AX(GX)?.root ?? GX, NX));
      const cX = aX.reduce(((XX, RX) => {
          let [, CX] = RX;
          return Math.max(XX, CX + 1)
        }), 0),
        dX = Array.from({
          length: cX
        }, ((XX, RX) => ({
          id: RX + 1,
          rotation: 0
        }))),
        hX = new Map,
        PX = new Map;
      for (const [GX, NX] of aX) {
        const XX = AX(GX),
          RX = fX.get(NX);
        if (void 0 !== RX) {
          const CX = LX.get(RX);
          PX.set(GX, {
            name: GX,
            texture: CX,
            kind: "frame"
          }), XX && !PX.has(XX.root) && PX.set(XX.root, {
            name: XX.root,
            texture: CX,
            kind: "frame"
          });
          continue
        }
        const CX = LX.get(NX),
          aX = XX?.root ?? GX;
        if (CX !== aX && PX.set(aX, {
            name: aX,
            texture: CX,
            kind: "frame"
          }), XX) {
          const RX = nX.get(XX.root);
          dX[NX] = {
            id: RX,
            rotation: XX.rotation
          }, hX.set(CX, RX), PX.set(GX, {
            name: GX,
            texture: CX,
            kind: "rotation"
          })
        } else hX.set(CX, NX + 1)
      }
      for (const GX of hX.keys()) PX.delete(GX);
      for (const [GX, NX] of CX) {
        const XX = hX.get(NX);
        void 0 === XX || hX.has(GX) || (hX.set(GX, XX), PX.delete(GX))
      }
      return {
        named: [...hX].sort(((XX, RX) => {
          let [CX] = XX, [fX] = RX;
          return CX < fX ? -1 : CX > fX ? 1 : 0
        })).map((XX => {
          let [RX, CX] = XX;
          return {
            name: RX,
            id: CX
          }
        })),
        aliases: [...PX.values()],
        layers: dX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);