export const id = 263;
export const ids = [263];
export const modules = {
  56350: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      loadGlbAsset: () => Dc,
      loadGlbTree: () => ec
    });
    var KF = IF(40896),
      sF = IF(810),
      AF = IF(1407);

    function uF(FF) {
      return (0, sF.isDiscordClient)() ? `https://${AF.c.discordDomain}/${FF.href}` : FF.href
    }
    const iF = {
      scriptUrl: uF(new IF.U(IF(56358))),
      wasmBinaryUrl: uF(new IF.U(IF(56363)))
    };
    var bF = IF(2729),
      oF = IF(38730),
      rF = IF.n(oF);

    function GF() {
      return rF()('(()=>{class FF extends Error{}function cF(cF,IF){const KF=cF._malloc(IF);if(0===KF)throw new FF(`Draco: the decoder\'s heap refused ${IF} bytes`);return KF}function IF(IF,KF,sF,AF){let uF=null,iF=null,bF=null;try{uF=new IF.Decoder,iF=new IF.DecoderBuffer,iF.Init(KF,KF.byteLength);let oF=0;const rF=uF.GetEncodedGeometryType(iF);if(rF===IF.TRIANGULAR_MESH){const cF=new IF.Mesh;bF=cF;const KF=uF.DecodeBufferToMesh(iF,cF);if(!KF.ok()||0===cF.ptr)throw new FF(KF.error_msg());oF=3*cF.num_faces()}else{if(rF!==IF.POINT_CLOUD)throw new FF(`Draco: Cannot decode invalid geometry type ${rF}`);{const cF=new IF.PointCloud;bF=cF;const KF=uF.DecodeBufferToPointCloud(iF,cF);if(!KF.ok()||!cF.ptr)throw new FF(KF.error_msg())}}const GF=bF.num_points();if(GF!==AF.vertices||oF!==AF.indices)throw new FF(`Draco: decoded ${GF} vertices and ${oF} indices, the accessors declare ${AF.vertices} and ${AF.indices}`);const kF=function(FF){return{[FF.DT_FLOAT32]:Float32Array,[FF.DT_INT8]:Int8Array,[FF.DT_INT16]:Int16Array,[FF.DT_INT32]:Int32Array,[FF.DT_UINT8]:Uint8Array,[FF.DT_UINT16]:Uint16Array,[FF.DT_UINT32]:Uint32Array}}(IF),QF=[];for(const cF of Object.keys(sF)){const IF=sF[cF],KF=AF.components[cF],iF=uF.GetAttributeByUniqueId(bF,IF);if(!iF||0===iF.ptr)throw new FF(`Draco: no attribute with id ${IF} (${cF})`);const oF=iF.data_type();if(!kF[oF])throw new FF(`Draco: Cannot decode invalid data type ${oF}`);if(iF.num_components()!==KF)throw new FF(`Draco: ${cF} decodes to ${iF.num_components()} components, its accessor declares ${KF}`);QF.push([cF,iF,kF[oF]])}let YF=null;if(rF===IF.TRIANGULAR_MESH){const FF=4*oF,KF=cF(IF,FF);try{uF.GetTrianglesUInt32Array(bF,FF,KF),YF=new Uint32Array(oF),YF.set(new Uint32Array(IF.HEAPF32.buffer,KF,oF))}finally{IF._free(KF)}}const zF=[];for(const[FF,KF,sF]of QF){const AF=KF.num_components(),iF=GF*AF,oF=iF*sF.BYTES_PER_ELEMENT,rF=cF(IF,oF);try{uF.GetAttributeDataArrayForAllPoints(bF,KF,KF.data_type(),oF,rF),zF.push({kind:FF,data:new sF(IF.HEAPF32.buffer,rF,iF).slice(),size:AF,byteOffset:KF.byte_offset(),byteStride:KF.byte_stride(),normalized:KF.normalized()})}finally{IF._free(rF)}}return{indices:YF,attributes:zF,totalVertices:GF}}finally{bF&&IF.destroy(bF),iF&&IF.destroy(iF),uF&&IF.destroy(uF)}}const KF=self;let sF=null;self.onmessage=FF=>{let{data:cF}=FF;if("init"===cF.id){try{importScripts(cF.url),sF=DracoDecoderModule({wasmBinary:cF.wasmBinary}),KF.postMessage({id:"initDone"})}catch(oF){KF.postMessage({id:"initError",message:oF instanceof Error?oF.message:String(oF)})}return}const{seq:AF,data:uF,attributeIds:iF,expected:bF}=cF;sF?sF.then((FF=>{try{const cF=IF(FF,uF,iF,bF),sF=cF.attributes.map((FF=>FF.data.buffer));cF.indices&&sF.push(cF.indices.buffer),KF.postMessage({id:"decoded",seq:AF,...cF},sF)}catch(oF){KF.postMessage({id:"decodeError",seq:AF,message:oF instanceof Error?oF.message:String(oF)})}}),(FF=>{KF.postMessage({id:"decodeError",seq:AF,message:FF instanceof Error?FF.message:String(FF)})})):KF.postMessage({id:"decodeError",seq:AF,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, IF.p + "dracoDecode.worker.596a38c6.worker.js")
    }
    var kF = IF(120),
      QF = IF(5685),
      YF = IF(980);
    const zF = 2;
    const BF = 1e3;
    let JF = null,
      SF = null;
    const VF = [],
      tF = [];
    let RF = 0;
    const pF = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let fF = null;

    function MF() {
      if (!JF) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: FF,
        wasmBinaryUrl: cF
      } = JF;
      return SF ??= (0, bF.G)(cF), SF.catch((() => {
        SF = null
      })), pF.workersStarted++, Promise.all([SF, (0, YF.n)()]).then((cF => {
        let [IF] = cF;
        return new Promise(((cF, KF) => {
          const sF = new GF;
          sF.onerror = FF => {
            sF.onmessage = null, sF.onerror = null, sF.terminate(), KF(new Error("Draco: the decode worker failed to start" + (FF.message ? `: ${FF.message}` : " (its script did not load)")))
          }, sF.onmessage = FF => {
            let {
              data: IF
            } = FF;
            sF.onmessage = null, sF.onerror = null, "initDone" === IF.id ? cF(sF) : (sF.terminate(), KF(new Error(`Draco: ${"initError"===IF.id?IF.message:"the worker did not start"}`)))
          };
          const AF = IF.slice().buffer,
            uF = {
              id: "init",
              url: FF,
              wasmBinary: AF
            };
          sF.postMessage(uF, [AF])
        }))
      }))
    }

    function eF(FF) {
      const cF = VF.indexOf(FF); - 1 !== cF && VF.splice(cF, 1);
      const IF = tF.shift();
      IF && LF(IF)
    }

    function DF(FF, cF) {
      FF.busy = !0, FF.releaseTimer && (clearTimeout(FF.releaseTimer), FF.releaseTimer = null);
      FF.worker.then((IF => {
        const KF = RF++;
        IF.onmessage = sF => {
          let {
            data: AF
          } = sF;
          if (("decoded" === AF.id || "decodeError" === AF.id) && AF.seq === KF) {
            if (IF.onmessage = null, IF.onerror = null, "decoded" === AF.id) return pF.decodes++, cF.resolve({
              indices: AF.indices,
              attributes: AF.attributes,
              totalVertices: AF.totalVertices
            }), void(() => {
              const cF = tF.shift();
              cF ? DF(FF, cF) : (FF.busy = !1, FF.releaseTimer = setTimeout((() => {
                const cF = VF.indexOf(FF); - 1 !== cF && VF.splice(cF, 1), FF.worker.then((FF => {
                  FF.terminate()
                }))
              }), BF))
            })();
            IF.terminate(), cF.reject(new Error(AF.message)), eF(FF)
          }
        }, IF.onerror = KF => {
          IF.onmessage = null, IF.onerror = null, IF.terminate(), cF.reject(new Error(`Draco: the decode worker failed: ${KF.message}`)), eF(FF)
        };
        const sF = {
          id: "decode",
          seq: KF,
          data: cF.data,
          attributeIds: cF.attributeIds,
          expected: cF.expected
        };
        IF.postMessage(sF, [cF.data.buffer])
      }), (IF => {
        cF.reject(IF instanceof Error ? IF : new Error(String(IF))), eF(FF)
      }))
    }

    function LF(FF) {
      const cF = VF.find((FF => !FF.busy));
      if (cF) DF(cF, FF);
      else {
        if (fF ??= (0, QF.c)() ? 1 : function(FF, cF) {
            const IF = FF ? Math.max(1, Math.min(Math.floor(.5 * FF), 4)) : 1;
            return cF ? Math.min(IF, zF) : IF
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, kF.isMobile)()), VF.length < fF) {
          const cF = {
            worker: MF(),
            busy: !0,
            releaseTimer: null
          };
          return VF.push(cF), pF.mostWorkers = Math.max(pF.mostWorkers, VF.length), void DF(cF, FF)
        }
        tF.push(FF)
      }
    }

    function CF(FF, cF, IF) {
      return new Promise(((KF, sF) => {
        LF({
          data: new Int8Array(FF.buffer, FF.byteOffset, FF.byteLength).slice(),
          attributeIds: cF,
          expected: IF,
          resolve: KF,
          reject: sF
        })
      }))
    }
    var xF = IF(40376),
      aF = IF(40381),
      qF = IF(36687),
      PF = IF(36680);
    const TF = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function dF(FF) {
      const cF = (0, PF.k)(FF.byteLength);
      if (cF) throw new qF.l(cF);
      const {
        json: IF,
        bin: KF
      } = (0, qF.v)(FF), sF = (0, PF.h)(IF, KF);
      if (sF) throw new qF.l(sF);
      try {
        return function(FF, cF) {
          var IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF;
          const JF = new Map,
            SF = IF => {
              let KF = JF.get(IF);
              if (!KF) {
                var sF;
                const AF = FF.bufferViews[IF],
                  uF = null !== (sF = AF.byteOffset) && void 0 !== sF ? sF : 0;
                KF = {
                  index: IF,
                  bytes: cF.subarray(uF, uF + AF.byteLength),
                  byteStride: AF.byteStride
                }, JF.set(IF, KF)
              }
              return KF
            },
            VF = new Map,
            tF = cF => {
              let IF = VF.get(cF);
              if (!IF) {
                var KF;
                const sF = FF.accessors[cF];
                IF = {
                  index: cF,
                  count: sF.count,
                  type: sF.type,
                  numComponents: qF.n[sF.type],
                  componentType: sF.componentType,
                  normalized: null !== (KF = sF.normalized) && void 0 !== KF && KF,
                  byteOffset: sF.byteOffset,
                  bufferView: void 0 === sF.bufferView ? null : SF(sF.bufferView),
                  min: sF.min,
                  max: sF.max
                }, VF.set(cF, IF)
              }
              return IF
            },
            RF = null !== (IF = null === (KF = FF.extensionsUsed) || void 0 === KF ? void 0 : KF.includes("KHR_draco_mesh_compression")) && void 0 !== IF && IF,
            pF = (null !== (sF = FF.meshes) && void 0 !== sF ? sF : []).map(((cF, IF) => {
              const KF = cF.primitives.map(((cF, IF) => {
                var KF, sF, AF;
                const uF = RF ? null === (KF = cF.extensions) || void 0 === KF ? void 0 : KF.KHR_draco_mesh_compression : void 0;
                let iF = null;
                const bF = [];
                if (uF) {
                  const IF = {
                    vertices: FF.accessors[cF.attributes.POSITION].count,
                    indices: void 0 === cF.indices ? 0 : FF.accessors[cF.indices].count,
                    components: {}
                  };
                  iF = {
                    bufferView: SF(uF.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: IF
                  };
                  for (const [KF, sF] of qF.h) {
                    const AF = uF.attributes[KF];
                    if (void 0 === AF) continue;
                    iF.attributeIds[sF] = AF;
                    const bF = cF.attributes[KF];
                    var oF;
                    if (void 0 !== bF) iF.normalized[sF] = null !== (oF = FF.accessors[bF].normalized) && void 0 !== oF && oF, IF.components[sF] = qF.n[FF.accessors[bF].type]
                  }
                } else
                  for (const [FF, rF] of qF.h) {
                    const IF = cF.attributes[FF];
                    void 0 !== IF && bF.push({
                      semantic: FF,
                      kind: rF,
                      accessor: tF(IF)
                    })
                  }
                return {
                  index: IF,
                  mode: null !== (sF = cF.mode) && void 0 !== sF ? sF : 4,
                  attributes: bF,
                  indices: uF || void 0 === cF.indices ? null : tF(cF.indices),
                  position: void 0 === cF.attributes.POSITION ? null : tF(cF.attributes.POSITION),
                  material: null !== (AF = cF.material) && void 0 !== AF ? AF : null,
                  draco: iF
                }
              }));
              return {
                index: IF,
                name: cF.name,
                primitives: KF,
                extras: cF.extras
              }
            })),
            fF = (null !== (AF = FF.nodes) && void 0 !== AF ? AF : []).map(((FF, cF) => {
              var IF, KF;
              return {
                index: cF,
                name: FF.name,
                children: null !== (IF = FF.children) && void 0 !== IF ? IF : [],
                mesh: null !== (KF = FF.mesh) && void 0 !== KF ? KF : null,
                translation: FF.translation,
                rotation: FF.rotation,
                scale: FF.scale,
                hasCamera: void 0 !== FF.camera,
                extras: FF.extras
              }
            })),
            MF = null !== (uF = null === (iF = FF.extensionsUsed) || void 0 === iF ? void 0 : iF.includes("KHR_materials_unlit")) && void 0 !== uF && uF,
            eF = null !== (bF = null === (oF = FF.extensionsUsed) || void 0 === oF ? void 0 : oF.includes("KHR_texture_transform")) && void 0 !== bF && bF,
            DF = (null !== (rF = FF.materials) && void 0 !== rF ? rF : []).map(((FF, cF) => {
              var IF, KF, sF, AF;
              const uF = FF.pbrMetallicRoughness,
                iF = null === uF || void 0 === uF ? void 0 : uF.baseColorTexture;
              return {
                index: cF,
                name: FF.name,
                extras: FF.extras,
                unlit: MF && void 0 !== (null === (IF = FF.extensions) || void 0 === IF ? void 0 : IF.KHR_materials_unlit),
                pbr: uF ? {
                  baseColorFactor: uF.baseColorFactor,
                  metallicFactor: uF.metallicFactor,
                  roughnessFactor: uF.roughnessFactor
                } : null,
                baseColorTexture: iF ? {
                  texture: iF.index,
                  transform: eF && (null === (KF = iF.extensions) || void 0 === KF ? void 0 : KF.KHR_texture_transform) || null
                } : null,
                emissiveFactor: FF.emissiveFactor,
                alphaMode: null !== (sF = FF.alphaMode) && void 0 !== sF ? sF : "OPAQUE",
                alphaCutoff: FF.alphaCutoff,
                doubleSided: null !== (AF = FF.doubleSided) && void 0 !== AF && AF
              }
            })),
            LF = (null !== (GF = FF.textures) && void 0 !== GF ? GF : []).map(((cF, IF) => {
              var KF, sF;
              const AF = void 0 === cF.sampler ? TF : {
                index: cF.sampler,
                ...null === (KF = FF.samplers) || void 0 === KF ? void 0 : KF[cF.sampler]
              };
              return {
                index: IF,
                sampler: {
                  index: AF.index,
                  magFilter: AF.magFilter,
                  minFilter: AF.minFilter,
                  wrapS: AF.wrapS,
                  wrapT: AF.wrapT
                },
                image: null !== (sF = cF.source) && void 0 !== sF ? sF : -1
              }
            })),
            CF = (null !== (kF = FF.images) && void 0 !== kF ? kF : []).map(((FF, cF) => ({
              index: cF,
              name: FF.name,
              mimeType: FF.mimeType,
              bufferView: SF(FF.bufferView)
            }))),
            xF = null !== (QF = (0, qF.u)(FF)) && void 0 !== QF ? QF : 0;
          return {
            json: FF,
            rootNodes: null !== (YF = null === (zF = FF.scenes) || void 0 === zF || null === (BF = zF[xF]) || void 0 === BF ? void 0 : BF.nodes) && void 0 !== YF ? YF : [],
            nodes: fF,
            meshes: pF,
            materials: DF,
            textures: LF,
            images: CF
          }
        }(IF, KF)
      } catch (AF) {
        throw AF instanceof qF.j ? AF : new qF.j(`reading the GLB failed: ${AF instanceof Error?AF.message:String(AF)}`)
      }
    }
    async function XF(FF, cF) {
      var IF, KF;
      const sF = FF.draco;
      if (!sF) throw new qF.j("not a Draco primitive");
      let AF;
      try {
        AF = await cF(sF.bufferView.bytes, sF.attributeIds, sF.expected)
      } catch (oF) {
        throw new qF.j(`Draco decoding failed: ${oF instanceof Error?oF.message:String(oF)}`)
      }
      const {
        vertices: uF,
        indices: iF,
        components: bF
      } = sF.expected;
      if (AF.totalVertices !== uF || (null !== (IF = null === (KF = AF.indices) || void 0 === KF ? void 0 : KF.length) && void 0 !== IF ? IF : 0) !== iF || AF.attributes.some((FF => FF.size !== bF[FF.kind] || FF.data.length !== uF * FF.size))) throw new qF.j("Draco decoding gave other counts than the accessors declare");
      for (const rF of AF.attributes) {
        const FF = sF.normalized[rF.kind];
        void 0 !== FF && (rF.normalized = FF)
      }
      return AF
    }
    const yF = new WeakMap;

    function lF(FF, cF) {
      var IF;
      const KF = null !== (IF = yF.get(FF)) && void 0 !== IF ? IF : cF(FF);
      return yF.set(FF, KF), KF
    }

    function HF(FF) {
      const cF = FF.bufferView,
        IF = 5125 === FF.componentType ? Uint32Array : Uint16Array,
        KF = cF.bytes.buffer,
        sF = cF.bytes.byteOffset + (FF.byteOffset || 0);
      return sF % IF.BYTES_PER_ELEMENT !== 0 ? new IF(KF.slice(sF, sF + FF.count * IF.BYTES_PER_ELEMENT), 0) : new IF(KF, sF, FF.count)
    }

    function OF(FF, cF) {
      if (FF.min && FF.max) return [new Float64Array(FF.min), new Float64Array(FF.max)];
      const IF = cF.find((FF => {
          let {
            kind: cF
          } = FF;
          return "position" === cF
        })),
        KF = IF ? (0, aF.f)(IF, FF.count) : new Float32Array(0);
      return (0, aF.o)(KF.length / 3, ((FF, cF) => KF[3 * FF + cF]))
    }

    function UF(FF) {
      const cF = FF.attributes.map((FF => {
          var cF, IF;
          let {
            kind: KF,
            accessor: sF
          } = FF;
          const {
            bufferView: AF,
            numComponents: uF
          } = sF;
          if (!AF) {
            return {
              kind: KF,
              data: lF(sF, (() => new Float32Array(uF * sF.count))),
              offset: 0,
              stride: 4 * uF,
              components: uF,
              glType: 5126,
              isNormalized: !1
            }
          }
          const iF = null !== (cF = AF.byteStride) && void 0 !== cF ? cF : uF * qF.d[sF.componentType];
          return {
            kind: KF,
            data: AF.bytes,
            offset: null !== (IF = sF.byteOffset) && void 0 !== IF ? IF : 0,
            stride: iF,
            components: uF,
            glType: sF.componentType,
            isNormalized: sF.normalized
          }
        })),
        IF = FF.indices,
        KF = IF && lF(IF, HF),
        sF = FF.position;
      return new aF.d(cF, KF, sF.count, ...OF(sF, cF))
    }
    const hF = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function mF(FF, cF) {
      const IF = cF.attributes.map((FF => {
        let {
          kind: cF,
          data: IF,
          size: KF,
          byteOffset: sF,
          byteStride: AF,
          normalized: uF
        } = FF;
        return {
          kind: cF,
          data: IF,
          offset: sF,
          stride: AF,
          components: KF,
          glType: 5120 + hF.indexOf(IF.constructor),
          isNormalized: uF
        }
      }));
      return new aF.d(IF, cF.indices, cF.totalVertices, ...OF(FF.position, IF))
    }

    function nF(FF) {
      const cF = FF.lastIndexOf("/");
      return cF < 0 ? FF : FF.substring(cF + 1)
    }

    function ZF(FF) {
      const cF = FF.lastIndexOf("/");
      return cF < 0 ? "" : FF.substring(0, cF + 1)
    }

    function jF(FF) {
      return FF.name || `node${FF.index}`
    }
    const NF = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      wF = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      EF = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function gF(FF) {
      var cF, IF, KF, sF;
      const AF = null !== (cF = FF.minFilter) && void 0 !== cF ? cF : 9987;
      return 9729 === (null !== (IF = FF.magFilter) && void 0 !== IF ? IF : 9729) ? null !== (KF = wF[AF]) && void 0 !== KF ? KF : 3 : null !== (sF = EF[AF]) && void 0 !== sF ? sF : 4
    }
    const WF = {
      33071: 0,
      33648: 2
    };

    function vF(FF) {
      var cF;
      return null !== (cF = WF[null !== FF && void 0 !== FF ? FF : 10497]) && void 0 !== cF ? cF : 1
    }

    function Fc(FF) {
      return 9728 === FF.minFilter || 9729 === FF.minFilter
    }

    function cc(FF) {
      var cF, IF, KF;
      const sF = Float64Array.from(null !== (cF = FF.scale) && void 0 !== cF ? cF : [1, 1, 1]);
      return FF.hasCamera && (sF[0] = -1), {
        translation: Float64Array.from(null !== (IF = FF.translation) && void 0 !== IF ? IF : [0, 0, 0]),
        rotation: Float64Array.from(null !== (KF = FF.rotation) && void 0 !== KF ? KF : [0, 0, 0, 1]),
        scale: sF
      }
    }

    function Ic(FF, cF) {
      let {
        translation: IF,
        rotation: KF,
        scale: sF
      } = FF;
      const AF = new Float32Array(16);
      return (0, xF.b)(sF, 0, KF, 0, IF, 0, AF), cF && (0, xF.n)(AF, cF, 0, AF), AF
    }
    class Kc {
      constructor(FF, cF, IF, KF) {
        this.model = FF, this.decode = cF, this.fileInfo = IF, this.uniqueRootUrl = KF, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const sF = new Set,
          AF = (cF, IF) => {
            const KF = FF.nodes[cF];
            if (this.parents.has(KF)) throw new qF.j(`/nodes/${cF}: Invalid recursive node hierarchy`);
            this.parents.set(KF, IF);
            const uF = null === KF.mesh ? [] : FF.meshes[KF.mesh].primitives,
              iF = uF.map((FF => {
                const cF = uF.length > 1;
                return {
                  name: cF ? `${jF(KF)}_primitive${FF.index}` : jF(KF),
                  node: KF,
                  primitive: FF,
                  part: cF,
                  geometry: null
                }
              }));
            this.uses.set(KF, iF);
            const bF = null !== KF.mesh && sF.has(KF.mesh);
            sF.add(KF.mesh), this.own.set(KF, bF ? [] : iF);
            for (const FF of KF.children) AF(FF, KF)
          };
        for (const uF of FF.rootNodes) AF(uF, null);
        this.primitives = FF.nodes.flatMap((FF => {
          var cF;
          return null !== (cF = this.own.get(FF)) && void 0 !== cF ? cF : []
        }))
      }
      decodeGeometries() {
        const FF = new Map;
        return Promise.all(this.primitives.map((async cF => {
          const {
            primitive: IF
          } = cF, KF = IF.draco;
          let sF = KF ? FF.get(KF.bufferView.index) : Promise.resolve(UF(IF));
          sF || (sF = XF(IF, this.decode).then((FF => mF(IF, FF))), FF.set(KF.bufferView.index, sF)), cF.geometry = await sF
        })))
      }
      parentOf(FF) {
        var cF;
        return null !== (cF = this.parents.get(FF)) && void 0 !== cF ? cF : null
      }
      meshesUnder(FF) {
        const cF = this.model.nodes.filter((FF => this.uses.has(FF)));
        for (const KF of cF) {
          const cF = this.uses.get(KF),
            IF = cF.find((cF => cF.name === FF));
          if (IF) return 1 === cF.length ? this.subtree(KF) : this.own.get(KF).includes(IF) ? [IF] : []
        }
        const IF = cF.find((cF => 1 !== this.uses.get(cF).length && jF(cF) === FF));
        return IF ? this.subtree(IF) : null
      }
      subtree(FF) {
        return [...this.own.get(FF), ...FF.children.flatMap((FF => this.subtree(this.model.nodes[FF])))]
      }
      worldMatrix(FF, cF, IF) {
        let KF = Ic(cc(cF ? NF : {}), null);
        const sF = [];
        for (let uF = FF.part ? FF.node : this.parentOf(FF.node); uF; uF = this.parentOf(uF)) sF.unshift(uF);
        for (const uF of sF) KF = Ic(cc(uF), KF);
        const AF = cc(FF.part ? {} : FF.node);
        return void 0 !== IF && AF.scale.fill(IF), Ic(AF, KF)
      }
      floats(FF) {
        const {
          vertexAttributes: cF,
          vertexCount: IF
        } = FF.geometry;
        return new Map(cF.map((FF => [FF.kind, (0, aF.f)(FF, IF)])))
      }
      imageUrl(FF) {
        return function(FF, cF, IF) {
          let {
            name: KF
          } = cF;
          return `data:${FF}${KF}#image${IF}`
        }(this.uniqueRootUrl, this.fileInfo, FF)
      }
      textureDesc(FF, cF) {
        var IF;
        let {
          texture: KF,
          transform: sF
        } = FF;
        const {
          sampler: AF,
          image: uF
        } = this.model.textures[KF], {
          bufferView: iF,
          mimeType: bF,
          name: oF
        } = this.model.images[uF], rF = sF && {
          ...sF.offset ? {
            uOffset: sF.offset[0],
            vOffset: sF.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...sF.rotation ? {
            wAng: -sF.rotation
          } : {},
          ...sF.scale ? {
            uScale: sF.scale[0],
            vScale: sF.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(uF),
          noMipmap: Fc(AF),
          invertY: !1,
          samplingMode: gF(AF),
          data: {
            bytes: iF.bytes,
            mimeType: bF,
            label: oF,
            context: `/textures/${KF}`
          },
          sets: {
            wrapU: vF(AF.wrapS),
            wrapV: vF(AF.wrapT),
            ...rF,
            coordinatesIndex: null !== (IF = null === sF || void 0 === sF ? void 0 : sF.texCoord) && void 0 !== IF ? IF : 0,
            hasAlpha: cF
          }
        }
      }
    }
    async function sc(FF, cF, IF, KF, sF, AF) {
      let uF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const iF = function(FF, cF, IF) {
          return "string" !== typeof cF ? {
            url: "",
            rootUrl: FF,
            name: IF()
          } : cF ? cF.startsWith("data:") ? {
            url: cF,
            rootUrl: FF,
            name: ""
          } : FF ? {
            url: FF + cF,
            rootUrl: FF,
            name: cF
          } : {
            url: cF,
            rootUrl: ZF(cF),
            name: nF(cF)
          } : {
            url: FF,
            rootUrl: ZF(FF),
            name: nF(FF)
          }
        }(IF, FF, sF),
        bF = {};
      cF.addPendingData(bF);
      try {
        const IF = dF(await async function(FF, cF) {
            return "string" !== typeof cF ? cF : FF.url.startsWith("data:") ? (0, qF.p)(FF.url) : await (0, qF.t)(FF.url)
          }(iF, FF)),
          bF = new Kc(IF, KF, iF, function(FF, cF) {
            let {
              rootUrl: IF,
              name: KF
            } = FF;
            return !IF.startsWith("file:") && KF ? IF : `${IF}${cF()}/`
          }(iF, sF));
        return await AF(bF), cF.importedMeshesFiles && (cF.loadingPluginName = "sZ", uF && cF.importedMeshesFiles.push(iF.url)), bF
      } finally {
        cF.removePendingData(bF)
      }
    }
    var Ac = IF(40491),
      uc = IF(40358),
      ic = IF(40876);

    function bc(FF) {
      if (null === FF || void 0 === FF || !FF.min || !FF.max) return null;
      const [cF, IF, KF] = FF.min, [sF, AF, uF] = FF.max, {
        BoundingInfo: iF,
        vY: bF
      } = (0, Ac.b)();
      return new iF(new bF(cF, IF, KF), new bF(sF, AF, uF))
    }

    function oc(FF) {
      (0, uc.d)(FF) || (FF.geometry && FF.geometry.useBoundingInfoFromGeometry ? FF._updateBoundingInfo() : FF.refreshBoundingInfo(!0, !0))
    }
    class rc {
      constructor(FF, cF) {
        this.bB = FF, this.decode = cF, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(FF) {
        let cF = this.viewData.get(FF.index);
        return cF || (cF = this.bufferData.then((() => FF.bytes)), this.viewData.set(FF.index, cF)), cF
      }
      viewBuffer(FF) {
        let cF = this.viewBuffers.get(FF.index);
        return cF || (cF = this.viewBytes(FF).then((FF => new((0, Ac.b)().zG)(this.bB.gY(), FF, !1))), this.viewBuffers.set(FF.index, cF)), cF
      }
      vertexBuffer(FF, cF) {
        const {
          kind: IF,
          data: KF
        } = cF, sF = `${FF.index}:${IF}`;
        let AF = this.vertexBuffers.get(sF);
        if (!AF) {
          const uF = FF.bufferView;
          AF = uF ? this.viewBuffer(uF).then((FF => this.layoutVertexBuffer(FF, cF))) : Promise.resolve(KF).then((FF => new((0, Ac.b)().VertexBuffer)(this.bB.gY(), FF, IF, !1))), this.vertexBuffers.set(sF, AF)
        }
        return AF
      }
      layoutVertexBuffer(FF, cF) {
        let {
          kind: IF,
          offset: KF,
          stride: sF,
          components: AF,
          glType: uF,
          isNormalized: iF
        } = cF;
        const bF = this.bB.gY();
        return new((0, Ac.b)().VertexBuffer)(bF, FF, IF, !1, void 0, sF, void 0, KF, AF, uF, iF, !0, void 0, !0)
      }
      load(FF, cF, IF) {
        const KF = (0, uc.d)(IF),
          sF = FF => {
            KF || (IF._delayInfo = IF._delayInfo || [], -1 === IF._delayInfo.indexOf(FF) && IF._delayInfo.push(FF))
          },
          AF = cF.draco;
        if (AF) {
          for (const FF in AF.attributeIds) sF(FF);
          let uF = this.dracoGeometry.get(AF.bufferView.index);
          return uF || (uF = this.viewBytes(AF.bufferView).then((async () => {
            let sF;
            try {
              sF = await XF(cF, this.decode)
            } catch (bF) {
              throw new qF.j(`${FF}: ${bF instanceof Error?bF.message:String(bF)}`)
            }
            const AF = mF(cF, sF);
            if (KF) return AF;
            const uF = bc(cF.position),
              iF = new((0, Ac.b)().MirroredGeometry)(IF.name, this.bB);
            uF && (iF._boundingInfo = uF, iF.useBoundingInfoFromGeometry = !0), AF.indexData && iF.setIndices(AF.indexData);
            for (const FF of AF.vertexAttributes) iF.setVerticesBuffer(this.layoutVertexBuffer(FF.data, FF), AF.vertexCount);
            return iF.link(AF), iF
          })), this.dracoGeometry.set(AF.bufferView.index, uF)), uF
        }
        const uF = [],
          iF = UF(cF);
        if (KF) return IF.isUnIndexed = !iF.indexData, IF.hasVertexAlpha = (0, ic.g)(cF), Promise.resolve(iF);
        const bF = new((0, Ac.b)().MirroredGeometry)(IF.name, this.bB),
          {
            indexData: oF
          } = iF;
        oF ? uF.push(this.viewBytes(cF.indices.bufferView).then((() => {
          bF.setIndices(oF)
        }))) : IF.isUnIndexed = !0;
        for (const [rF, {
            kind: GF,
            accessor: kF
          }] of cF.attributes.entries()) sF(GF), uF.push(this.vertexBuffer(kF, iF.vertexAttributes[rF]).then((FF => {
          if ("position" === FF.getKind()) {
            const FF = bc(kF);
            FF && (bF._boundingInfo = FF, bF.useBoundingInfoFromGeometry = !0)
          }
          bF.setVerticesBuffer(FF, iF.vertexCount)
        })));
        return (0, ic.g)(cF) && (IF.hasVertexAlpha = !0), Promise.all(uF).then((() => (bF.link(iF), bF)))
      }
    }
    var Gc, kc = IF(40294),
      Qc = IF(40068),
      Yc = IF(40889),
      zc = IF(40173),
      Bc = IF(40261),
      Jc = IF(2707),
      Sc = IF(40225);

    function Vc(FF, cF) {
      FF.metadata = FF.metadata || {};
      const IF = FF._internalMetadata = FF._internalMetadata || {},
        KF = IF.sZ = IF.sZ || {};
      (KF.pointers = KF.pointers || []).push(cF)
    }

    function tc(FF, cF) {
      if (cF && Object.keys(cF).length > 0) {
        const IF = FF.metadata = FF.metadata || {};
        (IF.sZ = IF.sZ || {}).extras = cF
      }
    }

    function Rc(FF, cF) {
      cF.position = FF.translation ? Qc.vY.FromArray(FF.translation) : Qc.vY.Zero(), cF.rotationQuaternion = FF.rotation ? Qc.Quaternion.FromArray(FF.rotation) : Qc.Quaternion.Identity(), cF.HG = FF.scale ? Qc.vY.FromArray(FF.scale) : Qc.vY.One()
    }
    class pc {
      constructor(FF, cF) {
        if (this.bB = FF, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, cF) {
          const cF = FF.gY(),
            IF = FF.Iw.add((() => {
              this.dispose()
            })),
            KF = cF.EY.add((() => {
              for (const FF of [...this.geometries, ...this.meshes, ...this.textures]) FF._rebuild()
            }));
          this.release = () => {
            FF.Iw.remove(IF), cF.EY.remove(KF)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const FF of this.meshes) this.bB.tuF(FF);
          for (const FF of this.materials) this.bB.addMaterial(FF);
          for (const FF of this.geometries) this.bB.addGeometry(FF);
          for (const FF of this.transformNodes) this.bB.addTransformNode(FF);
          for (const FF of this.textures) this.bB.addTexture(FF)
        }
      }
      dispose() {
        var FF;
        for (const cF of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const FF of cF.slice()) FF.dispose();
          cF.length = 0
        }
        null === (FF = this.release) || void 0 === FF || FF.call(this), this.release = null
      }
    }
    class fc {
      constructor(FF, cF, IF, KF, sF, AF, uF) {
        this.asset = FF, this.bB = cF, this.tree = IF, this.geometryData = sF, this.materials = AF, this.lite = uF, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = KF ? IF : null
      }
      create(FF) {
        if (this.lite) return FF();
        const cF = this.bB;
        cF._blockEntityCollection = !!this.container;
        try {
          const cF = FF();
          return this.container && (cF._parentContainer = this.container), cF
        } finally {
          cF._blockEntityCollection = !1
        }
      }
      node(FF, cF) {
        return this.create((() => this.lite ? cF ? (0, Yc.f)(this.lite, FF) : (0, Yc.s)(this.lite, FF) : cF ? new((0, Ac.b)().Mesh)(FF, this.bB) : new((0, Ac.b)().TransformNode)(FF, this.bB)))
      }
      async load() {
        var FF;
        this.asset.model.json.nodes && this.createRoot();
        const cF = this.lite ? null : this.bB,
          IF = null !== (FF = null === cF || void 0 === cF ? void 0 : cF.blockMaterialDirtyMechanism) && void 0 !== FF && FF;
        let KF;
        cF && (cF.blockMaterialDirtyMechanism = !0);
        try {
          KF = this.loadScene()
        } finally {
          null === cF || void 0 === cF || cF._forceBlockMaterialDirtyMechanism(IF)
        }
        await KF;
        const {
          root: sF,
          tree: AF
        } = this;
        sF && (sF.pR(!0), AF.meshes.push(sF), AF.rootNodes.push(sF));
        for (const iF of this.asset.model.nodes) {
          const FF = this.nodeObjects.get(iF.index);
          FF && ["TransformNode", "LiteNode"].includes(FF.getClassName()) && AF.transformNodes.push(FF);
          for (const cF of null !== (uF = this.nodePrimitives.get(iF.index)) && void 0 !== uF ? uF : []) {
            var uF;
            AF.meshes.push(cF);
            const FF = cF.geometry;
            FF && !AF.geometries.includes(FF) && AF.geometries.push(FF)
          }
        }
      }
      createRoot() {
        const FF = this.node("__root__", !0);
        this.root = FF, FF.pR(!1), this.bB.useRightHandedSystem || Rc(NF, FF)
      }
      loadScene() {
        const FF = [];
        for (const cF of this.asset.model.rootNodes) FF.push(this.loadNode(this.asset.model.nodes[cF], (FF => {
          FF.parent = this.root
        })));
        return FF.push(Promise.resolve()), Promise.all(FF).then((() => {}))
      }
      loadNode(FF, cF) {
        const IF = `/nodes/${FF.index}`,
          KF = [],
          sF = sF => {
            if (Vc(sF, IF), Rc(FF, sF), FF.hasCamera && !this.bB.useRightHandedSystem) {
              const {
                HG: FF
              } = sF;
              FF.set(-1, FF.y, FF.z)
            }
            for (const cF of FF.children) KF.push(this.loadNode(this.asset.model.nodes[cF], (FF => {
              FF.parent = sF
            })));
            (IF => {
              tc(IF, FF.extras), cF(IF)
            })(sF)
          };
        if (null === FF.mesh) {
          const cF = this.node(jF(FF), !1);
          this.nodeObjects.set(FF.index, cF), sF(cF)
        } else {
          const cF = this.asset.model.meshes[FF.mesh];
          KF.push(this.loadMesh(`/meshes/${cF.index}`, FF, cF, sF))
        }
        return Promise.all(KF).then((() => {
          for (const IF of null !== (cF = this.nodePrimitives.get(FF.index)) && void 0 !== cF ? cF : []) {
            var cF;
            oc(IF)
          }
          return this.nodeObjects.get(FF.index)
        }))
      }
      loadMesh(FF, cF, IF, KF) {
        const sF = [],
          AF = jF(cF);
        if (1 === IF.primitives.length) {
          const KF = IF.primitives[0];
          sF.push(this.loadPrimitive(`${FF}/primitives/${KF.index}`, AF, KF, (FF => {
            this.nodeObjects.set(cF.index, FF), this.nodePrimitives.set(cF.index, [FF])
          })))
        } else {
          const KF = this.node(AF, !1);
          this.nodeObjects.set(cF.index, KF);
          const uF = [];
          this.nodePrimitives.set(cF.index, uF);
          for (const cF of IF.primitives) sF.push(this.loadPrimitive(`${FF}/primitives/${cF.index}`, `${AF}_primitive${cF.index}`, cF, (FF => {
            FF.parent = KF, uF.push(FF)
          })))
        }
        const uF = this.nodeObjects.get(cF.index);
        return KF(uF), Promise.all(sF).then((() => uF))
      }
      loadPrimitive(FF, cF, IF, KF) {
        const sF = [],
          AF = this.node(cF, !0);
        if (AF.sideOrientation = this.bB.useRightHandedSystem ? zc.e.CounterClockWiseSideOrientation : zc.e.ClockWiseSideOrientation, sF.push(this.geometryData.load(FF, IF, AF).then((FF => {
            if ((0, uc.d)(AF)) {
              var cF, IF;
              const KF = FF;
              AF.replaceModel(KF, Int32Array.of(0, null !== (cF = null === (IF = KF.indexData) || void 0 === IF ? void 0 : IF.length) && void 0 !== cF ? cF : KF.vertexCount, 0, KF.vertexCount))
            } else this.create((() => (FF.applyToMesh(AF), FF)))
          }))), this.materials) {
          const FF = 0 === IF.mode ? zc.e.PointListDrawMode : zc.e.TriangleFillMode,
            cF = null === IF.material ? null : this.asset.model.materials[IF.material];
          sF.push(this.loadMaterial(cF, FF, (FF => {
            AF.material = FF
          })))
        }
        return Vc(AF, FF), KF(AF), Promise.all(sF).then((() => AF))
      }
      loadMaterial(FF, cF, IF) {
        var KF;
        const sF = `${null!==(KF=null===FF||void 0===FF?void 0:FF.index)&&void 0!==KF?KF:"default"}:${cF}`;
        let AF = this.materialData.get(sF);
        return AF || (AF = this.createMaterial(FF, cF), this.materialData.set(sF, AF)), IF(AF.material), AF.promise
      }
      createMaterial(FF, cF) {
        const IF = FF ? FF.name || `material${FF.index}` : "__GLTFLoader._default",
          {
            style: KF,
            unlit: sF
          } = this.materials;
        let AF;
        const uF = this.create((() => {
          const uF = (0, Sc.e)({
            name: IF,
            bB: this.bB,
            sets: {
              ...(0, ic.d)(this.asset, FF, KF, sF),
              fillMode: cF
            },
            unrendered: !0
          });
          return AF = uF.model, uF.mirror
        }));
        let iF = Promise.resolve();
        if (FF) {
          const cF = `/materials/${FF.index}`,
            KF = AF.diffuseTexture;
          if (KF && !KF.mirror) iF = new Promise((FF => setTimeout(FF)));
          else if (KF) {
            const sF = KF.mirror;
            sF._parentContainer = this.container, sF.name = `${IF} (Base Color)`, Vc(sF, `${cF}${FF.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(sF), iF = (0, Bc.C)(KF)
          }
          tc(uF, FF.extras), Vc(uF, cF)
        }
        return this.tree.materials.push(uF), {
          material: uF,
          promise: iF
        }
      }
    }

    function Mc() {
      kc.f.dracoDecodes = pF.decodes, kc.f.dracoWorkersStarted = pF.workersStarted, kc.f.dracoMostWorkers = pF.mostWorkers
    }
    async function ec(FF, cF, IF, sF, AF) {
      try {
        return await async function(FF, cF, IF, sF, AF, uF) {
          var iF;
          let bF;
          const oF = null === (iF = (0, Jc.h)()) || void 0 === iF ? void 0 : iF.UG,
            rF = null !== oF && void 0 !== oF && oF.tz && cF === oF.vN() ? oF : null,
            GF = AF && !rF;
          return await sc(FF, cF, IF, sF, KF.c, (FF => (bF = new pc(cF, GF), new fc(FF, cF, bF, GF, new rc(cF, sF), uF, rF).load())), !AF), bF
        }(FF, cF, IF, CF, sF, AF)
      } finally {
        Mc()
      }
    }
    async function Dc(FF, cF, IF, sF) {
      try {
        return await sc(FF, cF, IF, CF, KF.c, (FF => sF(FF, new rc(cF, CF))))
      } finally {
        Mc()
      }
    }
    Gc = iF, JF || (JF = {
      scriptUrl: new URL(Gc.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(Gc.wasmBinaryUrl, location.href).href
    })
  },
  38730: FF => {
    FF.exports = function(FF, cF, IF, KF) {
      var sF = self || window;
      try {
        try {
          var AF;
          try {
            AF = new sF.Blob([FF])
          } catch (oF) {
            (AF = new(sF.BlobBuilder || sF.WebKitBlobBuilder || sF.MozBlobBuilder || sF.MSBlobBuilder)).append(FF), AF = AF.getBlob()
          }
          var uF = sF.URL || sF.webkitURL,
            iF = uF.createObjectURL(AF),
            bF = new sF[cF](iF, IF);
          return uF.revokeObjectURL(iF), bF
        } catch (oF) {
          return new sF[cF]("data:application/javascript,".concat(encodeURIComponent(FF)), IF)
        }
      } catch (oF) {
        if (!KF) throw Error("Inline worker is not supported");
        return new sF[cF](KF, IF)
      }
    }
  },
  56363: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  56358: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);