export const id = 131;
export const ids = [131, 134, 155, 156];
export const modules = {
  6198: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC.k,
      g: () => aC,
      i: () => oC.u
    });
    var oC = lC(6206);
    const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
      strict: CC,
      program: DC
    })))))
  },
  43027: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => cC,
      installListedShaderPack: () => bC
    });
    var oC = lC(7801),
      aC = lC(6206),
      PC = lC(1321),
      AC = lC(7851),
      KC = lC(6198),
      LC = lC(7886),
      vC = lC(7882);
    async function bC(CC) {
      const DC = await (0, AC.loadPageShaderPackCompiler)();
      if (null === DC) return {
        kind: "failed",
        reason: "compiler"
      };
      const lC = await cC(CC, DC);
      return "failed" === lC.kind ? lC : await (0, LC.saveShaderPack)(lC.stored, DC) ? ((0, LC.markShaderPackChangePending)(), lC) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function cC(CC, DC) {
      const lC = await async function(CC) {
        let {
          packId: DC,
          sourceHash: lC
        } = CC;
        try {
          const CC = await fetch(`${PC.clientSideServerUrls.s3Url}/${(0,oC.M)(DC,lC)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!CC.ok) return console.error(`Failed to download shader pack ${DC} (${CC.status})`), null;
          const aC = await CC.json();
          return "object" !== typeof aC || null === aC ? (console.error(`Shader pack ${DC}'s source isn't an object`), null) : aC
        } catch (aC) {
          return console.error(`Failed to download shader pack ${DC}`, aC), null
        }
      }(CC);
      if (null === lC) return {
        kind: "failed",
        reason: "download"
      };
      if (!(0, KC.i)(lC.apiVersion)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const AC = (0, aC.x)(lC.files);
      if ("string" === typeof AC) return console.error(`A listed shader pack breaks the pack rules: ${AC}`), {
        kind: "failed",
        reason: "invalid"
      };
      const bC = await (0, vC.i)(DC, AC);
      if (!1 === (null === bC || void 0 === bC ? void 0 : bC.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const cC = {
        manifest: {
          apiVersion: lC.apiVersion,
          name: CC.name,
          author: CC.ownerName,
          description: CC.description || null,
          keepCircleShadows: !0 === lC.keepCircleShadows
        },
        files: AC
      };
      return {
        kind: "loaded",
        stored: (0, LC.toStoredShaderPack)(cC, bC, {
          packId: CC.packId,
          sourceHash: CC.sourceHash
        })
      }
    }
  },
  7886: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      forgetShaderPackActiveHint: () => sC,
      isOtherApiVersion: () => uC,
      isShaderPackActive: () => EC,
      isShaderPackChangePending: () => wC,
      markShaderPackChangePending: () => nC,
      pageShaderPackValidationVersion: () => jC,
      reconcileStoredShaderPackHint: () => BC,
      removeShaderPack: () => RC,
      replaceShaderPack: () => yC,
      saveShaderPack: () => rC,
      shaderPackNeedsCheck: () => SC,
      storedPackOutcome: () => xC,
      storedShaderPackFiles: () => hC,
      toStoredShaderPack: () => cC
    });
    var oC = lC(6206),
      aC = lC(6198),
      PC = lC(46),
      AC = lC(4965),
      KC = lC(7893),
      LC = lC(7869);
    const vC = "shaderPackChangePending";
    let bC = null;

    function cC(CC, DC, lC) {
      return {
        manifest: CC.manifest,
        files: (0, oC.A)(CC.files),
        validation: DC,
        ...lC && {
          listing: lC
        }
      }
    }

    function hC(CC) {
      return Object.keys(CC.files).map((DC => ({
        path: DC,
        source: CC.files[DC]
      })))
    }
    let kC = Promise.resolve();

    function QC(CC) {
      const DC = kC.then(CC);
      return kC = DC.catch((() => {})), DC
    }

    function rC(CC, DC) {
      return QC((() => iC(CC, DC)))
    }

    function yC(CC, DC, lC) {
      return QC((async () => JSON.stringify(await (0, KC.h)()) === JSON.stringify(CC) && (null === DC ? (await XC(), !0) : iC(DC, lC))))
    }
    async function iC(CC, DC) {
      const lC = await PC.h.setItem(KC.d, CC);
      return lC && ZC(CC, DC), lC
    }
    async function XC() {
      await PC.h.removeItem(KC.d), PC.i.removeItem(AC.e)
    }

    function RC() {
      return QC(XC)
    }

    function EC(CC, DC) {
      return "active" === xC(CC, DC).kind
    }

    function xC(CC, DC) {
      var lC;
      return null === CC ? {
        kind: "none",
        reason: "nothingStored"
      } : uC(CC) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) || CC.validation.fromRecheck ? null === DC ? {
        kind: "none",
        reason: "noCompiler"
      } : SC(CC, DC) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : CC.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function nC() {
      PC.m.setItem(vC, performance.timeOrigin)
    }

    function wC() {
      return PC.m.getItem(vC) === performance.timeOrigin
    }

    function uC(CC) {
      return !(0, aC.i)(CC.manifest.apiVersion)
    }

    function jC(CC) {
      return bC ??= CC.tV((0, LC.shaderPackTextures)()), bC
    }

    function SC(CC, DC) {
      var lC;
      return (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.headerVersion) !== jC(DC)
    }

    function BC(CC) {
      return QC((async () => {
        ZC(await (0, KC.h)(!0), CC)
      }))
    }

    function sC() {
      return QC((async () => {
        PC.i.removeItem(AC.e)
      }))
    }

    function ZC(CC, DC) {
      EC(CC, DC) ? PC.i.setItem(AC.e, !0) : PC.i.removeItem(AC.e)
    }
  },
  7869: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      loadShaderPackTextures: () => AC,
      shaderPackTextures: () => KC
    });
    var oC = lC(6206);
    let aC = null,
      PC = null;

    function AC() {
      return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: DC,
          textureNameToIndex: lC,
          textureAnimationData: PC
        } = CC;
        return aC ??= (0, oC.m)(lC, PC, DC), aC
      })), PC
    }

    function KC() {
      if (null === aC) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aC
    }
  },
  7882: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC,
      i: () => KC
    });
    var oC = lC(7886),
      aC = lC(7869),
      PC = lC(143);
    const AC = 100;
    async function KC(CC, DC) {
      var lC;
      let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (lC = navigator.gpu) && void 0 !== lC ? lC : null;
      const AC = CC.FDC(DC, (0, aC.shaderPackTextures)());
      if (AC.errors.length > 0) return vC(CC, AC.errors, AC.offInStrict);
      const KC = await async function(CC) {
        if (!CC) return null;
        try {
          const DC = await (0, PC.z)(CC);
          return DC ? await DC.requestDevice() : null
        } catch (DC) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", DC), null
        }
      }(oC);
      if (!KC) return null;
      let LC = !1;
      KC.lost.then((() => {
        LC = !0
      }));
      try {
        const DC = await Promise.all(AC.validationModules.map((DC => async function(CC, DC, lC) {
          DC.pushErrorScope("validation");
          const oC = DC.createShaderModule({
              code: lC.code
            }),
            aC = DC.popErrorScope(),
            {
              messages: PC
            } = await oC.getCompilationInfo(),
            AC = PC.filter((CC => "error" === CC.type)).map((DC => CC.mapValidationMessage(lC, DC))),
            KC = await aC;
          KC && 0 === AC.length && AC.push({
            file: null,
            line: 0,
            message: KC.message,
            variants: [lC.key]
          });
          return AC
        }(CC, KC, DC))));
        return LC ? null : vC(CC, CC.BaC(DC.flat()), AC.offInStrict)
      } catch (bC) {
        return console.error("Couldn't validate the shader pack on WebGPU.", bC), null
      } finally {
        KC.destroy()
      }
    }
    async function LC(CC, DC) {
      var lC;
      if (!(0, oC.shaderPackNeedsCheck)(CC, DC) || (0, oC.isOtherApiVersion)(CC)) return CC;
      const aC = await KC(DC, (0, oC.storedShaderPackFiles)(CC));
      if (!aC) return CC;
      const PC = !1 === (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) && !CC.validation.fromRecheck,
        AC = {
          ...CC,
          validation: PC ? aC : {
            ...aC,
            fromRecheck: !0
          }
        };
      return await (0, oC.replaceShaderPack)(CC, AC, DC) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AC
    }

    function vC(CC, DC, lC) {
      return {
        headerVersion: (0, oC.pageShaderPackValidationVersion)(CC),
        ok: 0 === DC.length,
        errors: DC.slice(0, AC),
        moreErrors: Math.max(0, DC.length - AC),
        offInStrict: lC
      }
    }
  },
  6206: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => bC,
      B: () => hC,
      e: () => KC,
      i: () => AC,
      k: () => oC,
      m: () => rC,
      q: () => cC,
      u: () => aC,
      w: () => PC,
      x: () => vC
    });
    const oC = 5;

    function aC(CC) {
      return CC === oC
    }

    function PC(CC) {
      return [...CC.features]
    }
    const AC = 262144,
      KC = 256,
      LC = 256;

    function vC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
      const DC = [];
      for (const [lC, oC] of Object.entries(CC)) {
        if ("string" !== typeof oC) return `${lC} isn't text.`;
        DC.push({
          path: lC,
          source: oC
        })
      }
      return DC.sort(((CC, DC) => cC(CC.path, DC.path))),
        function(CC) {
          if (0 === CC.length) return "The pack has no .wgsl files.";
          if (CC.length > KC) return `The pack has more than ${KC} .wgsl files.`;
          const DC = new Set;
          for (const {
              path: lC
            }
            of CC) {
            const CC = kC(lC);
            if (null !== CC) return CC;
            if (DC.has(lC)) return `The pack has two files at ${lC}.`;
            DC.add(lC)
          }
          return hC(CC) > AC ? `The pack's .wgsl files are over ${AC/1024} KB in total.` : null
        }(DC) ?? DC
    }

    function bC(CC) {
      const DC = {};
      for (const lC of CC) DC[lC.path] = lC.source;
      return DC
    }

    function cC(CC, DC) {
      return CC < DC ? -1 : CC > DC ? 1 : 0
    }

    function hC(CC) {
      const DC = new TextEncoder;
      let lC = 0;
      for (const {
          source: oC
        }
        of CC) lC += DC.encode(oC).byteLength;
      return lC
    }

    function kC(CC) {
      if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
      if (CC.length > LC) return `A file path is over ${LC} characters.`;
      if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
      return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
    }
    const QC = /^(.*)\[rot\[([1-4])$/;

    function rC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const oC = new Map;
      DC.forEach(((CC, DC) => {
        let {
          numAnimStates: lC,
          animStartIdx: aC
        } = CC;
        for (let PC = 1; PC < lC; PC++) oC.set(aC + PC - 1, DC)
      }));
      const aC = Object.entries(CC),
        PC = new Map;
      for (const [rC, yC] of aC) {
        const CC = QC.exec(rC);
        "1" === CC?.[2] && PC.set(CC[1], yC + 1)
      }
      const AC = CC => {
          const DC = QC.exec(CC);
          return DC && PC.has(DC[1]) ? {
            root: DC[1],
            rotation: Number(DC[2]) - 1
          } : null
        },
        KC = new Set(aC.map((CC => {
          let [DC] = CC;
          return AC(DC)?.root ?? DC
        }))),
        LC = (CC, lC) => {
          const oC = CC.replace(/_?0$/, "");
          return (DC[lC]?.numAnimStates ?? 0) > 1 && !KC.has(oC) ? oC : CC
        },
        vC = new Map;
      for (const [QC, rC] of aC) vC.set(rC, LC(AC(QC)?.root ?? QC, rC));
      const bC = aC.reduce(((CC, DC) => {
          let [, lC] = DC;
          return Math.max(CC, lC + 1)
        }), 0),
        cC = Array.from({
          length: bC
        }, ((CC, DC) => ({
          id: DC + 1,
          rotation: 0
        }))),
        hC = new Map,
        kC = new Map;
      for (const [QC, rC] of aC) {
        const CC = AC(QC),
          DC = oC.get(rC);
        if (void 0 !== DC) {
          const lC = vC.get(DC);
          kC.set(QC, {
            name: QC,
            texture: lC,
            kind: "frame"
          }), CC && !kC.has(CC.root) && kC.set(CC.root, {
            name: CC.root,
            texture: lC,
            kind: "frame"
          });
          continue
        }
        const lC = vC.get(rC),
          aC = CC?.root ?? QC;
        if (lC !== aC && kC.set(aC, {
            name: aC,
            texture: lC,
            kind: "frame"
          }), CC) {
          const DC = PC.get(CC.root);
          cC[rC] = {
            id: DC,
            rotation: CC.rotation
          }, hC.set(lC, DC), kC.set(QC, {
            name: QC,
            texture: lC,
            kind: "rotation"
          })
        } else hC.set(lC, rC + 1)
      }
      for (const QC of hC.keys()) kC.delete(QC);
      for (const [QC, rC] of lC) {
        const CC = hC.get(rC);
        void 0 === CC || hC.has(QC) || (hC.set(QC, CC), kC.delete(QC))
      }
      return {
        named: [...hC].sort(((CC, DC) => {
          let [lC] = CC, [oC] = DC;
          return lC < oC ? -1 : lC > oC ? 1 : 0
        })).map((CC => {
          let [DC, lC] = CC;
          return {
            name: DC,
            id: lC
          }
        })),
        aliases: [...kC.values()],
        layers: cC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);