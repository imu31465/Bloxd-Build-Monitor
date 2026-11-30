export const id = 238;
export const ids = [238];
export const modules = {
  35997: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => TC,
      f: () => UC,
      i: () => ZC
    });
    var oC = lC(36004);
    const aC = {
        fileBytes: 4194304,
        vertices: 65535,
        indices: 196608,
        accessorElements: 196608,
        primitives: 64,
        nodes: 128,
        meshes: 64,
        materials: 8,
        images: 8,
        imageSide: 1024
      },
      PC = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      AC = 1048576,
      KC = "is not a binary glTF 2.0 file",
      LC = "loads data from outside the file",
      vC = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      bC = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      cC = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      hC = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: cC,
        TEXCOORD_2: cC,
        TEXCOORD_3: cC,
        TEXCOORD_4: cC,
        TEXCOORD_5: cC
      },
      kC = new Set(oC.h.map((CC => {
        let [DC] = CC;
        return DC
      }))),
      QC = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      rC = 5126;

    function yC(CC) {
      return CC.toLocaleString("en-US")
    }

    function iC(CC, DC, lC) {
      return CC > DC ? `has ${yC(CC)} ${lC} (the limit is ${yC(DC)})` : null
    }

    function XC(CC, DC) {
      return Number.isInteger(CC) && CC >= 0 && CC < (null !== DC && void 0 !== DC ? DC : 0)
    }

    function RC(CC) {
      return Number.isInteger(CC) && CC >= 0
    }

    function EC(CC, DC) {
      return void 0 !== CC && (!Array.isArray(CC) || CC.length > DC)
    }

    function xC(CC, DC) {
      return "object" === typeof CC && null !== CC && Object.keys(CC).length > DC
    }

    function nC(CC) {
      var DC;
      return `${CC.normalized?"normalized ":""}${null!==(DC=oC.d[CC.componentType])&&void 0!==DC?DC:CC.componentType} ${CC.type}`
    }

    function wC(CC) {
      const DC = DC => {
        var lC;
        return null !== (lC = CC[DC]) && void 0 !== lC ? lC : -1
      };
      return 255 === DC(0) && 216 === DC(1) ? "JPEG" : 82 === DC(0) && 73 === DC(1) && 87 === DC(8) && 69 === DC(9) ? "WebP" : 171 === DC(0) && 75 === DC(1) && 84 === DC(2) && 88 === DC(3) ? "KTX2" : "non-PNG"
    }

    function uC(CC) {
      return CC.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((DC, lC) => CC[lC] === DC)) && 73 === CC[12] && 72 === CC[13] && 68 === CC[14] && 82 === CC[15]
    }

    function jC(CC) {
      return /^[aeiou]/i.test(CC) ? `an ${CC}` : `a ${CC}`
    }

    function SC(CC) {
      const DC = CC.byteStride;
      return void 0 === DC || Number.isInteger(DC) && DC >= 4 && DC <= 252 && DC % 4 === 0
    }

    function BC(CC, DC, lC) {
      var oC, aC;
      const PC = null === (oC = CC.bufferViews) || void 0 === oC ? void 0 : oC[lC];
      if (!PC || !DC || 0 !== PC.buffer) return null;
      const AC = null !== (aC = PC.byteOffset) && void 0 !== aC ? aC : 0;
      return !RC(AC) || !RC(PC.byteLength) || AC + PC.byteLength > DC.byteLength ? null : DC.subarray(AC, AC + PC.byteLength)
    }

    function sC(CC, DC) {
      var lC, aC, PC;
      const AC = oC.p[DC.type],
        KC = oC.c[DC.componentType];
      if (!AC || !KC || !Number.isInteger(DC.count) || DC.count < 0) return !1;
      if (void 0 === DC.bufferView) return !0;
      const LC = null === (lC = CC.bufferViews) || void 0 === lC ? void 0 : lC[DC.bufferView],
        vC = null !== (aC = DC.byteOffset) && void 0 !== aC ? aC : 0;
      if (!LC || !RC(vC) || vC % KC !== 0) return !1;
      const bC = AC * KC,
        cC = null !== (PC = LC.byteStride) && void 0 !== PC ? PC : bC;
      if (cC < bC) return !1;
      return (0 === DC.count ? 0 : vC + cC * (DC.count - 1) + bC) <= LC.byteLength
    }

    function ZC(CC) {
      return CC > aC.fileBytes ? `is ${(CC/AC).toFixed(1)} MiB (the limit is ${aC.fileBytes/AC} MiB)` : null
    }

    function UC(CC, DC) {
      try {
        return function(CC, DC) {
          var lC, AC, cC, yC, RC, ZC, UC, TC, dC, MC, IC, eC, qC, tC, FC, JC, OC;
          const VC = Array.isArray(CC.extensionsUsed) && CC.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(CC, DC) {
              var lC, oC;
              const {
                items: aC,
                perFile: AC,
                surfaces: KC,
                few: LC,
                bounds: vC,
                attributeMembers: bC
              } = PC;
              if (EC(CC.extensionsRequired, LC) || EC(CC.animations, 1 / 0) || EC(CC.skins, 1 / 0)) return !0;
              if (null !== (lC = CC.animations) && void 0 !== lC && lC.length || null !== (oC = CC.skins) && void 0 !== oC && oC.length) return !1;
              if ([
                  [CC.buffers, LC],
                  [CC.scenes, LC],
                  [CC.bufferViews, aC],
                  [CC.accessors, aC],
                  [CC.nodes, aC],
                  [CC.meshes, aC],
                  [CC.materials, KC],
                  [CC.textures, KC],
                  [CC.samplers, KC],
                  [CC.images, KC]
                ].some((CC => {
                  let [DC, lC] = CC;
                  return EC(DC, lC)
                }))) return !0;
              for (const PC of null !== (cC = CC.accessors) && void 0 !== cC ? cC : []) {
                var cC, hC, kC;
                if (Number.isInteger(PC.count) && (!Number.isSafeInteger(PC.count) || Object.is(PC.count, -0)) || EC(null !== (hC = PC.min) && void 0 !== hC ? hC : void 0, vC) || EC(null !== (kC = PC.max) && void 0 !== kC ? kC : void 0, vC)) return !0
              }
              for (const PC of null !== (QC = CC.scenes) && void 0 !== QC ? QC : []) {
                var QC;
                if (EC(PC.nodes, aC)) return !0
              }
              let rC = 0;
              for (const PC of null !== (yC = CC.nodes) && void 0 !== yC ? yC : []) {
                var yC, iC, XC;
                if (EC(PC.children, AC)) return !0;
                rC += null !== (iC = null === (XC = PC.children) || void 0 === XC ? void 0 : XC.length) && void 0 !== iC ? iC : 0
              }
              if (rC > AC) return !0;
              let RC = 0;
              for (const PC of null !== (nC = CC.meshes) && void 0 !== nC ? nC : []) {
                var nC;
                if (!Array.isArray(PC.primitives)) return !0;
                if (RC += PC.primitives.length, RC > AC) return !0;
                for (const CC of PC.primitives) {
                  var wC;
                  const lC = DC ? null === (wC = CC.extensions) || void 0 === wC ? void 0 : wC.KHR_draco_mesh_compression : void 0;
                  if (xC(CC.attributes, bC) || xC(null === lC || void 0 === lC ? void 0 : lC.attributes, bC)) return !0
                }
              }
              return !1
            }(CC, VC)) return KC;
          const HC = null === (lC = CC.asset) || void 0 === lC ? void 0 : lC.version;
          if ("string" !== typeof HC || !/^2\.\d+/.test(HC)) return `uses glTF version ${null!==HC&&void 0!==HC?HC:"(none)"}`;
          const WC = null === (AC = CC.asset) || void 0 === AC ? void 0 : AC.minVersion;
          if (void 0 !== WC && "2.0" !== WC) return `uses glTF version ${WC}`;
          for (const oC of null !== (mC = CC.extensionsRequired) && void 0 !== mC ? mC : []) {
            var mC;
            if (!vC.has(oC)) return `requires the glTF extension ${oC}`
          }
          if (null !== (cC = CC.animations) && void 0 !== cC && cC.length) return "has animations";
          if (null !== (yC = CC.skins) && void 0 !== yC && yC.length) return "uses skins";
          const fC = null !== (RC = CC.buffers) && void 0 !== RC ? RC : [];
          for (const [oC, aC] of fC.entries()) {
            if (void 0 !== aC.uri) return LC;
            if (oC > 0 || !DC) return KC
          }
          for (const [oC, aC] of(null !== (GC = CC.bufferViews) && void 0 !== GC ? GC : []).entries()) {
            var GC;
            if (!BC(CC, DC, oC) || !SC(aC)) return KC
          }
          const gC = null !== (ZC = CC.accessors) && void 0 !== ZC ? ZC : [];
          for (const oC of gC) {
            if (void 0 !== oC.sparse) return "uses sparse accessors";
            const DC = Number.isInteger(oC.count) ? iC(oC.count, aC.accessorElements, "elements in an accessor") : null;
            if (DC) return DC;
            if (!sC(CC, oC)) return KC
          }
          const zC = null !== (UC = CC.scenes) && void 0 !== UC ? UC : [];
          if (1 !== zC.length) return `has ${zC.length} scenes`;
          const YC = (0, oC.u)(CC);
          if (void 0 !== YC && 0 !== YC) return KC;
          const NC = null !== (TC = CC.nodes) && void 0 !== TC ? TC : [],
            pC = null !== (dC = CC.meshes) && void 0 !== dC ? dC : [],
            CD = null !== (MC = CC.materials) && void 0 !== MC ? MC : [],
            DD = null !== (IC = CC.textures) && void 0 !== IC ? IC : [],
            lD = null !== (eC = CC.images) && void 0 !== eC ? eC : [],
            oD = null !== (qC = null !== (tC = null !== (FC = iC(NC.length, aC.nodes, "nodes")) && void 0 !== FC ? FC : iC(pC.length, aC.meshes, "meshes")) && void 0 !== tC ? tC : iC(CD.length, aC.materials, "materials")) && void 0 !== qC ? qC : iC(lD.length, aC.images, "images");
          if (oD) return oD;
          const aD = new Set;
          for (const oC of NC)
            for (const CC of null !== (PD = oC.children) && void 0 !== PD ? PD : []) {
              var PD;
              if (!XC(CC, NC.length) || aD.has(CC)) return KC;
              aD.add(CC)
            }
          const AD = new Set,
            KD = CC => {
              var DC;
              return !AD.has(CC) && (AD.add(CC), (null !== (DC = NC[CC].children) && void 0 !== DC ? DC : []).every(KD))
            };
          for (const oC of null !== (LD = zC[0].nodes) && void 0 !== LD ? LD : []) {
            var LD;
            if (!XC(oC, NC.length) || aD.has(oC) || !KD(oC)) return KC
          }
          for (const oC of NC) {
            if (void 0 !== oC.matrix) return "uses node matrices";
            if (void 0 !== oC.skin) return "uses skins";
            if (void 0 !== oC.weights) return "uses morph targets";
            if (void 0 !== oC.mesh && !XC(oC.mesh, pC.length)) return KC;
            const CC = [
              [oC.translation, 3],
              [oC.rotation, 4],
              [oC.scale, 3]
            ];
            for (const [DC, lC] of CC)
              if (void 0 !== DC && (!Array.isArray(DC) || DC.length !== lC || !DC.every((CC => Number.isFinite(CC))))) return KC
          }
          let vD = -1,
            bD = 0,
            cD = 0,
            hD = null;
          for (const aC of pC) {
            if (void 0 !== aC.weights) return "uses morph targets";
            if (0 === aC.primitives.length) return KC;
            for (const lC of aC.primitives) {
              var kD, QD;
              const aC = null !== (kD = lC.mode) && void 0 !== kD ? kD : 4;
              var rD;
              if (4 !== aC && 0 !== aC) return `uses ${null!==(rD=QC[aC])&&void 0!==rD?rD:`mode ${aC}`} primitives`;
              if (void 0 !== lC.targets) return "uses morph targets";
              if (void 0 !== lC.material && !XC(lC.material, CD.length)) return KC;
              const PC = VC ? null === (QD = lC.extensions) || void 0 === QD ? void 0 : QD.KHR_draco_mesh_compression : void 0;
              if (PC) {
                if (4 !== aC) return "uses Draco-compressed points";
                if (!BC(CC, DC, PC.bufferView) || "object" !== typeof PC.attributes) return KC
              }
              const AC = lC.attributes;
              if ("object" !== typeof AC || null === AC) return KC;
              if (void 0 === AC.POSITION) return "has a primitive with no positions";
              if (!XC(AC.POSITION, gC.length)) return KC;
              const LC = gC[AC.POSITION].count;
              for (const [CC, DC] of Object.entries(AC)) {
                if (!XC(DC, gC.length)) return KC;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(CC)) return "uses skins";
                const lC = gC[DC],
                  oC = bC[CC];
                if (oC && (lC.componentType !== rC || lC.normalized || lC.type !== oC)) return `stores ${CC} as ${nC(lC)}`;
                const aC = hC[CC];
                if (aC && (lC.type !== aC.type || !aC.componentTypes.includes(lC.componentType) || lC.componentType === rC === !!lC.normalized)) return `stores ${CC} as ${nC(lC)}`;
                if (kC.has(CC) && lC.count !== LC) return "has vertex attributes of different lengths"
              }
              if (PC) {
                if (void 0 === lC.indices) return KC;
                for (const DC in PC.attributes)
                  if (kC.has(DC) && void 0 === AC[DC]) return KC;
                if (void 0 === PC.attributes.POSITION) return KC;
                const CC = XC(lC.indices, gC.length) ? gC[lC.indices].count : -1;
                if (0 === CC) return KC;
                if (-1 === vD) vD = PC.bufferView, bD = LC, cD = CC;
                else {
                  hD ??= new Map([
                    [vD, [bD, cD]]
                  ]);
                  const DC = hD.get(PC.bufferView);
                  if (DC && (DC[0] !== LC || DC[1] !== CC)) return KC;
                  hD.set(PC.bufferView, null !== DC && void 0 !== DC ? DC : [LC, CC])
                }
              }
              let vC = LC;
              if (void 0 !== lC.indices) {
                if (!XC(lC.indices, gC.length)) return KC;
                const CC = gC[lC.indices];
                if ("SCALAR" !== CC.type) return KC;
                if (5121 === CC.componentType) return "uses 8-bit indices";
                var yD;
                if (5123 !== CC.componentType && 5125 !== CC.componentType) return `stores indices as ${null!==(yD=oC.d[CC.componentType])&&void 0!==yD?yD:CC.componentType}`;
                if (!PC && void 0 === CC.bufferView) return KC;
                vC = CC.count
              }
              if (4 === aC && vC % 3 !== 0) return KC
            }
          }
          let iD = 0,
            XD = 0,
            RD = 0;
          for (let oC = 0; oC < NC.length; oC++) {
            const CC = NC[oC].mesh;
            if (void 0 !== CC && AD.has(oC))
              for (const DC of pC[CC].primitives) RD++, iD += gC[DC.attributes.POSITION].count, void 0 !== DC.indices && (XD += gC[DC.indices].count)
          }
          const ED = null !== (JC = null !== (OC = iC(iD, aC.vertices, "vertices")) && void 0 !== OC ? OC : iC(XD, aC.indices, "indices")) && void 0 !== JC ? JC : iC(RD, aC.primitives, "primitives");
          if (ED) return ED;
          for (const oC of CD) {
            var xD, nD;
            if (void 0 !== oC.emissiveTexture) return "uses an emissive texture";
            const DC = null !== (xD = oC.alphaMode) && void 0 !== xD ? xD : "OPAQUE";
            if ("OPAQUE" !== DC && "MASK" !== DC && "BLEND" !== DC) return KC;
            const lC = null === (nD = oC.pbrMetallicRoughness) || void 0 === nD ? void 0 : nD.baseColorTexture;
            if (lC) {
              var wD, uD, jD, SD, BD;
              const DC = null !== (wD = CC.extensionsUsed) && void 0 !== wD && wD.includes("KHR_texture_transform") ? null === (uD = lC.extensions) || void 0 === uD ? void 0 : uD.KHR_texture_transform : void 0;
              if (0 !== (null !== (jD = lC.texCoord) && void 0 !== jD ? jD : 0) || 0 !== (null !== (SD = null === DC || void 0 === DC ? void 0 : DC.texCoord) && void 0 !== SD ? SD : 0)) return "uses a second UV set";
              const oC = DD[lC.index];
              if (!oC || !XC(oC.source, lD.length) || void 0 !== oC.sampler && !XC(oC.sampler, null === (BD = CC.samplers) || void 0 === BD ? void 0 : BD.length)) return KC
            }
          }
          for (const oC of lD) {
            if (void 0 !== oC.uri) return LC;
            if (void 0 === oC.bufferView) return KC;
            const lC = BC(CC, DC, oC.bufferView);
            if (!lC) return KC;
            if ("image/png" !== oC.mimeType) {
              var sD, ZD, UD;
              return `has ${jC(null!==(sD=null!==(ZD={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(UD=oC.mimeType)&&void 0!==UD?UD:""])&&void 0!==ZD?ZD:oC.mimeType)&&void 0!==sD?sD:"untyped")} image`
            }
            if (!uC(lC)) return `has ${jC(wC(lC))} image`;
            const PC = new DataView(lC.buffer, lC.byteOffset, lC.byteLength),
              AC = PC.getUint32(16),
              vC = PC.getUint32(20);
            if (AC > aC.imageSide || vC > aC.imageSide) return `has a ${AC} \xd7 ${vC} image (the limit is ${aC.imageSide})`
          }
          return null
        }(CC, DC)
      } catch {
        return KC
      }
    }

    function TC(CC) {
      const DC = ZC(CC.byteLength);
      if (DC) return DC;
      try {
        const {
          json: DC,
          bin: lC
        } = (0, oC.w)(CC);
        return UC(DC, lC)
      } catch (lC) {
        if (lC instanceof oC.n) return lC.reason;
        throw lC
      }
    }
  },
  36004: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => QC,
      d: () => kC,
      h: () => yC,
      j: () => AC,
      n: () => PC,
      p: () => rC,
      q: () => cC,
      t: () => hC,
      u: () => KC,
      w: () => bC
    });
    const oC = 1179937895,
      aC = 1313821514;
    class PC extends Error {
      constructor(CC) {
        super(`GLB refused: it ${CC}`), this.reason = CC, this.name = "GlbRefused"
      }
    }
    class AC extends Error {
      constructor(CC) {
        super(CC), this.name = "GlbError"
      }
    }

    function KC(CC) {
      return Reflect.get(CC, "scene")
    }
    const LC = 5130562,
      vC = "is not a binary glTF 2.0 file";

    function bC(CC) {
      var DC;
      const lC = CC instanceof Uint8Array ? CC : new Uint8Array(CC),
        AC = function(CC) {
          const DC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
          if (CC.byteLength < 20 || DC.getUint32(0, !0) !== oC || 2 !== DC.getUint32(4, !0)) return null;
          const lC = Math.min(DC.getUint32(8, !0), CC.byteLength),
            PC = DC.getUint32(12, !0);
          if (DC.getUint32(16, !0) !== aC || 20 + PC > lC) return null;
          let AC;
          try {
            AC = JSON.parse((new TextDecoder).decode(CC.subarray(20, 20 + PC)))
          } catch {
            return null
          }
          return "object" === typeof AC && null !== AC ? {
            json: AC,
            jsonEnd: 20 + PC,
            length: lC
          } : null
        }(lC);
      if (null === AC) throw new PC(vC);
      const KC = AC.json,
        {
          jsonEnd: bC,
          length: cC
        } = AC,
        hC = new DataView(lC.buffer, lC.byteOffset, lC.byteLength);
      let kC = -1,
        QC = 0;
      for (let oC = bC; oC < cC;) {
        if (oC + 8 > cC) throw new PC(vC);
        const CC = hC.getUint32(oC, !0),
          DC = hC.getUint32(oC + 4, !0);
        if (oC + 8 + CC > cC || DC === aC || DC === LC && -1 !== kC) throw new PC(vC);
        DC === LC && (kC = oC + 8, QC = CC), oC += 8 + CC
      }
      let rC = null;
      const yC = null === (DC = KC.buffers) || void 0 === DC ? void 0 : DC[0];
      if (-1 !== kC && yC && void 0 === yC.uri) {
        if (!(yC.byteLength >= 0) || yC.byteLength > QC) throw new PC(vC);
        rC = new Uint8Array(lC.buffer, lC.byteOffset + kC, yC.byteLength)
      }
      return {
        json: KC,
        bin: rC,
        fileBytes: lC.byteLength
      }
    }

    function cC(CC) {
      const DC = CC.slice(CC.indexOf(",") + 1),
        lC = Uint8Array.fromBase64;
      if (lC) return lC(DC).buffer;
      const oC = atob(DC),
        aC = new Uint8Array(oC.length);
      for (let PC = 0; PC < oC.length; PC++) aC[PC] = oC.charCodeAt(PC);
      return aC.buffer
    }
    async function hC(CC) {
      if (CC.startsWith("data:")) return cC(CC);
      const DC = await fetch(CC);
      if (!DC.ok) throw new AC(`fetching ${CC} failed: ${DC.status} ${DC.statusText}`);
      return await DC.arrayBuffer()
    }
    const kC = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      QC = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      rC = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      yC = [
        ["POSITION", "position"],
        ["NORMAL", "normal"],
        ["TANGENT", "tangent"],
        ["TEXCOORD_0", "uv"],
        ["TEXCOORD_1", "uv2"],
        ["TEXCOORD_2", "uv3"],
        ["TEXCOORD_3", "uv4"],
        ["TEXCOORD_4", "uv5"],
        ["TEXCOORD_5", "uv6"],
        ["COLOR_0", "color"]
      ]
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);