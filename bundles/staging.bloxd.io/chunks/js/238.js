export const id = 238;
export const ids = [238];
export const modules = {
  53896: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      loadGlbAsset: () => JR,
      loadGlbTree: () => ZR
    });
    var fX = CX(39424),
      aX = CX(148),
      nX = CX(1293);

    function AX(XX) {
      return (0, aX.isDiscordClient)() ? `https://${nX.e.discordDomain}/${XX.href}` : XX.href
    }
    const oX = {
      scriptUrl: AX(new CX.U(CX(53900))),
      wasmBinaryUrl: AX(new CX.U(CX(53909)))
    };
    var iX = CX(2480),
      LX = CX(37540),
      cX = CX.n(LX);

    function dX() {
      return cX()('(()=>{class XX extends Error{}function RX(RX,CX){const fX=RX._malloc(CX);if(0===fX)throw new XX(`Draco: the decoder\'s heap refused ${CX} bytes`);return fX}function CX(CX,fX,aX,nX){let AX=null,oX=null,iX=null;try{AX=new CX.Decoder,oX=new CX.DecoderBuffer,oX.Init(fX,fX.byteLength);let LX=0;const cX=AX.GetEncodedGeometryType(oX);if(cX===CX.TRIANGULAR_MESH){const RX=new CX.Mesh;iX=RX;const fX=AX.DecodeBufferToMesh(oX,RX);if(!fX.ok()||0===RX.ptr)throw new XX(fX.error_msg());LX=3*RX.num_faces()}else{if(cX!==CX.POINT_CLOUD)throw new XX(`Draco: Cannot decode invalid geometry type ${cX}`);{const RX=new CX.PointCloud;iX=RX;const fX=AX.DecodeBufferToPointCloud(oX,RX);if(!fX.ok()||!RX.ptr)throw new XX(fX.error_msg())}}const dX=iX.num_points();if(dX!==nX.vertices||LX!==nX.indices)throw new XX(`Draco: decoded ${dX} vertices and ${LX} indices, the accessors declare ${nX.vertices} and ${nX.indices}`);const hX=function(XX){return{[XX.DT_FLOAT32]:Float32Array,[XX.DT_INT8]:Int8Array,[XX.DT_INT16]:Int16Array,[XX.DT_INT32]:Int32Array,[XX.DT_UINT8]:Uint8Array,[XX.DT_UINT16]:Uint16Array,[XX.DT_UINT32]:Uint32Array}}(CX),PX=[];for(const RX of Object.keys(aX)){const CX=aX[RX],fX=nX.components[RX],oX=AX.GetAttributeByUniqueId(iX,CX);if(!oX||0===oX.ptr)throw new XX(`Draco: no attribute with id ${CX} (${RX})`);const LX=oX.data_type();if(!hX[LX])throw new XX(`Draco: Cannot decode invalid data type ${LX}`);if(oX.num_components()!==fX)throw new XX(`Draco: ${RX} decodes to ${oX.num_components()} components, its accessor declares ${fX}`);PX.push([RX,oX,hX[LX]])}let GX=null;if(cX===CX.TRIANGULAR_MESH){const XX=4*LX,fX=RX(CX,XX);try{AX.GetTrianglesUInt32Array(iX,XX,fX),GX=new Uint32Array(LX),GX.set(new Uint32Array(CX.HEAPF32.buffer,fX,LX))}finally{CX._free(fX)}}const NX=[];for(const[XX,fX,aX]of PX){const nX=fX.num_components(),oX=dX*nX,LX=oX*aX.BYTES_PER_ELEMENT,cX=RX(CX,LX);try{AX.GetAttributeDataArrayForAllPoints(iX,fX,fX.data_type(),LX,cX),NX.push({kind:XX,data:new aX(CX.HEAPF32.buffer,cX,oX).slice(),size:nX,byteOffset:fX.byte_offset(),byteStride:fX.byte_stride(),normalized:fX.normalized()})}finally{CX._free(cX)}}return{indices:GX,attributes:NX,totalVertices:dX}}finally{iX&&CX.destroy(iX),oX&&CX.destroy(oX),AX&&CX.destroy(AX)}}const fX=self;let aX=null;self.onmessage=XX=>{let{data:RX}=XX;if("init"===RX.id){try{importScripts(RX.url),aX=DracoDecoderModule({wasmBinary:RX.wasmBinary}),fX.postMessage({id:"initDone"})}catch(LX){fX.postMessage({id:"initError",message:LX instanceof Error?LX.message:String(LX)})}return}const{seq:nX,data:AX,attributeIds:oX,expected:iX}=RX;aX?aX.then((XX=>{try{const RX=CX(XX,AX,oX,iX),aX=RX.attributes.map((XX=>XX.data.buffer));RX.indices&&aX.push(RX.indices.buffer),fX.postMessage({id:"decoded",seq:nX,...RX},aX)}catch(LX){fX.postMessage({id:"decodeError",seq:nX,message:LX instanceof Error?LX.message:String(LX)})}}),(XX=>{fX.postMessage({id:"decodeError",seq:nX,message:XX instanceof Error?XX.message:String(XX)})})):fX.postMessage({id:"decodeError",seq:nX,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, CX.p + "dracoDecode.worker.e9649115.worker.js")
    }
    var hX = CX(104),
      PX = CX(5063),
      GX = CX(355);
    const NX = 2;
    const eX = 1e3;
    let bX = null,
      QX = null;
    const TX = [],
      uX = [];
    let jX = 0;
    const SX = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let zX = null;

    function WX() {
      if (!bX) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: XX,
        wasmBinaryUrl: RX
      } = bX;
      return QX ??= (0, iX.H)(RX), QX.catch((() => {
        QX = null
      })), SX.workersStarted++, Promise.all([QX, (0, GX.j)()]).then((RX => {
        let [CX] = RX;
        return new Promise(((RX, fX) => {
          const aX = new dX;
          aX.onerror = XX => {
            aX.onmessage = null, aX.onerror = null, aX.terminate(), fX(new Error("Draco: the decode worker failed to start" + (XX.message ? `: ${XX.message}` : " (its script did not load)")))
          }, aX.onmessage = XX => {
            let {
              data: CX
            } = XX;
            aX.onmessage = null, aX.onerror = null, "initDone" === CX.id ? RX(aX) : (aX.terminate(), fX(new Error(`Draco: ${"initError"===CX.id?CX.message:"the worker did not start"}`)))
          };
          const nX = CX.slice().buffer,
            AX = {
              id: "init",
              url: XX,
              wasmBinary: nX
            };
          aX.postMessage(AX, [nX])
        }))
      }))
    }

    function ZX(XX) {
      const RX = TX.indexOf(XX); - 1 !== RX && TX.splice(RX, 1);
      const CX = uX.shift();
      CX && pX(CX)
    }

    function JX(XX, RX) {
      XX.busy = !0, XX.releaseTimer && (clearTimeout(XX.releaseTimer), XX.releaseTimer = null);
      XX.worker.then((CX => {
        const fX = jX++;
        CX.onmessage = aX => {
          let {
            data: nX
          } = aX;
          if (("decoded" === nX.id || "decodeError" === nX.id) && nX.seq === fX) {
            if (CX.onmessage = null, CX.onerror = null, "decoded" === nX.id) return SX.decodes++, RX.resolve({
              indices: nX.indices,
              attributes: nX.attributes,
              totalVertices: nX.totalVertices
            }), void(() => {
              const RX = uX.shift();
              RX ? JX(XX, RX) : (XX.busy = !1, XX.releaseTimer = setTimeout((() => {
                const RX = TX.indexOf(XX); - 1 !== RX && TX.splice(RX, 1), XX.worker.then((XX => {
                  XX.terminate()
                }))
              }), eX))
            })();
            CX.terminate(), RX.reject(new Error(nX.message)), ZX(XX)
          }
        }, CX.onerror = fX => {
          CX.onmessage = null, CX.onerror = null, CX.terminate(), RX.reject(new Error(`Draco: the decode worker failed: ${fX.message}`)), ZX(XX)
        };
        const aX = {
          id: "decode",
          seq: fX,
          data: RX.data,
          attributeIds: RX.attributeIds,
          expected: RX.expected
        };
        CX.postMessage(aX, [RX.data.buffer])
      }), (CX => {
        RX.reject(CX instanceof Error ? CX : new Error(String(CX))), ZX(XX)
      }))
    }

    function pX(XX) {
      const RX = TX.find((XX => !XX.busy));
      if (RX) JX(RX, XX);
      else {
        if (zX ??= (0, PX.g)() ? 1 : function(XX, RX) {
            const CX = XX ? Math.max(1, Math.min(Math.floor(.5 * XX), 4)) : 1;
            return RX ? Math.min(CX, NX) : CX
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hX.isMobile)()), TX.length < zX) {
          const RX = {
            worker: WX(),
            busy: !0,
            releaseTimer: null
          };
          return TX.push(RX), SX.mostWorkers = Math.max(SX.mostWorkers, TX.length), void JX(RX, XX)
        }
        uX.push(XX)
      }
    }

    function BX(XX, RX, CX) {
      return new Promise(((fX, aX) => {
        pX({
          data: new Int8Array(XX.buffer, XX.byteOffset, XX.byteLength).slice(),
          attributeIds: RX,
          expected: CX,
          resolve: fX,
          reject: aX
        })
      }))
    }
    var VX = CX(38851),
      MX = CX(38864),
      UX = CX(35610),
      FX = CX(35603);
    const xX = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function yX(XX) {
      const RX = (0, FX.g)(XX.byteLength);
      if (RX) throw new UX.s(RX);
      const {
        json: CX,
        bin: fX
      } = (0, UX.I)(XX), aX = (0, FX.c)(CX, fX);
      if (aX) throw new UX.s(aX);
      try {
        return function(XX, RX) {
          var CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX;
          const bX = new Map,
            QX = CX => {
              let fX = bX.get(CX);
              if (!fX) {
                var aX;
                const nX = XX.bufferViews[CX],
                  AX = null !== (aX = nX.byteOffset) && void 0 !== aX ? aX : 0;
                fX = {
                  index: CX,
                  bytes: RX.subarray(AX, AX + nX.byteLength),
                  byteStride: nX.byteStride
                }, bX.set(CX, fX)
              }
              return fX
            },
            TX = new Map,
            uX = RX => {
              let CX = TX.get(RX);
              if (!CX) {
                var fX;
                const aX = XX.accessors[RX];
                CX = {
                  index: RX,
                  count: aX.count,
                  type: aX.type,
                  numComponents: UX.v[aX.type],
                  componentType: aX.componentType,
                  normalized: null !== (fX = aX.normalized) && void 0 !== fX && fX,
                  byteOffset: aX.byteOffset,
                  bufferView: void 0 === aX.bufferView ? null : QX(aX.bufferView),
                  min: aX.min,
                  max: aX.max
                }, TX.set(RX, CX)
              }
              return CX
            },
            jX = null !== (CX = null === (fX = XX.extensionsUsed) || void 0 === fX ? void 0 : fX.includes("KHR_draco_mesh_compression")) && void 0 !== CX && CX,
            SX = (null !== (aX = XX.meshes) && void 0 !== aX ? aX : []).map(((RX, CX) => {
              const fX = RX.primitives.map(((RX, CX) => {
                var fX, aX, nX;
                const AX = jX ? null === (fX = RX.extensions) || void 0 === fX ? void 0 : fX.KHR_draco_mesh_compression : void 0;
                let oX = null;
                const iX = [];
                if (AX) {
                  const CX = {
                    vertices: XX.accessors[RX.attributes.POSITION].count,
                    indices: void 0 === RX.indices ? 0 : XX.accessors[RX.indices].count,
                    components: {}
                  };
                  oX = {
                    bufferView: QX(AX.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: CX
                  };
                  for (const [fX, aX] of UX.l) {
                    const nX = AX.attributes[fX];
                    if (void 0 === nX) continue;
                    oX.attributeIds[aX] = nX;
                    const iX = RX.attributes[fX];
                    var LX;
                    if (void 0 !== iX) oX.normalized[aX] = null !== (LX = XX.accessors[iX].normalized) && void 0 !== LX && LX, CX.components[aX] = UX.v[XX.accessors[iX].type]
                  }
                } else
                  for (const [XX, cX] of UX.l) {
                    const CX = RX.attributes[XX];
                    void 0 !== CX && iX.push({
                      semantic: XX,
                      kind: cX,
                      accessor: uX(CX)
                    })
                  }
                return {
                  index: CX,
                  mode: null !== (aX = RX.mode) && void 0 !== aX ? aX : 4,
                  attributes: iX,
                  indices: AX || void 0 === RX.indices ? null : uX(RX.indices),
                  position: void 0 === RX.attributes.POSITION ? null : uX(RX.attributes.POSITION),
                  material: null !== (nX = RX.material) && void 0 !== nX ? nX : null,
                  draco: oX
                }
              }));
              return {
                index: CX,
                name: RX.name,
                primitives: fX,
                extras: RX.extras
              }
            })),
            zX = (null !== (nX = XX.nodes) && void 0 !== nX ? nX : []).map(((XX, RX) => {
              var CX, fX;
              return {
                index: RX,
                name: XX.name,
                children: null !== (CX = XX.children) && void 0 !== CX ? CX : [],
                mesh: null !== (fX = XX.mesh) && void 0 !== fX ? fX : null,
                translation: XX.translation,
                rotation: XX.rotation,
                scale: XX.scale,
                hasCamera: void 0 !== XX.camera,
                extras: XX.extras
              }
            })),
            WX = null !== (AX = null === (oX = XX.extensionsUsed) || void 0 === oX ? void 0 : oX.includes("KHR_materials_unlit")) && void 0 !== AX && AX,
            ZX = null !== (iX = null === (LX = XX.extensionsUsed) || void 0 === LX ? void 0 : LX.includes("KHR_texture_transform")) && void 0 !== iX && iX,
            JX = (null !== (cX = XX.materials) && void 0 !== cX ? cX : []).map(((XX, RX) => {
              var CX, fX, aX, nX;
              const AX = XX.pbrMetallicRoughness,
                oX = null === AX || void 0 === AX ? void 0 : AX.baseColorTexture;
              return {
                index: RX,
                name: XX.name,
                extras: XX.extras,
                unlit: WX && void 0 !== (null === (CX = XX.extensions) || void 0 === CX ? void 0 : CX.KHR_materials_unlit),
                pbr: AX ? {
                  baseColorFactor: AX.baseColorFactor,
                  metallicFactor: AX.metallicFactor,
                  roughnessFactor: AX.roughnessFactor
                } : null,
                baseColorTexture: oX ? {
                  texture: oX.index,
                  transform: ZX && (null === (fX = oX.extensions) || void 0 === fX ? void 0 : fX.KHR_texture_transform) || null
                } : null,
                emissiveFactor: XX.emissiveFactor,
                alphaMode: null !== (aX = XX.alphaMode) && void 0 !== aX ? aX : "OPAQUE",
                alphaCutoff: XX.alphaCutoff,
                doubleSided: null !== (nX = XX.doubleSided) && void 0 !== nX && nX
              }
            })),
            pX = (null !== (dX = XX.textures) && void 0 !== dX ? dX : []).map(((RX, CX) => {
              var fX, aX;
              const nX = void 0 === RX.sampler ? xX : {
                index: RX.sampler,
                ...null === (fX = XX.samplers) || void 0 === fX ? void 0 : fX[RX.sampler]
              };
              return {
                index: CX,
                sampler: {
                  index: nX.index,
                  magFilter: nX.magFilter,
                  minFilter: nX.minFilter,
                  wrapS: nX.wrapS,
                  wrapT: nX.wrapT
                },
                image: null !== (aX = RX.source) && void 0 !== aX ? aX : -1
              }
            })),
            BX = (null !== (hX = XX.images) && void 0 !== hX ? hX : []).map(((XX, RX) => ({
              index: RX,
              name: XX.name,
              mimeType: XX.mimeType,
              bufferView: QX(XX.bufferView)
            }))),
            VX = null !== (PX = (0, UX.F)(XX)) && void 0 !== PX ? PX : 0;
          return {
            json: XX,
            rootNodes: null !== (GX = null === (NX = XX.scenes) || void 0 === NX || null === (eX = NX[VX]) || void 0 === eX ? void 0 : eX.nodes) && void 0 !== GX ? GX : [],
            nodes: zX,
            meshes: SX,
            materials: JX,
            textures: pX,
            images: BX
          }
        }(CX, fX)
      } catch (nX) {
        throw nX instanceof UX.p ? nX : new UX.p(`reading the GLB failed: ${nX instanceof Error?nX.message:String(nX)}`)
      }
    }
    async function kX(XX, RX) {
      var CX, fX;
      const aX = XX.draco;
      if (!aX) throw new UX.p("not a Draco primitive");
      let nX;
      try {
        nX = await RX(aX.bufferView.bytes, aX.attributeIds, aX.expected)
      } catch (LX) {
        throw new UX.p(`Draco decoding failed: ${LX instanceof Error?LX.message:String(LX)}`)
      }
      const {
        vertices: AX,
        indices: oX,
        components: iX
      } = aX.expected;
      if (nX.totalVertices !== AX || (null !== (CX = null === (fX = nX.indices) || void 0 === fX ? void 0 : fX.length) && void 0 !== CX ? CX : 0) !== oX || nX.attributes.some((XX => XX.size !== iX[XX.kind] || XX.data.length !== AX * XX.size))) throw new UX.p("Draco decoding gave other counts than the accessors declare");
      for (const cX of nX.attributes) {
        const XX = aX.normalized[cX.kind];
        void 0 !== XX && (cX.normalized = XX)
      }
      return nX
    }
    const mX = new WeakMap;

    function vX(XX, RX) {
      var CX;
      const fX = null !== (CX = mX.get(XX)) && void 0 !== CX ? CX : RX(XX);
      return mX.set(XX, fX), fX
    }

    function KX(XX) {
      const RX = XX.bufferView,
        CX = 5125 === XX.componentType ? Uint32Array : Uint16Array,
        fX = RX.bytes.buffer,
        aX = RX.bytes.byteOffset + (XX.byteOffset || 0);
      return aX % CX.BYTES_PER_ELEMENT !== 0 ? new CX(fX.slice(aX, aX + XX.count * CX.BYTES_PER_ELEMENT), 0) : new CX(fX, aX, XX.count)
    }

    function qX(XX, RX) {
      if (XX.min && XX.max) return [new Float64Array(XX.min), new Float64Array(XX.max)];
      const CX = RX.find((XX => {
          let {
            kind: RX
          } = XX;
          return "position" === RX
        })),
        fX = CX ? (0, MX.f)(CX, XX.count) : new Float32Array(0);
      return (0, MX.q)(fX.length / 3, ((XX, RX) => fX[3 * XX + RX]))
    }

    function lX(XX) {
      const RX = XX.attributes.map((XX => {
          var RX, CX;
          let {
            kind: fX,
            accessor: aX
          } = XX;
          const {
            bufferView: nX,
            numComponents: AX
          } = aX;
          if (!nX) {
            return {
              kind: fX,
              data: vX(aX, (() => new Float32Array(AX * aX.count))),
              offset: 0,
              stride: 4 * AX,
              components: AX,
              glType: 5126,
              isNormalized: !1
            }
          }
          const oX = null !== (RX = nX.byteStride) && void 0 !== RX ? RX : AX * UX.d[aX.componentType];
          return {
            kind: fX,
            data: nX.bytes,
            offset: null !== (CX = aX.byteOffset) && void 0 !== CX ? CX : 0,
            stride: oX,
            components: AX,
            glType: aX.componentType,
            isNormalized: aX.normalized
          }
        })),
        CX = XX.indices,
        fX = CX && vX(CX, KX),
        aX = XX.position;
      return new MX.e(RX, fX, aX.count, ...qX(aX, RX))
    }
    const YX = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function DX(XX, RX) {
      const CX = RX.attributes.map((XX => {
        let {
          kind: RX,
          data: CX,
          size: fX,
          byteOffset: aX,
          byteStride: nX,
          normalized: AX
        } = XX;
        return {
          kind: RX,
          data: CX,
          offset: aX,
          stride: nX,
          components: fX,
          glType: 5120 + YX.indexOf(CX.constructor),
          isNormalized: AX
        }
      }));
      return new MX.e(CX, RX.indices, RX.totalVertices, ...qX(XX.position, CX))
    }

    function IX(XX) {
      const RX = XX.lastIndexOf("/");
      return RX < 0 ? XX : XX.substring(RX + 1)
    }

    function wX(XX) {
      const RX = XX.lastIndexOf("/");
      return RX < 0 ? "" : XX.substring(0, RX + 1)
    }

    function HX(XX) {
      return XX.name || `node${XX.index}`
    }
    const sX = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      OX = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      gX = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function EX(XX) {
      var RX, CX, fX, aX;
      const nX = null !== (RX = XX.minFilter) && void 0 !== RX ? RX : 9987;
      return 9729 === (null !== (CX = XX.magFilter) && void 0 !== CX ? CX : 9729) ? null !== (fX = OX[nX]) && void 0 !== fX ? fX : 3 : null !== (aX = gX[nX]) && void 0 !== aX ? aX : 4
    }
    const tX = {
      33071: 0,
      33648: 2
    };

    function rX(XX) {
      var RX;
      return null !== (RX = tX[null !== XX && void 0 !== XX ? XX : 10497]) && void 0 !== RX ? RX : 1
    }

    function XR(XX) {
      return 9728 === XX.minFilter || 9729 === XX.minFilter
    }

    function RR(XX) {
      var RX, CX, fX;
      const aX = Float64Array.from(null !== (RX = XX.scale) && void 0 !== RX ? RX : [1, 1, 1]);
      return XX.hasCamera && (aX[0] = -1), {
        translation: Float64Array.from(null !== (CX = XX.translation) && void 0 !== CX ? CX : [0, 0, 0]),
        rotation: Float64Array.from(null !== (fX = XX.rotation) && void 0 !== fX ? fX : [0, 0, 0, 1]),
        scale: aX
      }
    }

    function CR(XX, RX) {
      let {
        translation: CX,
        rotation: fX,
        scale: aX
      } = XX;
      const nX = new Float32Array(16);
      return (0, VX.d)(aX, 0, fX, 0, CX, 0, nX), RX && (0, VX.o)(nX, RX, 0, nX), nX
    }
    class fR {
      constructor(XX, RX, CX, fX) {
        this.model = XX, this.decode = RX, this.fileInfo = CX, this.uniqueRootUrl = fX, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const aX = new Set,
          nX = (RX, CX) => {
            const fX = XX.nodes[RX];
            if (this.parents.has(fX)) throw new UX.p(`/nodes/${RX}: Invalid recursive node hierarchy`);
            this.parents.set(fX, CX);
            const AX = null === fX.mesh ? [] : XX.meshes[fX.mesh].primitives,
              oX = AX.map((XX => {
                const RX = AX.length > 1;
                return {
                  name: RX ? `${HX(fX)}_primitive${XX.index}` : HX(fX),
                  node: fX,
                  primitive: XX,
                  part: RX,
                  geometry: null
                }
              }));
            this.uses.set(fX, oX);
            const iX = null !== fX.mesh && aX.has(fX.mesh);
            aX.add(fX.mesh), this.own.set(fX, iX ? [] : oX);
            for (const XX of fX.children) nX(XX, fX)
          };
        for (const AX of XX.rootNodes) nX(AX, null);
        this.primitives = XX.nodes.flatMap((XX => {
          var RX;
          return null !== (RX = this.own.get(XX)) && void 0 !== RX ? RX : []
        }))
      }
      decodeGeometries() {
        const XX = new Map;
        return Promise.all(this.primitives.map((async RX => {
          const {
            primitive: CX
          } = RX, fX = CX.draco;
          let aX = fX ? XX.get(fX.bufferView.index) : Promise.resolve(lX(CX));
          aX || (aX = kX(CX, this.decode).then((XX => DX(CX, XX))), XX.set(fX.bufferView.index, aX)), RX.geometry = await aX
        })))
      }
      parentOf(XX) {
        var RX;
        return null !== (RX = this.parents.get(XX)) && void 0 !== RX ? RX : null
      }
      meshesUnder(XX) {
        const RX = this.model.nodes.filter((XX => this.uses.has(XX)));
        for (const fX of RX) {
          const RX = this.uses.get(fX),
            CX = RX.find((RX => RX.name === XX));
          if (CX) return 1 === RX.length ? this.subtree(fX) : this.own.get(fX).includes(CX) ? [CX] : []
        }
        const CX = RX.find((RX => 1 !== this.uses.get(RX).length && HX(RX) === XX));
        return CX ? this.subtree(CX) : null
      }
      subtree(XX) {
        return [...this.own.get(XX), ...XX.children.flatMap((XX => this.subtree(this.model.nodes[XX])))]
      }
      worldMatrix(XX, RX, CX) {
        let fX = CR(RR(RX ? sX : {}), null);
        const aX = [];
        for (let AX = XX.part ? XX.node : this.parentOf(XX.node); AX; AX = this.parentOf(AX)) aX.unshift(AX);
        for (const AX of aX) fX = CR(RR(AX), fX);
        const nX = RR(XX.part ? {} : XX.node);
        return void 0 !== CX && nX.scale.fill(CX), CR(nX, fX)
      }
      floats(XX) {
        const {
          vertexAttributes: RX,
          vertexCount: CX
        } = XX.geometry;
        return new Map(RX.map((XX => [XX.kind, (0, MX.f)(XX, CX)])))
      }
      imageUrl(XX) {
        return function(XX, RX, CX) {
          let {
            name: fX
          } = RX;
          return `data:${XX}${fX}#image${CX}`
        }(this.uniqueRootUrl, this.fileInfo, XX)
      }
      textureDesc(XX, RX) {
        var CX;
        let {
          texture: fX,
          transform: aX
        } = XX;
        const {
          sampler: nX,
          image: AX
        } = this.model.textures[fX], {
          bufferView: oX,
          mimeType: iX,
          name: LX
        } = this.model.images[AX], cX = aX && {
          ...aX.offset ? {
            uOffset: aX.offset[0],
            vOffset: aX.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...aX.rotation ? {
            wAng: -aX.rotation
          } : {},
          ...aX.scale ? {
            uScale: aX.scale[0],
            vScale: aX.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(AX),
          noMipmap: XR(nX),
          invertY: !1,
          samplingMode: EX(nX),
          data: {
            bytes: oX.bytes,
            mimeType: iX,
            label: LX,
            context: `/textures/${fX}`
          },
          sets: {
            wrapU: rX(nX.wrapS),
            wrapV: rX(nX.wrapT),
            ...cX,
            coordinatesIndex: null !== (CX = null === aX || void 0 === aX ? void 0 : aX.texCoord) && void 0 !== CX ? CX : 0,
            hasAlpha: RX
          }
        }
      }
    }
    async function aR(XX, RX, CX, fX, aX, nX) {
      let AX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const oX = function(XX, RX, CX) {
          return "string" !== typeof RX ? {
            url: "",
            rootUrl: XX,
            name: CX()
          } : RX ? RX.startsWith("data:") ? {
            url: RX,
            rootUrl: XX,
            name: ""
          } : XX ? {
            url: XX + RX,
            rootUrl: XX,
            name: RX
          } : {
            url: RX,
            rootUrl: wX(RX),
            name: IX(RX)
          } : {
            url: XX,
            rootUrl: wX(XX),
            name: IX(XX)
          }
        }(CX, XX, aX),
        iX = {};
      RX.addPendingData(iX);
      try {
        const CX = yX(await async function(XX, RX) {
            return "string" !== typeof RX ? RX : XX.url.startsWith("data:") ? (0, UX.x)(XX.url) : await (0, UX.B)(XX.url)
          }(oX, XX)),
          iX = new fR(CX, fX, oX, function(XX, RX) {
            let {
              rootUrl: CX,
              name: fX
            } = XX;
            return !CX.startsWith("file:") && fX ? CX : `${CX}${RX()}/`
          }(oX, aX));
        return await nX(iX), RX.importedMeshesFiles && (RX.loadingPluginName = "rU", AX && RX.importedMeshesFiles.push(oX.url)), iX
      } finally {
        RX.removePendingData(iX)
      }
    }
    var nR = CX(38984),
      AR = CX(38821),
      oR = CX(39404);

    function iR(XX) {
      if (null === XX || void 0 === XX || !XX.min || !XX.max) return null;
      const [RX, CX, fX] = XX.min, [aX, nX, AX] = XX.max, {
        BoundingInfo: oX,
        tG: iX
      } = (0, nR.c)();
      return new oX(new iX(RX, CX, fX), new iX(aX, nX, AX))
    }

    function LR(XX) {
      (0, AR.h)(XX) || (XX.geometry && XX.geometry.useBoundingInfoFromGeometry ? XX._updateBoundingInfo() : XX.refreshBoundingInfo(!0, !0))
    }
    class cR {
      constructor(XX, RX) {
        this.fe = XX, this.decode = RX, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(XX) {
        let RX = this.viewData.get(XX.index);
        return RX || (RX = this.bufferData.then((() => XX.bytes)), this.viewData.set(XX.index, RX)), RX
      }
      viewBuffer(XX) {
        let RX = this.viewBuffers.get(XX.index);
        return RX || (RX = this.viewBytes(XX).then((XX => new((0, nR.c)().bd)(this.fe.gG(), XX, !1))), this.viewBuffers.set(XX.index, RX)), RX
      }
      vertexBuffer(XX, RX) {
        const {
          kind: CX,
          data: fX
        } = RX, aX = `${XX.index}:${CX}`;
        let nX = this.vertexBuffers.get(aX);
        if (!nX) {
          const AX = XX.bufferView;
          nX = AX ? this.viewBuffer(AX).then((XX => this.layoutVertexBuffer(XX, RX))) : Promise.resolve(fX).then((XX => new((0, nR.c)().VertexBuffer)(this.fe.gG(), XX, CX, !1))), this.vertexBuffers.set(aX, nX)
        }
        return nX
      }
      layoutVertexBuffer(XX, RX) {
        let {
          kind: CX,
          offset: fX,
          stride: aX,
          components: nX,
          glType: AX,
          isNormalized: oX
        } = RX;
        const iX = this.fe.gG();
        return new((0, nR.c)().VertexBuffer)(iX, XX, CX, !1, void 0, aX, void 0, fX, nX, AX, oX, !0, void 0, !0)
      }
      load(XX, RX, CX) {
        const fX = (0, AR.h)(CX),
          aX = XX => {
            fX || (CX._delayInfo = CX._delayInfo || [], -1 === CX._delayInfo.indexOf(XX) && CX._delayInfo.push(XX))
          },
          nX = RX.draco;
        if (nX) {
          for (const XX in nX.attributeIds) aX(XX);
          let AX = this.dracoGeometry.get(nX.bufferView.index);
          return AX || (AX = this.viewBytes(nX.bufferView).then((async () => {
            let aX;
            try {
              aX = await kX(RX, this.decode)
            } catch (iX) {
              throw new UX.p(`${XX}: ${iX instanceof Error?iX.message:String(iX)}`)
            }
            const nX = DX(RX, aX);
            if (fX) return nX;
            const AX = iR(RX.position),
              oX = new((0, nR.c)().MirroredGeometry)(CX.name, this.fe);
            AX && (oX._boundingInfo = AX, oX.useBoundingInfoFromGeometry = !0), nX.indexData && oX.setIndices(nX.indexData);
            for (const XX of nX.vertexAttributes) oX.setVerticesBuffer(this.layoutVertexBuffer(XX.data, XX), nX.vertexCount);
            return oX.link(nX), oX
          })), this.dracoGeometry.set(nX.bufferView.index, AX)), AX
        }
        const AX = [],
          oX = lX(RX);
        if (fX) return CX.isUnIndexed = !oX.indexData, CX.hasVertexAlpha = (0, oR.g)(RX), Promise.resolve(oX);
        const iX = new((0, nR.c)().MirroredGeometry)(CX.name, this.fe),
          {
            indexData: LX
          } = oX;
        LX ? AX.push(this.viewBytes(RX.indices.bufferView).then((() => {
          iX.setIndices(LX)
        }))) : CX.isUnIndexed = !0;
        for (const [cX, {
            kind: dX,
            accessor: hX
          }] of RX.attributes.entries()) aX(dX), AX.push(this.vertexBuffer(hX, oX.vertexAttributes[cX]).then((XX => {
          if ("position" === XX.getKind()) {
            const XX = iR(hX);
            XX && (iX._boundingInfo = XX, iX.useBoundingInfoFromGeometry = !0)
          }
          iX.setVerticesBuffer(XX, oX.vertexCount)
        })));
        return (0, oR.g)(RX) && (CX.hasVertexAlpha = !0), Promise.all(AX).then((() => (iX.link(oX), iX)))
      }
    }
    var dR, hR = CX(38743),
      PR = CX(38542),
      GR = CX(39419),
      NR = CX(38655),
      eR = CX(38724),
      bR = CX(2458),
      QR = CX(38692);

    function TR(XX, RX) {
      XX.metadata = XX.metadata || {};
      const CX = XX._internalMetadata = XX._internalMetadata || {},
        fX = CX.rU = CX.rU || {};
      (fX.pointers = fX.pointers || []).push(RX)
    }

    function uR(XX, RX) {
      if (RX && Object.keys(RX).length > 0) {
        const CX = XX.metadata = XX.metadata || {};
        (CX.rU = CX.rU || {}).extras = RX
      }
    }

    function jR(XX, RX) {
      RX.position = XX.translation ? PR.tG.FromArray(XX.translation) : PR.tG.Zero(), RX.rotationQuaternion = XX.rotation ? PR.Quaternion.FromArray(XX.rotation) : PR.Quaternion.Identity(), RX.qd = XX.scale ? PR.tG.FromArray(XX.scale) : PR.tG.One()
    }
    class SR {
      constructor(XX, RX) {
        if (this.fe = XX, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, RX) {
          const RX = XX.gG(),
            CX = XX.vx.add((() => {
              this.dispose()
            })),
            fX = RX.OG.add((() => {
              for (const XX of [...this.geometries, ...this.meshes, ...this.textures]) XX._rebuild()
            }));
          this.release = () => {
            XX.vx.remove(CX), RX.OG.remove(fX)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const XX of this.meshes) this.fe.AaX(XX);
          for (const XX of this.materials) this.fe.addMaterial(XX);
          for (const XX of this.geometries) this.fe.addGeometry(XX);
          for (const XX of this.transformNodes) this.fe.addTransformNode(XX);
          for (const XX of this.textures) this.fe.addTexture(XX)
        }
      }
      dispose() {
        var XX;
        for (const RX of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const XX of RX.slice()) XX.dispose();
          RX.length = 0
        }
        null === (XX = this.release) || void 0 === XX || XX.call(this), this.release = null
      }
    }
    class zR {
      constructor(XX, RX, CX, fX, aX, nX, AX) {
        this.asset = XX, this.fe = RX, this.tree = CX, this.geometryData = aX, this.materials = nX, this.lite = AX, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = fX ? CX : null
      }
      create(XX) {
        if (this.lite) return XX();
        const RX = this.fe;
        RX._blockEntityCollection = !!this.container;
        try {
          const RX = XX();
          return this.container && (RX._parentContainer = this.container), RX
        } finally {
          RX._blockEntityCollection = !1
        }
      }
      node(XX, RX) {
        return this.create((() => this.lite ? RX ? (0, GR.f)(this.lite, XX) : (0, GR.t)(this.lite, XX) : RX ? new((0, nR.c)().Mesh)(XX, this.fe) : new((0, nR.c)().TransformNode)(XX, this.fe)))
      }
      async load() {
        var XX;
        this.asset.model.json.nodes && this.createRoot();
        const RX = this.lite ? null : this.fe,
          CX = null !== (XX = null === RX || void 0 === RX ? void 0 : RX.blockMaterialDirtyMechanism) && void 0 !== XX && XX;
        let fX;
        RX && (RX.blockMaterialDirtyMechanism = !0);
        try {
          fX = this.loadScene()
        } finally {
          null === RX || void 0 === RX || RX._forceBlockMaterialDirtyMechanism(CX)
        }
        await fX;
        const {
          root: aX,
          tree: nX
        } = this;
        aX && (aX.OW(!0), nX.meshes.push(aX), nX.rootNodes.push(aX));
        for (const oX of this.asset.model.nodes) {
          const XX = this.nodeObjects.get(oX.index);
          XX && ["TransformNode", "LiteNode"].includes(XX.getClassName()) && nX.transformNodes.push(XX);
          for (const RX of null !== (AX = this.nodePrimitives.get(oX.index)) && void 0 !== AX ? AX : []) {
            var AX;
            nX.meshes.push(RX);
            const XX = RX.geometry;
            XX && !nX.geometries.includes(XX) && nX.geometries.push(XX)
          }
        }
      }
      createRoot() {
        const XX = this.node("__root__", !0);
        this.root = XX, XX.OW(!1), this.fe.useRightHandedSystem || jR(sX, XX)
      }
      loadScene() {
        const XX = [];
        for (const RX of this.asset.model.rootNodes) XX.push(this.loadNode(this.asset.model.nodes[RX], (XX => {
          XX.parent = this.root
        })));
        return XX.push(Promise.resolve()), Promise.all(XX).then((() => {}))
      }
      loadNode(XX, RX) {
        const CX = `/nodes/${XX.index}`,
          fX = [],
          aX = aX => {
            if (TR(aX, CX), jR(XX, aX), XX.hasCamera && !this.fe.useRightHandedSystem) {
              const {
                qd: XX
              } = aX;
              XX.set(-1, XX.y, XX.z)
            }
            for (const RX of XX.children) fX.push(this.loadNode(this.asset.model.nodes[RX], (XX => {
              XX.parent = aX
            })));
            (CX => {
              uR(CX, XX.extras), RX(CX)
            })(aX)
          };
        if (null === XX.mesh) {
          const RX = this.node(HX(XX), !1);
          this.nodeObjects.set(XX.index, RX), aX(RX)
        } else {
          const RX = this.asset.model.meshes[XX.mesh];
          fX.push(this.loadMesh(`/meshes/${RX.index}`, XX, RX, aX))
        }
        return Promise.all(fX).then((() => {
          for (const CX of null !== (RX = this.nodePrimitives.get(XX.index)) && void 0 !== RX ? RX : []) {
            var RX;
            LR(CX)
          }
          return this.nodeObjects.get(XX.index)
        }))
      }
      loadMesh(XX, RX, CX, fX) {
        const aX = [],
          nX = HX(RX);
        if (1 === CX.primitives.length) {
          const fX = CX.primitives[0];
          aX.push(this.loadPrimitive(`${XX}/primitives/${fX.index}`, nX, fX, (XX => {
            this.nodeObjects.set(RX.index, XX), this.nodePrimitives.set(RX.index, [XX])
          })))
        } else {
          const fX = this.node(nX, !1);
          this.nodeObjects.set(RX.index, fX);
          const AX = [];
          this.nodePrimitives.set(RX.index, AX);
          for (const RX of CX.primitives) aX.push(this.loadPrimitive(`${XX}/primitives/${RX.index}`, `${nX}_primitive${RX.index}`, RX, (XX => {
            XX.parent = fX, AX.push(XX)
          })))
        }
        const AX = this.nodeObjects.get(RX.index);
        return fX(AX), Promise.all(aX).then((() => AX))
      }
      loadPrimitive(XX, RX, CX, fX) {
        const aX = [],
          nX = this.node(RX, !0);
        if (nX.sideOrientation = this.fe.useRightHandedSystem ? NR.e.CounterClockWiseSideOrientation : NR.e.ClockWiseSideOrientation, aX.push(this.geometryData.load(XX, CX, nX).then((XX => {
            if ((0, AR.h)(nX)) {
              var RX, CX;
              const fX = XX;
              nX.replaceModel(fX, Int32Array.of(0, null !== (RX = null === (CX = fX.indexData) || void 0 === CX ? void 0 : CX.length) && void 0 !== RX ? RX : fX.vertexCount, 0, fX.vertexCount))
            } else this.create((() => (XX.applyToMesh(nX), XX)))
          }))), this.materials) {
          const XX = 0 === CX.mode ? NR.e.PointListDrawMode : NR.e.TriangleFillMode,
            RX = null === CX.material ? null : this.asset.model.materials[CX.material];
          aX.push(this.loadMaterial(RX, XX, (XX => {
            nX.material = XX
          })))
        }
        return TR(nX, XX), fX(nX), Promise.all(aX).then((() => nX))
      }
      loadMaterial(XX, RX, CX) {
        var fX;
        const aX = `${null!==(fX=null===XX||void 0===XX?void 0:XX.index)&&void 0!==fX?fX:"default"}:${RX}`;
        let nX = this.materialData.get(aX);
        return nX || (nX = this.createMaterial(XX, RX), this.materialData.set(aX, nX)), CX(nX.material), nX.promise
      }
      createMaterial(XX, RX) {
        const CX = XX ? XX.name || `material${XX.index}` : "__GLTFLoader._default",
          {
            style: fX,
            unlit: aX
          } = this.materials;
        let nX;
        const AX = this.create((() => {
          const AX = (0, QR.d)({
            name: CX,
            fe: this.fe,
            sets: {
              ...(0, oR.e)(this.asset, XX, fX, aX),
              fillMode: RX
            },
            unrendered: !0
          });
          return nX = AX.model, AX.mirror
        }));
        let oX = Promise.resolve();
        if (XX) {
          const RX = `/materials/${XX.index}`,
            fX = nX.diffuseTexture;
          if (fX && !fX.mirror) oX = new Promise((XX => setTimeout(XX)));
          else if (fX) {
            const aX = fX.mirror;
            aX._parentContainer = this.container, aX.name = `${CX} (Base Color)`, TR(aX, `${RX}${XX.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(aX), oX = (0, eR.w)(fX)
          }
          uR(AX, XX.extras), TR(AX, RX)
        }
        return this.tree.materials.push(AX), {
          material: AX,
          promise: oX
        }
      }
    }

    function WR() {
      hR.f.dracoDecodes = SX.decodes, hR.f.dracoWorkersStarted = SX.workersStarted, hR.f.dracoMostWorkers = SX.mostWorkers
    }
    async function ZR(XX, RX, CX, aX, nX) {
      try {
        return await async function(XX, RX, CX, aX, nX, AX) {
          var oX;
          let iX;
          const LX = null === (oX = (0, bR.f)()) || void 0 === oX ? void 0 : oX.Yd,
            cX = null !== LX && void 0 !== LX && LX.eN && RX === LX.Bx() ? LX : null,
            dX = nX && !cX;
          return await aR(XX, RX, CX, aX, fX.e, (XX => (iX = new SR(RX, dX), new zR(XX, RX, iX, dX, new cR(RX, aX), AX, cX).load())), !nX), iX
        }(XX, RX, CX, BX, aX, nX)
      } finally {
        WR()
      }
    }
    async function JR(XX, RX, CX, aX) {
      try {
        return await aR(XX, RX, CX, BX, fX.e, (XX => aX(XX, new cR(RX, BX))))
      } finally {
        WR()
      }
    }
    dR = oX, bX || (bX = {
      scriptUrl: new URL(dR.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(dR.wasmBinaryUrl, location.href).href
    })
  },
  37540: XX => {
    XX.exports = function(XX, RX, CX, fX) {
      var aX = self || window;
      try {
        try {
          var nX;
          try {
            nX = new aX.Blob([XX])
          } catch (LX) {
            (nX = new(aX.BlobBuilder || aX.WebKitBlobBuilder || aX.MozBlobBuilder || aX.MSBlobBuilder)).append(XX), nX = nX.getBlob()
          }
          var AX = aX.URL || aX.webkitURL,
            oX = AX.createObjectURL(nX),
            iX = new aX[RX](oX, CX);
          return AX.revokeObjectURL(oX), iX
        } catch (LX) {
          return new aX[RX]("data:application/javascript,".concat(encodeURIComponent(XX)), CX)
        }
      } catch (LX) {
        if (!fX) throw Error("Inline worker is not supported");
        return new aX[RX](fX, CX)
      }
    }
  },
  53900: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  53909: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);