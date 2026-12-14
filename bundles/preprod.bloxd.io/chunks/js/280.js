export const id = 280;
export const ids = [280];
export const modules = {
  37625: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => ET,
      e: () => LT,
      g: () => eT
    });
    var dT = NT(37634);
    const yT = {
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
      rT = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      xT = 1048576,
      YT = "is not a binary glTF 2.0 file",
      GT = "loads data from outside the file",
      oT = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      VT = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      hT = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      mT = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: hT,
        TEXCOORD_2: hT,
        TEXCOORD_3: hT,
        TEXCOORD_4: hT,
        TEXCOORD_5: hT
      },
      WT = new Set(dT.i.map((TT => {
        let [wT] = TT;
        return wT
      }))),
      BT = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      FT = 5126;

    function RT(TT) {
      return TT.toLocaleString("en-US")
    }

    function ST(TT, wT, NT) {
      return TT > wT ? `has ${RT(TT)} ${NT} (the limit is ${RT(wT)})` : null
    }

    function AT(TT, wT) {
      return Number.isInteger(TT) && TT >= 0 && TT < (null !== wT && void 0 !== wT ? wT : 0)
    }

    function DT(TT) {
      return Number.isInteger(TT) && TT >= 0
    }

    function MT(TT, wT) {
      return void 0 !== TT && (!Array.isArray(TT) || TT.length > wT)
    }

    function uT(TT, wT) {
      return "object" === typeof TT && null !== TT && Object.keys(TT).length > wT
    }

    function fT(TT) {
      var wT;
      return `${TT.normalized?"normalized ":""}${null!==(wT=dT.e[TT.componentType])&&void 0!==wT?wT:TT.componentType} ${TT.type}`
    }

    function kT(TT) {
      const wT = wT => {
        var NT;
        return null !== (NT = TT[wT]) && void 0 !== NT ? NT : -1
      };
      return 255 === wT(0) && 216 === wT(1) ? "JPEG" : 82 === wT(0) && 73 === wT(1) && 87 === wT(8) && 69 === wT(9) ? "WebP" : 171 === wT(0) && 75 === wT(1) && 84 === wT(2) && 88 === wT(3) ? "KTX2" : "non-PNG"
    }

    function XT(TT) {
      return TT.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((wT, NT) => TT[NT] === wT)) && 73 === TT[12] && 72 === TT[13] && 68 === TT[14] && 82 === TT[15]
    }

    function UT(TT) {
      return /^[aeiou]/i.test(TT) ? `an ${TT}` : `a ${TT}`
    }

    function lT(TT) {
      const wT = TT.byteStride;
      return void 0 === wT || Number.isInteger(wT) && wT >= 4 && wT <= 252 && wT % 4 === 0
    }

    function bT(TT, wT, NT) {
      var dT, yT;
      const rT = null === (dT = TT.bufferViews) || void 0 === dT ? void 0 : dT[NT];
      if (!rT || !wT || 0 !== rT.buffer) return null;
      const xT = null !== (yT = rT.byteOffset) && void 0 !== yT ? yT : 0;
      return !DT(xT) || !DT(rT.byteLength) || xT + rT.byteLength > wT.byteLength ? null : wT.subarray(xT, xT + rT.byteLength)
    }

    function gT(TT, wT) {
      var NT, yT, rT;
      const xT = dT.q[wT.type],
        YT = dT.b[wT.componentType];
      if (!xT || !YT || !Number.isInteger(wT.count) || wT.count < 0) return !1;
      if (void 0 === wT.bufferView) return !0;
      const GT = null === (NT = TT.bufferViews) || void 0 === NT ? void 0 : NT[wT.bufferView],
        oT = null !== (yT = wT.byteOffset) && void 0 !== yT ? yT : 0;
      if (!GT || !DT(oT) || oT % YT !== 0) return !1;
      const VT = xT * YT,
        hT = null !== (rT = GT.byteStride) && void 0 !== rT ? rT : VT;
      if (hT < VT) return !1;
      return (0 === wT.count ? 0 : oT + hT * (wT.count - 1) + VT) <= GT.byteLength
    }

    function eT(TT) {
      return TT > yT.fileBytes ? `is ${(TT/xT).toFixed(1)} MiB (the limit is ${yT.fileBytes/xT} MiB)` : null
    }

    function LT(TT, wT) {
      try {
        return function(TT, wT) {
          var NT, xT, hT, RT, DT, eT, LT, ET, iT, cT, KT, jT, PT, qT, zT, sT, aT;
          const pT = Array.isArray(TT.extensionsUsed) && TT.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(TT, wT) {
              var NT, dT;
              const {
                items: yT,
                perFile: xT,
                surfaces: YT,
                few: GT,
                bounds: oT,
                attributeMembers: VT
              } = rT;
              if (MT(TT.extensionsRequired, GT) || MT(TT.animations, 1 / 0) || MT(TT.skins, 1 / 0)) return !0;
              if (null !== (NT = TT.animations) && void 0 !== NT && NT.length || null !== (dT = TT.skins) && void 0 !== dT && dT.length) return !1;
              if ([
                  [TT.buffers, GT],
                  [TT.scenes, GT],
                  [TT.bufferViews, yT],
                  [TT.accessors, yT],
                  [TT.nodes, yT],
                  [TT.meshes, yT],
                  [TT.materials, YT],
                  [TT.textures, YT],
                  [TT.samplers, YT],
                  [TT.images, YT]
                ].some((TT => {
                  let [wT, NT] = TT;
                  return MT(wT, NT)
                }))) return !0;
              for (const rT of null !== (hT = TT.accessors) && void 0 !== hT ? hT : []) {
                var hT, mT, WT;
                if (Number.isInteger(rT.count) && (!Number.isSafeInteger(rT.count) || Object.is(rT.count, -0)) || MT(null !== (mT = rT.min) && void 0 !== mT ? mT : void 0, oT) || MT(null !== (WT = rT.max) && void 0 !== WT ? WT : void 0, oT)) return !0
              }
              for (const rT of null !== (BT = TT.scenes) && void 0 !== BT ? BT : []) {
                var BT;
                if (MT(rT.nodes, yT)) return !0
              }
              let FT = 0;
              for (const rT of null !== (RT = TT.nodes) && void 0 !== RT ? RT : []) {
                var RT, ST, AT;
                if (MT(rT.children, xT)) return !0;
                FT += null !== (ST = null === (AT = rT.children) || void 0 === AT ? void 0 : AT.length) && void 0 !== ST ? ST : 0
              }
              if (FT > xT) return !0;
              let DT = 0;
              for (const rT of null !== (fT = TT.meshes) && void 0 !== fT ? fT : []) {
                var fT;
                if (!Array.isArray(rT.primitives)) return !0;
                if (DT += rT.primitives.length, DT > xT) return !0;
                for (const TT of rT.primitives) {
                  var kT;
                  const NT = wT ? null === (kT = TT.extensions) || void 0 === kT ? void 0 : kT.KHR_draco_mesh_compression : void 0;
                  if (uT(TT.attributes, VT) || uT(null === NT || void 0 === NT ? void 0 : NT.attributes, VT)) return !0
                }
              }
              return !1
            }(TT, pT)) return YT;
          const nT = null === (NT = TT.asset) || void 0 === NT ? void 0 : NT.version;
          if ("string" !== typeof nT || !/^2\.\d+/.test(nT)) return `uses glTF version ${null!==nT&&void 0!==nT?nT:"(none)"}`;
          const vT = null === (xT = TT.asset) || void 0 === xT ? void 0 : xT.minVersion;
          if (void 0 !== vT && "2.0" !== vT) return `uses glTF version ${vT}`;
          for (const dT of null !== (JT = TT.extensionsRequired) && void 0 !== JT ? JT : []) {
            var JT;
            if (!oT.has(dT)) return `requires the glTF extension ${dT}`
          }
          if (null !== (hT = TT.animations) && void 0 !== hT && hT.length) return "has animations";
          if (null !== (RT = TT.skins) && void 0 !== RT && RT.length) return "uses skins";
          const OT = null !== (DT = TT.buffers) && void 0 !== DT ? DT : [];
          for (const [dT, yT] of OT.entries()) {
            if (void 0 !== yT.uri) return GT;
            if (dT > 0 || !wT) return YT
          }
          for (const [dT, yT] of(null !== (CT = TT.bufferViews) && void 0 !== CT ? CT : []).entries()) {
            var CT;
            if (!bT(TT, wT, dT) || !lT(yT)) return YT
          }
          const ZT = null !== (eT = TT.accessors) && void 0 !== eT ? eT : [];
          for (const dT of ZT) {
            if (void 0 !== dT.sparse) return "uses sparse accessors";
            const wT = Number.isInteger(dT.count) ? ST(dT.count, yT.accessorElements, "elements in an accessor") : null;
            if (wT) return wT;
            if (!gT(TT, dT)) return YT
          }
          const IT = null !== (LT = TT.scenes) && void 0 !== LT ? LT : [];
          if (1 !== IT.length) return `has ${IT.length} scenes`;
          const tT = (0, dT.v)(TT);
          if (void 0 !== tT && 0 !== tT) return YT;
          const QT = null !== (ET = TT.nodes) && void 0 !== ET ? ET : [],
            HT = null !== (iT = TT.meshes) && void 0 !== iT ? iT : [],
            Tw = null !== (cT = TT.materials) && void 0 !== cT ? cT : [],
            ww = null !== (KT = TT.textures) && void 0 !== KT ? KT : [],
            Nw = null !== (jT = TT.images) && void 0 !== jT ? jT : [],
            dw = null !== (PT = null !== (qT = null !== (zT = ST(QT.length, yT.nodes, "nodes")) && void 0 !== zT ? zT : ST(HT.length, yT.meshes, "meshes")) && void 0 !== qT ? qT : ST(Tw.length, yT.materials, "materials")) && void 0 !== PT ? PT : ST(Nw.length, yT.images, "images");
          if (dw) return dw;
          const yw = new Set;
          for (const dT of QT)
            for (const TT of null !== (rw = dT.children) && void 0 !== rw ? rw : []) {
              var rw;
              if (!AT(TT, QT.length) || yw.has(TT)) return YT;
              yw.add(TT)
            }
          const xw = new Set,
            Yw = TT => {
              var wT;
              return !xw.has(TT) && (xw.add(TT), (null !== (wT = QT[TT].children) && void 0 !== wT ? wT : []).every(Yw))
            };
          for (const dT of null !== (Gw = IT[0].nodes) && void 0 !== Gw ? Gw : []) {
            var Gw;
            if (!AT(dT, QT.length) || yw.has(dT) || !Yw(dT)) return YT
          }
          for (const dT of QT) {
            if (void 0 !== dT.matrix) return "uses node matrices";
            if (void 0 !== dT.skin) return "uses skins";
            if (void 0 !== dT.weights) return "uses morph targets";
            if (void 0 !== dT.mesh && !AT(dT.mesh, HT.length)) return YT;
            const TT = [
              [dT.translation, 3],
              [dT.rotation, 4],
              [dT.scale, 3]
            ];
            for (const [wT, NT] of TT)
              if (void 0 !== wT && (!Array.isArray(wT) || wT.length !== NT || !wT.every((TT => Number.isFinite(TT))))) return YT
          }
          let ow = -1,
            Vw = 0,
            hw = 0,
            mw = null;
          for (const yT of HT) {
            if (void 0 !== yT.weights) return "uses morph targets";
            if (0 === yT.primitives.length) return YT;
            for (const NT of yT.primitives) {
              var Ww, Bw;
              const yT = null !== (Ww = NT.mode) && void 0 !== Ww ? Ww : 4;
              var Fw;
              if (4 !== yT && 0 !== yT) return `uses ${null!==(Fw=BT[yT])&&void 0!==Fw?Fw:`mode ${yT}`} primitives`;
              if (void 0 !== NT.targets) return "uses morph targets";
              if (void 0 !== NT.material && !AT(NT.material, Tw.length)) return YT;
              const rT = pT ? null === (Bw = NT.extensions) || void 0 === Bw ? void 0 : Bw.KHR_draco_mesh_compression : void 0;
              if (rT) {
                if (4 !== yT) return "uses Draco-compressed points";
                if (!bT(TT, wT, rT.bufferView) || "object" !== typeof rT.attributes) return YT
              }
              const xT = NT.attributes;
              if ("object" !== typeof xT || null === xT) return YT;
              if (void 0 === xT.POSITION) return "has a primitive with no positions";
              if (!AT(xT.POSITION, ZT.length)) return YT;
              const GT = ZT[xT.POSITION].count;
              for (const [TT, wT] of Object.entries(xT)) {
                if (!AT(wT, ZT.length)) return YT;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(TT)) return "uses skins";
                const NT = ZT[wT],
                  dT = VT[TT];
                if (dT && (NT.componentType !== FT || NT.normalized || NT.type !== dT)) return `stores ${TT} as ${fT(NT)}`;
                const yT = mT[TT];
                if (yT && (NT.type !== yT.type || !yT.componentTypes.includes(NT.componentType) || NT.componentType === FT === !!NT.normalized)) return `stores ${TT} as ${fT(NT)}`;
                if (WT.has(TT) && NT.count !== GT) return "has vertex attributes of different lengths"
              }
              if (rT) {
                if (void 0 === NT.indices) return YT;
                for (const wT in rT.attributes)
                  if (WT.has(wT) && void 0 === xT[wT]) return YT;
                if (void 0 === rT.attributes.POSITION) return YT;
                const TT = AT(NT.indices, ZT.length) ? ZT[NT.indices].count : -1;
                if (0 === TT) return YT;
                if (-1 === ow) ow = rT.bufferView, Vw = GT, hw = TT;
                else {
                  mw ??= new Map([
                    [ow, [Vw, hw]]
                  ]);
                  const wT = mw.get(rT.bufferView);
                  if (wT && (wT[0] !== GT || wT[1] !== TT)) return YT;
                  mw.set(rT.bufferView, null !== wT && void 0 !== wT ? wT : [GT, TT])
                }
              }
              let oT = GT;
              if (void 0 !== NT.indices) {
                if (!AT(NT.indices, ZT.length)) return YT;
                const TT = ZT[NT.indices];
                if ("SCALAR" !== TT.type) return YT;
                if (5121 === TT.componentType) return "uses 8-bit indices";
                var Rw;
                if (5123 !== TT.componentType && 5125 !== TT.componentType) return `stores indices as ${null!==(Rw=dT.e[TT.componentType])&&void 0!==Rw?Rw:TT.componentType}`;
                if (!rT && void 0 === TT.bufferView) return YT;
                oT = TT.count
              }
              if (4 === yT && oT % 3 !== 0) return YT
            }
          }
          let Sw = 0,
            Aw = 0,
            Dw = 0;
          for (let dT = 0; dT < QT.length; dT++) {
            const TT = QT[dT].mesh;
            if (void 0 !== TT && xw.has(dT))
              for (const wT of HT[TT].primitives) Dw++, Sw += ZT[wT.attributes.POSITION].count, void 0 !== wT.indices && (Aw += ZT[wT.indices].count)
          }
          const Mw = null !== (sT = null !== (aT = ST(Sw, yT.vertices, "vertices")) && void 0 !== aT ? aT : ST(Aw, yT.indices, "indices")) && void 0 !== sT ? sT : ST(Dw, yT.primitives, "primitives");
          if (Mw) return Mw;
          for (const dT of Tw) {
            var uw, fw;
            if (void 0 !== dT.emissiveTexture) return "uses an emissive texture";
            const wT = null !== (uw = dT.alphaMode) && void 0 !== uw ? uw : "OPAQUE";
            if ("OPAQUE" !== wT && "MASK" !== wT && "BLEND" !== wT) return YT;
            const NT = null === (fw = dT.pbrMetallicRoughness) || void 0 === fw ? void 0 : fw.baseColorTexture;
            if (NT) {
              var kw, Xw, Uw, lw, bw;
              const wT = null !== (kw = TT.extensionsUsed) && void 0 !== kw && kw.includes("KHR_texture_transform") ? null === (Xw = NT.extensions) || void 0 === Xw ? void 0 : Xw.KHR_texture_transform : void 0;
              if (0 !== (null !== (Uw = NT.texCoord) && void 0 !== Uw ? Uw : 0) || 0 !== (null !== (lw = null === wT || void 0 === wT ? void 0 : wT.texCoord) && void 0 !== lw ? lw : 0)) return "uses a second UV set";
              const dT = ww[NT.index];
              if (!dT || !AT(dT.source, Nw.length) || void 0 !== dT.sampler && !AT(dT.sampler, null === (bw = TT.samplers) || void 0 === bw ? void 0 : bw.length)) return YT
            }
          }
          for (const dT of Nw) {
            if (void 0 !== dT.uri) return GT;
            if (void 0 === dT.bufferView) return YT;
            const NT = bT(TT, wT, dT.bufferView);
            if (!NT) return YT;
            if ("image/png" !== dT.mimeType) {
              var gw, ew, Lw;
              return `has ${UT(null!==(gw=null!==(ew={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(Lw=dT.mimeType)&&void 0!==Lw?Lw:""])&&void 0!==ew?ew:dT.mimeType)&&void 0!==gw?gw:"untyped")} image`
            }
            if (!XT(NT)) return `has ${UT(kT(NT))} image`;
            const rT = new DataView(NT.buffer, NT.byteOffset, NT.byteLength),
              xT = rT.getUint32(16),
              oT = rT.getUint32(20);
            if (xT > yT.imageSide || oT > yT.imageSide) return `has a ${xT} \xd7 ${oT} image (the limit is ${yT.imageSide})`
          }
          return null
        }(TT, wT)
      } catch {
        return YT
      }
    }

    function ET(TT) {
      const wT = eT(TT.byteLength);
      if (wT) return wT;
      try {
        const {
          json: wT,
          bin: NT
        } = (0, dT.y)(TT);
        return LT(wT, NT)
      } catch (NT) {
        if (NT instanceof dT.o) return NT.reason;
        throw NT
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);