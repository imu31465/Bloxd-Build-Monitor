export const id = 234;
export const ids = [234];
export const modules = {
  35603: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => UX,
      c: () => MX,
      g: () => VX
    });
    var fX = CX(35610);
    const aX = {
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
      nX = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      AX = 1048576,
      oX = "is not a binary glTF 2.0 file",
      iX = "loads data from outside the file",
      LX = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      cX = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      dX = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      hX = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: dX,
        TEXCOORD_2: dX,
        TEXCOORD_3: dX,
        TEXCOORD_4: dX,
        TEXCOORD_5: dX
      },
      PX = new Set(fX.l.map((XX => {
        let [RX] = XX;
        return RX
      }))),
      GX = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      NX = 5126;

    function eX(XX) {
      return XX.toLocaleString("en-US")
    }

    function bX(XX, RX, CX) {
      return XX > RX ? `has ${eX(XX)} ${CX} (the limit is ${eX(RX)})` : null
    }

    function QX(XX, RX) {
      return Number.isInteger(XX) && XX >= 0 && XX < (null !== RX && void 0 !== RX ? RX : 0)
    }

    function TX(XX) {
      return Number.isInteger(XX) && XX >= 0
    }

    function uX(XX, RX) {
      return void 0 !== XX && (!Array.isArray(XX) || XX.length > RX)
    }

    function jX(XX, RX) {
      return "object" === typeof XX && null !== XX && Object.keys(XX).length > RX
    }

    function SX(XX) {
      var RX;
      return `${XX.normalized?"normalized ":""}${null!==(RX=fX.h[XX.componentType])&&void 0!==RX?RX:XX.componentType} ${XX.type}`
    }

    function zX(XX) {
      const RX = RX => {
        var CX;
        return null !== (CX = XX[RX]) && void 0 !== CX ? CX : -1
      };
      return 255 === RX(0) && 216 === RX(1) ? "JPEG" : 82 === RX(0) && 73 === RX(1) && 87 === RX(8) && 69 === RX(9) ? "WebP" : 171 === RX(0) && 75 === RX(1) && 84 === RX(2) && 88 === RX(3) ? "KTX2" : "non-PNG"
    }

    function WX(XX) {
      return XX.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((RX, CX) => XX[CX] === RX)) && 73 === XX[12] && 72 === XX[13] && 68 === XX[14] && 82 === XX[15]
    }

    function ZX(XX) {
      return /^[aeiou]/i.test(XX) ? `an ${XX}` : `a ${XX}`
    }

    function JX(XX) {
      const RX = XX.byteStride;
      return void 0 === RX || Number.isInteger(RX) && RX >= 4 && RX <= 252 && RX % 4 === 0
    }

    function pX(XX, RX, CX) {
      var fX, aX;
      const nX = null === (fX = XX.bufferViews) || void 0 === fX ? void 0 : fX[CX];
      if (!nX || !RX || 0 !== nX.buffer) return null;
      const AX = null !== (aX = nX.byteOffset) && void 0 !== aX ? aX : 0;
      return !TX(AX) || !TX(nX.byteLength) || AX + nX.byteLength > RX.byteLength ? null : RX.subarray(AX, AX + nX.byteLength)
    }

    function BX(XX, RX) {
      var CX, aX, nX;
      const AX = fX.v[RX.type],
        oX = fX.d[RX.componentType];
      if (!AX || !oX || !Number.isInteger(RX.count) || RX.count < 0) return !1;
      if (void 0 === RX.bufferView) return !0;
      const iX = null === (CX = XX.bufferViews) || void 0 === CX ? void 0 : CX[RX.bufferView],
        LX = null !== (aX = RX.byteOffset) && void 0 !== aX ? aX : 0;
      if (!iX || !TX(LX) || LX % oX !== 0) return !1;
      const cX = AX * oX,
        dX = null !== (nX = iX.byteStride) && void 0 !== nX ? nX : cX;
      if (dX < cX) return !1;
      return (0 === RX.count ? 0 : LX + dX * (RX.count - 1) + cX) <= iX.byteLength
    }

    function VX(XX) {
      return XX > aX.fileBytes ? `is ${(XX/AX).toFixed(1)} MiB (the limit is ${aX.fileBytes/AX} MiB)` : null
    }

    function MX(XX, RX) {
      try {
        return function(XX, RX) {
          var CX, AX, dX, eX, TX, VX, MX, UX, FX, xX, yX, kX, mX, vX, KX, qX, lX;
          const YX = Array.isArray(XX.extensionsUsed) && XX.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(XX, RX) {
              var CX, fX;
              const {
                items: aX,
                perFile: AX,
                surfaces: oX,
                few: iX,
                bounds: LX,
                attributeMembers: cX
              } = nX;
              if (uX(XX.extensionsRequired, iX) || uX(XX.animations, 1 / 0) || uX(XX.skins, 1 / 0)) return !0;
              if (null !== (CX = XX.animations) && void 0 !== CX && CX.length || null !== (fX = XX.skins) && void 0 !== fX && fX.length) return !1;
              if ([
                  [XX.buffers, iX],
                  [XX.scenes, iX],
                  [XX.bufferViews, aX],
                  [XX.accessors, aX],
                  [XX.nodes, aX],
                  [XX.meshes, aX],
                  [XX.materials, oX],
                  [XX.textures, oX],
                  [XX.samplers, oX],
                  [XX.images, oX]
                ].some((XX => {
                  let [RX, CX] = XX;
                  return uX(RX, CX)
                }))) return !0;
              for (const nX of null !== (dX = XX.accessors) && void 0 !== dX ? dX : []) {
                var dX, hX, PX;
                if (Number.isInteger(nX.count) && (!Number.isSafeInteger(nX.count) || Object.is(nX.count, -0)) || uX(null !== (hX = nX.min) && void 0 !== hX ? hX : void 0, LX) || uX(null !== (PX = nX.max) && void 0 !== PX ? PX : void 0, LX)) return !0
              }
              for (const nX of null !== (GX = XX.scenes) && void 0 !== GX ? GX : []) {
                var GX;
                if (uX(nX.nodes, aX)) return !0
              }
              let NX = 0;
              for (const nX of null !== (eX = XX.nodes) && void 0 !== eX ? eX : []) {
                var eX, bX, QX;
                if (uX(nX.children, AX)) return !0;
                NX += null !== (bX = null === (QX = nX.children) || void 0 === QX ? void 0 : QX.length) && void 0 !== bX ? bX : 0
              }
              if (NX > AX) return !0;
              let TX = 0;
              for (const nX of null !== (SX = XX.meshes) && void 0 !== SX ? SX : []) {
                var SX;
                if (!Array.isArray(nX.primitives)) return !0;
                if (TX += nX.primitives.length, TX > AX) return !0;
                for (const XX of nX.primitives) {
                  var zX;
                  const CX = RX ? null === (zX = XX.extensions) || void 0 === zX ? void 0 : zX.KHR_draco_mesh_compression : void 0;
                  if (jX(XX.attributes, cX) || jX(null === CX || void 0 === CX ? void 0 : CX.attributes, cX)) return !0
                }
              }
              return !1
            }(XX, YX)) return oX;
          const DX = null === (CX = XX.asset) || void 0 === CX ? void 0 : CX.version;
          if ("string" !== typeof DX || !/^2\.\d+/.test(DX)) return `uses glTF version ${null!==DX&&void 0!==DX?DX:"(none)"}`;
          const IX = null === (AX = XX.asset) || void 0 === AX ? void 0 : AX.minVersion;
          if (void 0 !== IX && "2.0" !== IX) return `uses glTF version ${IX}`;
          for (const fX of null !== (wX = XX.extensionsRequired) && void 0 !== wX ? wX : []) {
            var wX;
            if (!LX.has(fX)) return `requires the glTF extension ${fX}`
          }
          if (null !== (dX = XX.animations) && void 0 !== dX && dX.length) return "has animations";
          if (null !== (eX = XX.skins) && void 0 !== eX && eX.length) return "uses skins";
          const HX = null !== (TX = XX.buffers) && void 0 !== TX ? TX : [];
          for (const [fX, aX] of HX.entries()) {
            if (void 0 !== aX.uri) return iX;
            if (fX > 0 || !RX) return oX
          }
          for (const [fX, aX] of(null !== (sX = XX.bufferViews) && void 0 !== sX ? sX : []).entries()) {
            var sX;
            if (!pX(XX, RX, fX) || !JX(aX)) return oX
          }
          const OX = null !== (VX = XX.accessors) && void 0 !== VX ? VX : [];
          for (const fX of OX) {
            if (void 0 !== fX.sparse) return "uses sparse accessors";
            const RX = Number.isInteger(fX.count) ? bX(fX.count, aX.accessorElements, "elements in an accessor") : null;
            if (RX) return RX;
            if (!BX(XX, fX)) return oX
          }
          const gX = null !== (MX = XX.scenes) && void 0 !== MX ? MX : [];
          if (1 !== gX.length) return `has ${gX.length} scenes`;
          const EX = (0, fX.F)(XX);
          if (void 0 !== EX && 0 !== EX) return oX;
          const tX = null !== (UX = XX.nodes) && void 0 !== UX ? UX : [],
            rX = null !== (FX = XX.meshes) && void 0 !== FX ? FX : [],
            XR = null !== (xX = XX.materials) && void 0 !== xX ? xX : [],
            RR = null !== (yX = XX.textures) && void 0 !== yX ? yX : [],
            CR = null !== (kX = XX.images) && void 0 !== kX ? kX : [],
            fR = null !== (mX = null !== (vX = null !== (KX = bX(tX.length, aX.nodes, "nodes")) && void 0 !== KX ? KX : bX(rX.length, aX.meshes, "meshes")) && void 0 !== vX ? vX : bX(XR.length, aX.materials, "materials")) && void 0 !== mX ? mX : bX(CR.length, aX.images, "images");
          if (fR) return fR;
          const aR = new Set;
          for (const fX of tX)
            for (const XX of null !== (nR = fX.children) && void 0 !== nR ? nR : []) {
              var nR;
              if (!QX(XX, tX.length) || aR.has(XX)) return oX;
              aR.add(XX)
            }
          const AR = new Set,
            oR = XX => {
              var RX;
              return !AR.has(XX) && (AR.add(XX), (null !== (RX = tX[XX].children) && void 0 !== RX ? RX : []).every(oR))
            };
          for (const fX of null !== (iR = gX[0].nodes) && void 0 !== iR ? iR : []) {
            var iR;
            if (!QX(fX, tX.length) || aR.has(fX) || !oR(fX)) return oX
          }
          for (const fX of tX) {
            if (void 0 !== fX.matrix) return "uses node matrices";
            if (void 0 !== fX.skin) return "uses skins";
            if (void 0 !== fX.weights) return "uses morph targets";
            if (void 0 !== fX.mesh && !QX(fX.mesh, rX.length)) return oX;
            const XX = [
              [fX.translation, 3],
              [fX.rotation, 4],
              [fX.scale, 3]
            ];
            for (const [RX, CX] of XX)
              if (void 0 !== RX && (!Array.isArray(RX) || RX.length !== CX || !RX.every((XX => Number.isFinite(XX))))) return oX
          }
          let LR = -1,
            cR = 0,
            dR = 0,
            hR = null;
          for (const aX of rX) {
            if (void 0 !== aX.weights) return "uses morph targets";
            if (0 === aX.primitives.length) return oX;
            for (const CX of aX.primitives) {
              var PR, GR;
              const aX = null !== (PR = CX.mode) && void 0 !== PR ? PR : 4;
              var NR;
              if (4 !== aX && 0 !== aX) return `uses ${null!==(NR=GX[aX])&&void 0!==NR?NR:`mode ${aX}`} primitives`;
              if (void 0 !== CX.targets) return "uses morph targets";
              if (void 0 !== CX.material && !QX(CX.material, XR.length)) return oX;
              const nX = YX ? null === (GR = CX.extensions) || void 0 === GR ? void 0 : GR.KHR_draco_mesh_compression : void 0;
              if (nX) {
                if (4 !== aX) return "uses Draco-compressed points";
                if (!pX(XX, RX, nX.bufferView) || "object" !== typeof nX.attributes) return oX
              }
              const AX = CX.attributes;
              if ("object" !== typeof AX || null === AX) return oX;
              if (void 0 === AX.POSITION) return "has a primitive with no positions";
              if (!QX(AX.POSITION, OX.length)) return oX;
              const iX = OX[AX.POSITION].count;
              for (const [XX, RX] of Object.entries(AX)) {
                if (!QX(RX, OX.length)) return oX;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(XX)) return "uses skins";
                const CX = OX[RX],
                  fX = cX[XX];
                if (fX && (CX.componentType !== NX || CX.normalized || CX.type !== fX)) return `stores ${XX} as ${SX(CX)}`;
                const aX = hX[XX];
                if (aX && (CX.type !== aX.type || !aX.componentTypes.includes(CX.componentType) || CX.componentType === NX === !!CX.normalized)) return `stores ${XX} as ${SX(CX)}`;
                if (PX.has(XX) && CX.count !== iX) return "has vertex attributes of different lengths"
              }
              if (nX) {
                if (void 0 === CX.indices) return oX;
                for (const RX in nX.attributes)
                  if (PX.has(RX) && void 0 === AX[RX]) return oX;
                if (void 0 === nX.attributes.POSITION) return oX;
                const XX = QX(CX.indices, OX.length) ? OX[CX.indices].count : -1;
                if (0 === XX) return oX;
                if (-1 === LR) LR = nX.bufferView, cR = iX, dR = XX;
                else {
                  hR ??= new Map([
                    [LR, [cR, dR]]
                  ]);
                  const RX = hR.get(nX.bufferView);
                  if (RX && (RX[0] !== iX || RX[1] !== XX)) return oX;
                  hR.set(nX.bufferView, null !== RX && void 0 !== RX ? RX : [iX, XX])
                }
              }
              let LX = iX;
              if (void 0 !== CX.indices) {
                if (!QX(CX.indices, OX.length)) return oX;
                const XX = OX[CX.indices];
                if ("SCALAR" !== XX.type) return oX;
                if (5121 === XX.componentType) return "uses 8-bit indices";
                var eR;
                if (5123 !== XX.componentType && 5125 !== XX.componentType) return `stores indices as ${null!==(eR=fX.h[XX.componentType])&&void 0!==eR?eR:XX.componentType}`;
                if (!nX && void 0 === XX.bufferView) return oX;
                LX = XX.count
              }
              if (4 === aX && LX % 3 !== 0) return oX
            }
          }
          let bR = 0,
            QR = 0,
            TR = 0;
          for (let fX = 0; fX < tX.length; fX++) {
            const XX = tX[fX].mesh;
            if (void 0 !== XX && AR.has(fX))
              for (const RX of rX[XX].primitives) TR++, bR += OX[RX.attributes.POSITION].count, void 0 !== RX.indices && (QR += OX[RX.indices].count)
          }
          const uR = null !== (qX = null !== (lX = bX(bR, aX.vertices, "vertices")) && void 0 !== lX ? lX : bX(QR, aX.indices, "indices")) && void 0 !== qX ? qX : bX(TR, aX.primitives, "primitives");
          if (uR) return uR;
          for (const fX of XR) {
            var jR, SR;
            if (void 0 !== fX.emissiveTexture) return "uses an emissive texture";
            const RX = null !== (jR = fX.alphaMode) && void 0 !== jR ? jR : "OPAQUE";
            if ("OPAQUE" !== RX && "MASK" !== RX && "BLEND" !== RX) return oX;
            const CX = null === (SR = fX.pbrMetallicRoughness) || void 0 === SR ? void 0 : SR.baseColorTexture;
            if (CX) {
              var zR, WR, ZR, JR, pR;
              const RX = null !== (zR = XX.extensionsUsed) && void 0 !== zR && zR.includes("KHR_texture_transform") ? null === (WR = CX.extensions) || void 0 === WR ? void 0 : WR.KHR_texture_transform : void 0;
              if (0 !== (null !== (ZR = CX.texCoord) && void 0 !== ZR ? ZR : 0) || 0 !== (null !== (JR = null === RX || void 0 === RX ? void 0 : RX.texCoord) && void 0 !== JR ? JR : 0)) return "uses a second UV set";
              const fX = RR[CX.index];
              if (!fX || !QX(fX.source, CR.length) || void 0 !== fX.sampler && !QX(fX.sampler, null === (pR = XX.samplers) || void 0 === pR ? void 0 : pR.length)) return oX
            }
          }
          for (const fX of CR) {
            if (void 0 !== fX.uri) return iX;
            if (void 0 === fX.bufferView) return oX;
            const CX = pX(XX, RX, fX.bufferView);
            if (!CX) return oX;
            if ("image/png" !== fX.mimeType) {
              var BR, VR, MR;
              return `has ${ZX(null!==(BR=null!==(VR={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(MR=fX.mimeType)&&void 0!==MR?MR:""])&&void 0!==VR?VR:fX.mimeType)&&void 0!==BR?BR:"untyped")} image`
            }
            if (!WX(CX)) return `has ${ZX(zX(CX))} image`;
            const nX = new DataView(CX.buffer, CX.byteOffset, CX.byteLength),
              AX = nX.getUint32(16),
              LX = nX.getUint32(20);
            if (AX > aX.imageSide || LX > aX.imageSide) return `has a ${AX} \xd7 ${LX} image (the limit is ${aX.imageSide})`
          }
          return null
        }(XX, RX)
      } catch {
        return oX
      }
    }

    function UX(XX) {
      const RX = VX(XX.byteLength);
      if (RX) return RX;
      try {
        const {
          json: RX,
          bin: CX
        } = (0, fX.I)(XX);
        return MX(RX, CX)
      } catch (CX) {
        if (CX instanceof fX.s) return CX.reason;
        throw CX
      }
    }
  },
  35610: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => GX,
      h: () => PX,
      l: () => eX,
      p: () => AX,
      s: () => nX,
      v: () => NX,
      x: () => dX,
      B: () => hX,
      F: () => oX,
      I: () => cX
    });
    const fX = 1179937895,
      aX = 1313821514;
    class nX extends Error {
      constructor(XX) {
        super(`GLB refused: it ${XX}`), this.reason = XX, this.name = "GlbRefused"
      }
    }
    class AX extends Error {
      constructor(XX) {
        super(XX), this.name = "GlbError"
      }
    }

    function oX(XX) {
      return Reflect.get(XX, "scene")
    }
    const iX = 5130562,
      LX = "is not a binary glTF 2.0 file";

    function cX(XX) {
      var RX;
      const CX = XX instanceof Uint8Array ? XX : new Uint8Array(XX),
        AX = function(XX) {
          const RX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
          if (XX.byteLength < 20 || RX.getUint32(0, !0) !== fX || 2 !== RX.getUint32(4, !0)) return null;
          const CX = Math.min(RX.getUint32(8, !0), XX.byteLength),
            nX = RX.getUint32(12, !0);
          if (RX.getUint32(16, !0) !== aX || 20 + nX > CX) return null;
          let AX;
          try {
            AX = JSON.parse((new TextDecoder).decode(XX.subarray(20, 20 + nX)))
          } catch {
            return null
          }
          return "object" === typeof AX && null !== AX ? {
            json: AX,
            jsonEnd: 20 + nX,
            length: CX
          } : null
        }(CX);
      if (null === AX) throw new nX(LX);
      const oX = AX.json,
        {
          jsonEnd: cX,
          length: dX
        } = AX,
        hX = new DataView(CX.buffer, CX.byteOffset, CX.byteLength);
      let PX = -1,
        GX = 0;
      for (let fX = cX; fX < dX;) {
        if (fX + 8 > dX) throw new nX(LX);
        const XX = hX.getUint32(fX, !0),
          RX = hX.getUint32(fX + 4, !0);
        if (fX + 8 + XX > dX || RX === aX || RX === iX && -1 !== PX) throw new nX(LX);
        RX === iX && (PX = fX + 8, GX = XX), fX += 8 + XX
      }
      let NX = null;
      const eX = null === (RX = oX.buffers) || void 0 === RX ? void 0 : RX[0];
      if (-1 !== PX && eX && void 0 === eX.uri) {
        if (!(eX.byteLength >= 0) || eX.byteLength > GX) throw new nX(LX);
        NX = new Uint8Array(CX.buffer, CX.byteOffset + PX, eX.byteLength)
      }
      return {
        json: oX,
        bin: NX,
        fileBytes: CX.byteLength
      }
    }

    function dX(XX) {
      const RX = XX.slice(XX.indexOf(",") + 1),
        CX = Uint8Array.fromBase64;
      if (CX) return CX(RX).buffer;
      const fX = atob(RX),
        aX = new Uint8Array(fX.length);
      for (let nX = 0; nX < fX.length; nX++) aX[nX] = fX.charCodeAt(nX);
      return aX.buffer
    }
    async function hX(XX) {
      if (XX.startsWith("data:")) return dX(XX);
      const RX = await fetch(XX);
      if (!RX.ok) throw new AX(`fetching ${XX} failed: ${RX.status} ${RX.statusText}`);
      return await RX.arrayBuffer()
    }
    const PX = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      GX = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      NX = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      eX = [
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
for (const XX in modules) Object.freeze(modules[XX]);