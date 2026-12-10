export const id = 272;
export const ids = [272];
export const modules = {
  57768: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      loadGlbAsset: () => Gn,
      loadGlbTree: () => bn
    });
    var tN = eN(42121),
      ON = eN(817),
      VN = eN(1456);

    function uN(NN) {
      return (0, ON.isThroughDiscordProxy)() ? `https://${VN.d.discordDomain}/${NN.href}` : NN.href
    }
    const KN = {
      scriptUrl: uN(new eN.U(eN(57771))),
      wasmBinaryUrl: uN(new eN.U(eN(57780)))
    };
    var HN = eN(3145),
      FN = eN(39628),
      fN = eN.n(FN);

    function rN() {
      return fN()('(()=>{class NN extends Error{}function nN(nN,eN){const tN=nN._malloc(eN);if(0===tN)throw new NN(`Draco: the decoder\'s heap refused ${eN} bytes`);return tN}function eN(eN,tN,ON,VN){let uN=null,KN=null,HN=null;try{uN=new eN.Decoder,KN=new eN.DecoderBuffer,KN.Init(tN,tN.byteLength);let FN=0;const fN=uN.GetEncodedGeometryType(KN);if(fN===eN.TRIANGULAR_MESH){const nN=new eN.Mesh;HN=nN;const tN=uN.DecodeBufferToMesh(KN,nN);if(!tN.ok()||0===nN.ptr)throw new NN(tN.error_msg());FN=3*nN.num_faces()}else{if(fN!==eN.POINT_CLOUD)throw new NN(`Draco: Cannot decode invalid geometry type ${fN}`);{const nN=new eN.PointCloud;HN=nN;const tN=uN.DecodeBufferToPointCloud(KN,nN);if(!tN.ok()||!nN.ptr)throw new NN(tN.error_msg())}}const rN=HN.num_points();if(rN!==VN.vertices||FN!==VN.indices)throw new NN(`Draco: decoded ${rN} vertices and ${FN} indices, the accessors declare ${VN.vertices} and ${VN.indices}`);const dN=function(NN){return{[NN.DT_FLOAT32]:Float32Array,[NN.DT_INT8]:Int8Array,[NN.DT_INT16]:Int16Array,[NN.DT_INT32]:Int32Array,[NN.DT_UINT8]:Uint8Array,[NN.DT_UINT16]:Uint16Array,[NN.DT_UINT32]:Uint32Array}}(eN),LN=[];for(const nN of Object.keys(ON)){const eN=ON[nN],tN=VN.components[nN],KN=uN.GetAttributeByUniqueId(HN,eN);if(!KN||0===KN.ptr)throw new NN(`Draco: no attribute with id ${eN} (${nN})`);const FN=KN.data_type();if(!dN[FN])throw new NN(`Draco: Cannot decode invalid data type ${FN}`);if(KN.num_components()!==tN)throw new NN(`Draco: ${nN} decodes to ${KN.num_components()} components, its accessor declares ${tN}`);LN.push([nN,KN,dN[FN]])}let BN=null;if(fN===eN.TRIANGULAR_MESH){const NN=4*FN,tN=nN(eN,NN);try{uN.GetTrianglesUInt32Array(HN,NN,tN),BN=new Uint32Array(FN),BN.set(new Uint32Array(eN.HEAPF32.buffer,tN,FN))}finally{eN._free(tN)}}const jN=[];for(const[NN,tN,ON]of LN){const VN=tN.num_components(),KN=rN*VN,FN=KN*ON.BYTES_PER_ELEMENT,fN=nN(eN,FN);try{uN.GetAttributeDataArrayForAllPoints(HN,tN,tN.data_type(),FN,fN),jN.push({kind:NN,data:new ON(eN.HEAPF32.buffer,fN,KN).slice(),size:VN,byteOffset:tN.byte_offset(),byteStride:tN.byte_stride(),normalized:tN.normalized()})}finally{eN._free(fN)}}return{indices:BN,attributes:jN,totalVertices:rN}}finally{HN&&eN.destroy(HN),KN&&eN.destroy(KN),uN&&eN.destroy(uN)}}const tN=self;let ON=null;self.onmessage=NN=>{let{data:nN}=NN;if("init"===nN.id){try{importScripts(nN.url),ON=DracoDecoderModule({wasmBinary:nN.wasmBinary}),tN.postMessage({id:"initDone"})}catch(FN){tN.postMessage({id:"initError",message:FN instanceof Error?FN.message:String(FN)})}return}const{seq:VN,data:uN,attributeIds:KN,expected:HN}=nN;ON?ON.then((NN=>{try{const nN=eN(NN,uN,KN,HN),ON=nN.attributes.map((NN=>NN.data.buffer));nN.indices&&ON.push(nN.indices.buffer),tN.postMessage({id:"decoded",seq:VN,...nN},ON)}catch(FN){tN.postMessage({id:"decodeError",seq:VN,message:FN instanceof Error?FN.message:String(FN)})}}),(NN=>{tN.postMessage({id:"decodeError",seq:VN,message:NN instanceof Error?NN.message:String(NN)})})):tN.postMessage({id:"decodeError",seq:VN,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, eN.p + "dracoDecode.worker.b67777b2.worker.js")
    }
    var dN = eN(125),
      LN = eN(6327),
      BN = eN(997);
    const jN = 2;
    const TN = 1e3;
    let hN = null,
      RN = null;
    const XN = [],
      YN = [];
    let gN = 0;
    const JN = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let iN = null;

    function wN() {
      if (!hN) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: NN,
        wasmBinaryUrl: nN
      } = hN;
      return RN ??= (0, HN.L)(nN), RN.catch((() => {
        RN = null
      })), JN.workersStarted++, Promise.all([RN, (0, BN.o)()]).then((nN => {
        let [eN] = nN;
        return new Promise(((nN, tN) => {
          const ON = new rN;
          ON.onerror = NN => {
            ON.onmessage = null, ON.onerror = null, ON.terminate(), tN(new Error("Draco: the decode worker failed to start" + (NN.message ? `: ${NN.message}` : " (its script did not load)")))
          }, ON.onmessage = NN => {
            let {
              data: eN
            } = NN;
            ON.onmessage = null, ON.onerror = null, "initDone" === eN.id ? nN(ON) : (ON.terminate(), tN(new Error(`Draco: ${"initError"===eN.id?eN.message:"the worker did not start"}`)))
          };
          const VN = eN.slice().buffer,
            uN = {
              id: "init",
              url: NN,
              wasmBinary: VN
            };
          ON.postMessage(uN, [VN])
        }))
      }))
    }

    function ZN(NN) {
      const nN = XN.indexOf(NN); - 1 !== nN && XN.splice(nN, 1);
      const eN = YN.shift();
      eN && GN(eN)
    }

    function bN(NN, nN) {
      NN.busy = !0, NN.releaseTimer && (clearTimeout(NN.releaseTimer), NN.releaseTimer = null);
      NN.worker.then((eN => {
        const tN = gN++;
        eN.onmessage = ON => {
          let {
            data: VN
          } = ON;
          if (("decoded" === VN.id || "decodeError" === VN.id) && VN.seq === tN) {
            if (eN.onmessage = null, eN.onerror = null, "decoded" === VN.id) return JN.decodes++, nN.resolve({
              indices: VN.indices,
              attributes: VN.attributes,
              totalVertices: VN.totalVertices
            }), void(() => {
              const nN = YN.shift();
              nN ? bN(NN, nN) : (NN.busy = !1, NN.releaseTimer = setTimeout((() => {
                const nN = XN.indexOf(NN); - 1 !== nN && XN.splice(nN, 1), NN.worker.then((NN => {
                  NN.terminate()
                }))
              }), TN))
            })();
            eN.terminate(), nN.reject(new Error(VN.message)), ZN(NN)
          }
        }, eN.onerror = tN => {
          eN.onmessage = null, eN.onerror = null, eN.terminate(), nN.reject(new Error(`Draco: the decode worker failed: ${tN.message}`)), ZN(NN)
        };
        const ON = {
          id: "decode",
          seq: tN,
          data: nN.data,
          attributeIds: nN.attributeIds,
          expected: nN.expected
        };
        eN.postMessage(ON, [nN.data.buffer])
      }), (eN => {
        nN.reject(eN instanceof Error ? eN : new Error(String(eN))), ZN(NN)
      }))
    }

    function GN(NN) {
      const nN = XN.find((NN => !NN.busy));
      if (nN) bN(nN, NN);
      else {
        if (iN ??= (0, LN.f)() ? 1 : function(NN, nN) {
            const eN = NN ? Math.max(1, Math.min(Math.floor(.5 * NN), 4)) : 1;
            return nN ? Math.min(eN, jN) : eN
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, dN.isMobile)()), XN.length < iN) {
          const nN = {
            worker: wN(),
            busy: !0,
            releaseTimer: null
          };
          return XN.push(nN), JN.mostWorkers = Math.max(JN.mostWorkers, XN.length), void bN(nN, NN)
        }
        YN.push(NN)
      }
    }

    function sN(NN, nN, eN) {
      return new Promise(((tN, ON) => {
        GN({
          data: new Int8Array(NN.buffer, NN.byteOffset, NN.byteLength).slice(),
          attributeIds: nN,
          expected: eN,
          resolve: tN,
          reject: ON
        })
      }))
    }
    var cN = eN(41569),
      oN = eN(41577),
      yN = eN(37635),
      CN = eN(37632);
    const MN = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function DN(NN) {
      const nN = (0, CN.h)(NN.byteLength);
      if (nN) throw new yN.s(nN);
      const {
        json: eN,
        bin: tN
      } = (0, yN.E)(NN), ON = (0, CN.d)(eN, tN);
      if (ON) throw new yN.s(ON);
      try {
        return function(NN, nN) {
          var eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN;
          const hN = new Map,
            RN = eN => {
              let tN = hN.get(eN);
              if (!tN) {
                var ON;
                const VN = NN.bufferViews[eN],
                  uN = null !== (ON = VN.byteOffset) && void 0 !== ON ? ON : 0;
                tN = {
                  index: eN,
                  bytes: nN.subarray(uN, uN + VN.byteLength),
                  byteStride: VN.byteStride
                }, hN.set(eN, tN)
              }
              return tN
            },
            XN = new Map,
            YN = nN => {
              let eN = XN.get(nN);
              if (!eN) {
                var tN;
                const ON = NN.accessors[nN];
                eN = {
                  index: nN,
                  count: ON.count,
                  type: ON.type,
                  numComponents: yN.v[ON.type],
                  componentType: ON.componentType,
                  normalized: null !== (tN = ON.normalized) && void 0 !== tN && tN,
                  byteOffset: ON.byteOffset,
                  bufferView: void 0 === ON.bufferView ? null : RN(ON.bufferView),
                  min: ON.min,
                  max: ON.max
                }, XN.set(nN, eN)
              }
              return eN
            },
            gN = null !== (eN = null === (tN = NN.extensionsUsed) || void 0 === tN ? void 0 : tN.includes("KHR_draco_mesh_compression")) && void 0 !== eN && eN,
            JN = (null !== (ON = NN.meshes) && void 0 !== ON ? ON : []).map(((nN, eN) => {
              const tN = nN.primitives.map(((nN, eN) => {
                var tN, ON, VN;
                const uN = gN ? null === (tN = nN.extensions) || void 0 === tN ? void 0 : tN.KHR_draco_mesh_compression : void 0;
                let KN = null;
                const HN = [];
                if (uN) {
                  const eN = {
                    vertices: NN.accessors[nN.attributes.POSITION].count,
                    indices: void 0 === nN.indices ? 0 : NN.accessors[nN.indices].count,
                    components: {}
                  };
                  KN = {
                    bufferView: RN(uN.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: eN
                  };
                  for (const [tN, ON] of yN.j) {
                    const VN = uN.attributes[tN];
                    if (void 0 === VN) continue;
                    KN.attributeIds[ON] = VN;
                    const HN = nN.attributes[tN];
                    var FN;
                    if (void 0 !== HN) KN.normalized[ON] = null !== (FN = NN.accessors[HN].normalized) && void 0 !== FN && FN, eN.components[ON] = yN.v[NN.accessors[HN].type]
                  }
                } else
                  for (const [NN, fN] of yN.j) {
                    const eN = nN.attributes[NN];
                    void 0 !== eN && HN.push({
                      semantic: NN,
                      kind: fN,
                      accessor: YN(eN)
                    })
                  }
                return {
                  index: eN,
                  mode: null !== (ON = nN.mode) && void 0 !== ON ? ON : 4,
                  attributes: HN,
                  indices: uN || void 0 === nN.indices ? null : YN(nN.indices),
                  position: void 0 === nN.attributes.POSITION ? null : YN(nN.attributes.POSITION),
                  material: null !== (VN = nN.material) && void 0 !== VN ? VN : null,
                  draco: KN
                }
              }));
              return {
                index: eN,
                name: nN.name,
                primitives: tN,
                extras: nN.extras
              }
            })),
            iN = (null !== (VN = NN.nodes) && void 0 !== VN ? VN : []).map(((NN, nN) => {
              var eN, tN;
              return {
                index: nN,
                name: NN.name,
                children: null !== (eN = NN.children) && void 0 !== eN ? eN : [],
                mesh: null !== (tN = NN.mesh) && void 0 !== tN ? tN : null,
                translation: NN.translation,
                rotation: NN.rotation,
                scale: NN.scale,
                hasCamera: void 0 !== NN.camera,
                extras: NN.extras
              }
            })),
            wN = null !== (uN = null === (KN = NN.extensionsUsed) || void 0 === KN ? void 0 : KN.includes("KHR_materials_unlit")) && void 0 !== uN && uN,
            ZN = null !== (HN = null === (FN = NN.extensionsUsed) || void 0 === FN ? void 0 : FN.includes("KHR_texture_transform")) && void 0 !== HN && HN,
            bN = (null !== (fN = NN.materials) && void 0 !== fN ? fN : []).map(((NN, nN) => {
              var eN, tN, ON, VN;
              const uN = NN.pbrMetallicRoughness,
                KN = null === uN || void 0 === uN ? void 0 : uN.baseColorTexture;
              return {
                index: nN,
                name: NN.name,
                extras: NN.extras,
                unlit: wN && void 0 !== (null === (eN = NN.extensions) || void 0 === eN ? void 0 : eN.KHR_materials_unlit),
                pbr: uN ? {
                  baseColorFactor: uN.baseColorFactor,
                  metallicFactor: uN.metallicFactor,
                  roughnessFactor: uN.roughnessFactor
                } : null,
                baseColorTexture: KN ? {
                  texture: KN.index,
                  transform: ZN && (null === (tN = KN.extensions) || void 0 === tN ? void 0 : tN.KHR_texture_transform) || null
                } : null,
                emissiveFactor: NN.emissiveFactor,
                alphaMode: null !== (ON = NN.alphaMode) && void 0 !== ON ? ON : "OPAQUE",
                alphaCutoff: NN.alphaCutoff,
                doubleSided: null !== (VN = NN.doubleSided) && void 0 !== VN && VN
              }
            })),
            GN = (null !== (rN = NN.textures) && void 0 !== rN ? rN : []).map(((nN, eN) => {
              var tN, ON;
              const VN = void 0 === nN.sampler ? MN : {
                index: nN.sampler,
                ...null === (tN = NN.samplers) || void 0 === tN ? void 0 : tN[nN.sampler]
              };
              return {
                index: eN,
                sampler: {
                  index: VN.index,
                  magFilter: VN.magFilter,
                  minFilter: VN.minFilter,
                  wrapS: VN.wrapS,
                  wrapT: VN.wrapT
                },
                image: null !== (ON = nN.source) && void 0 !== ON ? ON : -1
              }
            })),
            sN = (null !== (dN = NN.images) && void 0 !== dN ? dN : []).map(((NN, nN) => ({
              index: nN,
              name: NN.name,
              mimeType: NN.mimeType,
              bufferView: RN(NN.bufferView)
            }))),
            cN = null !== (LN = (0, yN.C)(NN)) && void 0 !== LN ? LN : 0;
          return {
            json: NN,
            rootNodes: null !== (BN = null === (jN = NN.scenes) || void 0 === jN || null === (TN = jN[cN]) || void 0 === TN ? void 0 : TN.nodes) && void 0 !== BN ? BN : [],
            nodes: iN,
            meshes: JN,
            materials: bN,
            textures: GN,
            images: sN
          }
        }(eN, tN)
      } catch (VN) {
        throw VN instanceof yN.l ? VN : new yN.l(`reading the GLB failed: ${VN instanceof Error?VN.message:String(VN)}`)
      }
    }
    async function pN(NN, nN) {
      var eN, tN;
      const ON = NN.draco;
      if (!ON) throw new yN.l("not a Draco primitive");
      let VN;
      try {
        VN = await nN(ON.bufferView.bytes, ON.attributeIds, ON.expected)
      } catch (FN) {
        throw new yN.l(`Draco decoding failed: ${FN instanceof Error?FN.message:String(FN)}`)
      }
      const {
        vertices: uN,
        indices: KN,
        components: HN
      } = ON.expected;
      if (VN.totalVertices !== uN || (null !== (eN = null === (tN = VN.indices) || void 0 === tN ? void 0 : tN.length) && void 0 !== eN ? eN : 0) !== KN || VN.attributes.some((NN => NN.size !== HN[NN.kind] || NN.data.length !== uN * NN.size))) throw new yN.l("Draco decoding gave other counts than the accessors declare");
      for (const fN of VN.attributes) {
        const NN = ON.normalized[fN.kind];
        void 0 !== NN && (fN.normalized = NN)
      }
      return VN
    }
    const vN = new WeakMap;

    function IN(NN, nN) {
      var eN;
      const tN = null !== (eN = vN.get(NN)) && void 0 !== eN ? eN : nN(NN);
      return vN.set(NN, tN), tN
    }

    function SN(NN) {
      const nN = NN.bufferView,
        eN = 5125 === NN.componentType ? Uint32Array : Uint16Array,
        tN = nN.bytes.buffer,
        ON = nN.bytes.byteOffset + (NN.byteOffset || 0);
      return ON % eN.BYTES_PER_ELEMENT !== 0 ? new eN(tN.slice(ON, ON + NN.count * eN.BYTES_PER_ELEMENT), 0) : new eN(tN, ON, NN.count)
    }

    function kN(NN, nN) {
      if (NN.min && NN.max) return [new Float64Array(NN.min), new Float64Array(NN.max)];
      const eN = nN.find((NN => {
          let {
            kind: nN
          } = NN;
          return "position" === nN
        })),
        tN = eN ? (0, oN.i)(eN, NN.count) : new Float32Array(0);
      return (0, oN.t)(tN.length / 3, ((NN, nN) => tN[3 * NN + nN]))
    }

    function UN(NN) {
      const nN = NN.attributes.map((NN => {
          var nN, eN;
          let {
            kind: tN,
            accessor: ON
          } = NN;
          const {
            bufferView: VN,
            numComponents: uN
          } = ON;
          if (!VN) {
            return {
              kind: tN,
              data: IN(ON, (() => new Float32Array(uN * ON.count))),
              offset: 0,
              stride: 4 * uN,
              components: uN,
              glType: 5126,
              isNormalized: !1
            }
          }
          const KN = null !== (nN = VN.byteStride) && void 0 !== nN ? nN : uN * yN.e[ON.componentType];
          return {
            kind: tN,
            data: VN.bytes,
            offset: null !== (eN = ON.byteOffset) && void 0 !== eN ? eN : 0,
            stride: KN,
            components: uN,
            glType: ON.componentType,
            isNormalized: ON.normalized
          }
        })),
        eN = NN.indices,
        tN = eN && IN(eN, SN),
        ON = NN.position;
      return new oN.e(nN, tN, ON.count, ...kN(ON, nN))
    }
    const QN = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function lN(NN, nN) {
      const eN = nN.attributes.map((NN => {
        let {
          kind: nN,
          data: eN,
          size: tN,
          byteOffset: ON,
          byteStride: VN,
          normalized: uN
        } = NN;
        return {
          kind: nN,
          data: eN,
          offset: ON,
          stride: VN,
          components: tN,
          glType: 5120 + QN.indexOf(eN.constructor),
          isNormalized: uN
        }
      }));
      return new oN.e(eN, nN.indices, nN.totalVertices, ...kN(NN.position, eN))
    }

    function xN(NN) {
      const nN = NN.lastIndexOf("/");
      return nN < 0 ? NN : NN.substring(nN + 1)
    }

    function aN(NN) {
      const nN = NN.lastIndexOf("/");
      return nN < 0 ? "" : NN.substring(0, nN + 1)
    }

    function PN(NN) {
      return NN.name || `node${NN.index}`
    }
    const EN = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      mN = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      WN = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function zN(NN) {
      var nN, eN, tN, ON;
      const VN = null !== (nN = NN.minFilter) && void 0 !== nN ? nN : 9987;
      return 9729 === (null !== (eN = NN.magFilter) && void 0 !== eN ? eN : 9729) ? null !== (tN = mN[VN]) && void 0 !== tN ? tN : 3 : null !== (ON = WN[VN]) && void 0 !== ON ? ON : 4
    }
    const qN = {
      33071: 0,
      33648: 2
    };

    function AN(NN) {
      var nN;
      return null !== (nN = qN[null !== NN && void 0 !== NN ? NN : 10497]) && void 0 !== nN ? nN : 1
    }

    function Nn(NN) {
      return 9728 === NN.minFilter || 9729 === NN.minFilter
    }

    function nn(NN) {
      var nN, eN, tN;
      const ON = Float64Array.from(null !== (nN = NN.scale) && void 0 !== nN ? nN : [1, 1, 1]);
      return NN.hasCamera && (ON[0] = -1), {
        translation: Float64Array.from(null !== (eN = NN.translation) && void 0 !== eN ? eN : [0, 0, 0]),
        rotation: Float64Array.from(null !== (tN = NN.rotation) && void 0 !== tN ? tN : [0, 0, 0, 1]),
        scale: ON
      }
    }

    function en(NN, nN) {
      let {
        translation: eN,
        rotation: tN,
        scale: ON
      } = NN;
      const VN = new Float32Array(16);
      return (0, cN.c)(ON, 0, tN, 0, eN, 0, VN), nN && (0, cN.o)(VN, nN, 0, VN), VN
    }
    class tn {
      constructor(NN, nN, eN, tN) {
        this.model = NN, this.decode = nN, this.fileInfo = eN, this.uniqueRootUrl = tN, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const ON = new Set,
          VN = (nN, eN) => {
            const tN = NN.nodes[nN];
            if (this.parents.has(tN)) throw new yN.l(`/nodes/${nN}: Invalid recursive node hierarchy`);
            this.parents.set(tN, eN);
            const uN = null === tN.mesh ? [] : NN.meshes[tN.mesh].primitives,
              KN = uN.map((NN => {
                const nN = uN.length > 1;
                return {
                  name: nN ? `${PN(tN)}_primitive${NN.index}` : PN(tN),
                  node: tN,
                  primitive: NN,
                  part: nN,
                  geometry: null
                }
              }));
            this.uses.set(tN, KN);
            const HN = null !== tN.mesh && ON.has(tN.mesh);
            ON.add(tN.mesh), this.own.set(tN, HN ? [] : KN);
            for (const NN of tN.children) VN(NN, tN)
          };
        for (const uN of NN.rootNodes) VN(uN, null);
        this.primitives = NN.nodes.flatMap((NN => {
          var nN;
          return null !== (nN = this.own.get(NN)) && void 0 !== nN ? nN : []
        }))
      }
      decodeGeometries() {
        const NN = new Map;
        return Promise.all(this.primitives.map((async nN => {
          const {
            primitive: eN
          } = nN, tN = eN.draco;
          let ON = tN ? NN.get(tN.bufferView.index) : Promise.resolve(UN(eN));
          ON || (ON = pN(eN, this.decode).then((NN => lN(eN, NN))), NN.set(tN.bufferView.index, ON)), nN.geometry = await ON
        })))
      }
      parentOf(NN) {
        var nN;
        return null !== (nN = this.parents.get(NN)) && void 0 !== nN ? nN : null
      }
      meshesUnder(NN) {
        const nN = this.model.nodes.filter((NN => this.uses.has(NN)));
        for (const tN of nN) {
          const nN = this.uses.get(tN),
            eN = nN.find((nN => nN.name === NN));
          if (eN) return 1 === nN.length ? this.subtree(tN) : this.own.get(tN).includes(eN) ? [eN] : []
        }
        const eN = nN.find((nN => 1 !== this.uses.get(nN).length && PN(nN) === NN));
        return eN ? this.subtree(eN) : null
      }
      subtree(NN) {
        return [...this.own.get(NN), ...NN.children.flatMap((NN => this.subtree(this.model.nodes[NN])))]
      }
      worldMatrix(NN, nN, eN) {
        let tN = en(nn(nN ? EN : {}), null);
        const ON = [];
        for (let uN = NN.part ? NN.node : this.parentOf(NN.node); uN; uN = this.parentOf(uN)) ON.unshift(uN);
        for (const uN of ON) tN = en(nn(uN), tN);
        const VN = nn(NN.part ? {} : NN.node);
        return void 0 !== eN && VN.scale.fill(eN), en(VN, tN)
      }
      floats(NN) {
        const {
          vertexAttributes: nN,
          vertexCount: eN
        } = NN.geometry;
        return new Map(nN.map((NN => [NN.kind, (0, oN.i)(NN, eN)])))
      }
      imageUrl(NN) {
        return function(NN, nN, eN) {
          let {
            name: tN
          } = nN;
          return `data:${NN}${tN}#image${eN}`
        }(this.uniqueRootUrl, this.fileInfo, NN)
      }
      textureDesc(NN, nN) {
        var eN;
        let {
          texture: tN,
          transform: ON
        } = NN;
        const {
          sampler: VN,
          image: uN
        } = this.model.textures[tN], {
          bufferView: KN,
          mimeType: HN,
          name: FN
        } = this.model.images[uN], fN = ON && {
          ...ON.offset ? {
            uOffset: ON.offset[0],
            vOffset: ON.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...ON.rotation ? {
            wAng: -ON.rotation
          } : {},
          ...ON.scale ? {
            uScale: ON.scale[0],
            vScale: ON.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(uN),
          noMipmap: Nn(VN),
          invertY: !1,
          samplingMode: zN(VN),
          data: {
            bytes: KN.bytes,
            mimeType: HN,
            label: FN,
            context: `/textures/${tN}`
          },
          sets: {
            wrapU: AN(VN.wrapS),
            wrapV: AN(VN.wrapT),
            ...fN,
            coordinatesIndex: null !== (eN = null === ON || void 0 === ON ? void 0 : ON.texCoord) && void 0 !== eN ? eN : 0,
            hasAlpha: nN
          }
        }
      }
    }
    async function On(NN, nN, eN, tN, ON, VN) {
      let uN = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const KN = function(NN, nN, eN) {
          return "string" !== typeof nN ? {
            url: "",
            rootUrl: NN,
            name: eN()
          } : nN ? nN.startsWith("data:") ? {
            url: nN,
            rootUrl: NN,
            name: ""
          } : NN ? {
            url: NN + nN,
            rootUrl: NN,
            name: nN
          } : {
            url: nN,
            rootUrl: aN(nN),
            name: xN(nN)
          } : {
            url: NN,
            rootUrl: aN(NN),
            name: xN(NN)
          }
        }(eN, NN, ON),
        HN = {};
      nN.addPendingData(HN);
      try {
        const eN = DN(await async function(NN, nN) {
            return "string" !== typeof nN ? nN : NN.url.startsWith("data:") ? (0, yN.y)(NN.url) : await (0, yN.B)(NN.url)
          }(KN, NN)),
          HN = new tn(eN, tN, KN, function(NN, nN) {
            let {
              rootUrl: eN,
              name: tN
            } = NN;
            return !eN.startsWith("file:") && tN ? eN : `${eN}${nN()}/`
          }(KN, ON));
        return await VN(HN), nN.importedMeshesFiles && (nN.loadingPluginName = "yE", uN && nN.importedMeshesFiles.push(KN.url)), HN
      } finally {
        nN.removePendingData(HN)
      }
    }
    var Vn = eN(41679),
      un = eN(41553),
      Kn = eN(42105);

    function Hn(NN) {
      if (null === NN || void 0 === NN || !NN.min || !NN.max) return null;
      const [nN, eN, tN] = NN.min, [ON, VN, uN] = NN.max, {
        BoundingInfo: KN,
        AB: HN
      } = (0, Vn.c)();
      return new KN(new HN(nN, eN, tN), new HN(ON, VN, uN))
    }

    function Fn(NN) {
      (0, un.g)(NN) || (NN.geometry && NN.geometry.useBoundingInfoFromGeometry ? NN._updateBoundingInfo() : NN.refreshBoundingInfo(!0, !0))
    }
    class fn {
      constructor(NN, nN) {
        this.VT = NN, this.decode = nN, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(NN) {
        let nN = this.viewData.get(NN.index);
        return nN || (nN = this.bufferData.then((() => NN.bytes)), this.viewData.set(NN.index, nN)), nN
      }
      viewBuffer(NN) {
        let nN = this.viewBuffers.get(NN.index);
        return nN || (nN = this.viewBytes(NN).then((NN => new((0, Vn.c)().Lr)(this.VT.zB(), NN, !1))), this.viewBuffers.set(NN.index, nN)), nN
      }
      vertexBuffer(NN, nN) {
        const {
          kind: eN,
          data: tN
        } = nN, ON = `${NN.index}:${eN}`;
        let VN = this.vertexBuffers.get(ON);
        if (!VN) {
          const uN = NN.bufferView;
          VN = uN ? this.viewBuffer(uN).then((NN => this.layoutVertexBuffer(NN, nN))) : Promise.resolve(tN).then((NN => new((0, Vn.c)().VertexBuffer)(this.VT.zB(), NN, eN, !1))), this.vertexBuffers.set(ON, VN)
        }
        return VN
      }
      layoutVertexBuffer(NN, nN) {
        let {
          kind: eN,
          offset: tN,
          stride: ON,
          components: VN,
          glType: uN,
          isNormalized: KN
        } = nN;
        const HN = this.VT.zB();
        return new((0, Vn.c)().VertexBuffer)(HN, NN, eN, !1, void 0, ON, void 0, tN, VN, uN, KN, !0, void 0, !0)
      }
      load(NN, nN, eN) {
        const tN = (0, un.g)(eN),
          ON = NN => {
            tN || (eN._delayInfo = eN._delayInfo || [], -1 === eN._delayInfo.indexOf(NN) && eN._delayInfo.push(NN))
          },
          VN = nN.draco;
        if (VN) {
          for (const NN in VN.attributeIds) ON(NN);
          let uN = this.dracoGeometry.get(VN.bufferView.index);
          return uN || (uN = this.viewBytes(VN.bufferView).then((async () => {
            let ON;
            try {
              ON = await pN(nN, this.decode)
            } catch (HN) {
              throw new yN.l(`${NN}: ${HN instanceof Error?HN.message:String(HN)}`)
            }
            const VN = lN(nN, ON);
            if (tN) return VN;
            const uN = Hn(nN.position),
              KN = new((0, Vn.c)().MirroredGeometry)(eN.name, this.VT);
            uN && (KN._boundingInfo = uN, KN.useBoundingInfoFromGeometry = !0), VN.indexData && KN.setIndices(VN.indexData);
            for (const NN of VN.vertexAttributes) KN.setVerticesBuffer(this.layoutVertexBuffer(NN.data, NN), VN.vertexCount);
            return KN.link(VN), KN
          })), this.dracoGeometry.set(VN.bufferView.index, uN)), uN
        }
        const uN = [],
          KN = UN(nN);
        if (tN) return eN.isUnIndexed = !KN.indexData, eN.hasVertexAlpha = (0, Kn.f)(nN), Promise.resolve(KN);
        const HN = new((0, Vn.c)().MirroredGeometry)(eN.name, this.VT),
          {
            indexData: FN
          } = KN;
        FN ? uN.push(this.viewBytes(nN.indices.bufferView).then((() => {
          HN.setIndices(FN)
        }))) : eN.isUnIndexed = !0;
        for (const [fN, {
            kind: rN,
            accessor: dN
          }] of nN.attributes.entries()) ON(rN), uN.push(this.vertexBuffer(dN, KN.vertexAttributes[fN]).then((NN => {
          if ("position" === NN.getKind()) {
            const NN = Hn(dN);
            NN && (HN._boundingInfo = NN, HN.useBoundingInfoFromGeometry = !0)
          }
          HN.setVerticesBuffer(NN, KN.vertexCount)
        })));
        return (0, Kn.f)(nN) && (eN.hasVertexAlpha = !0), Promise.all(uN).then((() => (HN.link(KN), HN)))
      }
    }
    var rn, dn = eN(41479),
      Ln = eN(41252),
      Bn = eN(42114),
      jn = eN(41356),
      Tn = eN(41448),
      hn = eN(3125),
      Rn = eN(41401);

    function Xn(NN, nN) {
      NN.metadata = NN.metadata || {};
      const eN = NN._internalMetadata = NN._internalMetadata || {},
        tN = eN.yE = eN.yE || {};
      (tN.pointers = tN.pointers || []).push(nN)
    }

    function Yn(NN, nN) {
      if (nN && Object.keys(nN).length > 0) {
        const eN = NN.metadata = NN.metadata || {};
        (eN.yE = eN.yE || {}).extras = nN
      }
    }

    function gn(NN, nN) {
      nN.position = NN.translation ? Ln.AB.FromArray(NN.translation) : Ln.AB.Zero(), nN.rotationQuaternion = NN.rotation ? Ln.Quaternion.FromArray(NN.rotation) : Ln.Quaternion.Identity(), nN.pr = NN.scale ? Ln.AB.FromArray(NN.scale) : Ln.AB.One()
    }
    class Jn {
      constructor(NN, nN) {
        if (this.VT = NN, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, nN) {
          const nN = NN.zB(),
            eN = NN.xW.add((() => {
              this.dispose()
            })),
            tN = nN.WB.add((() => {
              for (const NN of [...this.geometries, ...this.meshes, ...this.textures]) NN._rebuild()
            }));
          this.release = () => {
            NN.xW.remove(eN), nN.WB.remove(tN)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const NN of this.meshes) this.VT.auN(NN);
          for (const NN of this.materials) this.VT.addMaterial(NN);
          for (const NN of this.geometries) this.VT.addGeometry(NN);
          for (const NN of this.transformNodes) this.VT.addTransformNode(NN);
          for (const NN of this.textures) this.VT.addTexture(NN)
        }
      }
      dispose() {
        var NN;
        for (const nN of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const NN of nN.slice()) NN.dispose();
          nN.length = 0
        }
        null === (NN = this.release) || void 0 === NN || NN.call(this), this.release = null
      }
    }
    class wn {
      constructor(NN, nN, eN, tN, ON, VN, uN) {
        this.asset = NN, this.VT = nN, this.tree = eN, this.geometryData = ON, this.materials = VN, this.lite = uN, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = tN ? eN : null
      }
      create(NN) {
        if (this.lite) return NN();
        const nN = this.VT;
        nN._blockEntityCollection = !!this.container;
        try {
          const nN = NN();
          return this.container && (nN._parentContainer = this.container), nN
        } finally {
          nN._blockEntityCollection = !1
        }
      }
      node(NN, nN) {
        return this.create((() => this.lite ? nN ? (0, Bn.h)(this.lite, NN) : (0, Bn.s)(this.lite, NN) : nN ? new((0, Vn.c)().Mesh)(NN, this.VT) : new((0, Vn.c)().TransformNode)(NN, this.VT)))
      }
      async load() {
        var NN;
        this.asset.model.json.nodes && this.createRoot();
        const nN = this.lite ? null : this.VT,
          eN = null !== (NN = null === nN || void 0 === nN ? void 0 : nN.blockMaterialDirtyMechanism) && void 0 !== NN && NN;
        let tN;
        nN && (nN.blockMaterialDirtyMechanism = !0);
        try {
          tN = this.loadScene()
        } finally {
          null === nN || void 0 === nN || nN._forceBlockMaterialDirtyMechanism(eN)
        }
        await tN;
        const {
          root: ON,
          tree: VN
        } = this;
        ON && (ON.bJ(!0), VN.meshes.push(ON), VN.rootNodes.push(ON));
        for (const KN of this.asset.model.nodes) {
          const NN = this.nodeObjects.get(KN.index);
          NN && ["TransformNode", "LiteNode"].includes(NN.getClassName()) && VN.transformNodes.push(NN);
          for (const nN of null !== (uN = this.nodePrimitives.get(KN.index)) && void 0 !== uN ? uN : []) {
            var uN;
            VN.meshes.push(nN);
            const NN = nN.geometry;
            NN && !VN.geometries.includes(NN) && VN.geometries.push(NN)
          }
        }
      }
      createRoot() {
        const NN = this.node("__root__", !0);
        this.root = NN, NN.bJ(!1), this.VT.useRightHandedSystem || gn(EN, NN)
      }
      loadScene() {
        const NN = [];
        for (const nN of this.asset.model.rootNodes) NN.push(this.loadNode(this.asset.model.nodes[nN], (NN => {
          NN.parent = this.root
        })));
        return NN.push(Promise.resolve()), Promise.all(NN).then((() => {}))
      }
      loadNode(NN, nN) {
        const eN = `/nodes/${NN.index}`,
          tN = [],
          ON = ON => {
            if (Xn(ON, eN), gn(NN, ON), NN.hasCamera && !this.VT.useRightHandedSystem) {
              const {
                pr: NN
              } = ON;
              NN.set(-1, NN.y, NN.z)
            }
            for (const nN of NN.children) tN.push(this.loadNode(this.asset.model.nodes[nN], (NN => {
              NN.parent = ON
            })));
            (eN => {
              Yn(eN, NN.extras), nN(eN)
            })(ON)
          };
        if (null === NN.mesh) {
          const nN = this.node(PN(NN), !1);
          this.nodeObjects.set(NN.index, nN), ON(nN)
        } else {
          const nN = this.asset.model.meshes[NN.mesh];
          tN.push(this.loadMesh(`/meshes/${nN.index}`, NN, nN, ON))
        }
        return Promise.all(tN).then((() => {
          for (const eN of null !== (nN = this.nodePrimitives.get(NN.index)) && void 0 !== nN ? nN : []) {
            var nN;
            Fn(eN)
          }
          return this.nodeObjects.get(NN.index)
        }))
      }
      loadMesh(NN, nN, eN, tN) {
        const ON = [],
          VN = PN(nN);
        if (1 === eN.primitives.length) {
          const tN = eN.primitives[0];
          ON.push(this.loadPrimitive(`${NN}/primitives/${tN.index}`, VN, tN, (NN => {
            this.nodeObjects.set(nN.index, NN), this.nodePrimitives.set(nN.index, [NN])
          })))
        } else {
          const tN = this.node(VN, !1);
          this.nodeObjects.set(nN.index, tN);
          const uN = [];
          this.nodePrimitives.set(nN.index, uN);
          for (const nN of eN.primitives) ON.push(this.loadPrimitive(`${NN}/primitives/${nN.index}`, `${VN}_primitive${nN.index}`, nN, (NN => {
            NN.parent = tN, uN.push(NN)
          })))
        }
        const uN = this.nodeObjects.get(nN.index);
        return tN(uN), Promise.all(ON).then((() => uN))
      }
      loadPrimitive(NN, nN, eN, tN) {
        const ON = [],
          VN = this.node(nN, !0);
        if (VN.sideOrientation = this.VT.useRightHandedSystem ? jn.e.CounterClockWiseSideOrientation : jn.e.ClockWiseSideOrientation, ON.push(this.geometryData.load(NN, eN, VN).then((NN => {
            if ((0, un.g)(VN)) {
              var nN, eN;
              const tN = NN;
              VN.replaceModel(tN, Int32Array.of(0, null !== (nN = null === (eN = tN.indexData) || void 0 === eN ? void 0 : eN.length) && void 0 !== nN ? nN : tN.vertexCount, 0, tN.vertexCount))
            } else this.create((() => (NN.applyToMesh(VN), NN)))
          }))), this.materials) {
          const NN = 0 === eN.mode ? jn.e.PointListDrawMode : jn.e.TriangleFillMode,
            nN = null === eN.material ? null : this.asset.model.materials[eN.material];
          ON.push(this.loadMaterial(nN, NN, (NN => {
            VN.material = NN
          })))
        }
        return Xn(VN, NN), tN(VN), Promise.all(ON).then((() => VN))
      }
      loadMaterial(NN, nN, eN) {
        var tN;
        const ON = `${null!==(tN=null===NN||void 0===NN?void 0:NN.index)&&void 0!==tN?tN:"default"}:${nN}`;
        let VN = this.materialData.get(ON);
        return VN || (VN = this.createMaterial(NN, nN), this.materialData.set(ON, VN)), eN(VN.material), VN.promise
      }
      createMaterial(NN, nN) {
        const eN = NN ? NN.name || `material${NN.index}` : "__GLTFLoader._default",
          {
            style: tN,
            unlit: ON
          } = this.materials;
        let VN;
        const uN = this.create((() => {
          const uN = (0, Rn.c)({
            name: eN,
            VT: this.VT,
            sets: {
              ...(0, Kn.d)(this.asset, NN, tN, ON),
              fillMode: nN
            },
            unrendered: !0
          });
          return VN = uN.model, uN.mirror
        }));
        let KN = Promise.resolve();
        if (NN) {
          const nN = `/materials/${NN.index}`,
            tN = VN.diffuseTexture;
          if (tN && !tN.mirror) KN = new Promise((NN => setTimeout(NN)));
          else if (tN) {
            const ON = tN.mirror;
            ON._parentContainer = this.container, ON.name = `${eN} (Base Color)`, Xn(ON, `${nN}${NN.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(ON), KN = (0, Tn.w)(tN)
          }
          Yn(uN, NN.extras), Xn(uN, nN)
        }
        return this.tree.materials.push(uN), {
          material: uN,
          promise: KN
        }
      }
    }

    function Zn() {
      dn.e.dracoDecodes = JN.decodes, dn.e.dracoWorkersStarted = JN.workersStarted, dn.e.dracoMostWorkers = JN.mostWorkers
    }
    async function bn(NN, nN, eN, ON, VN) {
      try {
        return await async function(NN, nN, eN, ON, VN, uN) {
          var KN;
          let HN;
          const FN = null === (KN = (0, hn.g)()) || void 0 === KN ? void 0 : KN.Ir,
            fN = null !== FN && void 0 !== FN && FN.Rj && nN === FN.UW() ? FN : null,
            rN = VN && !fN;
          return await On(NN, nN, eN, ON, tN.c, (NN => (HN = new Jn(nN, rN), new wn(NN, nN, HN, rN, new fn(nN, ON), uN, fN).load())), !VN), HN
        }(NN, nN, eN, sN, ON, VN)
      } finally {
        Zn()
      }
    }
    async function Gn(NN, nN, eN, ON) {
      try {
        return await On(NN, nN, eN, sN, tN.c, (NN => ON(NN, new fn(nN, sN))))
      } finally {
        Zn()
      }
    }
    rn = KN, hN || (hN = {
      scriptUrl: new URL(rn.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(rn.wasmBinaryUrl, location.href).href
    })
  },
  39628: NN => {
    NN.exports = function(NN, nN, eN, tN) {
      var ON = self || window;
      try {
        try {
          var VN;
          try {
            VN = new ON.Blob([NN])
          } catch (FN) {
            (VN = new(ON.BlobBuilder || ON.WebKitBlobBuilder || ON.MozBlobBuilder || ON.MSBlobBuilder)).append(NN), VN = VN.getBlob()
          }
          var uN = ON.URL || ON.webkitURL,
            KN = uN.createObjectURL(VN),
            HN = new ON[nN](KN, eN);
          return uN.revokeObjectURL(KN), HN
        } catch (FN) {
          return new ON[nN]("data:application/javascript,".concat(encodeURIComponent(NN)), eN)
        }
      } catch (FN) {
        if (!tN) throw Error("Inline worker is not supported");
        return new ON[nN](tN, eN)
      }
    }
  },
  57780: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  57771: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);