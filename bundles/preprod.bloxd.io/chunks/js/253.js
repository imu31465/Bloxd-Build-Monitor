export const id = 253;
export const ids = [253];
export const modules = {
  55306: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      loadGlbAsset: () => FX,
      loadGlbTree: () => OX
    });
    var tV = PV(40790),
      pV = PV(146),
      fV = PV(1353);

    function IV(VV) {
      return (0, pV.isDiscordClient)() ? `https://${fV.d.discordDomain}/${VV.href}` : VV.href
    }
    const SV = {
      scriptUrl: IV(new PV.U(PV(55311))),
      wasmBinaryUrl: IV(new PV.U(PV(55314)))
    };
    var gV = PV(2741),
      jV = PV(38690),
      ZV = PV.n(jV);

    function cV() {
      return ZV()('(()=>{class VV extends Error{}function XV(XV,PV){const tV=XV._malloc(PV);if(0===tV)throw new VV(`Draco: the decoder\'s heap refused ${PV} bytes`);return tV}function PV(PV,tV,pV,fV){let IV=null,SV=null,gV=null;try{IV=new PV.Decoder,SV=new PV.DecoderBuffer,SV.Init(tV,tV.byteLength);let jV=0;const ZV=IV.GetEncodedGeometryType(SV);if(ZV===PV.TRIANGULAR_MESH){const XV=new PV.Mesh;gV=XV;const tV=IV.DecodeBufferToMesh(SV,XV);if(!tV.ok()||0===XV.ptr)throw new VV(tV.error_msg());jV=3*XV.num_faces()}else{if(ZV!==PV.POINT_CLOUD)throw new VV(`Draco: Cannot decode invalid geometry type ${ZV}`);{const XV=new PV.PointCloud;gV=XV;const tV=IV.DecodeBufferToPointCloud(SV,XV);if(!tV.ok()||!XV.ptr)throw new VV(tV.error_msg())}}const cV=gV.num_points();if(cV!==fV.vertices||jV!==fV.indices)throw new VV(`Draco: decoded ${cV} vertices and ${jV} indices, the accessors declare ${fV.vertices} and ${fV.indices}`);const bV=function(VV){return{[VV.DT_FLOAT32]:Float32Array,[VV.DT_INT8]:Int8Array,[VV.DT_INT16]:Int16Array,[VV.DT_INT32]:Int32Array,[VV.DT_UINT8]:Uint8Array,[VV.DT_UINT16]:Uint16Array,[VV.DT_UINT32]:Uint32Array}}(PV),kV=[];for(const XV of Object.keys(pV)){const PV=pV[XV],tV=fV.components[XV],SV=IV.GetAttributeByUniqueId(gV,PV);if(!SV||0===SV.ptr)throw new VV(`Draco: no attribute with id ${PV} (${XV})`);const jV=SV.data_type();if(!bV[jV])throw new VV(`Draco: Cannot decode invalid data type ${jV}`);if(SV.num_components()!==tV)throw new VV(`Draco: ${XV} decodes to ${SV.num_components()} components, its accessor declares ${tV}`);kV.push([XV,SV,bV[jV]])}let LV=null;if(ZV===PV.TRIANGULAR_MESH){const VV=4*jV,tV=XV(PV,VV);try{IV.GetTrianglesUInt32Array(gV,VV,tV),LV=new Uint32Array(jV),LV.set(new Uint32Array(PV.HEAPF32.buffer,tV,jV))}finally{PV._free(tV)}}const TV=[];for(const[VV,tV,pV]of kV){const fV=tV.num_components(),SV=cV*fV,jV=SV*pV.BYTES_PER_ELEMENT,ZV=XV(PV,jV);try{IV.GetAttributeDataArrayForAllPoints(gV,tV,tV.data_type(),jV,ZV),TV.push({kind:VV,data:new pV(PV.HEAPF32.buffer,ZV,SV).slice(),size:fV,byteOffset:tV.byte_offset(),byteStride:tV.byte_stride(),normalized:tV.normalized()})}finally{PV._free(ZV)}}return{indices:LV,attributes:TV,totalVertices:cV}}finally{gV&&PV.destroy(gV),SV&&PV.destroy(SV),IV&&PV.destroy(IV)}}const tV=self;let pV=null;self.onmessage=VV=>{let{data:XV}=VV;if("init"===XV.id){try{importScripts(XV.url),pV=DracoDecoderModule({wasmBinary:XV.wasmBinary}),tV.postMessage({id:"initDone"})}catch(jV){tV.postMessage({id:"initError",message:jV instanceof Error?jV.message:String(jV)})}return}const{seq:fV,data:IV,attributeIds:SV,expected:gV}=XV;pV?pV.then((VV=>{try{const XV=PV(VV,IV,SV,gV),pV=XV.attributes.map((VV=>VV.data.buffer));XV.indices&&pV.push(XV.indices.buffer),tV.postMessage({id:"decoded",seq:fV,...XV},pV)}catch(jV){tV.postMessage({id:"decodeError",seq:fV,message:jV instanceof Error?jV.message:String(jV)})}}),(VV=>{tV.postMessage({id:"decodeError",seq:fV,message:VV instanceof Error?VV.message:String(VV)})})):tV.postMessage({id:"decodeError",seq:fV,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, PV.p + "dracoDecode.worker.e0341f44.worker.js")
    }
    var bV = PV(112),
      kV = PV(5661),
      LV = PV(371);
    const TV = 2;
    const wV = 1e3;
    let nV = null,
      eV = null;
    const sV = [],
      YV = [];
    let UV = 0;
    const CV = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let lV = null;

    function EV() {
      if (!nV) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: VV,
        wasmBinaryUrl: XV
      } = nV;
      return eV ??= (0, gV.z)(XV), eV.catch((() => {
        eV = null
      })), CV.workersStarted++, Promise.all([eV, (0, LV.q)()]).then((XV => {
        let [PV] = XV;
        return new Promise(((XV, tV) => {
          const pV = new cV;
          pV.onerror = VV => {
            pV.onmessage = null, pV.onerror = null, pV.terminate(), tV(new Error("Draco: the decode worker failed to start" + (VV.message ? `: ${VV.message}` : " (its script did not load)")))
          }, pV.onmessage = VV => {
            let {
              data: PV
            } = VV;
            pV.onmessage = null, pV.onerror = null, "initDone" === PV.id ? XV(pV) : (pV.terminate(), tV(new Error(`Draco: ${"initError"===PV.id?PV.message:"the worker did not start"}`)))
          };
          const fV = PV.slice().buffer,
            IV = {
              id: "init",
              url: VV,
              wasmBinary: fV
            };
          pV.postMessage(IV, [fV])
        }))
      }))
    }

    function OV(VV) {
      const XV = sV.indexOf(VV); - 1 !== XV && sV.splice(XV, 1);
      const PV = YV.shift();
      PV && KV(PV)
    }

    function FV(VV, XV) {
      VV.busy = !0, VV.releaseTimer && (clearTimeout(VV.releaseTimer), VV.releaseTimer = null);
      VV.worker.then((PV => {
        const tV = UV++;
        PV.onmessage = pV => {
          let {
            data: fV
          } = pV;
          if (("decoded" === fV.id || "decodeError" === fV.id) && fV.seq === tV) {
            if (PV.onmessage = null, PV.onerror = null, "decoded" === fV.id) return CV.decodes++, XV.resolve({
              indices: fV.indices,
              attributes: fV.attributes,
              totalVertices: fV.totalVertices
            }), void(() => {
              const XV = YV.shift();
              XV ? FV(VV, XV) : (VV.busy = !1, VV.releaseTimer = setTimeout((() => {
                const XV = sV.indexOf(VV); - 1 !== XV && sV.splice(XV, 1), VV.worker.then((VV => {
                  VV.terminate()
                }))
              }), wV))
            })();
            PV.terminate(), XV.reject(new Error(fV.message)), OV(VV)
          }
        }, PV.onerror = tV => {
          PV.onmessage = null, PV.onerror = null, PV.terminate(), XV.reject(new Error(`Draco: the decode worker failed: ${tV.message}`)), OV(VV)
        };
        const pV = {
          id: "decode",
          seq: tV,
          data: XV.data,
          attributeIds: XV.attributeIds,
          expected: XV.expected
        };
        PV.postMessage(pV, [XV.data.buffer])
      }), (PV => {
        XV.reject(PV instanceof Error ? PV : new Error(String(PV))), OV(VV)
      }))
    }

    function KV(VV) {
      const XV = sV.find((VV => !VV.busy));
      if (XV) FV(XV, VV);
      else {
        if (lV ??= (0, kV.g)() ? 1 : function(VV, XV) {
            const PV = VV ? Math.max(1, Math.min(Math.floor(.5 * VV), 4)) : 1;
            return XV ? Math.min(PV, TV) : PV
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, bV.isMobile)()), sV.length < lV) {
          const XV = {
            worker: EV(),
            busy: !0,
            releaseTimer: null
          };
          return sV.push(XV), CV.mostWorkers = Math.max(CV.mostWorkers, sV.length), void FV(XV, VV)
        }
        YV.push(VV)
      }
    }

    function rV(VV, XV, PV) {
      return new Promise(((tV, pV) => {
        KV({
          data: new Int8Array(VV.buffer, VV.byteOffset, VV.byteLength).slice(),
          attributeIds: XV,
          expected: PV,
          resolve: tV,
          reject: pV
        })
      }))
    }
    var WV = PV(40276),
      dV = PV(40289),
      aV = PV(36659),
      iV = PV(36655);
    const zV = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function uV(VV) {
      const XV = (0, iV.h)(VV.byteLength);
      if (XV) throw new aV.m(XV);
      const {
        json: PV,
        bin: tV
      } = (0, aV.B)(VV), pV = (0, iV.f)(PV, tV);
      if (pV) throw new aV.m(pV);
      try {
        return function(VV, XV) {
          var PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV;
          const nV = new Map,
            eV = PV => {
              let tV = nV.get(PV);
              if (!tV) {
                var pV;
                const fV = VV.bufferViews[PV],
                  IV = null !== (pV = fV.byteOffset) && void 0 !== pV ? pV : 0;
                tV = {
                  index: PV,
                  bytes: XV.subarray(IV, IV + fV.byteLength),
                  byteStride: fV.byteStride
                }, nV.set(PV, tV)
              }
              return tV
            },
            sV = new Map,
            YV = XV => {
              let PV = sV.get(XV);
              if (!PV) {
                var tV;
                const pV = VV.accessors[XV];
                PV = {
                  index: XV,
                  count: pV.count,
                  type: pV.type,
                  numComponents: aV.q[pV.type],
                  componentType: pV.componentType,
                  normalized: null !== (tV = pV.normalized) && void 0 !== tV && tV,
                  byteOffset: pV.byteOffset,
                  bufferView: void 0 === pV.bufferView ? null : eV(pV.bufferView),
                  min: pV.min,
                  max: pV.max
                }, sV.set(XV, PV)
              }
              return PV
            },
            UV = null !== (PV = null === (tV = VV.extensionsUsed) || void 0 === tV ? void 0 : tV.includes("KHR_draco_mesh_compression")) && void 0 !== PV && PV,
            CV = (null !== (pV = VV.meshes) && void 0 !== pV ? pV : []).map(((XV, PV) => {
              const tV = XV.primitives.map(((XV, PV) => {
                var tV, pV, fV;
                const IV = UV ? null === (tV = XV.extensions) || void 0 === tV ? void 0 : tV.KHR_draco_mesh_compression : void 0;
                let SV = null;
                const gV = [];
                if (IV) {
                  const PV = {
                    vertices: VV.accessors[XV.attributes.POSITION].count,
                    indices: void 0 === XV.indices ? 0 : VV.accessors[XV.indices].count,
                    components: {}
                  };
                  SV = {
                    bufferView: eV(IV.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: PV
                  };
                  for (const [tV, pV] of aV.g) {
                    const fV = IV.attributes[tV];
                    if (void 0 === fV) continue;
                    SV.attributeIds[pV] = fV;
                    const gV = XV.attributes[tV];
                    var jV;
                    if (void 0 !== gV) SV.normalized[pV] = null !== (jV = VV.accessors[gV].normalized) && void 0 !== jV && jV, PV.components[pV] = aV.q[VV.accessors[gV].type]
                  }
                } else
                  for (const [VV, ZV] of aV.g) {
                    const PV = XV.attributes[VV];
                    void 0 !== PV && gV.push({
                      semantic: VV,
                      kind: ZV,
                      accessor: YV(PV)
                    })
                  }
                return {
                  index: PV,
                  mode: null !== (pV = XV.mode) && void 0 !== pV ? pV : 4,
                  attributes: gV,
                  indices: IV || void 0 === XV.indices ? null : YV(XV.indices),
                  position: void 0 === XV.attributes.POSITION ? null : YV(XV.attributes.POSITION),
                  material: null !== (fV = XV.material) && void 0 !== fV ? fV : null,
                  draco: SV
                }
              }));
              return {
                index: PV,
                name: XV.name,
                primitives: tV,
                extras: XV.extras
              }
            })),
            lV = (null !== (fV = VV.nodes) && void 0 !== fV ? fV : []).map(((VV, XV) => {
              var PV, tV;
              return {
                index: XV,
                name: VV.name,
                children: null !== (PV = VV.children) && void 0 !== PV ? PV : [],
                mesh: null !== (tV = VV.mesh) && void 0 !== tV ? tV : null,
                translation: VV.translation,
                rotation: VV.rotation,
                scale: VV.scale,
                hasCamera: void 0 !== VV.camera,
                extras: VV.extras
              }
            })),
            EV = null !== (IV = null === (SV = VV.extensionsUsed) || void 0 === SV ? void 0 : SV.includes("KHR_materials_unlit")) && void 0 !== IV && IV,
            OV = null !== (gV = null === (jV = VV.extensionsUsed) || void 0 === jV ? void 0 : jV.includes("KHR_texture_transform")) && void 0 !== gV && gV,
            FV = (null !== (ZV = VV.materials) && void 0 !== ZV ? ZV : []).map(((VV, XV) => {
              var PV, tV, pV, fV;
              const IV = VV.pbrMetallicRoughness,
                SV = null === IV || void 0 === IV ? void 0 : IV.baseColorTexture;
              return {
                index: XV,
                name: VV.name,
                extras: VV.extras,
                unlit: EV && void 0 !== (null === (PV = VV.extensions) || void 0 === PV ? void 0 : PV.KHR_materials_unlit),
                pbr: IV ? {
                  baseColorFactor: IV.baseColorFactor,
                  metallicFactor: IV.metallicFactor,
                  roughnessFactor: IV.roughnessFactor
                } : null,
                baseColorTexture: SV ? {
                  texture: SV.index,
                  transform: OV && (null === (tV = SV.extensions) || void 0 === tV ? void 0 : tV.KHR_texture_transform) || null
                } : null,
                emissiveFactor: VV.emissiveFactor,
                alphaMode: null !== (pV = VV.alphaMode) && void 0 !== pV ? pV : "OPAQUE",
                alphaCutoff: VV.alphaCutoff,
                doubleSided: null !== (fV = VV.doubleSided) && void 0 !== fV && fV
              }
            })),
            KV = (null !== (cV = VV.textures) && void 0 !== cV ? cV : []).map(((XV, PV) => {
              var tV, pV;
              const fV = void 0 === XV.sampler ? zV : {
                index: XV.sampler,
                ...null === (tV = VV.samplers) || void 0 === tV ? void 0 : tV[XV.sampler]
              };
              return {
                index: PV,
                sampler: {
                  index: fV.index,
                  magFilter: fV.magFilter,
                  minFilter: fV.minFilter,
                  wrapS: fV.wrapS,
                  wrapT: fV.wrapT
                },
                image: null !== (pV = XV.source) && void 0 !== pV ? pV : -1
              }
            })),
            rV = (null !== (bV = VV.images) && void 0 !== bV ? bV : []).map(((VV, XV) => ({
              index: XV,
              name: VV.name,
              mimeType: VV.mimeType,
              bufferView: eV(VV.bufferView)
            }))),
            WV = null !== (kV = (0, aV.x)(VV)) && void 0 !== kV ? kV : 0;
          return {
            json: VV,
            rootNodes: null !== (LV = null === (TV = VV.scenes) || void 0 === TV || null === (wV = TV[WV]) || void 0 === wV ? void 0 : wV.nodes) && void 0 !== LV ? LV : [],
            nodes: lV,
            meshes: CV,
            materials: FV,
            textures: KV,
            images: rV
          }
        }(PV, tV)
      } catch (fV) {
        throw fV instanceof aV.i ? fV : new aV.i(`reading the GLB failed: ${fV instanceof Error?fV.message:String(fV)}`)
      }
    }
    async function vV(VV, XV) {
      var PV, tV;
      const pV = VV.draco;
      if (!pV) throw new aV.i("not a Draco primitive");
      let fV;
      try {
        fV = await XV(pV.bufferView.bytes, pV.attributeIds, pV.expected)
      } catch (jV) {
        throw new aV.i(`Draco decoding failed: ${jV instanceof Error?jV.message:String(jV)}`)
      }
      const {
        vertices: IV,
        indices: SV,
        components: gV
      } = pV.expected;
      if (fV.totalVertices !== IV || (null !== (PV = null === (tV = fV.indices) || void 0 === tV ? void 0 : tV.length) && void 0 !== PV ? PV : 0) !== SV || fV.attributes.some((VV => VV.size !== gV[VV.kind] || VV.data.length !== IV * VV.size))) throw new aV.i("Draco decoding gave other counts than the accessors declare");
      for (const ZV of fV.attributes) {
        const VV = pV.normalized[ZV.kind];
        void 0 !== VV && (ZV.normalized = VV)
      }
      return fV
    }
    const DV = new WeakMap;

    function BV(VV, XV) {
      var PV;
      const tV = null !== (PV = DV.get(VV)) && void 0 !== PV ? PV : XV(VV);
      return DV.set(VV, tV), tV
    }

    function QV(VV) {
      const XV = VV.bufferView,
        PV = 5125 === VV.componentType ? Uint32Array : Uint16Array,
        tV = XV.bytes.buffer,
        pV = XV.bytes.byteOffset + (VV.byteOffset || 0);
      return pV % PV.BYTES_PER_ELEMENT !== 0 ? new PV(tV.slice(pV, pV + VV.count * PV.BYTES_PER_ELEMENT), 0) : new PV(tV, pV, VV.count)
    }

    function oV(VV, XV) {
      if (VV.min && VV.max) return [new Float64Array(VV.min), new Float64Array(VV.max)];
      const PV = XV.find((VV => {
          let {
            kind: XV
          } = VV;
          return "position" === XV
        })),
        tV = PV ? (0, dV.g)(PV, VV.count) : new Float32Array(0);
      return (0, dV.q)(tV.length / 3, ((VV, XV) => tV[3 * VV + XV]))
    }

    function hV(VV) {
      const XV = VV.attributes.map((VV => {
          var XV, PV;
          let {
            kind: tV,
            accessor: pV
          } = VV;
          const {
            bufferView: fV,
            numComponents: IV
          } = pV;
          if (!fV) {
            return {
              kind: tV,
              data: BV(pV, (() => new Float32Array(IV * pV.count))),
              offset: 0,
              stride: 4 * IV,
              components: IV,
              glType: 5126,
              isNormalized: !1
            }
          }
          const SV = null !== (XV = fV.byteStride) && void 0 !== XV ? XV : IV * aV.c[pV.componentType];
          return {
            kind: tV,
            data: fV.bytes,
            offset: null !== (PV = pV.byteOffset) && void 0 !== PV ? PV : 0,
            stride: SV,
            components: IV,
            glType: pV.componentType,
            isNormalized: pV.normalized
          }
        })),
        PV = VV.indices,
        tV = PV && BV(PV, QV),
        pV = VV.position;
      return new dV.e(XV, tV, pV.count, ...oV(pV, XV))
    }
    const qV = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function GV(VV, XV) {
      const PV = XV.attributes.map((VV => {
        let {
          kind: XV,
          data: PV,
          size: tV,
          byteOffset: pV,
          byteStride: fV,
          normalized: IV
        } = VV;
        return {
          kind: XV,
          data: PV,
          offset: pV,
          stride: fV,
          components: tV,
          glType: 5120 + qV.indexOf(PV.constructor),
          isNormalized: IV
        }
      }));
      return new dV.e(PV, XV.indices, XV.totalVertices, ...oV(VV.position, PV))
    }

    function JV(VV) {
      const XV = VV.lastIndexOf("/");
      return XV < 0 ? VV : VV.substring(XV + 1)
    }

    function NV(VV) {
      const XV = VV.lastIndexOf("/");
      return XV < 0 ? "" : VV.substring(0, XV + 1)
    }

    function RV(VV) {
      return VV.name || `node${VV.index}`
    }
    const MV = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      AV = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      yV = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function xV(VV) {
      var XV, PV, tV, pV;
      const fV = null !== (XV = VV.minFilter) && void 0 !== XV ? XV : 9987;
      return 9729 === (null !== (PV = VV.magFilter) && void 0 !== PV ? PV : 9729) ? null !== (tV = AV[fV]) && void 0 !== tV ? tV : 3 : null !== (pV = yV[fV]) && void 0 !== pV ? pV : 4
    }
    const HV = {
      33071: 0,
      33648: 2
    };

    function mV(VV) {
      var XV;
      return null !== (XV = HV[null !== VV && void 0 !== VV ? VV : 10497]) && void 0 !== XV ? XV : 1
    }

    function VX(VV) {
      return 9728 === VV.minFilter || 9729 === VV.minFilter
    }

    function XX(VV) {
      var XV, PV, tV;
      const pV = Float64Array.from(null !== (XV = VV.scale) && void 0 !== XV ? XV : [1, 1, 1]);
      return VV.hasCamera && (pV[0] = -1), {
        translation: Float64Array.from(null !== (PV = VV.translation) && void 0 !== PV ? PV : [0, 0, 0]),
        rotation: Float64Array.from(null !== (tV = VV.rotation) && void 0 !== tV ? tV : [0, 0, 0, 1]),
        scale: pV
      }
    }

    function PX(VV, XV) {
      let {
        translation: PV,
        rotation: tV,
        scale: pV
      } = VV;
      const fV = new Float32Array(16);
      return (0, WV.d)(pV, 0, tV, 0, PV, 0, fV), XV && (0, WV.p)(fV, XV, 0, fV), fV
    }
    class tX {
      constructor(VV, XV, PV, tV) {
        this.model = VV, this.decode = XV, this.fileInfo = PV, this.uniqueRootUrl = tV, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const pV = new Set,
          fV = (XV, PV) => {
            const tV = VV.nodes[XV];
            if (this.parents.has(tV)) throw new aV.i(`/nodes/${XV}: Invalid recursive node hierarchy`);
            this.parents.set(tV, PV);
            const IV = null === tV.mesh ? [] : VV.meshes[tV.mesh].primitives,
              SV = IV.map((VV => {
                const XV = IV.length > 1;
                return {
                  name: XV ? `${RV(tV)}_primitive${VV.index}` : RV(tV),
                  node: tV,
                  primitive: VV,
                  part: XV,
                  geometry: null
                }
              }));
            this.uses.set(tV, SV);
            const gV = null !== tV.mesh && pV.has(tV.mesh);
            pV.add(tV.mesh), this.own.set(tV, gV ? [] : SV);
            for (const VV of tV.children) fV(VV, tV)
          };
        for (const IV of VV.rootNodes) fV(IV, null);
        this.primitives = VV.nodes.flatMap((VV => {
          var XV;
          return null !== (XV = this.own.get(VV)) && void 0 !== XV ? XV : []
        }))
      }
      decodeGeometries() {
        const VV = new Map;
        return Promise.all(this.primitives.map((async XV => {
          const {
            primitive: PV
          } = XV, tV = PV.draco;
          let pV = tV ? VV.get(tV.bufferView.index) : Promise.resolve(hV(PV));
          pV || (pV = vV(PV, this.decode).then((VV => GV(PV, VV))), VV.set(tV.bufferView.index, pV)), XV.geometry = await pV
        })))
      }
      parentOf(VV) {
        var XV;
        return null !== (XV = this.parents.get(VV)) && void 0 !== XV ? XV : null
      }
      meshesUnder(VV) {
        const XV = this.model.nodes.filter((VV => this.uses.has(VV)));
        for (const tV of XV) {
          const XV = this.uses.get(tV),
            PV = XV.find((XV => XV.name === VV));
          if (PV) return 1 === XV.length ? this.subtree(tV) : this.own.get(tV).includes(PV) ? [PV] : []
        }
        const PV = XV.find((XV => 1 !== this.uses.get(XV).length && RV(XV) === VV));
        return PV ? this.subtree(PV) : null
      }
      subtree(VV) {
        return [...this.own.get(VV), ...VV.children.flatMap((VV => this.subtree(this.model.nodes[VV])))]
      }
      worldMatrix(VV, XV, PV) {
        let tV = PX(XX(XV ? MV : {}), null);
        const pV = [];
        for (let IV = VV.part ? VV.node : this.parentOf(VV.node); IV; IV = this.parentOf(IV)) pV.unshift(IV);
        for (const IV of pV) tV = PX(XX(IV), tV);
        const fV = XX(VV.part ? {} : VV.node);
        return void 0 !== PV && fV.scale.fill(PV), PX(fV, tV)
      }
      floats(VV) {
        const {
          vertexAttributes: XV,
          vertexCount: PV
        } = VV.geometry;
        return new Map(XV.map((VV => [VV.kind, (0, dV.g)(VV, PV)])))
      }
      imageUrl(VV) {
        return function(VV, XV, PV) {
          let {
            name: tV
          } = XV;
          return `data:${VV}${tV}#image${PV}`
        }(this.uniqueRootUrl, this.fileInfo, VV)
      }
      textureDesc(VV, XV) {
        var PV;
        let {
          texture: tV,
          transform: pV
        } = VV;
        const {
          sampler: fV,
          image: IV
        } = this.model.textures[tV], {
          bufferView: SV,
          mimeType: gV,
          name: jV
        } = this.model.images[IV], ZV = pV && {
          ...pV.offset ? {
            uOffset: pV.offset[0],
            vOffset: pV.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...pV.rotation ? {
            wAng: -pV.rotation
          } : {},
          ...pV.scale ? {
            uScale: pV.scale[0],
            vScale: pV.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(IV),
          noMipmap: VX(fV),
          invertY: !1,
          samplingMode: xV(fV),
          data: {
            bytes: SV.bytes,
            mimeType: gV,
            label: jV,
            context: `/textures/${tV}`
          },
          sets: {
            wrapU: mV(fV.wrapS),
            wrapV: mV(fV.wrapT),
            ...ZV,
            coordinatesIndex: null !== (PV = null === pV || void 0 === pV ? void 0 : pV.texCoord) && void 0 !== PV ? PV : 0,
            hasAlpha: XV
          }
        }
      }
    }
    async function pX(VV, XV, PV, tV, pV, fV) {
      let IV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const SV = function(VV, XV, PV) {
          return "string" !== typeof XV ? {
            url: "",
            rootUrl: VV,
            name: PV()
          } : XV ? XV.startsWith("data:") ? {
            url: XV,
            rootUrl: VV,
            name: ""
          } : VV ? {
            url: VV + XV,
            rootUrl: VV,
            name: XV
          } : {
            url: XV,
            rootUrl: NV(XV),
            name: JV(XV)
          } : {
            url: VV,
            rootUrl: NV(VV),
            name: JV(VV)
          }
        }(PV, VV, pV),
        gV = {};
      XV.addPendingData(gV);
      try {
        const PV = uV(await async function(VV, XV) {
            return "string" !== typeof XV ? XV : VV.url.startsWith("data:") ? (0, aV.r)(VV.url) : await (0, aV.u)(VV.url)
          }(SV, VV)),
          gV = new tX(PV, tV, SV, function(VV, XV) {
            let {
              rootUrl: PV,
              name: tV
            } = VV;
            return !PV.startsWith("file:") && tV ? PV : `${PV}${XV()}/`
          }(SV, pV));
        return await fV(gV), XV.importedMeshesFiles && (XV.loadingPluginName = "VJ", IV && XV.importedMeshesFiles.push(SV.url)), gV
      } finally {
        XV.removePendingData(gV)
      }
    }
    var fX = PV(40394),
      IX = PV(40243),
      SX = PV(40775);

    function gX(VV) {
      if (null === VV || void 0 === VV || !VV.min || !VV.max) return null;
      const [XV, PV, tV] = VV.min, [pV, fV, IV] = VV.max, {
        BoundingInfo: SV,
        hL: gV
      } = (0, fX.b)();
      return new SV(new gV(XV, PV, tV), new gV(pV, fV, IV))
    }

    function jX(VV) {
      (0, IX.e)(VV) || (VV.geometry && VV.geometry.useBoundingInfoFromGeometry ? VV._updateBoundingInfo() : VV.refreshBoundingInfo(!0, !0))
    }
    class ZX {
      constructor(VV, XV) {
        this.RT = VV, this.decode = XV, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(VV) {
        let XV = this.viewData.get(VV.index);
        return XV || (XV = this.bufferData.then((() => VV.bytes)), this.viewData.set(VV.index, XV)), XV
      }
      viewBuffer(VV) {
        let XV = this.viewBuffers.get(VV.index);
        return XV || (XV = this.viewBytes(VV).then((VV => new((0, fX.b)().Vc)(this.RT.QL(), VV, !1))), this.viewBuffers.set(VV.index, XV)), XV
      }
      vertexBuffer(VV, XV) {
        const {
          kind: PV,
          data: tV
        } = XV, pV = `${VV.index}:${PV}`;
        let fV = this.vertexBuffers.get(pV);
        if (!fV) {
          const IV = VV.bufferView;
          fV = IV ? this.viewBuffer(IV).then((VV => this.layoutVertexBuffer(VV, XV))) : Promise.resolve(tV).then((VV => new((0, fX.b)().VertexBuffer)(this.RT.QL(), VV, PV, !1))), this.vertexBuffers.set(pV, fV)
        }
        return fV
      }
      layoutVertexBuffer(VV, XV) {
        let {
          kind: PV,
          offset: tV,
          stride: pV,
          components: fV,
          glType: IV,
          isNormalized: SV
        } = XV;
        const gV = this.RT.QL();
        return new((0, fX.b)().VertexBuffer)(gV, VV, PV, !1, void 0, pV, void 0, tV, fV, IV, SV, !0, void 0, !0)
      }
      load(VV, XV, PV) {
        const tV = (0, IX.e)(PV),
          pV = VV => {
            tV || (PV._delayInfo = PV._delayInfo || [], -1 === PV._delayInfo.indexOf(VV) && PV._delayInfo.push(VV))
          },
          fV = XV.draco;
        if (fV) {
          for (const VV in fV.attributeIds) pV(VV);
          let IV = this.dracoGeometry.get(fV.bufferView.index);
          return IV || (IV = this.viewBytes(fV.bufferView).then((async () => {
            let pV;
            try {
              pV = await vV(XV, this.decode)
            } catch (gV) {
              throw new aV.i(`${VV}: ${gV instanceof Error?gV.message:String(gV)}`)
            }
            const fV = GV(XV, pV);
            if (tV) return fV;
            const IV = gX(XV.position),
              SV = new((0, fX.b)().MirroredGeometry)(PV.name, this.RT);
            IV && (SV._boundingInfo = IV, SV.useBoundingInfoFromGeometry = !0), fV.indexData && SV.setIndices(fV.indexData);
            for (const VV of fV.vertexAttributes) SV.setVerticesBuffer(this.layoutVertexBuffer(VV.data, VV), fV.vertexCount);
            return SV.link(fV), SV
          })), this.dracoGeometry.set(fV.bufferView.index, IV)), IV
        }
        const IV = [],
          SV = hV(XV);
        if (tV) return PV.isUnIndexed = !SV.indexData, PV.hasVertexAlpha = (0, SX.g)(XV), Promise.resolve(SV);
        const gV = new((0, fX.b)().MirroredGeometry)(PV.name, this.RT),
          {
            indexData: jV
          } = SV;
        jV ? IV.push(this.viewBytes(XV.indices.bufferView).then((() => {
          gV.setIndices(jV)
        }))) : PV.isUnIndexed = !0;
        for (const [ZV, {
            kind: cV,
            accessor: bV
          }] of XV.attributes.entries()) pV(cV), IV.push(this.vertexBuffer(bV, SV.vertexAttributes[ZV]).then((VV => {
          if ("position" === VV.getKind()) {
            const VV = gX(bV);
            VV && (gV._boundingInfo = VV, gV.useBoundingInfoFromGeometry = !0)
          }
          gV.setVerticesBuffer(VV, SV.vertexCount)
        })));
        return (0, SX.g)(XV) && (PV.hasVertexAlpha = !0), Promise.all(IV).then((() => (gV.link(SV), gV)))
      }
    }
    var cX, bX = PV(40180),
      kX = PV(39964),
      LX = PV(40786),
      TX = PV(40077),
      wX = PV(40154),
      nX = PV(2718),
      eX = PV(40120);

    function sX(VV, XV) {
      VV.metadata = VV.metadata || {};
      const PV = VV._internalMetadata = VV._internalMetadata || {},
        tV = PV.VJ = PV.VJ || {};
      (tV.pointers = tV.pointers || []).push(XV)
    }

    function YX(VV, XV) {
      if (XV && Object.keys(XV).length > 0) {
        const PV = VV.metadata = VV.metadata || {};
        (PV.VJ = PV.VJ || {}).extras = XV
      }
    }

    function UX(VV, XV) {
      XV.position = VV.translation ? kX.hL.FromArray(VV.translation) : kX.hL.Zero(), XV.rotationQuaternion = VV.rotation ? kX.Quaternion.FromArray(VV.rotation) : kX.Quaternion.Identity(), XV.Ec = VV.scale ? kX.hL.FromArray(VV.scale) : kX.hL.One()
    }
    class CX {
      constructor(VV, XV) {
        if (this.RT = VV, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, XV) {
          const XV = VV.QL(),
            PV = VV.HJ.add((() => {
              this.dispose()
            })),
            tV = XV.BL.add((() => {
              for (const VV of [...this.geometries, ...this.meshes, ...this.textures]) VV._rebuild()
            }));
          this.release = () => {
            VV.HJ.remove(PV), XV.BL.remove(tV)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const VV of this.meshes) this.RT.YfV(VV);
          for (const VV of this.materials) this.RT.addMaterial(VV);
          for (const VV of this.geometries) this.RT.addGeometry(VV);
          for (const VV of this.transformNodes) this.RT.addTransformNode(VV);
          for (const VV of this.textures) this.RT.addTexture(VV)
        }
      }
      dispose() {
        var VV;
        for (const XV of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const VV of XV.slice()) VV.dispose();
          XV.length = 0
        }
        null === (VV = this.release) || void 0 === VV || VV.call(this), this.release = null
      }
    }
    class lX {
      constructor(VV, XV, PV, tV, pV, fV, IV) {
        this.asset = VV, this.RT = XV, this.tree = PV, this.geometryData = pV, this.materials = fV, this.lite = IV, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = tV ? PV : null
      }
      create(VV) {
        if (this.lite) return VV();
        const XV = this.RT;
        XV._blockEntityCollection = !!this.container;
        try {
          const XV = VV();
          return this.container && (XV._parentContainer = this.container), XV
        } finally {
          XV._blockEntityCollection = !1
        }
      }
      node(VV, XV) {
        return this.create((() => this.lite ? XV ? (0, LX.f)(this.lite, VV) : (0, LX.o)(this.lite, VV) : XV ? new((0, fX.b)().Mesh)(VV, this.RT) : new((0, fX.b)().TransformNode)(VV, this.RT)))
      }
      async load() {
        var VV;
        this.asset.model.json.nodes && this.createRoot();
        const XV = this.lite ? null : this.RT,
          PV = null !== (VV = null === XV || void 0 === XV ? void 0 : XV.blockMaterialDirtyMechanism) && void 0 !== VV && VV;
        let tV;
        XV && (XV.blockMaterialDirtyMechanism = !0);
        try {
          tV = this.loadScene()
        } finally {
          null === XV || void 0 === XV || XV._forceBlockMaterialDirtyMechanism(PV)
        }
        await tV;
        const {
          root: pV,
          tree: fV
        } = this;
        pV && (pV.bC(!0), fV.meshes.push(pV), fV.rootNodes.push(pV));
        for (const SV of this.asset.model.nodes) {
          const VV = this.nodeObjects.get(SV.index);
          VV && ["TransformNode", "LiteNode"].includes(VV.getClassName()) && fV.transformNodes.push(VV);
          for (const XV of null !== (IV = this.nodePrimitives.get(SV.index)) && void 0 !== IV ? IV : []) {
            var IV;
            fV.meshes.push(XV);
            const VV = XV.geometry;
            VV && !fV.geometries.includes(VV) && fV.geometries.push(VV)
          }
        }
      }
      createRoot() {
        const VV = this.node("__root__", !0);
        this.root = VV, VV.bC(!1), this.RT.useRightHandedSystem || UX(MV, VV)
      }
      loadScene() {
        const VV = [];
        for (const XV of this.asset.model.rootNodes) VV.push(this.loadNode(this.asset.model.nodes[XV], (VV => {
          VV.parent = this.root
        })));
        return VV.push(Promise.resolve()), Promise.all(VV).then((() => {}))
      }
      loadNode(VV, XV) {
        const PV = `/nodes/${VV.index}`,
          tV = [],
          pV = pV => {
            if (sX(pV, PV), UX(VV, pV), VV.hasCamera && !this.RT.useRightHandedSystem) {
              const {
                Ec: VV
              } = pV;
              VV.set(-1, VV.y, VV.z)
            }
            for (const XV of VV.children) tV.push(this.loadNode(this.asset.model.nodes[XV], (VV => {
              VV.parent = pV
            })));
            (PV => {
              YX(PV, VV.extras), XV(PV)
            })(pV)
          };
        if (null === VV.mesh) {
          const XV = this.node(RV(VV), !1);
          this.nodeObjects.set(VV.index, XV), pV(XV)
        } else {
          const XV = this.asset.model.meshes[VV.mesh];
          tV.push(this.loadMesh(`/meshes/${XV.index}`, VV, XV, pV))
        }
        return Promise.all(tV).then((() => {
          for (const PV of null !== (XV = this.nodePrimitives.get(VV.index)) && void 0 !== XV ? XV : []) {
            var XV;
            jX(PV)
          }
          return this.nodeObjects.get(VV.index)
        }))
      }
      loadMesh(VV, XV, PV, tV) {
        const pV = [],
          fV = RV(XV);
        if (1 === PV.primitives.length) {
          const tV = PV.primitives[0];
          pV.push(this.loadPrimitive(`${VV}/primitives/${tV.index}`, fV, tV, (VV => {
            this.nodeObjects.set(XV.index, VV), this.nodePrimitives.set(XV.index, [VV])
          })))
        } else {
          const tV = this.node(fV, !1);
          this.nodeObjects.set(XV.index, tV);
          const IV = [];
          this.nodePrimitives.set(XV.index, IV);
          for (const XV of PV.primitives) pV.push(this.loadPrimitive(`${VV}/primitives/${XV.index}`, `${fV}_primitive${XV.index}`, XV, (VV => {
            VV.parent = tV, IV.push(VV)
          })))
        }
        const IV = this.nodeObjects.get(XV.index);
        return tV(IV), Promise.all(pV).then((() => IV))
      }
      loadPrimitive(VV, XV, PV, tV) {
        const pV = [],
          fV = this.node(XV, !0);
        if (fV.sideOrientation = this.RT.useRightHandedSystem ? TX.b.CounterClockWiseSideOrientation : TX.b.ClockWiseSideOrientation, pV.push(this.geometryData.load(VV, PV, fV).then((VV => {
            if ((0, IX.e)(fV)) {
              var XV, PV;
              const tV = VV;
              fV.replaceModel(tV, Int32Array.of(0, null !== (XV = null === (PV = tV.indexData) || void 0 === PV ? void 0 : PV.length) && void 0 !== XV ? XV : tV.vertexCount, 0, tV.vertexCount))
            } else this.create((() => (VV.applyToMesh(fV), VV)))
          }))), this.materials) {
          const VV = 0 === PV.mode ? TX.b.PointListDrawMode : TX.b.TriangleFillMode,
            XV = null === PV.material ? null : this.asset.model.materials[PV.material];
          pV.push(this.loadMaterial(XV, VV, (VV => {
            fV.material = VV
          })))
        }
        return sX(fV, VV), tV(fV), Promise.all(pV).then((() => fV))
      }
      loadMaterial(VV, XV, PV) {
        var tV;
        const pV = `${null!==(tV=null===VV||void 0===VV?void 0:VV.index)&&void 0!==tV?tV:"default"}:${XV}`;
        let fV = this.materialData.get(pV);
        return fV || (fV = this.createMaterial(VV, XV), this.materialData.set(pV, fV)), PV(fV.material), fV.promise
      }
      createMaterial(VV, XV) {
        const PV = VV ? VV.name || `material${VV.index}` : "__GLTFLoader._default",
          {
            style: tV,
            unlit: pV
          } = this.materials;
        let fV;
        const IV = this.create((() => {
          const IV = (0, eX.b)({
            name: PV,
            RT: this.RT,
            sets: {
              ...(0, SX.c)(this.asset, VV, tV, pV),
              fillMode: XV
            },
            unrendered: !0
          });
          return fV = IV.model, IV.mirror
        }));
        let SV = Promise.resolve();
        if (VV) {
          const XV = `/materials/${VV.index}`,
            tV = fV.diffuseTexture;
          if (tV && !tV.mirror) SV = new Promise((VV => setTimeout(VV)));
          else if (tV) {
            const pV = tV.mirror;
            pV._parentContainer = this.container, pV.name = `${PV} (Base Color)`, sX(pV, `${XV}${VV.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(pV), SV = (0, wX.t)(tV)
          }
          YX(IV, VV.extras), sX(IV, XV)
        }
        return this.tree.materials.push(IV), {
          material: IV,
          promise: SV
        }
      }
    }

    function EX() {
      bX.f.dracoDecodes = CV.decodes, bX.f.dracoWorkersStarted = CV.workersStarted, bX.f.dracoMostWorkers = CV.mostWorkers
    }
    async function OX(VV, XV, PV, pV, fV) {
      try {
        return await async function(VV, XV, PV, pV, fV, IV) {
          var SV;
          let gV;
          const jV = null === (SV = (0, nX.f)()) || void 0 === SV ? void 0 : SV.Fc,
            ZV = null !== jV && void 0 !== jV && jV.ST && XV === jV.xJ() ? jV : null,
            cV = fV && !ZV;
          return await pX(VV, XV, PV, pV, tV.b, (VV => (gV = new CX(XV, cV), new lX(VV, XV, gV, cV, new ZX(XV, pV), IV, ZV).load())), !fV), gV
        }(VV, XV, PV, rV, pV, fV)
      } finally {
        EX()
      }
    }
    async function FX(VV, XV, PV, pV) {
      try {
        return await pX(VV, XV, PV, rV, tV.b, (VV => pV(VV, new ZX(XV, rV))))
      } finally {
        EX()
      }
    }
    cX = SV, nV || (nV = {
      scriptUrl: new URL(cX.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(cX.wasmBinaryUrl, location.href).href
    })
  },
  38690: VV => {
    VV.exports = function(VV, XV, PV, tV) {
      var pV = self || window;
      try {
        try {
          var fV;
          try {
            fV = new pV.Blob([VV])
          } catch (jV) {
            (fV = new(pV.BlobBuilder || pV.WebKitBlobBuilder || pV.MozBlobBuilder || pV.MSBlobBuilder)).append(VV), fV = fV.getBlob()
          }
          var IV = pV.URL || pV.webkitURL,
            SV = IV.createObjectURL(fV),
            gV = new pV[XV](SV, PV);
          return IV.revokeObjectURL(SV), gV
        } catch (jV) {
          return new pV[XV]("data:application/javascript,".concat(encodeURIComponent(VV)), PV)
        }
      } catch (jV) {
        if (!tV) throw Error("Inline worker is not supported");
        return new pV[XV](tV, PV)
      }
    }
  },
  55314: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  55311: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);