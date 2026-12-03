export const id = 263;
export const ids = [263];
export const modules = {
  56602: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      loadGlbAsset: () => Eu,
      loadGlbTree: () => hu
    });
    var tU = FU(41232),
      aU = FU(147),
      gU = FU(1444);

    function pU(UU) {
      return (0, aU.isDiscordClient)() ? `https://${gU.c.discordDomain}/${UU.href}` : UU.href
    }
    const nU = {
      scriptUrl: pU(new FU.U(FU(56609))),
      wasmBinaryUrl: pU(new FU.U(FU(56616)))
    };
    var NU = FU(2869),
      dU = FU(39003),
      AU = FU.n(dU);

    function oU() {
      return AU()('(()=>{class UU extends Error{}function uU(uU,FU){const tU=uU._malloc(FU);if(0===tU)throw new UU(`Draco: the decoder\'s heap refused ${FU} bytes`);return tU}function FU(FU,tU,aU,gU){let pU=null,nU=null,NU=null;try{pU=new FU.Decoder,nU=new FU.DecoderBuffer,nU.Init(tU,tU.byteLength);let dU=0;const AU=pU.GetEncodedGeometryType(nU);if(AU===FU.TRIANGULAR_MESH){const uU=new FU.Mesh;NU=uU;const tU=pU.DecodeBufferToMesh(nU,uU);if(!tU.ok()||0===uU.ptr)throw new UU(tU.error_msg());dU=3*uU.num_faces()}else{if(AU!==FU.POINT_CLOUD)throw new UU(`Draco: Cannot decode invalid geometry type ${AU}`);{const uU=new FU.PointCloud;NU=uU;const tU=pU.DecodeBufferToPointCloud(nU,uU);if(!tU.ok()||!uU.ptr)throw new UU(tU.error_msg())}}const oU=NU.num_points();if(oU!==gU.vertices||dU!==gU.indices)throw new UU(`Draco: decoded ${oU} vertices and ${dU} indices, the accessors declare ${gU.vertices} and ${gU.indices}`);const WU=function(UU){return{[UU.DT_FLOAT32]:Float32Array,[UU.DT_INT8]:Int8Array,[UU.DT_INT16]:Int16Array,[UU.DT_INT32]:Int32Array,[UU.DT_UINT8]:Uint8Array,[UU.DT_UINT16]:Uint16Array,[UU.DT_UINT32]:Uint32Array}}(FU),KU=[];for(const uU of Object.keys(aU)){const FU=aU[uU],tU=gU.components[uU],nU=pU.GetAttributeByUniqueId(NU,FU);if(!nU||0===nU.ptr)throw new UU(`Draco: no attribute with id ${FU} (${uU})`);const dU=nU.data_type();if(!WU[dU])throw new UU(`Draco: Cannot decode invalid data type ${dU}`);if(nU.num_components()!==tU)throw new UU(`Draco: ${uU} decodes to ${nU.num_components()} components, its accessor declares ${tU}`);KU.push([uU,nU,WU[dU]])}let xU=null;if(AU===FU.TRIANGULAR_MESH){const UU=4*dU,tU=uU(FU,UU);try{pU.GetTrianglesUInt32Array(NU,UU,tU),xU=new Uint32Array(dU),xU.set(new Uint32Array(FU.HEAPF32.buffer,tU,dU))}finally{FU._free(tU)}}const LU=[];for(const[UU,tU,aU]of KU){const gU=tU.num_components(),nU=oU*gU,dU=nU*aU.BYTES_PER_ELEMENT,AU=uU(FU,dU);try{pU.GetAttributeDataArrayForAllPoints(NU,tU,tU.data_type(),dU,AU),LU.push({kind:UU,data:new aU(FU.HEAPF32.buffer,AU,nU).slice(),size:gU,byteOffset:tU.byte_offset(),byteStride:tU.byte_stride(),normalized:tU.normalized()})}finally{FU._free(AU)}}return{indices:xU,attributes:LU,totalVertices:oU}}finally{NU&&FU.destroy(NU),nU&&FU.destroy(nU),pU&&FU.destroy(pU)}}const tU=self;let aU=null;self.onmessage=UU=>{let{data:uU}=UU;if("init"===uU.id){try{importScripts(uU.url),aU=DracoDecoderModule({wasmBinary:uU.wasmBinary}),tU.postMessage({id:"initDone"})}catch(dU){tU.postMessage({id:"initError",message:dU instanceof Error?dU.message:String(dU)})}return}const{seq:gU,data:pU,attributeIds:nU,expected:NU}=uU;aU?aU.then((UU=>{try{const uU=FU(UU,pU,nU,NU),aU=uU.attributes.map((UU=>UU.data.buffer));uU.indices&&aU.push(uU.indices.buffer),tU.postMessage({id:"decoded",seq:gU,...uU},aU)}catch(dU){tU.postMessage({id:"decodeError",seq:gU,message:dU instanceof Error?dU.message:String(dU)})}}),(UU=>{tU.postMessage({id:"decodeError",seq:gU,message:UU instanceof Error?UU.message:String(UU)})})):tU.postMessage({id:"decodeError",seq:gU,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, FU.p + "dracoDecode.worker.69b23680.worker.js")
    }
    var WU = FU(101),
      KU = FU(5891),
      xU = FU(349);
    const LU = 2;
    const eU = 1e3;
    let bU = null,
      qU = null;
    const CU = [],
      vU = [];
    let iU = 0;
    const sU = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let GU = null;

    function PU() {
      if (!bU) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: UU,
        wasmBinaryUrl: uU
      } = bU;
      return qU ??= (0, NU.K)(uU), qU.catch((() => {
        qU = null
      })), sU.workersStarted++, Promise.all([qU, (0, xU.n)()]).then((uU => {
        let [FU] = uU;
        return new Promise(((uU, tU) => {
          const aU = new oU;
          aU.onerror = UU => {
            aU.onmessage = null, aU.onerror = null, aU.terminate(), tU(new Error("Draco: the decode worker failed to start" + (UU.message ? `: ${UU.message}` : " (its script did not load)")))
          }, aU.onmessage = UU => {
            let {
              data: FU
            } = UU;
            aU.onmessage = null, aU.onerror = null, "initDone" === FU.id ? uU(aU) : (aU.terminate(), tU(new Error(`Draco: ${"initError"===FU.id?FU.message:"the worker did not start"}`)))
          };
          const gU = FU.slice().buffer,
            pU = {
              id: "init",
              url: UU,
              wasmBinary: gU
            };
          aU.postMessage(pU, [gU])
        }))
      }))
    }

    function hU(UU) {
      const uU = CU.indexOf(UU); - 1 !== uU && CU.splice(uU, 1);
      const FU = vU.shift();
      FU && yU(FU)
    }

    function EU(UU, uU) {
      UU.busy = !0, UU.releaseTimer && (clearTimeout(UU.releaseTimer), UU.releaseTimer = null);
      UU.worker.then((FU => {
        const tU = iU++;
        FU.onmessage = aU => {
          let {
            data: gU
          } = aU;
          if (("decoded" === gU.id || "decodeError" === gU.id) && gU.seq === tU) {
            if (FU.onmessage = null, FU.onerror = null, "decoded" === gU.id) return sU.decodes++, uU.resolve({
              indices: gU.indices,
              attributes: gU.attributes,
              totalVertices: gU.totalVertices
            }), void(() => {
              const uU = vU.shift();
              uU ? EU(UU, uU) : (UU.busy = !1, UU.releaseTimer = setTimeout((() => {
                const uU = CU.indexOf(UU); - 1 !== uU && CU.splice(uU, 1), UU.worker.then((UU => {
                  UU.terminate()
                }))
              }), eU))
            })();
            FU.terminate(), uU.reject(new Error(gU.message)), hU(UU)
          }
        }, FU.onerror = tU => {
          FU.onmessage = null, FU.onerror = null, FU.terminate(), uU.reject(new Error(`Draco: the decode worker failed: ${tU.message}`)), hU(UU)
        };
        const aU = {
          id: "decode",
          seq: tU,
          data: uU.data,
          attributeIds: uU.attributeIds,
          expected: uU.expected
        };
        FU.postMessage(aU, [uU.data.buffer])
      }), (FU => {
        uU.reject(FU instanceof Error ? FU : new Error(String(FU))), hU(UU)
      }))
    }

    function yU(UU) {
      const uU = CU.find((UU => !UU.busy));
      if (uU) EU(uU, UU);
      else {
        if (GU ??= (0, KU.e)() ? 1 : function(UU, uU) {
            const FU = UU ? Math.max(1, Math.min(Math.floor(.5 * UU), 4)) : 1;
            return uU ? Math.min(FU, LU) : FU
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, WU.isMobile)()), CU.length < GU) {
          const uU = {
            worker: PU(),
            busy: !0,
            releaseTimer: null
          };
          return CU.push(uU), sU.mostWorkers = Math.max(sU.mostWorkers, CU.length), void EU(uU, UU)
        }
        vU.push(UU)
      }
    }

    function cU(UU, uU, FU) {
      return new Promise(((tU, aU) => {
        yU({
          data: new Int8Array(UU.buffer, UU.byteOffset, UU.byteLength).slice(),
          attributeIds: uU,
          expected: FU,
          resolve: tU,
          reject: aU
        })
      }))
    }
    var zU = FU(40699),
      JU = FU(40704),
      SU = FU(36975),
      ZU = FU(36972);
    const jU = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function QU(UU) {
      const uU = (0, ZU.j)(UU.byteLength);
      if (uU) throw new SU.j(uU);
      const {
        json: FU,
        bin: tU
      } = (0, SU.u)(UU), aU = (0, ZU.g)(FU, tU);
      if (aU) throw new SU.j(aU);
      try {
        return function(UU, uU) {
          var FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU;
          const bU = new Map,
            qU = FU => {
              let tU = bU.get(FU);
              if (!tU) {
                var aU;
                const gU = UU.bufferViews[FU],
                  pU = null !== (aU = gU.byteOffset) && void 0 !== aU ? aU : 0;
                tU = {
                  index: FU,
                  bytes: uU.subarray(pU, pU + gU.byteLength),
                  byteStride: gU.byteStride
                }, bU.set(FU, tU)
              }
              return tU
            },
            CU = new Map,
            vU = uU => {
              let FU = CU.get(uU);
              if (!FU) {
                var tU;
                const aU = UU.accessors[uU];
                FU = {
                  index: uU,
                  count: aU.count,
                  type: aU.type,
                  numComponents: SU.k[aU.type],
                  componentType: aU.componentType,
                  normalized: null !== (tU = aU.normalized) && void 0 !== tU && tU,
                  byteOffset: aU.byteOffset,
                  bufferView: void 0 === aU.bufferView ? null : qU(aU.bufferView),
                  min: aU.min,
                  max: aU.max
                }, CU.set(uU, FU)
              }
              return FU
            },
            iU = null !== (FU = null === (tU = UU.extensionsUsed) || void 0 === tU ? void 0 : tU.includes("KHR_draco_mesh_compression")) && void 0 !== FU && FU,
            sU = (null !== (aU = UU.meshes) && void 0 !== aU ? aU : []).map(((uU, FU) => {
              const tU = uU.primitives.map(((uU, FU) => {
                var tU, aU, gU;
                const pU = iU ? null === (tU = uU.extensions) || void 0 === tU ? void 0 : tU.KHR_draco_mesh_compression : void 0;
                let nU = null;
                const NU = [];
                if (pU) {
                  const FU = {
                    vertices: UU.accessors[uU.attributes.POSITION].count,
                    indices: void 0 === uU.indices ? 0 : UU.accessors[uU.indices].count,
                    components: {}
                  };
                  nU = {
                    bufferView: qU(pU.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: FU
                  };
                  for (const [tU, aU] of SU.f) {
                    const gU = pU.attributes[tU];
                    if (void 0 === gU) continue;
                    nU.attributeIds[aU] = gU;
                    const NU = uU.attributes[tU];
                    var dU;
                    if (void 0 !== NU) nU.normalized[aU] = null !== (dU = UU.accessors[NU].normalized) && void 0 !== dU && dU, FU.components[aU] = SU.k[UU.accessors[NU].type]
                  }
                } else
                  for (const [UU, AU] of SU.f) {
                    const FU = uU.attributes[UU];
                    void 0 !== FU && NU.push({
                      semantic: UU,
                      kind: AU,
                      accessor: vU(FU)
                    })
                  }
                return {
                  index: FU,
                  mode: null !== (aU = uU.mode) && void 0 !== aU ? aU : 4,
                  attributes: NU,
                  indices: pU || void 0 === uU.indices ? null : vU(uU.indices),
                  position: void 0 === uU.attributes.POSITION ? null : vU(uU.attributes.POSITION),
                  material: null !== (gU = uU.material) && void 0 !== gU ? gU : null,
                  draco: nU
                }
              }));
              return {
                index: FU,
                name: uU.name,
                primitives: tU,
                extras: uU.extras
              }
            })),
            GU = (null !== (gU = UU.nodes) && void 0 !== gU ? gU : []).map(((UU, uU) => {
              var FU, tU;
              return {
                index: uU,
                name: UU.name,
                children: null !== (FU = UU.children) && void 0 !== FU ? FU : [],
                mesh: null !== (tU = UU.mesh) && void 0 !== tU ? tU : null,
                translation: UU.translation,
                rotation: UU.rotation,
                scale: UU.scale,
                hasCamera: void 0 !== UU.camera,
                extras: UU.extras
              }
            })),
            PU = null !== (pU = null === (nU = UU.extensionsUsed) || void 0 === nU ? void 0 : nU.includes("KHR_materials_unlit")) && void 0 !== pU && pU,
            hU = null !== (NU = null === (dU = UU.extensionsUsed) || void 0 === dU ? void 0 : dU.includes("KHR_texture_transform")) && void 0 !== NU && NU,
            EU = (null !== (AU = UU.materials) && void 0 !== AU ? AU : []).map(((UU, uU) => {
              var FU, tU, aU, gU;
              const pU = UU.pbrMetallicRoughness,
                nU = null === pU || void 0 === pU ? void 0 : pU.baseColorTexture;
              return {
                index: uU,
                name: UU.name,
                extras: UU.extras,
                unlit: PU && void 0 !== (null === (FU = UU.extensions) || void 0 === FU ? void 0 : FU.KHR_materials_unlit),
                pbr: pU ? {
                  baseColorFactor: pU.baseColorFactor,
                  metallicFactor: pU.metallicFactor,
                  roughnessFactor: pU.roughnessFactor
                } : null,
                baseColorTexture: nU ? {
                  texture: nU.index,
                  transform: hU && (null === (tU = nU.extensions) || void 0 === tU ? void 0 : tU.KHR_texture_transform) || null
                } : null,
                emissiveFactor: UU.emissiveFactor,
                alphaMode: null !== (aU = UU.alphaMode) && void 0 !== aU ? aU : "OPAQUE",
                alphaCutoff: UU.alphaCutoff,
                doubleSided: null !== (gU = UU.doubleSided) && void 0 !== gU && gU
              }
            })),
            yU = (null !== (oU = UU.textures) && void 0 !== oU ? oU : []).map(((uU, FU) => {
              var tU, aU;
              const gU = void 0 === uU.sampler ? jU : {
                index: uU.sampler,
                ...null === (tU = UU.samplers) || void 0 === tU ? void 0 : tU[uU.sampler]
              };
              return {
                index: FU,
                sampler: {
                  index: gU.index,
                  magFilter: gU.magFilter,
                  minFilter: gU.minFilter,
                  wrapS: gU.wrapS,
                  wrapT: gU.wrapT
                },
                image: null !== (aU = uU.source) && void 0 !== aU ? aU : -1
              }
            })),
            cU = (null !== (WU = UU.images) && void 0 !== WU ? WU : []).map(((UU, uU) => ({
              index: uU,
              name: UU.name,
              mimeType: UU.mimeType,
              bufferView: qU(UU.bufferView)
            }))),
            zU = null !== (KU = (0, SU.s)(UU)) && void 0 !== KU ? KU : 0;
          return {
            json: UU,
            rootNodes: null !== (xU = null === (LU = UU.scenes) || void 0 === LU || null === (eU = LU[zU]) || void 0 === eU ? void 0 : eU.nodes) && void 0 !== xU ? xU : [],
            nodes: GU,
            meshes: sU,
            materials: EU,
            textures: yU,
            images: cU
          }
        }(FU, tU)
      } catch (gU) {
        throw gU instanceof SU.h ? gU : new SU.h(`reading the GLB failed: ${gU instanceof Error?gU.message:String(gU)}`)
      }
    }
    async function rU(UU, uU) {
      var FU, tU;
      const aU = UU.draco;
      if (!aU) throw new SU.h("not a Draco primitive");
      let gU;
      try {
        gU = await uU(aU.bufferView.bytes, aU.attributeIds, aU.expected)
      } catch (dU) {
        throw new SU.h(`Draco decoding failed: ${dU instanceof Error?dU.message:String(dU)}`)
      }
      const {
        vertices: pU,
        indices: nU,
        components: NU
      } = aU.expected;
      if (gU.totalVertices !== pU || (null !== (FU = null === (tU = gU.indices) || void 0 === tU ? void 0 : tU.length) && void 0 !== FU ? FU : 0) !== nU || gU.attributes.some((UU => UU.size !== NU[UU.kind] || UU.data.length !== pU * UU.size))) throw new SU.h("Draco decoding gave other counts than the accessors declare");
      for (const AU of gU.attributes) {
        const UU = aU.normalized[AU.kind];
        void 0 !== UU && (AU.normalized = UU)
      }
      return gU
    }
    const IU = new WeakMap;

    function kU(UU, uU) {
      var FU;
      const tU = null !== (FU = IU.get(UU)) && void 0 !== FU ? FU : uU(UU);
      return IU.set(UU, tU), tU
    }

    function BU(UU) {
      const uU = UU.bufferView,
        FU = 5125 === UU.componentType ? Uint32Array : Uint16Array,
        tU = uU.bytes.buffer,
        aU = uU.bytes.byteOffset + (UU.byteOffset || 0);
      return aU % FU.BYTES_PER_ELEMENT !== 0 ? new FU(tU.slice(aU, aU + UU.count * FU.BYTES_PER_ELEMENT), 0) : new FU(tU, aU, UU.count)
    }

    function MU(UU, uU) {
      if (UU.min && UU.max) return [new Float64Array(UU.min), new Float64Array(UU.max)];
      const FU = uU.find((UU => {
          let {
            kind: uU
          } = UU;
          return "position" === uU
        })),
        tU = FU ? (0, JU.j)(FU, UU.count) : new Float32Array(0);
      return (0, JU.r)(tU.length / 3, ((UU, uU) => tU[3 * UU + uU]))
    }

    function XU(UU) {
      const uU = UU.attributes.map((UU => {
          var uU, FU;
          let {
            kind: tU,
            accessor: aU
          } = UU;
          const {
            bufferView: gU,
            numComponents: pU
          } = aU;
          if (!gU) {
            return {
              kind: tU,
              data: kU(aU, (() => new Float32Array(pU * aU.count))),
              offset: 0,
              stride: 4 * pU,
              components: pU,
              glType: 5126,
              isNormalized: !1
            }
          }
          const nU = null !== (uU = gU.byteStride) && void 0 !== uU ? uU : pU * SU.d[aU.componentType];
          return {
            kind: tU,
            data: gU.bytes,
            offset: null !== (FU = aU.byteOffset) && void 0 !== FU ? FU : 0,
            stride: nU,
            components: pU,
            glType: aU.componentType,
            isNormalized: aU.normalized
          }
        })),
        FU = UU.indices,
        tU = FU && kU(FU, BU),
        aU = UU.position;
      return new JU.f(uU, tU, aU.count, ...MU(aU, uU))
    }
    const RU = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function fU(UU, uU) {
      const FU = uU.attributes.map((UU => {
        let {
          kind: uU,
          data: FU,
          size: tU,
          byteOffset: aU,
          byteStride: gU,
          normalized: pU
        } = UU;
        return {
          kind: uU,
          data: FU,
          offset: aU,
          stride: gU,
          components: tU,
          glType: 5120 + RU.indexOf(FU.constructor),
          isNormalized: pU
        }
      }));
      return new JU.f(FU, uU.indices, uU.totalVertices, ...MU(UU.position, FU))
    }

    function lU(UU) {
      const uU = UU.lastIndexOf("/");
      return uU < 0 ? UU : UU.substring(uU + 1)
    }

    function OU(UU) {
      const uU = UU.lastIndexOf("/");
      return uU < 0 ? "" : UU.substring(0, uU + 1)
    }

    function TU(UU) {
      return UU.name || `node${UU.index}`
    }
    const HU = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      mU = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      wU = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function YU(UU) {
      var uU, FU, tU, aU;
      const gU = null !== (uU = UU.minFilter) && void 0 !== uU ? uU : 9987;
      return 9729 === (null !== (FU = UU.magFilter) && void 0 !== FU ? FU : 9729) ? null !== (tU = mU[gU]) && void 0 !== tU ? tU : 3 : null !== (aU = wU[gU]) && void 0 !== aU ? aU : 4
    }
    const VU = {
      33071: 0,
      33648: 2
    };

    function DU(UU) {
      var uU;
      return null !== (uU = VU[null !== UU && void 0 !== UU ? UU : 10497]) && void 0 !== uU ? uU : 1
    }

    function Uu(UU) {
      return 9728 === UU.minFilter || 9729 === UU.minFilter
    }

    function uu(UU) {
      var uU, FU, tU;
      const aU = Float64Array.from(null !== (uU = UU.scale) && void 0 !== uU ? uU : [1, 1, 1]);
      return UU.hasCamera && (aU[0] = -1), {
        translation: Float64Array.from(null !== (FU = UU.translation) && void 0 !== FU ? FU : [0, 0, 0]),
        rotation: Float64Array.from(null !== (tU = UU.rotation) && void 0 !== tU ? tU : [0, 0, 0, 1]),
        scale: aU
      }
    }

    function Fu(UU, uU) {
      let {
        translation: FU,
        rotation: tU,
        scale: aU
      } = UU;
      const gU = new Float32Array(16);
      return (0, zU.d)(aU, 0, tU, 0, FU, 0, gU), uU && (0, zU.q)(gU, uU, 0, gU), gU
    }
    class tu {
      constructor(UU, uU, FU, tU) {
        this.model = UU, this.decode = uU, this.fileInfo = FU, this.uniqueRootUrl = tU, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const aU = new Set,
          gU = (uU, FU) => {
            const tU = UU.nodes[uU];
            if (this.parents.has(tU)) throw new SU.h(`/nodes/${uU}: Invalid recursive node hierarchy`);
            this.parents.set(tU, FU);
            const pU = null === tU.mesh ? [] : UU.meshes[tU.mesh].primitives,
              nU = pU.map((UU => {
                const uU = pU.length > 1;
                return {
                  name: uU ? `${TU(tU)}_primitive${UU.index}` : TU(tU),
                  node: tU,
                  primitive: UU,
                  part: uU,
                  geometry: null
                }
              }));
            this.uses.set(tU, nU);
            const NU = null !== tU.mesh && aU.has(tU.mesh);
            aU.add(tU.mesh), this.own.set(tU, NU ? [] : nU);
            for (const UU of tU.children) gU(UU, tU)
          };
        for (const pU of UU.rootNodes) gU(pU, null);
        this.primitives = UU.nodes.flatMap((UU => {
          var uU;
          return null !== (uU = this.own.get(UU)) && void 0 !== uU ? uU : []
        }))
      }
      decodeGeometries() {
        const UU = new Map;
        return Promise.all(this.primitives.map((async uU => {
          const {
            primitive: FU
          } = uU, tU = FU.draco;
          let aU = tU ? UU.get(tU.bufferView.index) : Promise.resolve(XU(FU));
          aU || (aU = rU(FU, this.decode).then((UU => fU(FU, UU))), UU.set(tU.bufferView.index, aU)), uU.geometry = await aU
        })))
      }
      parentOf(UU) {
        var uU;
        return null !== (uU = this.parents.get(UU)) && void 0 !== uU ? uU : null
      }
      meshesUnder(UU) {
        const uU = this.model.nodes.filter((UU => this.uses.has(UU)));
        for (const tU of uU) {
          const uU = this.uses.get(tU),
            FU = uU.find((uU => uU.name === UU));
          if (FU) return 1 === uU.length ? this.subtree(tU) : this.own.get(tU).includes(FU) ? [FU] : []
        }
        const FU = uU.find((uU => 1 !== this.uses.get(uU).length && TU(uU) === UU));
        return FU ? this.subtree(FU) : null
      }
      subtree(UU) {
        return [...this.own.get(UU), ...UU.children.flatMap((UU => this.subtree(this.model.nodes[UU])))]
      }
      worldMatrix(UU, uU, FU) {
        let tU = Fu(uu(uU ? HU : {}), null);
        const aU = [];
        for (let pU = UU.part ? UU.node : this.parentOf(UU.node); pU; pU = this.parentOf(pU)) aU.unshift(pU);
        for (const pU of aU) tU = Fu(uu(pU), tU);
        const gU = uu(UU.part ? {} : UU.node);
        return void 0 !== FU && gU.scale.fill(FU), Fu(gU, tU)
      }
      floats(UU) {
        const {
          vertexAttributes: uU,
          vertexCount: FU
        } = UU.geometry;
        return new Map(uU.map((UU => [UU.kind, (0, JU.j)(UU, FU)])))
      }
      imageUrl(UU) {
        return function(UU, uU, FU) {
          let {
            name: tU
          } = uU;
          return `data:${UU}${tU}#image${FU}`
        }(this.uniqueRootUrl, this.fileInfo, UU)
      }
      textureDesc(UU, uU) {
        var FU;
        let {
          texture: tU,
          transform: aU
        } = UU;
        const {
          sampler: gU,
          image: pU
        } = this.model.textures[tU], {
          bufferView: nU,
          mimeType: NU,
          name: dU
        } = this.model.images[pU], AU = aU && {
          ...aU.offset ? {
            uOffset: aU.offset[0],
            vOffset: aU.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...aU.rotation ? {
            wAng: -aU.rotation
          } : {},
          ...aU.scale ? {
            uScale: aU.scale[0],
            vScale: aU.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(pU),
          noMipmap: Uu(gU),
          invertY: !1,
          samplingMode: YU(gU),
          data: {
            bytes: nU.bytes,
            mimeType: NU,
            label: dU,
            context: `/textures/${tU}`
          },
          sets: {
            wrapU: DU(gU.wrapS),
            wrapV: DU(gU.wrapT),
            ...AU,
            coordinatesIndex: null !== (FU = null === aU || void 0 === aU ? void 0 : aU.texCoord) && void 0 !== FU ? FU : 0,
            hasAlpha: uU
          }
        }
      }
    }
    async function au(UU, uU, FU, tU, aU, gU) {
      let pU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const nU = function(UU, uU, FU) {
          return "string" !== typeof uU ? {
            url: "",
            rootUrl: UU,
            name: FU()
          } : uU ? uU.startsWith("data:") ? {
            url: uU,
            rootUrl: UU,
            name: ""
          } : UU ? {
            url: UU + uU,
            rootUrl: UU,
            name: uU
          } : {
            url: uU,
            rootUrl: OU(uU),
            name: lU(uU)
          } : {
            url: UU,
            rootUrl: OU(UU),
            name: lU(UU)
          }
        }(FU, UU, aU),
        NU = {};
      uU.addPendingData(NU);
      try {
        const FU = QU(await async function(UU, uU) {
            return "string" !== typeof uU ? uU : UU.url.startsWith("data:") ? (0, SU.l)(UU.url) : await (0, SU.p)(UU.url)
          }(nU, UU)),
          NU = new tu(FU, tU, nU, function(UU, uU) {
            let {
              rootUrl: FU,
              name: tU
            } = UU;
            return !FU.startsWith("file:") && tU ? FU : `${FU}${uU()}/`
          }(nU, aU));
        return await gU(NU), uU.importedMeshesFiles && (uU.loadingPluginName = "Km", pU && uU.importedMeshesFiles.push(nU.url)), NU
      } finally {
        uU.removePendingData(NU)
      }
    }
    var gu = FU(40824),
      pu = FU(40676),
      nu = FU(41211);

    function Nu(UU) {
      if (null === UU || void 0 === UU || !UU.min || !UU.max) return null;
      const [uU, FU, tU] = UU.min, [aU, gU, pU] = UU.max, {
        BoundingInfo: nU,
        tL: NU
      } = (0, gu.c)();
      return new nU(new NU(uU, FU, tU), new NU(aU, gU, pU))
    }

    function du(UU) {
      (0, pu.f)(UU) || (UU.geometry && UU.geometry.useBoundingInfoFromGeometry ? UU._updateBoundingInfo() : UU.refreshBoundingInfo(!0, !0))
    }
    class Au {
      constructor(UU, uU) {
        this.de = UU, this.decode = uU, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(UU) {
        let uU = this.viewData.get(UU.index);
        return uU || (uU = this.bufferData.then((() => UU.bytes)), this.viewData.set(UU.index, uU)), uU
      }
      viewBuffer(UU) {
        let uU = this.viewBuffers.get(UU.index);
        return uU || (uU = this.viewBytes(UU).then((UU => new((0, gu.c)().po)(this.de.uL(), UU, !1))), this.viewBuffers.set(UU.index, uU)), uU
      }
      vertexBuffer(UU, uU) {
        const {
          kind: FU,
          data: tU
        } = uU, aU = `${UU.index}:${FU}`;
        let gU = this.vertexBuffers.get(aU);
        if (!gU) {
          const pU = UU.bufferView;
          gU = pU ? this.viewBuffer(pU).then((UU => this.layoutVertexBuffer(UU, uU))) : Promise.resolve(tU).then((UU => new((0, gu.c)().VertexBuffer)(this.de.uL(), UU, FU, !1))), this.vertexBuffers.set(aU, gU)
        }
        return gU
      }
      layoutVertexBuffer(UU, uU) {
        let {
          kind: FU,
          offset: tU,
          stride: aU,
          components: gU,
          glType: pU,
          isNormalized: nU
        } = uU;
        const NU = this.de.uL();
        return new((0, gu.c)().VertexBuffer)(NU, UU, FU, !1, void 0, aU, void 0, tU, gU, pU, nU, !0, void 0, !0)
      }
      load(UU, uU, FU) {
        const tU = (0, pu.f)(FU),
          aU = UU => {
            tU || (FU._delayInfo = FU._delayInfo || [], -1 === FU._delayInfo.indexOf(UU) && FU._delayInfo.push(UU))
          },
          gU = uU.draco;
        if (gU) {
          for (const UU in gU.attributeIds) aU(UU);
          let pU = this.dracoGeometry.get(gU.bufferView.index);
          return pU || (pU = this.viewBytes(gU.bufferView).then((async () => {
            let aU;
            try {
              aU = await rU(uU, this.decode)
            } catch (NU) {
              throw new SU.h(`${UU}: ${NU instanceof Error?NU.message:String(NU)}`)
            }
            const gU = fU(uU, aU);
            if (tU) return gU;
            const pU = Nu(uU.position),
              nU = new((0, gu.c)().MirroredGeometry)(FU.name, this.de);
            pU && (nU._boundingInfo = pU, nU.useBoundingInfoFromGeometry = !0), gU.indexData && nU.setIndices(gU.indexData);
            for (const UU of gU.vertexAttributes) nU.setVerticesBuffer(this.layoutVertexBuffer(UU.data, UU), gU.vertexCount);
            return nU.link(gU), nU
          })), this.dracoGeometry.set(gU.bufferView.index, pU)), pU
        }
        const pU = [],
          nU = XU(uU);
        if (tU) return FU.isUnIndexed = !nU.indexData, FU.hasVertexAlpha = (0, nu.c)(uU), Promise.resolve(nU);
        const NU = new((0, gu.c)().MirroredGeometry)(FU.name, this.de),
          {
            indexData: dU
          } = nU;
        dU ? pU.push(this.viewBytes(uU.indices.bufferView).then((() => {
          NU.setIndices(dU)
        }))) : FU.isUnIndexed = !0;
        for (const [AU, {
            kind: oU,
            accessor: WU
          }] of uU.attributes.entries()) aU(oU), pU.push(this.vertexBuffer(WU, nU.vertexAttributes[AU]).then((UU => {
          if ("position" === UU.getKind()) {
            const UU = Nu(WU);
            UU && (NU._boundingInfo = UU, NU.useBoundingInfoFromGeometry = !0)
          }
          NU.setVerticesBuffer(UU, nU.vertexCount)
        })));
        return (0, nu.c)(uU) && (FU.hasVertexAlpha = !0), Promise.all(pU).then((() => (NU.link(nU), NU)))
      }
    }
    var ou, Wu = FU(40612),
      Ku = FU(40392),
      xu = FU(41226),
      Lu = FU(40504),
      eu = FU(40584),
      bu = FU(2841),
      qu = FU(40551);

    function Cu(UU, uU) {
      UU.metadata = UU.metadata || {};
      const FU = UU._internalMetadata = UU._internalMetadata || {},
        tU = FU.Km = FU.Km || {};
      (tU.pointers = tU.pointers || []).push(uU)
    }

    function vu(UU, uU) {
      if (uU && Object.keys(uU).length > 0) {
        const FU = UU.metadata = UU.metadata || {};
        (FU.Km = FU.Km || {}).extras = uU
      }
    }

    function iu(UU, uU) {
      uU.position = UU.translation ? Ku.tL.FromArray(UU.translation) : Ku.tL.Zero(), uU.rotationQuaternion = UU.rotation ? Ku.Quaternion.FromArray(UU.rotation) : Ku.Quaternion.Identity(), uU.Qo = UU.scale ? Ku.tL.FromArray(UU.scale) : Ku.tL.One()
    }
    class su {
      constructor(UU, uU) {
        if (this.de = UU, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, uU) {
          const uU = UU.uL(),
            FU = UU.EY.add((() => {
              this.dispose()
            })),
            tU = uU.UL.add((() => {
              for (const UU of [...this.geometries, ...this.meshes, ...this.textures]) UU._rebuild()
            }));
          this.release = () => {
            UU.EY.remove(FU), uU.UL.remove(tU)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const UU of this.meshes) this.de.npU(UU);
          for (const UU of this.materials) this.de.addMaterial(UU);
          for (const UU of this.geometries) this.de.addGeometry(UU);
          for (const UU of this.transformNodes) this.de.addTransformNode(UU);
          for (const UU of this.textures) this.de.addTexture(UU)
        }
      }
      dispose() {
        var UU;
        for (const uU of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const UU of uU.slice()) UU.dispose();
          uU.length = 0
        }
        null === (UU = this.release) || void 0 === UU || UU.call(this), this.release = null
      }
    }
    class Gu {
      constructor(UU, uU, FU, tU, aU, gU, pU) {
        this.asset = UU, this.de = uU, this.tree = FU, this.geometryData = aU, this.materials = gU, this.lite = pU, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = tU ? FU : null
      }
      create(UU) {
        if (this.lite) return UU();
        const uU = this.de;
        uU._blockEntityCollection = !!this.container;
        try {
          const uU = UU();
          return this.container && (uU._parentContainer = this.container), uU
        } finally {
          uU._blockEntityCollection = !1
        }
      }
      node(UU, uU) {
        return this.create((() => this.lite ? uU ? (0, xu.e)(this.lite, UU) : (0, xu.r)(this.lite, UU) : uU ? new((0, gu.c)().Mesh)(UU, this.de) : new((0, gu.c)().TransformNode)(UU, this.de)))
      }
      async load() {
        var UU;
        this.asset.model.json.nodes && this.createRoot();
        const uU = this.lite ? null : this.de,
          FU = null !== (UU = null === uU || void 0 === uU ? void 0 : uU.blockMaterialDirtyMechanism) && void 0 !== UU && UU;
        let tU;
        uU && (uU.blockMaterialDirtyMechanism = !0);
        try {
          tU = this.loadScene()
        } finally {
          null === uU || void 0 === uU || uU._forceBlockMaterialDirtyMechanism(FU)
        }
        await tU;
        const {
          root: aU,
          tree: gU
        } = this;
        aU && (aU.QG(!0), gU.meshes.push(aU), gU.rootNodes.push(aU));
        for (const nU of this.asset.model.nodes) {
          const UU = this.nodeObjects.get(nU.index);
          UU && ["TransformNode", "LiteNode"].includes(UU.getClassName()) && gU.transformNodes.push(UU);
          for (const uU of null !== (pU = this.nodePrimitives.get(nU.index)) && void 0 !== pU ? pU : []) {
            var pU;
            gU.meshes.push(uU);
            const UU = uU.geometry;
            UU && !gU.geometries.includes(UU) && gU.geometries.push(UU)
          }
        }
      }
      createRoot() {
        const UU = this.node("__root__", !0);
        this.root = UU, UU.QG(!1), this.de.useRightHandedSystem || iu(HU, UU)
      }
      loadScene() {
        const UU = [];
        for (const uU of this.asset.model.rootNodes) UU.push(this.loadNode(this.asset.model.nodes[uU], (UU => {
          UU.parent = this.root
        })));
        return UU.push(Promise.resolve()), Promise.all(UU).then((() => {}))
      }
      loadNode(UU, uU) {
        const FU = `/nodes/${UU.index}`,
          tU = [],
          aU = aU => {
            if (Cu(aU, FU), iu(UU, aU), UU.hasCamera && !this.de.useRightHandedSystem) {
              const {
                Qo: UU
              } = aU;
              UU.set(-1, UU.y, UU.z)
            }
            for (const uU of UU.children) tU.push(this.loadNode(this.asset.model.nodes[uU], (UU => {
              UU.parent = aU
            })));
            (FU => {
              vu(FU, UU.extras), uU(FU)
            })(aU)
          };
        if (null === UU.mesh) {
          const uU = this.node(TU(UU), !1);
          this.nodeObjects.set(UU.index, uU), aU(uU)
        } else {
          const uU = this.asset.model.meshes[UU.mesh];
          tU.push(this.loadMesh(`/meshes/${uU.index}`, UU, uU, aU))
        }
        return Promise.all(tU).then((() => {
          for (const FU of null !== (uU = this.nodePrimitives.get(UU.index)) && void 0 !== uU ? uU : []) {
            var uU;
            du(FU)
          }
          return this.nodeObjects.get(UU.index)
        }))
      }
      loadMesh(UU, uU, FU, tU) {
        const aU = [],
          gU = TU(uU);
        if (1 === FU.primitives.length) {
          const tU = FU.primitives[0];
          aU.push(this.loadPrimitive(`${UU}/primitives/${tU.index}`, gU, tU, (UU => {
            this.nodeObjects.set(uU.index, UU), this.nodePrimitives.set(uU.index, [UU])
          })))
        } else {
          const tU = this.node(gU, !1);
          this.nodeObjects.set(uU.index, tU);
          const pU = [];
          this.nodePrimitives.set(uU.index, pU);
          for (const uU of FU.primitives) aU.push(this.loadPrimitive(`${UU}/primitives/${uU.index}`, `${gU}_primitive${uU.index}`, uU, (UU => {
            UU.parent = tU, pU.push(UU)
          })))
        }
        const pU = this.nodeObjects.get(uU.index);
        return tU(pU), Promise.all(aU).then((() => pU))
      }
      loadPrimitive(UU, uU, FU, tU) {
        const aU = [],
          gU = this.node(uU, !0);
        if (gU.sideOrientation = this.de.useRightHandedSystem ? Lu.c.CounterClockWiseSideOrientation : Lu.c.ClockWiseSideOrientation, aU.push(this.geometryData.load(UU, FU, gU).then((UU => {
            if ((0, pu.f)(gU)) {
              var uU, FU;
              const tU = UU;
              gU.replaceModel(tU, Int32Array.of(0, null !== (uU = null === (FU = tU.indexData) || void 0 === FU ? void 0 : FU.length) && void 0 !== uU ? uU : tU.vertexCount, 0, tU.vertexCount))
            } else this.create((() => (UU.applyToMesh(gU), UU)))
          }))), this.materials) {
          const UU = 0 === FU.mode ? Lu.c.PointListDrawMode : Lu.c.TriangleFillMode,
            uU = null === FU.material ? null : this.asset.model.materials[FU.material];
          aU.push(this.loadMaterial(uU, UU, (UU => {
            gU.material = UU
          })))
        }
        return Cu(gU, UU), tU(gU), Promise.all(aU).then((() => gU))
      }
      loadMaterial(UU, uU, FU) {
        var tU;
        const aU = `${null!==(tU=null===UU||void 0===UU?void 0:UU.index)&&void 0!==tU?tU:"default"}:${uU}`;
        let gU = this.materialData.get(aU);
        return gU || (gU = this.createMaterial(UU, uU), this.materialData.set(aU, gU)), FU(gU.material), gU.promise
      }
      createMaterial(UU, uU) {
        const FU = UU ? UU.name || `material${UU.index}` : "__GLTFLoader._default",
          {
            style: tU,
            unlit: aU
          } = this.materials;
        let gU;
        const pU = this.create((() => {
          const pU = (0, qu.d)({
            name: FU,
            de: this.de,
            sets: {
              ...(0, nu.b)(this.asset, UU, tU, aU),
              fillMode: uU
            },
            unrendered: !0
          });
          return gU = pU.model, pU.mirror
        }));
        let nU = Promise.resolve();
        if (UU) {
          const uU = `/materials/${UU.index}`,
            tU = gU.diffuseTexture;
          if (tU && !tU.mirror) nU = new Promise((UU => setTimeout(UU)));
          else if (tU) {
            const aU = tU.mirror;
            aU._parentContainer = this.container, aU.name = `${FU} (Base Color)`, Cu(aU, `${uU}${UU.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(aU), nU = (0, eu.p)(tU)
          }
          vu(pU, UU.extras), Cu(pU, uU)
        }
        return this.tree.materials.push(pU), {
          material: pU,
          promise: nU
        }
      }
    }

    function Pu() {
      Wu.e.dracoDecodes = sU.decodes, Wu.e.dracoWorkersStarted = sU.workersStarted, Wu.e.dracoMostWorkers = sU.mostWorkers
    }
    async function hu(UU, uU, FU, aU, gU) {
      try {
        return await async function(UU, uU, FU, aU, gU, pU) {
          var nU;
          let NU;
          const dU = null === (nU = (0, bu.i)()) || void 0 === nU ? void 0 : nU.Io,
            AU = null !== dU && void 0 !== dU && dU.iL && uU === dU.vY() ? dU : null,
            oU = gU && !AU;
          return await au(UU, uU, FU, aU, tU.d, (UU => (NU = new su(uU, oU), new Gu(UU, uU, NU, oU, new Au(uU, aU), pU, AU).load())), !gU), NU
        }(UU, uU, FU, cU, aU, gU)
      } finally {
        Pu()
      }
    }
    async function Eu(UU, uU, FU, aU) {
      try {
        return await au(UU, uU, FU, cU, tU.d, (UU => aU(UU, new Au(uU, cU))))
      } finally {
        Pu()
      }
    }
    ou = nU, bU || (bU = {
      scriptUrl: new URL(ou.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(ou.wasmBinaryUrl, location.href).href
    })
  },
  39003: UU => {
    UU.exports = function(UU, uU, FU, tU) {
      var aU = self || window;
      try {
        try {
          var gU;
          try {
            gU = new aU.Blob([UU])
          } catch (dU) {
            (gU = new(aU.BlobBuilder || aU.WebKitBlobBuilder || aU.MozBlobBuilder || aU.MSBlobBuilder)).append(UU), gU = gU.getBlob()
          }
          var pU = aU.URL || aU.webkitURL,
            nU = pU.createObjectURL(gU),
            NU = new aU[uU](nU, FU);
          return pU.revokeObjectURL(nU), NU
        } catch (dU) {
          return new aU[uU]("data:application/javascript,".concat(encodeURIComponent(UU)), FU)
        }
      } catch (dU) {
        if (!tU) throw Error("Inline worker is not supported");
        return new aU[uU](tU, FU)
      }
    }
  },
  56616: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  56609: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);