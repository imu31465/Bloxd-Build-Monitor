export const id = 267;
export const ids = [267];
export const modules = {
  37619: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => kr,
      g: () => Or,
      j: () => wr
    });
    var mr = or(37626);
    const xr = {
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
      Vr = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Zr = 1048576,
      dr = "is not a binary glTF 2.0 file",
      Rr = "loads data from outside the file",
      gr = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      Xr = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      nr = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      Sr = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: nr,
        TEXCOORD_2: nr,
        TEXCOORD_3: nr,
        TEXCOORD_4: nr,
        TEXCOORD_5: nr
      },
      Er = new Set(mr.h.map((rr => {
        let [Wr] = rr;
        return Wr
      }))),
      Br = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      Nr = 5126;

    function Ur(rr) {
      return rr.toLocaleString("en-US")
    }

    function zr(rr, Wr, or) {
      return rr > Wr ? `has ${Ur(rr)} ${or} (the limit is ${Ur(Wr)})` : null
    }

    function Dr(rr, Wr) {
      return Number.isInteger(rr) && rr >= 0 && rr < (null !== Wr && void 0 !== Wr ? Wr : 0)
    }

    function pr(rr) {
      return Number.isInteger(rr) && rr >= 0
    }

    function Kr(rr, Wr) {
      return void 0 !== rr && (!Array.isArray(rr) || rr.length > Wr)
    }

    function Lr(rr, Wr) {
      return "object" === typeof rr && null !== rr && Object.keys(rr).length > Wr
    }

    function lr(rr) {
      var Wr;
      return `${rr.normalized?"normalized ":""}${null!==(Wr=mr.d[rr.componentType])&&void 0!==Wr?Wr:rr.componentType} ${rr.type}`
    }

    function Qr(rr) {
      const Wr = Wr => {
        var or;
        return null !== (or = rr[Wr]) && void 0 !== or ? or : -1
      };
      return 255 === Wr(0) && 216 === Wr(1) ? "JPEG" : 82 === Wr(0) && 73 === Wr(1) && 87 === Wr(8) && 69 === Wr(9) ? "WebP" : 171 === Wr(0) && 75 === Wr(1) && 84 === Wr(2) && 88 === Wr(3) ? "KTX2" : "non-PNG"
    }

    function Fr(rr) {
      return rr.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Wr, or) => rr[or] === Wr)) && 73 === rr[12] && 72 === rr[13] && 68 === rr[14] && 82 === rr[15]
    }

    function ar(rr) {
      return /^[aeiou]/i.test(rr) ? `an ${rr}` : `a ${rr}`
    }

    function Cr(rr) {
      const Wr = rr.byteStride;
      return void 0 === Wr || Number.isInteger(Wr) && Wr >= 4 && Wr <= 252 && Wr % 4 === 0
    }

    function Ar(rr, Wr, or) {
      var mr, xr;
      const Vr = null === (mr = rr.bufferViews) || void 0 === mr ? void 0 : mr[or];
      if (!Vr || !Wr || 0 !== Vr.buffer) return null;
      const Zr = null !== (xr = Vr.byteOffset) && void 0 !== xr ? xr : 0;
      return !pr(Zr) || !pr(Vr.byteLength) || Zr + Vr.byteLength > Wr.byteLength ? null : Wr.subarray(Zr, Zr + Vr.byteLength)
    }

    function fr(rr, Wr) {
      var or, xr, Vr;
      const Zr = mr.q[Wr.type],
        dr = mr.b[Wr.componentType];
      if (!Zr || !dr || !Number.isInteger(Wr.count) || Wr.count < 0) return !1;
      if (void 0 === Wr.bufferView) return !0;
      const Rr = null === (or = rr.bufferViews) || void 0 === or ? void 0 : or[Wr.bufferView],
        gr = null !== (xr = Wr.byteOffset) && void 0 !== xr ? xr : 0;
      if (!Rr || !pr(gr) || gr % dr !== 0) return !1;
      const Xr = Zr * dr,
        nr = null !== (Vr = Rr.byteStride) && void 0 !== Vr ? Vr : Xr;
      if (nr < Xr) return !1;
      return (0 === Wr.count ? 0 : gr + nr * (Wr.count - 1) + Xr) <= Rr.byteLength
    }

    function wr(rr) {
      return rr > xr.fileBytes ? `is ${(rr/Zr).toFixed(1)} MiB (the limit is ${xr.fileBytes/Zr} MiB)` : null
    }

    function Or(rr, Wr) {
      try {
        return function(rr, Wr) {
          var or, Zr, nr, Ur, pr, wr, Or, kr, hr, cr, br, Gr, tr, er, Ir, vr, Mr;
          const Jr = Array.isArray(rr.extensionsUsed) && rr.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(rr, Wr) {
              var or, mr;
              const {
                items: xr,
                perFile: Zr,
                surfaces: dr,
                few: Rr,
                bounds: gr,
                attributeMembers: Xr
              } = Vr;
              if (Kr(rr.extensionsRequired, Rr) || Kr(rr.animations, 1 / 0) || Kr(rr.skins, 1 / 0)) return !0;
              if (null !== (or = rr.animations) && void 0 !== or && or.length || null !== (mr = rr.skins) && void 0 !== mr && mr.length) return !1;
              if ([
                  [rr.buffers, Rr],
                  [rr.scenes, Rr],
                  [rr.bufferViews, xr],
                  [rr.accessors, xr],
                  [rr.nodes, xr],
                  [rr.meshes, xr],
                  [rr.materials, dr],
                  [rr.textures, dr],
                  [rr.samplers, dr],
                  [rr.images, dr]
                ].some((rr => {
                  let [Wr, or] = rr;
                  return Kr(Wr, or)
                }))) return !0;
              for (const Vr of null !== (nr = rr.accessors) && void 0 !== nr ? nr : []) {
                var nr, Sr, Er;
                if (Number.isInteger(Vr.count) && (!Number.isSafeInteger(Vr.count) || Object.is(Vr.count, -0)) || Kr(null !== (Sr = Vr.min) && void 0 !== Sr ? Sr : void 0, gr) || Kr(null !== (Er = Vr.max) && void 0 !== Er ? Er : void 0, gr)) return !0
              }
              for (const Vr of null !== (Br = rr.scenes) && void 0 !== Br ? Br : []) {
                var Br;
                if (Kr(Vr.nodes, xr)) return !0
              }
              let Nr = 0;
              for (const Vr of null !== (Ur = rr.nodes) && void 0 !== Ur ? Ur : []) {
                var Ur, zr, Dr;
                if (Kr(Vr.children, Zr)) return !0;
                Nr += null !== (zr = null === (Dr = Vr.children) || void 0 === Dr ? void 0 : Dr.length) && void 0 !== zr ? zr : 0
              }
              if (Nr > Zr) return !0;
              let pr = 0;
              for (const Vr of null !== (lr = rr.meshes) && void 0 !== lr ? lr : []) {
                var lr;
                if (!Array.isArray(Vr.primitives)) return !0;
                if (pr += Vr.primitives.length, pr > Zr) return !0;
                for (const rr of Vr.primitives) {
                  var Qr;
                  const or = Wr ? null === (Qr = rr.extensions) || void 0 === Qr ? void 0 : Qr.KHR_draco_mesh_compression : void 0;
                  if (Lr(rr.attributes, Xr) || Lr(null === or || void 0 === or ? void 0 : or.attributes, Xr)) return !0
                }
              }
              return !1
            }(rr, Jr)) return dr;
          const qr = null === (or = rr.asset) || void 0 === or ? void 0 : or.version;
          if ("string" !== typeof qr || !/^2\.\d+/.test(qr)) return `uses glTF version ${null!==qr&&void 0!==qr?qr:"(none)"}`;
          const Hr = null === (Zr = rr.asset) || void 0 === Zr ? void 0 : Zr.minVersion;
          if (void 0 !== Hr && "2.0" !== Hr) return `uses glTF version ${Hr}`;
          for (const mr of null !== (ur = rr.extensionsRequired) && void 0 !== ur ? ur : []) {
            var ur;
            if (!gr.has(mr)) return `requires the glTF extension ${mr}`
          }
          if (null !== (nr = rr.animations) && void 0 !== nr && nr.length) return "has animations";
          if (null !== (Ur = rr.skins) && void 0 !== Ur && Ur.length) return "uses skins";
          const Tr = null !== (pr = rr.buffers) && void 0 !== pr ? pr : [];
          for (const [mr, xr] of Tr.entries()) {
            if (void 0 !== xr.uri) return Rr;
            if (mr > 0 || !Wr) return dr
          }
          for (const [mr, xr] of(null !== (Yr = rr.bufferViews) && void 0 !== Yr ? Yr : []).entries()) {
            var Yr;
            if (!Ar(rr, Wr, mr) || !Cr(xr)) return dr
          }
          const sr = null !== (wr = rr.accessors) && void 0 !== wr ? wr : [];
          for (const mr of sr) {
            if (void 0 !== mr.sparse) return "uses sparse accessors";
            const Wr = Number.isInteger(mr.count) ? zr(mr.count, xr.accessorElements, "elements in an accessor") : null;
            if (Wr) return Wr;
            if (!fr(rr, mr)) return dr
          }
          const yr = null !== (Or = rr.scenes) && void 0 !== Or ? Or : [];
          if (1 !== yr.length) return `has ${yr.length} scenes`;
          const ir = (0, mr.A)(rr);
          if (void 0 !== ir && 0 !== ir) return dr;
          const Pr = null !== (kr = rr.nodes) && void 0 !== kr ? kr : [],
            jr = null !== (hr = rr.meshes) && void 0 !== hr ? hr : [],
            rW = null !== (cr = rr.materials) && void 0 !== cr ? cr : [],
            WW = null !== (br = rr.textures) && void 0 !== br ? br : [],
            oW = null !== (Gr = rr.images) && void 0 !== Gr ? Gr : [],
            mW = null !== (tr = null !== (er = null !== (Ir = zr(Pr.length, xr.nodes, "nodes")) && void 0 !== Ir ? Ir : zr(jr.length, xr.meshes, "meshes")) && void 0 !== er ? er : zr(rW.length, xr.materials, "materials")) && void 0 !== tr ? tr : zr(oW.length, xr.images, "images");
          if (mW) return mW;
          const xW = new Set;
          for (const mr of Pr)
            for (const rr of null !== (VW = mr.children) && void 0 !== VW ? VW : []) {
              var VW;
              if (!Dr(rr, Pr.length) || xW.has(rr)) return dr;
              xW.add(rr)
            }
          const ZW = new Set,
            dW = rr => {
              var Wr;
              return !ZW.has(rr) && (ZW.add(rr), (null !== (Wr = Pr[rr].children) && void 0 !== Wr ? Wr : []).every(dW))
            };
          for (const mr of null !== (RW = yr[0].nodes) && void 0 !== RW ? RW : []) {
            var RW;
            if (!Dr(mr, Pr.length) || xW.has(mr) || !dW(mr)) return dr
          }
          for (const mr of Pr) {
            if (void 0 !== mr.matrix) return "uses node matrices";
            if (void 0 !== mr.skin) return "uses skins";
            if (void 0 !== mr.weights) return "uses morph targets";
            if (void 0 !== mr.mesh && !Dr(mr.mesh, jr.length)) return dr;
            const rr = [
              [mr.translation, 3],
              [mr.rotation, 4],
              [mr.scale, 3]
            ];
            for (const [Wr, or] of rr)
              if (void 0 !== Wr && (!Array.isArray(Wr) || Wr.length !== or || !Wr.every((rr => Number.isFinite(rr))))) return dr
          }
          let gW = -1,
            XW = 0,
            nW = 0,
            SW = null;
          for (const xr of jr) {
            if (void 0 !== xr.weights) return "uses morph targets";
            if (0 === xr.primitives.length) return dr;
            for (const or of xr.primitives) {
              var EW, BW;
              const xr = null !== (EW = or.mode) && void 0 !== EW ? EW : 4;
              var NW;
              if (4 !== xr && 0 !== xr) return `uses ${null!==(NW=Br[xr])&&void 0!==NW?NW:`mode ${xr}`} primitives`;
              if (void 0 !== or.targets) return "uses morph targets";
              if (void 0 !== or.material && !Dr(or.material, rW.length)) return dr;
              const Vr = Jr ? null === (BW = or.extensions) || void 0 === BW ? void 0 : BW.KHR_draco_mesh_compression : void 0;
              if (Vr) {
                if (4 !== xr) return "uses Draco-compressed points";
                if (!Ar(rr, Wr, Vr.bufferView) || "object" !== typeof Vr.attributes) return dr
              }
              const Zr = or.attributes;
              if ("object" !== typeof Zr || null === Zr) return dr;
              if (void 0 === Zr.POSITION) return "has a primitive with no positions";
              if (!Dr(Zr.POSITION, sr.length)) return dr;
              const Rr = sr[Zr.POSITION].count;
              for (const [rr, Wr] of Object.entries(Zr)) {
                if (!Dr(Wr, sr.length)) return dr;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(rr)) return "uses skins";
                const or = sr[Wr],
                  mr = Xr[rr];
                if (mr && (or.componentType !== Nr || or.normalized || or.type !== mr)) return `stores ${rr} as ${lr(or)}`;
                const xr = Sr[rr];
                if (xr && (or.type !== xr.type || !xr.componentTypes.includes(or.componentType) || or.componentType === Nr === !!or.normalized)) return `stores ${rr} as ${lr(or)}`;
                if (Er.has(rr) && or.count !== Rr) return "has vertex attributes of different lengths"
              }
              if (Vr) {
                if (void 0 === or.indices) return dr;
                for (const Wr in Vr.attributes)
                  if (Er.has(Wr) && void 0 === Zr[Wr]) return dr;
                if (void 0 === Vr.attributes.POSITION) return dr;
                const rr = Dr(or.indices, sr.length) ? sr[or.indices].count : -1;
                if (0 === rr) return dr;
                if (-1 === gW) gW = Vr.bufferView, XW = Rr, nW = rr;
                else {
                  SW ??= new Map([
                    [gW, [XW, nW]]
                  ]);
                  const Wr = SW.get(Vr.bufferView);
                  if (Wr && (Wr[0] !== Rr || Wr[1] !== rr)) return dr;
                  SW.set(Vr.bufferView, null !== Wr && void 0 !== Wr ? Wr : [Rr, rr])
                }
              }
              let gr = Rr;
              if (void 0 !== or.indices) {
                if (!Dr(or.indices, sr.length)) return dr;
                const rr = sr[or.indices];
                if ("SCALAR" !== rr.type) return dr;
                if (5121 === rr.componentType) return "uses 8-bit indices";
                var UW;
                if (5123 !== rr.componentType && 5125 !== rr.componentType) return `stores indices as ${null!==(UW=mr.d[rr.componentType])&&void 0!==UW?UW:rr.componentType}`;
                if (!Vr && void 0 === rr.bufferView) return dr;
                gr = rr.count
              }
              if (4 === xr && gr % 3 !== 0) return dr
            }
          }
          let zW = 0,
            DW = 0,
            pW = 0;
          for (let mr = 0; mr < Pr.length; mr++) {
            const rr = Pr[mr].mesh;
            if (void 0 !== rr && ZW.has(mr))
              for (const Wr of jr[rr].primitives) pW++, zW += sr[Wr.attributes.POSITION].count, void 0 !== Wr.indices && (DW += sr[Wr.indices].count)
          }
          const KW = null !== (vr = null !== (Mr = zr(zW, xr.vertices, "vertices")) && void 0 !== Mr ? Mr : zr(DW, xr.indices, "indices")) && void 0 !== vr ? vr : zr(pW, xr.primitives, "primitives");
          if (KW) return KW;
          for (const mr of rW) {
            var LW, lW;
            if (void 0 !== mr.emissiveTexture) return "uses an emissive texture";
            const Wr = null !== (LW = mr.alphaMode) && void 0 !== LW ? LW : "OPAQUE";
            if ("OPAQUE" !== Wr && "MASK" !== Wr && "BLEND" !== Wr) return dr;
            const or = null === (lW = mr.pbrMetallicRoughness) || void 0 === lW ? void 0 : lW.baseColorTexture;
            if (or) {
              var QW, FW, aW, CW, AW;
              const Wr = null !== (QW = rr.extensionsUsed) && void 0 !== QW && QW.includes("KHR_texture_transform") ? null === (FW = or.extensions) || void 0 === FW ? void 0 : FW.KHR_texture_transform : void 0;
              if (0 !== (null !== (aW = or.texCoord) && void 0 !== aW ? aW : 0) || 0 !== (null !== (CW = null === Wr || void 0 === Wr ? void 0 : Wr.texCoord) && void 0 !== CW ? CW : 0)) return "uses a second UV set";
              const mr = WW[or.index];
              if (!mr || !Dr(mr.source, oW.length) || void 0 !== mr.sampler && !Dr(mr.sampler, null === (AW = rr.samplers) || void 0 === AW ? void 0 : AW.length)) return dr
            }
          }
          for (const mr of oW) {
            if (void 0 !== mr.uri) return Rr;
            if (void 0 === mr.bufferView) return dr;
            const or = Ar(rr, Wr, mr.bufferView);
            if (!or) return dr;
            if ("image/png" !== mr.mimeType) {
              var fW, wW, OW;
              return `has ${ar(null!==(fW=null!==(wW={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(OW=mr.mimeType)&&void 0!==OW?OW:""])&&void 0!==wW?wW:mr.mimeType)&&void 0!==fW?fW:"untyped")} image`
            }
            if (!Fr(or)) return `has ${ar(Qr(or))} image`;
            const Vr = new DataView(or.buffer, or.byteOffset, or.byteLength),
              Zr = Vr.getUint32(16),
              gr = Vr.getUint32(20);
            if (Zr > xr.imageSide || gr > xr.imageSide) return `has a ${Zr} \xd7 ${gr} image (the limit is ${xr.imageSide})`
          }
          return null
        }(rr, Wr)
      } catch {
        return dr
      }
    }

    function kr(rr) {
      const Wr = wr(rr.byteLength);
      if (Wr) return Wr;
      try {
        const {
          json: Wr,
          bin: or
        } = (0, mr.C)(rr);
        return Or(Wr, or)
      } catch (or) {
        if (or instanceof mr.n) return or.reason;
        throw or
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);