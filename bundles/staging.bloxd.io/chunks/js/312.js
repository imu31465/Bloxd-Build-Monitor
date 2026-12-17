export const id = 312;
export const ids = [312];
export const modules = {
  66262: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      loadGlbAsset: () => Nj,
      loadGlbTree: () => cj
    });
    var nU = eU(43596),
      FU = eU(858),
      OU = eU(1545);

    function pU(UU) {
      return (0, FU.isThroughDiscordProxy)() ? `https://${OU.e.discordDomain}/${UU.href}` : UU.href
    }
    const KU = {
      scriptUrl: pU(new eU.U(eU(66269))),
      wasmBinaryUrl: pU(new eU.U(eU(66274)))
    };
    var TU = eU(3470),
      wU = eU(41584),
      qU = eU.n(wU);

    function uU() {
      return qU()('(()=>{class UU extends Error{}function jU(jU,eU){const nU=jU._malloc(eU);if(0===nU)throw new UU(`Draco: the decoder\'s heap refused ${eU} bytes`);return nU}function eU(eU,nU,FU,OU){let pU=null,KU=null,TU=null;try{pU=new eU.Decoder,KU=new eU.DecoderBuffer,KU.Init(nU,nU.byteLength);let wU=0;const qU=pU.GetEncodedGeometryType(KU);if(qU===eU.TRIANGULAR_MESH){const jU=new eU.Mesh;TU=jU;const nU=pU.DecodeBufferToMesh(KU,jU);if(!nU.ok()||0===jU.ptr)throw new UU(nU.error_msg());wU=3*jU.num_faces()}else{if(qU!==eU.POINT_CLOUD)throw new UU(`Draco: Cannot decode invalid geometry type ${qU}`);{const jU=new eU.PointCloud;TU=jU;const nU=pU.DecodeBufferToPointCloud(KU,jU);if(!nU.ok()||!jU.ptr)throw new UU(nU.error_msg())}}const uU=TU.num_points();if(uU!==OU.vertices||wU!==OU.indices)throw new UU(`Draco: decoded ${uU} vertices and ${wU} indices, the accessors declare ${OU.vertices} and ${OU.indices}`);const AU=function(UU){return{[UU.DT_FLOAT32]:Float32Array,[UU.DT_INT8]:Int8Array,[UU.DT_INT16]:Int16Array,[UU.DT_INT32]:Int32Array,[UU.DT_UINT8]:Uint8Array,[UU.DT_UINT16]:Uint16Array,[UU.DT_UINT32]:Uint32Array}}(eU),lU=[];for(const jU of Object.keys(FU)){const eU=FU[jU],nU=OU.components[jU],KU=pU.GetAttributeByUniqueId(TU,eU);if(!KU||0===KU.ptr)throw new UU(`Draco: no attribute with id ${eU} (${jU})`);const wU=KU.data_type();if(!AU[wU])throw new UU(`Draco: Cannot decode invalid data type ${wU}`);if(KU.num_components()!==nU)throw new UU(`Draco: ${jU} decodes to ${KU.num_components()} components, its accessor declares ${nU}`);lU.push([jU,KU,AU[wU]])}let JU=null;if(qU===eU.TRIANGULAR_MESH){const UU=4*wU,nU=jU(eU,UU);try{pU.GetTrianglesUInt32Array(TU,UU,nU),JU=new Uint32Array(wU),JU.set(new Uint32Array(eU.HEAPF32.buffer,nU,wU))}finally{eU._free(nU)}}const WU=[];for(const[UU,nU,FU]of lU){const OU=nU.num_components(),KU=uU*OU,wU=KU*FU.BYTES_PER_ELEMENT,qU=jU(eU,wU);try{pU.GetAttributeDataArrayForAllPoints(TU,nU,nU.data_type(),wU,qU),WU.push({kind:UU,data:new FU(eU.HEAPF32.buffer,qU,KU).slice(),size:OU,byteOffset:nU.byte_offset(),byteStride:nU.byte_stride(),normalized:nU.normalized()})}finally{eU._free(qU)}}return{indices:JU,attributes:WU,totalVertices:uU}}finally{TU&&eU.destroy(TU),KU&&eU.destroy(KU),pU&&eU.destroy(pU)}}const nU=self;let FU=null;self.onmessage=UU=>{let{data:jU}=UU;if("init"===jU.id){try{importScripts(jU.url),FU=DracoDecoderModule({wasmBinary:jU.wasmBinary}),nU.postMessage({id:"initDone"})}catch(wU){nU.postMessage({id:"initError",message:wU instanceof Error?wU.message:String(wU)})}return}const{seq:OU,data:pU,attributeIds:KU,expected:TU}=jU;FU?FU.then((UU=>{try{const jU=eU(UU,pU,KU,TU),FU=jU.attributes.map((UU=>UU.data.buffer));jU.indices&&FU.push(jU.indices.buffer),nU.postMessage({id:"decoded",seq:OU,...jU},FU)}catch(wU){nU.postMessage({id:"decodeError",seq:OU,message:wU instanceof Error?wU.message:String(wU)})}}),(UU=>{nU.postMessage({id:"decodeError",seq:OU,message:UU instanceof Error?UU.message:String(UU)})})):nU.postMessage({id:"decodeError",seq:OU,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, eU.p + "dracoDecode.worker.1ca8b02b.worker.js")
    }
    var AU = eU(113),
      lU = eU(7017),
      JU = eU(1028);
    const WU = 2;
    const aU = 1e3;
    let zU = null,
      fU = null;
    const tU = [],
      HU = [];
    let DU = 0;
    const RU = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let LU = null;

    function SU() {
      if (!zU) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: UU,
        wasmBinaryUrl: jU
      } = zU;
      return fU ??= (0, TU.x)(jU), fU.catch((() => {
        fU = null
      })), RU.workersStarted++, Promise.all([fU, (0, JU.o)()]).then((jU => {
        let [eU] = jU;
        return new Promise(((jU, nU) => {
          const FU = new uU;
          FU.onerror = UU => {
            FU.onmessage = null, FU.onerror = null, FU.terminate(), nU(new Error("Draco: the decode worker failed to start" + (UU.message ? `: ${UU.message}` : " (its script did not load)")))
          }, FU.onmessage = UU => {
            let {
              data: eU
            } = UU;
            FU.onmessage = null, FU.onerror = null, "initDone" === eU.id ? jU(FU) : (FU.terminate(), nU(new Error(`Draco: ${"initError"===eU.id?eU.message:"the worker did not start"}`)))
          };
          const OU = eU.slice().buffer,
            pU = {
              id: "init",
              url: UU,
              wasmBinary: OU
            };
          FU.postMessage(pU, [OU])
        }))
      }))
    }

    function cU(UU) {
      const jU = tU.indexOf(UU); - 1 !== jU && tU.splice(jU, 1);
      const eU = HU.shift();
      eU && XU(eU)
    }

    function NU(UU, jU) {
      UU.busy = !0, UU.releaseTimer && (clearTimeout(UU.releaseTimer), UU.releaseTimer = null);
      UU.worker.then((eU => {
        const nU = DU++;
        eU.onmessage = FU => {
          let {
            data: OU
          } = FU;
          if (("decoded" === OU.id || "decodeError" === OU.id) && OU.seq === nU) {
            if (eU.onmessage = null, eU.onerror = null, "decoded" === OU.id) return RU.decodes++, jU.resolve({
              indices: OU.indices,
              attributes: OU.attributes,
              totalVertices: OU.totalVertices
            }), void(() => {
              const jU = HU.shift();
              jU ? NU(UU, jU) : (UU.busy = !1, UU.releaseTimer = setTimeout((() => {
                const jU = tU.indexOf(UU); - 1 !== jU && tU.splice(jU, 1), UU.worker.then((UU => {
                  UU.terminate()
                }))
              }), aU))
            })();
            eU.terminate(), jU.reject(new Error(OU.message)), cU(UU)
          }
        }, eU.onerror = nU => {
          eU.onmessage = null, eU.onerror = null, eU.terminate(), jU.reject(new Error(`Draco: the decode worker failed: ${nU.message}`)), cU(UU)
        };
        const FU = {
          id: "decode",
          seq: nU,
          data: jU.data,
          attributeIds: jU.attributeIds,
          expected: jU.expected
        };
        eU.postMessage(FU, [jU.data.buffer])
      }), (eU => {
        jU.reject(eU instanceof Error ? eU : new Error(String(eU))), cU(UU)
      }))
    }

    function XU(UU) {
      const jU = tU.find((UU => !UU.busy));
      if (jU) NU(jU, UU);
      else {
        if (LU ??= (0, lU.f)() ? 1 : function(UU, jU) {
            const eU = UU ? Math.max(1, Math.min(Math.floor(.5 * UU), 4)) : 1;
            return jU ? Math.min(eU, WU) : eU
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, AU.isMobile)()), tU.length < LU) {
          const jU = {
            worker: SU(),
            busy: !0,
            releaseTimer: null
          };
          return tU.push(jU), RU.mostWorkers = Math.max(RU.mostWorkers, tU.length), void NU(jU, UU)
        }
        HU.push(UU)
      }
    }

    function oU(UU, jU, eU) {
      return new Promise(((nU, FU) => {
        XU({
          data: new Int8Array(UU.buffer, UU.byteOffset, UU.byteLength).slice(),
          attributeIds: jU,
          expected: eU,
          resolve: nU,
          reject: FU
        })
      }))
    }
    var EU = eU(45306),
      BU = eU(45314),
      ZU = eU(6306),
      rU = eU(6300);
    const YU = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function IU(UU) {
      const jU = (0, rU.i)(UU.byteLength);
      if (jU) throw new ZU.q(jU);
      const {
        json: eU,
        bin: nU
      } = (0, ZU.B)(UU), FU = (0, rU.e)(eU, nU);
      if (FU) throw new ZU.q(FU);
      try {
        return function(UU, jU) {
          var eU, nU, FU, OU, pU, KU, TU, wU, qU, uU, AU, lU, JU, WU, aU;
          const zU = new Map,
            fU = eU => {
              let nU = zU.get(eU);
              if (!nU) {
                var FU;
                const OU = UU.bufferViews[eU],
                  pU = null !== (FU = OU.byteOffset) && void 0 !== FU ? FU : 0;
                nU = {
                  index: eU,
                  bytes: jU.subarray(pU, pU + OU.byteLength),
                  byteStride: OU.byteStride
                }, zU.set(eU, nU)
              }
              return nU
            },
            tU = new Map,
            HU = jU => {
              let eU = tU.get(jU);
              if (!eU) {
                var nU;
                const FU = UU.accessors[jU];
                eU = {
                  index: jU,
                  count: FU.count,
                  type: FU.type,
                  numComponents: ZU.r[FU.type],
                  componentType: FU.componentType,
                  normalized: null !== (nU = FU.normalized) && void 0 !== nU && nU,
                  byteOffset: FU.byteOffset,
                  bufferView: void 0 === FU.bufferView ? null : fU(FU.bufferView),
                  min: FU.min,
                  max: FU.max
                }, tU.set(jU, eU)
              }
              return eU
            },
            DU = null !== (eU = null === (nU = UU.extensionsUsed) || void 0 === nU ? void 0 : nU.includes("KHR_draco_mesh_compression")) && void 0 !== eU && eU,
            RU = (null !== (FU = UU.meshes) && void 0 !== FU ? FU : []).map(((jU, eU) => {
              const nU = jU.primitives.map(((jU, eU) => {
                var nU, FU, OU;
                const pU = DU ? null === (nU = jU.extensions) || void 0 === nU ? void 0 : nU.KHR_draco_mesh_compression : void 0;
                let KU = null;
                const TU = [];
                if (pU) {
                  const eU = {
                    vertices: UU.accessors[jU.attributes.POSITION].count,
                    indices: void 0 === jU.indices ? 0 : UU.accessors[jU.indices].count,
                    components: {}
                  };
                  KU = {
                    bufferView: fU(pU.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: eU
                  };
                  for (const [nU, FU] of ZU.h) {
                    const OU = pU.attributes[nU];
                    if (void 0 === OU) continue;
                    KU.attributeIds[FU] = OU;
                    const TU = jU.attributes[nU];
                    var wU;
                    if (void 0 !== TU) KU.normalized[FU] = null !== (wU = UU.accessors[TU].normalized) && void 0 !== wU && wU, eU.components[FU] = ZU.r[UU.accessors[TU].type]
                  }
                } else
                  for (const [UU, qU] of ZU.h) {
                    const eU = jU.attributes[UU];
                    void 0 !== eU && TU.push({
                      semantic: UU,
                      kind: qU,
                      accessor: HU(eU)
                    })
                  }
                return {
                  index: eU,
                  mode: null !== (FU = jU.mode) && void 0 !== FU ? FU : 4,
                  attributes: TU,
                  indices: pU || void 0 === jU.indices ? null : HU(jU.indices),
                  position: void 0 === jU.attributes.POSITION ? null : HU(jU.attributes.POSITION),
                  material: null !== (OU = jU.material) && void 0 !== OU ? OU : null,
                  draco: KU
                }
              }));
              return {
                index: eU,
                name: jU.name,
                primitives: nU,
                extras: jU.extras
              }
            })),
            LU = (null !== (OU = UU.nodes) && void 0 !== OU ? OU : []).map(((UU, jU) => {
              var eU, nU;
              return {
                index: jU,
                name: UU.name,
                children: null !== (eU = UU.children) && void 0 !== eU ? eU : [],
                mesh: null !== (nU = UU.mesh) && void 0 !== nU ? nU : null,
                translation: UU.translation,
                rotation: UU.rotation,
                scale: UU.scale,
                hasCamera: void 0 !== UU.camera,
                extras: UU.extras
              }
            })),
            SU = null !== (pU = null === (KU = UU.extensionsUsed) || void 0 === KU ? void 0 : KU.includes("KHR_materials_unlit")) && void 0 !== pU && pU,
            cU = null !== (TU = null === (wU = UU.extensionsUsed) || void 0 === wU ? void 0 : wU.includes("KHR_texture_transform")) && void 0 !== TU && TU,
            NU = (null !== (qU = UU.materials) && void 0 !== qU ? qU : []).map(((UU, jU) => {
              var eU, nU, FU, OU;
              const pU = UU.pbrMetallicRoughness,
                KU = null === pU || void 0 === pU ? void 0 : pU.baseColorTexture;
              return {
                index: jU,
                name: UU.name,
                extras: UU.extras,
                unlit: SU && void 0 !== (null === (eU = UU.extensions) || void 0 === eU ? void 0 : eU.KHR_materials_unlit),
                pbr: pU ? {
                  baseColorFactor: pU.baseColorFactor,
                  metallicFactor: pU.metallicFactor,
                  roughnessFactor: pU.roughnessFactor
                } : null,
                baseColorTexture: KU ? {
                  texture: KU.index,
                  transform: cU && (null === (nU = KU.extensions) || void 0 === nU ? void 0 : nU.KHR_texture_transform) || null
                } : null,
                emissiveFactor: UU.emissiveFactor,
                alphaMode: null !== (FU = UU.alphaMode) && void 0 !== FU ? FU : "OPAQUE",
                alphaCutoff: UU.alphaCutoff,
                doubleSided: null !== (OU = UU.doubleSided) && void 0 !== OU && OU
              }
            })),
            XU = (null !== (uU = UU.textures) && void 0 !== uU ? uU : []).map(((jU, eU) => {
              var nU, FU;
              const OU = void 0 === jU.sampler ? YU : {
                index: jU.sampler,
                ...null === (nU = UU.samplers) || void 0 === nU ? void 0 : nU[jU.sampler]
              };
              return {
                index: eU,
                sampler: {
                  index: OU.index,
                  magFilter: OU.magFilter,
                  minFilter: OU.minFilter,
                  wrapS: OU.wrapS,
                  wrapT: OU.wrapT
                },
                image: null !== (FU = jU.source) && void 0 !== FU ? FU : -1
              }
            })),
            oU = (null !== (AU = UU.images) && void 0 !== AU ? AU : []).map(((UU, jU) => ({
              index: jU,
              name: UU.name,
              mimeType: UU.mimeType,
              bufferView: fU(UU.bufferView)
            }))),
            EU = null !== (lU = (0, ZU.z)(UU)) && void 0 !== lU ? lU : 0;
          return {
            json: UU,
            rootNodes: null !== (JU = null === (WU = UU.scenes) || void 0 === WU || null === (aU = WU[EU]) || void 0 === aU ? void 0 : aU.nodes) && void 0 !== JU ? JU : [],
            nodes: LU,
            meshes: RU,
            materials: NU,
            textures: XU,
            images: oU
          }
        }(eU, nU)
      } catch (OU) {
        throw OU instanceof ZU.k ? OU : new ZU.k(`reading the GLB failed: ${OU instanceof Error?OU.message:String(OU)}`)
      }
    }
    async function GU(UU, jU) {
      var eU, nU;
      const FU = UU.draco;
      if (!FU) throw new ZU.k("not a Draco primitive");
      let OU;
      try {
        OU = await jU(FU.bufferView.bytes, FU.attributeIds, FU.expected)
      } catch (wU) {
        throw new ZU.k(`Draco decoding failed: ${wU instanceof Error?wU.message:String(wU)}`)
      }
      const {
        vertices: pU,
        indices: KU,
        components: TU
      } = FU.expected;
      if (OU.totalVertices !== pU || (null !== (eU = null === (nU = OU.indices) || void 0 === nU ? void 0 : nU.length) && void 0 !== eU ? eU : 0) !== KU || OU.attributes.some((UU => UU.size !== TU[UU.kind] || UU.data.length !== pU * UU.size))) throw new ZU.k("Draco decoding gave other counts than the accessors declare");
      for (const qU of OU.attributes) {
        const UU = FU.normalized[qU.kind];
        void 0 !== UU && (qU.normalized = UU)
      }
      return OU
    }
    const hU = new WeakMap;

    function VU(UU, jU) {
      var eU;
      const nU = null !== (eU = hU.get(UU)) && void 0 !== eU ? eU : jU(UU);
      return hU.set(UU, nU), nU
    }

    function yU(UU) {
      const jU = UU.bufferView,
        eU = 5125 === UU.componentType ? Uint32Array : Uint16Array,
        nU = jU.bytes.buffer,
        FU = jU.bytes.byteOffset + (UU.byteOffset || 0);
      return FU % eU.BYTES_PER_ELEMENT !== 0 ? new eU(nU.slice(FU, FU + UU.count * eU.BYTES_PER_ELEMENT), 0) : new eU(nU, FU, UU.count)
    }

    function iU(UU, jU) {
      if (UU.min && UU.max) return [new Float64Array(UU.min), new Float64Array(UU.max)];
      const eU = jU.find((UU => {
          let {
            kind: jU
          } = UU;
          return "position" === jU
        })),
        nU = eU ? (0, BU.h)(eU, UU.count) : new Float32Array(0);
      return (0, BU.w)(nU.length / 3, ((UU, jU) => nU[3 * UU + jU]))
    }

    function gU(UU) {
      const jU = UU.attributes.map((UU => {
          var jU, eU;
          let {
            kind: nU,
            accessor: FU
          } = UU;
          const {
            bufferView: OU,
            numComponents: pU
          } = FU;
          if (!OU) {
            return {
              kind: nU,
              data: VU(FU, (() => new Float32Array(pU * FU.count))),
              offset: 0,
              stride: 4 * pU,
              components: pU,
              glType: 5126,
              isNormalized: !1
            }
          }
          const KU = null !== (jU = OU.byteStride) && void 0 !== jU ? jU : pU * ZU.c[FU.componentType];
          return {
            kind: nU,
            data: OU.bytes,
            offset: null !== (eU = FU.byteOffset) && void 0 !== eU ? eU : 0,
            stride: KU,
            components: pU,
            glType: FU.componentType,
            isNormalized: FU.normalized
          }
        })),
        eU = UU.indices,
        nU = eU && VU(eU, yU),
        FU = UU.position;
      return new BU.d(jU, nU, FU.count, ...iU(FU, jU))
    }
    const QU = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function CU(UU, jU) {
      const eU = jU.attributes.map((UU => {
        let {
          kind: jU,
          data: eU,
          size: nU,
          byteOffset: FU,
          byteStride: OU,
          normalized: pU
        } = UU;
        return {
          kind: jU,
          data: eU,
          offset: FU,
          stride: OU,
          components: nU,
          glType: 5120 + QU.indexOf(eU.constructor),
          isNormalized: pU
        }
      }));
      return new BU.d(eU, jU.indices, jU.totalVertices, ...iU(UU.position, eU))
    }

    function mU(UU) {
      const jU = UU.lastIndexOf("/");
      return jU < 0 ? UU : UU.substring(jU + 1)
    }

    function kU(UU) {
      const jU = UU.lastIndexOf("/");
      return jU < 0 ? "" : UU.substring(0, jU + 1)
    }

    function sU(UU) {
      return UU.name || `node${UU.index}`
    }
    const bU = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      MU = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      xU = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function vU(UU) {
      var jU, eU, nU, FU;
      const OU = null !== (jU = UU.minFilter) && void 0 !== jU ? jU : 9987;
      return 9729 === (null !== (eU = UU.magFilter) && void 0 !== eU ? eU : 9729) ? null !== (nU = MU[OU]) && void 0 !== nU ? nU : 3 : null !== (FU = xU[OU]) && void 0 !== FU ? FU : 4
    }
    const PU = {
      33071: 0,
      33648: 2
    };

    function dU(UU) {
      var jU;
      return null !== (jU = PU[null !== UU && void 0 !== UU ? UU : 10497]) && void 0 !== jU ? jU : 1
    }

    function Uj(UU) {
      return 9728 === UU.minFilter || 9729 === UU.minFilter
    }

    function jj(UU) {
      var jU, eU, nU;
      const FU = Float64Array.from(null !== (jU = UU.scale) && void 0 !== jU ? jU : [1, 1, 1]);
      return UU.hasCamera && (FU[0] = -1), {
        translation: Float64Array.from(null !== (eU = UU.translation) && void 0 !== eU ? eU : [0, 0, 0]),
        rotation: Float64Array.from(null !== (nU = UU.rotation) && void 0 !== nU ? nU : [0, 0, 0, 1]),
        scale: FU
      }
    }

    function ej(UU, jU) {
      let {
        translation: eU,
        rotation: nU,
        scale: FU
      } = UU;
      const OU = new Float32Array(16);
      return (0, EU.e)(FU, 0, nU, 0, eU, 0, OU), jU && (0, EU.m)(OU, jU, 0, OU), OU
    }
    class nj {
      constructor(UU, jU, eU, nU) {
        this.model = UU, this.decode = jU, this.fileInfo = eU, this.uniqueRootUrl = nU, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const FU = new Set,
          OU = (jU, eU) => {
            const nU = UU.nodes[jU];
            if (this.parents.has(nU)) throw new ZU.k(`/nodes/${jU}: Invalid recursive node hierarchy`);
            this.parents.set(nU, eU);
            const pU = null === nU.mesh ? [] : UU.meshes[nU.mesh].primitives,
              KU = pU.map((UU => {
                const jU = pU.length > 1;
                return {
                  name: jU ? `${sU(nU)}_primitive${UU.index}` : sU(nU),
                  node: nU,
                  primitive: UU,
                  part: jU,
                  geometry: null
                }
              }));
            this.uses.set(nU, KU);
            const TU = null !== nU.mesh && FU.has(nU.mesh);
            FU.add(nU.mesh), this.own.set(nU, TU ? [] : KU);
            for (const UU of nU.children) OU(UU, nU)
          };
        for (const pU of UU.rootNodes) OU(pU, null);
        this.primitives = UU.nodes.flatMap((UU => {
          var jU;
          return null !== (jU = this.own.get(UU)) && void 0 !== jU ? jU : []
        }))
      }
      decodeGeometries() {
        const UU = new Map;
        return Promise.all(this.primitives.map((async jU => {
          const {
            primitive: eU
          } = jU, nU = eU.draco;
          let FU = nU ? UU.get(nU.bufferView.index) : Promise.resolve(gU(eU));
          FU || (FU = GU(eU, this.decode).then((UU => CU(eU, UU))), UU.set(nU.bufferView.index, FU)), jU.geometry = await FU
        })))
      }
      parentOf(UU) {
        var jU;
        return null !== (jU = this.parents.get(UU)) && void 0 !== jU ? jU : null
      }
      meshesUnder(UU) {
        const jU = this.model.nodes.filter((UU => this.uses.has(UU)));
        for (const nU of jU) {
          const jU = this.uses.get(nU),
            eU = jU.find((jU => jU.name === UU));
          if (eU) return 1 === jU.length ? this.subtree(nU) : this.own.get(nU).includes(eU) ? [eU] : []
        }
        const eU = jU.find((jU => 1 !== this.uses.get(jU).length && sU(jU) === UU));
        return eU ? this.subtree(eU) : null
      }
      subtree(UU) {
        return [...this.own.get(UU), ...UU.children.flatMap((UU => this.subtree(this.model.nodes[UU])))]
      }
      worldMatrix(UU, jU, eU) {
        let nU = ej(jj(jU ? bU : {}), null);
        const FU = [];
        for (let pU = UU.part ? UU.node : this.parentOf(UU.node); pU; pU = this.parentOf(pU)) FU.unshift(pU);
        for (const pU of FU) nU = ej(jj(pU), nU);
        const OU = jj(UU.part ? {} : UU.node);
        return void 0 !== eU && OU.scale.fill(eU), ej(OU, nU)
      }
      floats(UU) {
        const {
          vertexAttributes: jU,
          vertexCount: eU
        } = UU.geometry;
        return new Map(jU.map((UU => [UU.kind, (0, BU.h)(UU, eU)])))
      }
      imageUrl(UU) {
        return function(UU, jU, eU) {
          let {
            name: nU
          } = jU;
          return `data:${UU}${nU}#image${eU}`
        }(this.uniqueRootUrl, this.fileInfo, UU)
      }
      textureDesc(UU, jU) {
        var eU;
        let {
          texture: nU,
          transform: FU
        } = UU;
        const {
          sampler: OU,
          image: pU
        } = this.model.textures[nU], {
          bufferView: KU,
          mimeType: TU,
          name: wU
        } = this.model.images[pU], qU = FU && {
          ...FU.offset ? {
            uOffset: FU.offset[0],
            vOffset: FU.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...FU.rotation ? {
            wAng: -FU.rotation
          } : {},
          ...FU.scale ? {
            uScale: FU.scale[0],
            vScale: FU.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(pU),
          noMipmap: Uj(OU),
          invertY: !1,
          samplingMode: vU(OU),
          data: {
            bytes: KU.bytes,
            mimeType: TU,
            label: wU,
            context: `/textures/${nU}`
          },
          sets: {
            wrapU: dU(OU.wrapS),
            wrapV: dU(OU.wrapT),
            ...qU,
            coordinatesIndex: null !== (eU = null === FU || void 0 === FU ? void 0 : FU.texCoord) && void 0 !== eU ? eU : 0,
            hasAlpha: jU
          }
        }
      }
    }
    async function Fj(UU, jU, eU, nU, FU, OU) {
      let pU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const KU = function(UU, jU, eU) {
          return "string" !== typeof jU ? {
            url: "",
            rootUrl: UU,
            name: eU()
          } : jU ? jU.startsWith("data:") ? {
            url: jU,
            rootUrl: UU,
            name: ""
          } : UU ? {
            url: UU + jU,
            rootUrl: UU,
            name: jU
          } : {
            url: jU,
            rootUrl: kU(jU),
            name: mU(jU)
          } : {
            url: UU,
            rootUrl: kU(UU),
            name: mU(UU)
          }
        }(eU, UU, FU),
        TU = {};
      jU.addPendingData(TU);
      try {
        const eU = IU(await async function(UU, jU) {
            return "string" !== typeof jU ? jU : UU.url.startsWith("data:") ? (0, ZU.v)(UU.url) : await (0, ZU.x)(UU.url)
          }(KU, UU)),
          TU = new nj(eU, nU, KU, function(UU, jU) {
            let {
              rootUrl: eU,
              name: nU
            } = UU;
            return !eU.startsWith("file:") && nU ? eU : `${eU}${jU()}/`
          }(KU, FU));
        return await OU(TU), jU.importedMeshesFiles && (jU.loadingPluginName = "FY", pU && jU.importedMeshesFiles.push(KU.url)), TU
      } finally {
        jU.removePendingData(TU)
      }
    }
    var Oj = eU(45367),
      pj = eU(45287),
      Kj = eU(45644);

    function Tj(UU) {
      if (null === UU || void 0 === UU || !UU.min || !UU.max) return null;
      const [jU, eU, nU] = UU.min, [FU, OU, pU] = UU.max, {
        BoundingInfo: KU,
        mN: TU
      } = (0, Oj.b)();
      return new KU(new TU(jU, eU, nU), new TU(FU, OU, pU))
    }

    function wj(UU) {
      (0, pj.e)(UU) || (UU.geometry && UU.geometry.useBoundingInfoFromGeometry ? UU._updateBoundingInfo() : UU.refreshBoundingInfo(!0, !0))
    }
    class qj {
      constructor(UU, jU) {
        this.OF = UU, this.decode = jU, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(UU) {
        let jU = this.viewData.get(UU.index);
        return jU || (jU = this.bufferData.then((() => UU.bytes)), this.viewData.set(UU.index, jU)), jU
      }
      viewBuffer(UU) {
        let jU = this.viewBuffers.get(UU.index);
        return jU || (jU = this.viewBytes(UU).then((UU => new((0, Oj.b)().lu)(this.OF.ZH(), UU, !1))), this.viewBuffers.set(UU.index, jU)), jU
      }
      vertexBuffer(UU, jU) {
        const {
          kind: eU,
          data: nU
        } = jU, FU = `${UU.index}:${eU}`;
        let OU = this.vertexBuffers.get(FU);
        if (!OU) {
          const pU = UU.bufferView;
          OU = pU ? this.viewBuffer(pU).then((UU => this.layoutVertexBuffer(UU, jU))) : Promise.resolve(nU).then((UU => new((0, Oj.b)().VertexBuffer)(this.OF.ZH(), UU, eU, !1))), this.vertexBuffers.set(FU, OU)
        }
        return OU
      }
      layoutVertexBuffer(UU, jU) {
        let {
          kind: eU,
          offset: nU,
          stride: FU,
          components: OU,
          glType: pU,
          isNormalized: KU
        } = jU;
        const TU = this.OF.ZH();
        return new((0, Oj.b)().VertexBuffer)(TU, UU, eU, !1, void 0, FU, void 0, nU, OU, pU, KU, !0, void 0, !0)
      }
      load(UU, jU, eU) {
        const nU = (0, pj.e)(eU),
          FU = UU => {
            nU || (eU._delayInfo = eU._delayInfo || [], -1 === eU._delayInfo.indexOf(UU) && eU._delayInfo.push(UU))
          },
          OU = jU.draco;
        if (OU) {
          for (const UU in OU.attributeIds) FU(UU);
          let pU = this.dracoGeometry.get(OU.bufferView.index);
          return pU || (pU = this.viewBytes(OU.bufferView).then((async () => {
            let FU;
            try {
              FU = await GU(jU, this.decode)
            } catch (TU) {
              throw new ZU.k(`${UU}: ${TU instanceof Error?TU.message:String(TU)}`)
            }
            const OU = CU(jU, FU);
            if (nU) return OU;
            const pU = Tj(jU.position),
              KU = new((0, Oj.b)().MirroredGeometry)(eU.name, this.OF);
            pU && (KU._boundingInfo = pU, KU.useBoundingInfoFromGeometry = !0), OU.indexData && KU.setIndices(OU.indexData);
            for (const UU of OU.vertexAttributes) KU.setVerticesBuffer(this.layoutVertexBuffer(UU.data, UU), OU.vertexCount);
            return KU.link(OU), KU
          })), this.dracoGeometry.set(OU.bufferView.index, pU)), pU
        }
        const pU = [],
          KU = gU(jU);
        if (nU) return eU.isUnIndexed = !KU.indexData, eU.hasVertexAlpha = (0, Kj.g)(jU), Promise.resolve(KU);
        const TU = new((0, Oj.b)().MirroredGeometry)(eU.name, this.OF),
          {
            indexData: wU
          } = KU;
        wU ? pU.push(this.viewBytes(jU.indices.bufferView).then((() => {
          TU.setIndices(wU)
        }))) : eU.isUnIndexed = !0;
        for (const [qU, {
            kind: uU,
            accessor: AU
          }] of jU.attributes.entries()) FU(uU), pU.push(this.vertexBuffer(AU, KU.vertexAttributes[qU]).then((UU => {
          if ("position" === UU.getKind()) {
            const UU = Tj(AU);
            UU && (TU._boundingInfo = UU, TU.useBoundingInfoFromGeometry = !0)
          }
          TU.setVerticesBuffer(UU, KU.vertexCount)
        })));
        return (0, Kj.g)(jU) && (eU.hasVertexAlpha = !0), Promise.all(pU).then((() => (TU.link(KU), TU)))
      }
    }
    var uj, Aj = eU(45235),
      lj = eU(43966),
      Jj = eU(45571),
      Wj = eU(45151),
      aj = eU(45224),
      zj = eU(3454),
      fj = eU(45203);

    function tj(UU, jU) {
      UU.metadata = UU.metadata || {};
      const eU = UU._internalMetadata = UU._internalMetadata || {},
        nU = eU.FY = eU.FY || {};
      (nU.pointers = nU.pointers || []).push(jU)
    }

    function Hj(UU, jU) {
      if (jU && Object.keys(jU).length > 0) {
        const eU = UU.metadata = UU.metadata || {};
        (eU.FY = eU.FY || {}).extras = jU
      }
    }

    function Dj(UU, jU) {
      jU.position = UU.translation ? lj.h.FromArray(UU.translation) : lj.h.Zero(), jU.rotationQuaternion = UU.rotation ? lj.e.FromArray(UU.rotation) : lj.e.Identity(), jU.Iu = UU.scale ? lj.h.FromArray(UU.scale) : lj.h.One()
    }
    class Rj {
      constructor(UU, jU) {
        if (this.OF = UU, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, jU) {
          const jU = UU.ZH(),
            eU = UU.l_.add((() => {
              this.dispose()
            })),
            nU = jU.BeU.add((() => {
              for (const UU of [...this.geometries, ...this.meshes, ...this.textures]) UU._rebuild()
            }));
          this.release = () => {
            UU.l_.remove(eU), jU.BeU.remove(nU)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const UU of this.meshes) this.OF.YeU(UU);
          for (const UU of this.materials) this.OF.addMaterial(UU);
          for (const UU of this.geometries) this.OF.addGeometry(UU);
          for (const UU of this.transformNodes) this.OF.addTransformNode(UU);
          for (const UU of this.textures) this.OF.addTexture(UU)
        }
      }
      dispose() {
        var UU;
        for (const jU of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const UU of jU.slice()) UU.dispose();
          jU.length = 0
        }
        null === (UU = this.release) || void 0 === UU || UU.call(this), this.release = null
      }
    }
    class Lj {
      constructor(UU, jU, eU, nU, FU, OU, pU) {
        this.asset = UU, this.OF = jU, this.tree = eU, this.geometryData = FU, this.materials = OU, this.lite = pU, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = nU ? eU : null
      }
      create(UU) {
        if (this.lite) return UU();
        const jU = this.OF;
        jU._blockEntityCollection = !!this.container;
        try {
          const jU = UU();
          return this.container && (jU._parentContainer = this.container), jU
        } finally {
          jU._blockEntityCollection = !1
        }
      }
      node(UU, jU) {
        return this.create((() => this.lite ? jU ? (0, Jj.e)(this.lite, UU) : (0, Jj.k)(this.lite, UU) : jU ? new((0, Oj.b)().Mesh)(UU, this.OF) : new((0, Oj.b)().TransformNode)(UU, this.OF)))
      }
      async load() {
        var UU;
        this.asset.model.json.nodes && this.createRoot();
        const jU = this.lite ? null : this.OF,
          eU = null !== (UU = null === jU || void 0 === jU ? void 0 : jU.blockMaterialDirtyMechanism) && void 0 !== UU && UU;
        let nU;
        jU && (jU.blockMaterialDirtyMechanism = !0);
        try {
          nU = this.loadScene()
        } finally {
          null === jU || void 0 === jU || jU._forceBlockMaterialDirtyMechanism(eU)
        }
        await nU;
        const {
          root: FU,
          tree: OU
        } = this;
        FU && (FU.iL(!0), OU.meshes.push(FU), OU.rootNodes.push(FU));
        for (const KU of this.asset.model.nodes) {
          const UU = this.nodeObjects.get(KU.index);
          UU && ["TransformNode", "LiteNode"].includes(UU.getClassName()) && OU.transformNodes.push(UU);
          for (const jU of null !== (pU = this.nodePrimitives.get(KU.index)) && void 0 !== pU ? pU : []) {
            var pU;
            OU.meshes.push(jU);
            const UU = jU.geometry;
            UU && !OU.geometries.includes(UU) && OU.geometries.push(UU)
          }
        }
      }
      createRoot() {
        const UU = this.node("__root__", !0);
        this.root = UU, UU.iL(!1), this.OF.useRightHandedSystem || Dj(bU, UU)
      }
      loadScene() {
        const UU = [];
        for (const jU of this.asset.model.rootNodes) UU.push(this.loadNode(this.asset.model.nodes[jU], (UU => {
          UU.parent = this.root
        })));
        return UU.push(Promise.resolve()), Promise.all(UU).then((() => {}))
      }
      loadNode(UU, jU) {
        const eU = `/nodes/${UU.index}`,
          nU = [],
          FU = FU => {
            if (tj(FU, eU), Dj(UU, FU), UU.hasCamera && !this.OF.useRightHandedSystem) {
              const {
                Iu: UU
              } = FU;
              UU.set(-1, UU.y, UU.z)
            }
            for (const jU of UU.children) nU.push(this.loadNode(this.asset.model.nodes[jU], (UU => {
              UU.parent = FU
            })));
            (eU => {
              Hj(eU, UU.extras), jU(eU)
            })(FU)
          };
        if (null === UU.mesh) {
          const jU = this.node(sU(UU), !1);
          this.nodeObjects.set(UU.index, jU), FU(jU)
        } else {
          const jU = this.asset.model.meshes[UU.mesh];
          nU.push(this.loadMesh(`/meshes/${jU.index}`, UU, jU, FU))
        }
        return Promise.all(nU).then((() => {
          for (const eU of null !== (jU = this.nodePrimitives.get(UU.index)) && void 0 !== jU ? jU : []) {
            var jU;
            wj(eU)
          }
          return this.nodeObjects.get(UU.index)
        }))
      }
      loadMesh(UU, jU, eU, nU) {
        const FU = [],
          OU = sU(jU);
        if (1 === eU.primitives.length) {
          const nU = eU.primitives[0];
          FU.push(this.loadPrimitive(`${UU}/primitives/${nU.index}`, OU, nU, (UU => {
            this.nodeObjects.set(jU.index, UU), this.nodePrimitives.set(jU.index, [UU])
          })))
        } else {
          const nU = this.node(OU, !1);
          this.nodeObjects.set(jU.index, nU);
          const pU = [];
          this.nodePrimitives.set(jU.index, pU);
          for (const jU of eU.primitives) FU.push(this.loadPrimitive(`${UU}/primitives/${jU.index}`, `${OU}_primitive${jU.index}`, jU, (UU => {
            UU.parent = nU, pU.push(UU)
          })))
        }
        const pU = this.nodeObjects.get(jU.index);
        return nU(pU), Promise.all(FU).then((() => pU))
      }
      loadPrimitive(UU, jU, eU, nU) {
        const FU = [],
          OU = this.node(jU, !0);
        if (OU.sideOrientation = this.OF.useRightHandedSystem ? Wj.d.CounterClockWiseSideOrientation : Wj.d.ClockWiseSideOrientation, FU.push(this.geometryData.load(UU, eU, OU).then((UU => {
            if ((0, pj.e)(OU)) {
              var jU, eU;
              const nU = UU;
              OU.replaceModel(nU, Int32Array.of(0, null !== (jU = null === (eU = nU.indexData) || void 0 === eU ? void 0 : eU.length) && void 0 !== jU ? jU : nU.vertexCount, 0, nU.vertexCount))
            } else this.create((() => (UU.applyToMesh(OU), UU)))
          }))), this.materials) {
          const UU = 0 === eU.mode ? Wj.d.PointListDrawMode : Wj.d.TriangleFillMode,
            jU = null === eU.material ? null : this.asset.model.materials[eU.material];
          FU.push(this.loadMaterial(jU, UU, (UU => {
            OU.material = UU
          })))
        }
        return tj(OU, UU), nU(OU), Promise.all(FU).then((() => OU))
      }
      loadMaterial(UU, jU, eU) {
        var nU;
        const FU = `${null!==(nU=null===UU||void 0===UU?void 0:UU.index)&&void 0!==nU?nU:"default"}:${jU}`;
        let OU = this.materialData.get(FU);
        return OU || (OU = this.createMaterial(UU, jU), this.materialData.set(FU, OU)), eU(OU.material), OU.promise
      }
      createMaterial(UU, jU) {
        const eU = UU ? UU.name || `material${UU.index}` : "__GLTFLoader._default",
          {
            style: nU,
            unlit: FU
          } = this.materials;
        let OU;
        const pU = this.create((() => {
          const pU = (0, fj.f)({
            name: eU,
            OF: this.OF,
            sets: {
              ...(0, Kj.c)(this.asset, UU, nU, FU),
              fillMode: jU
            },
            unrendered: !0
          });
          return OU = pU.model, pU.mirror
        }));
        let KU = Promise.resolve();
        if (UU) {
          const jU = `/materials/${UU.index}`,
            nU = OU.diffuseTexture;
          if (nU && !nU.mirror) KU = new Promise((UU => setTimeout(UU)));
          else if (nU) {
            const FU = nU.mirror;
            FU._parentContainer = this.container, FU.name = `${eU} (Base Color)`, tj(FU, `${jU}${UU.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(FU), KU = (0, aj.p)(nU)
          }
          Hj(pU, UU.extras), tj(pU, jU)
        }
        return this.tree.materials.push(pU), {
          material: pU,
          promise: KU
        }
      }
    }

    function Sj() {
      Aj.f.dracoDecodes = RU.decodes, Aj.f.dracoWorkersStarted = RU.workersStarted, Aj.f.dracoMostWorkers = RU.mostWorkers
    }
    async function cj(UU, jU, eU, FU, OU) {
      try {
        return await async function(UU, jU, eU, FU, OU, pU) {
          var KU;
          let TU;
          const wU = null === (KU = (0, zj.h)()) || void 0 === KU ? void 0 : KU.hu,
            qU = null !== wU && void 0 !== wU && wU.sE && jU === wU.j_() ? wU : null,
            uU = OU && !qU;
          return await Fj(UU, jU, eU, FU, nU.d, (UU => (TU = new Rj(jU, uU), new Lj(UU, jU, TU, uU, new qj(jU, FU), pU, qU).load())), !OU), TU
        }(UU, jU, eU, oU, FU, OU)
      } finally {
        Sj()
      }
    }
    async function Nj(UU, jU, eU, FU) {
      try {
        return await Fj(UU, jU, eU, oU, nU.d, (UU => FU(UU, new qj(jU, oU))))
      } finally {
        Sj()
      }
    }
    uj = KU, zU || (zU = {
      scriptUrl: new URL(uj.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(uj.wasmBinaryUrl, location.href).href
    })
  },
  41584: UU => {
    UU.exports = function(UU, jU, eU, nU) {
      var FU = self || window;
      try {
        try {
          var OU;
          try {
            OU = new FU.Blob([UU])
          } catch (wU) {
            (OU = new(FU.BlobBuilder || FU.WebKitBlobBuilder || FU.MozBlobBuilder || FU.MSBlobBuilder)).append(UU), OU = OU.getBlob()
          }
          var pU = FU.URL || FU.webkitURL,
            KU = pU.createObjectURL(OU),
            TU = new FU[jU](KU, eU);
          return pU.revokeObjectURL(KU), TU
        } catch (wU) {
          return new FU[jU]("data:application/javascript,".concat(encodeURIComponent(UU)), eU)
        }
      } catch (wU) {
        if (!nU) throw Error("Inline worker is not supported");
        return new FU[jU](nU, eU)
      }
    }
  },
  66269: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  66274: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);