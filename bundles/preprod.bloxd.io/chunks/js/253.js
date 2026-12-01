export const id = 253;
export const ids = [253];
export const modules = {
  54924: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      loadGlbAsset: () => Qj,
      loadGlbTree: () => Xj
    });
    var HF = pF(40227),
      oF = pF(121),
      vF = pF(1329);

    function WF(FF) {
      return (0, oF.isDiscordClient)() ? `https://${vF.b.discordDomain}/${FF.href}` : FF.href
    }
    const tF = {
      scriptUrl: WF(new pF.U(pF(54932))),
      wasmBinaryUrl: WF(new pF.U(pF(54936)))
    };
    var KF = pF(2533),
      zF = pF(38235),
      CF = pF.n(zF);

    function qF() {
      return CF()('(()=>{class FF extends Error{}function jF(jF,pF){const HF=jF._malloc(pF);if(0===HF)throw new FF(`Draco: the decoder\'s heap refused ${pF} bytes`);return HF}function pF(pF,HF,oF,vF){let WF=null,tF=null,KF=null;try{WF=new pF.Decoder,tF=new pF.DecoderBuffer,tF.Init(HF,HF.byteLength);let zF=0;const CF=WF.GetEncodedGeometryType(tF);if(CF===pF.TRIANGULAR_MESH){const jF=new pF.Mesh;KF=jF;const HF=WF.DecodeBufferToMesh(tF,jF);if(!HF.ok()||0===jF.ptr)throw new FF(HF.error_msg());zF=3*jF.num_faces()}else{if(CF!==pF.POINT_CLOUD)throw new FF(`Draco: Cannot decode invalid geometry type ${CF}`);{const jF=new pF.PointCloud;KF=jF;const HF=WF.DecodeBufferToPointCloud(tF,jF);if(!HF.ok()||!jF.ptr)throw new FF(HF.error_msg())}}const qF=KF.num_points();if(qF!==vF.vertices||zF!==vF.indices)throw new FF(`Draco: decoded ${qF} vertices and ${zF} indices, the accessors declare ${vF.vertices} and ${vF.indices}`);const gF=function(FF){return{[FF.DT_FLOAT32]:Float32Array,[FF.DT_INT8]:Int8Array,[FF.DT_INT16]:Int16Array,[FF.DT_INT32]:Int32Array,[FF.DT_UINT8]:Uint8Array,[FF.DT_UINT16]:Uint16Array,[FF.DT_UINT32]:Uint32Array}}(pF),iF=[];for(const jF of Object.keys(oF)){const pF=oF[jF],HF=vF.components[jF],tF=WF.GetAttributeByUniqueId(KF,pF);if(!tF||0===tF.ptr)throw new FF(`Draco: no attribute with id ${pF} (${jF})`);const zF=tF.data_type();if(!gF[zF])throw new FF(`Draco: Cannot decode invalid data type ${zF}`);if(tF.num_components()!==HF)throw new FF(`Draco: ${jF} decodes to ${tF.num_components()} components, its accessor declares ${HF}`);iF.push([jF,tF,gF[zF]])}let lF=null;if(CF===pF.TRIANGULAR_MESH){const FF=4*zF,HF=jF(pF,FF);try{WF.GetTrianglesUInt32Array(KF,FF,HF),lF=new Uint32Array(zF),lF.set(new Uint32Array(pF.HEAPF32.buffer,HF,zF))}finally{pF._free(HF)}}const sF=[];for(const[FF,HF,oF]of iF){const vF=HF.num_components(),tF=qF*vF,zF=tF*oF.BYTES_PER_ELEMENT,CF=jF(pF,zF);try{WF.GetAttributeDataArrayForAllPoints(KF,HF,HF.data_type(),zF,CF),sF.push({kind:FF,data:new oF(pF.HEAPF32.buffer,CF,tF).slice(),size:vF,byteOffset:HF.byte_offset(),byteStride:HF.byte_stride(),normalized:HF.normalized()})}finally{pF._free(CF)}}return{indices:lF,attributes:sF,totalVertices:qF}}finally{KF&&pF.destroy(KF),tF&&pF.destroy(tF),WF&&pF.destroy(WF)}}const HF=self;let oF=null;self.onmessage=FF=>{let{data:jF}=FF;if("init"===jF.id){try{importScripts(jF.url),oF=DracoDecoderModule({wasmBinary:jF.wasmBinary}),HF.postMessage({id:"initDone"})}catch(zF){HF.postMessage({id:"initError",message:zF instanceof Error?zF.message:String(zF)})}return}const{seq:vF,data:WF,attributeIds:tF,expected:KF}=jF;oF?oF.then((FF=>{try{const jF=pF(FF,WF,tF,KF),oF=jF.attributes.map((FF=>FF.data.buffer));jF.indices&&oF.push(jF.indices.buffer),HF.postMessage({id:"decoded",seq:vF,...jF},oF)}catch(zF){HF.postMessage({id:"decodeError",seq:vF,message:zF instanceof Error?zF.message:String(zF)})}}),(FF=>{HF.postMessage({id:"decodeError",seq:vF,message:FF instanceof Error?FF.message:String(FF)})})):HF.postMessage({id:"decodeError",seq:vF,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, pF.p + "dracoDecode.worker.4e042670.worker.js")
    }
    var gF = pF(84),
      iF = pF(5517),
      lF = pF(317);
    const sF = 2;
    const ZF = 1e3;
    let yF = null,
      JF = null;
    const RF = [],
      DF = [];
    let hF = 0;
    const bF = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let OF = null;

    function YF() {
      if (!yF) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: FF,
        wasmBinaryUrl: jF
      } = yF;
      return JF ??= (0, KF.J)(jF), JF.catch((() => {
        JF = null
      })), bF.workersStarted++, Promise.all([JF, (0, lF.n)()]).then((jF => {
        let [pF] = jF;
        return new Promise(((jF, HF) => {
          const oF = new qF;
          oF.onerror = FF => {
            oF.onmessage = null, oF.onerror = null, oF.terminate(), HF(new Error("Draco: the decode worker failed to start" + (FF.message ? `: ${FF.message}` : " (its script did not load)")))
          }, oF.onmessage = FF => {
            let {
              data: pF
            } = FF;
            oF.onmessage = null, oF.onerror = null, "initDone" === pF.id ? jF(oF) : (oF.terminate(), HF(new Error(`Draco: ${"initError"===pF.id?pF.message:"the worker did not start"}`)))
          };
          const vF = pF.slice().buffer,
            WF = {
              id: "init",
              url: FF,
              wasmBinary: vF
            };
          oF.postMessage(WF, [vF])
        }))
      }))
    }

    function XF(FF) {
      const jF = RF.indexOf(FF); - 1 !== jF && RF.splice(jF, 1);
      const pF = DF.shift();
      pF && mF(pF)
    }

    function QF(FF, jF) {
      FF.busy = !0, FF.releaseTimer && (clearTimeout(FF.releaseTimer), FF.releaseTimer = null);
      FF.worker.then((pF => {
        const HF = hF++;
        pF.onmessage = oF => {
          let {
            data: vF
          } = oF;
          if (("decoded" === vF.id || "decodeError" === vF.id) && vF.seq === HF) {
            if (pF.onmessage = null, pF.onerror = null, "decoded" === vF.id) return bF.decodes++, jF.resolve({
              indices: vF.indices,
              attributes: vF.attributes,
              totalVertices: vF.totalVertices
            }), void(() => {
              const jF = DF.shift();
              jF ? QF(FF, jF) : (FF.busy = !1, FF.releaseTimer = setTimeout((() => {
                const jF = RF.indexOf(FF); - 1 !== jF && RF.splice(jF, 1), FF.worker.then((FF => {
                  FF.terminate()
                }))
              }), ZF))
            })();
            pF.terminate(), jF.reject(new Error(vF.message)), XF(FF)
          }
        }, pF.onerror = HF => {
          pF.onmessage = null, pF.onerror = null, pF.terminate(), jF.reject(new Error(`Draco: the decode worker failed: ${HF.message}`)), XF(FF)
        };
        const oF = {
          id: "decode",
          seq: HF,
          data: jF.data,
          attributeIds: jF.attributeIds,
          expected: jF.expected
        };
        pF.postMessage(oF, [jF.data.buffer])
      }), (pF => {
        jF.reject(pF instanceof Error ? pF : new Error(String(pF))), XF(FF)
      }))
    }

    function mF(FF) {
      const jF = RF.find((FF => !FF.busy));
      if (jF) QF(jF, FF);
      else {
        if (OF ??= (0, iF.i)() ? 1 : function(FF, jF) {
            const pF = FF ? Math.max(1, Math.min(Math.floor(.5 * FF), 4)) : 1;
            return jF ? Math.min(pF, sF) : pF
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, gF.isMobile)()), RF.length < OF) {
          const jF = {
            worker: YF(),
            busy: !0,
            releaseTimer: null
          };
          return RF.push(jF), bF.mostWorkers = Math.max(bF.mostWorkers, RF.length), void QF(jF, FF)
        }
        DF.push(FF)
      }
    }

    function IF(FF, jF, pF) {
      return new Promise(((HF, oF) => {
        mF({
          data: new Int8Array(FF.buffer, FF.byteOffset, FF.byteLength).slice(),
          attributeIds: jF,
          expected: pF,
          resolve: HF,
          reject: oF
        })
      }))
    }
    var MF = pF(39676),
      TF = pF(39687),
      LF = pF(36246),
      xF = pF(36242);
    const fF = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function aF(FF) {
      const jF = (0, xF.j)(FF.byteLength);
      if (jF) throw new LF.m(jF);
      const {
        json: pF,
        bin: HF
      } = (0, LF.z)(FF), oF = (0, xF.f)(pF, HF);
      if (oF) throw new LF.m(oF);
      try {
        return function(FF, jF) {
          var pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF;
          const yF = new Map,
            JF = pF => {
              let HF = yF.get(pF);
              if (!HF) {
                var oF;
                const vF = FF.bufferViews[pF],
                  WF = null !== (oF = vF.byteOffset) && void 0 !== oF ? oF : 0;
                HF = {
                  index: pF,
                  bytes: jF.subarray(WF, WF + vF.byteLength),
                  byteStride: vF.byteStride
                }, yF.set(pF, HF)
              }
              return HF
            },
            RF = new Map,
            DF = jF => {
              let pF = RF.get(jF);
              if (!pF) {
                var HF;
                const oF = FF.accessors[jF];
                pF = {
                  index: jF,
                  count: oF.count,
                  type: oF.type,
                  numComponents: LF.p[oF.type],
                  componentType: oF.componentType,
                  normalized: null !== (HF = oF.normalized) && void 0 !== HF && HF,
                  byteOffset: oF.byteOffset,
                  bufferView: void 0 === oF.bufferView ? null : JF(oF.bufferView),
                  min: oF.min,
                  max: oF.max
                }, RF.set(jF, pF)
              }
              return pF
            },
            hF = null !== (pF = null === (HF = FF.extensionsUsed) || void 0 === HF ? void 0 : HF.includes("KHR_draco_mesh_compression")) && void 0 !== pF && pF,
            bF = (null !== (oF = FF.meshes) && void 0 !== oF ? oF : []).map(((jF, pF) => {
              const HF = jF.primitives.map(((jF, pF) => {
                var HF, oF, vF;
                const WF = hF ? null === (HF = jF.extensions) || void 0 === HF ? void 0 : HF.KHR_draco_mesh_compression : void 0;
                let tF = null;
                const KF = [];
                if (WF) {
                  const pF = {
                    vertices: FF.accessors[jF.attributes.POSITION].count,
                    indices: void 0 === jF.indices ? 0 : FF.accessors[jF.indices].count,
                    components: {}
                  };
                  tF = {
                    bufferView: JF(WF.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: pF
                  };
                  for (const [HF, oF] of LF.h) {
                    const vF = WF.attributes[HF];
                    if (void 0 === vF) continue;
                    tF.attributeIds[oF] = vF;
                    const KF = jF.attributes[HF];
                    var zF;
                    if (void 0 !== KF) tF.normalized[oF] = null !== (zF = FF.accessors[KF].normalized) && void 0 !== zF && zF, pF.components[oF] = LF.p[FF.accessors[KF].type]
                  }
                } else
                  for (const [FF, CF] of LF.h) {
                    const pF = jF.attributes[FF];
                    void 0 !== pF && KF.push({
                      semantic: FF,
                      kind: CF,
                      accessor: DF(pF)
                    })
                  }
                return {
                  index: pF,
                  mode: null !== (oF = jF.mode) && void 0 !== oF ? oF : 4,
                  attributes: KF,
                  indices: WF || void 0 === jF.indices ? null : DF(jF.indices),
                  position: void 0 === jF.attributes.POSITION ? null : DF(jF.attributes.POSITION),
                  material: null !== (vF = jF.material) && void 0 !== vF ? vF : null,
                  draco: tF
                }
              }));
              return {
                index: pF,
                name: jF.name,
                primitives: HF,
                extras: jF.extras
              }
            })),
            OF = (null !== (vF = FF.nodes) && void 0 !== vF ? vF : []).map(((FF, jF) => {
              var pF, HF;
              return {
                index: jF,
                name: FF.name,
                children: null !== (pF = FF.children) && void 0 !== pF ? pF : [],
                mesh: null !== (HF = FF.mesh) && void 0 !== HF ? HF : null,
                translation: FF.translation,
                rotation: FF.rotation,
                scale: FF.scale,
                hasCamera: void 0 !== FF.camera,
                extras: FF.extras
              }
            })),
            YF = null !== (WF = null === (tF = FF.extensionsUsed) || void 0 === tF ? void 0 : tF.includes("KHR_materials_unlit")) && void 0 !== WF && WF,
            XF = null !== (KF = null === (zF = FF.extensionsUsed) || void 0 === zF ? void 0 : zF.includes("KHR_texture_transform")) && void 0 !== KF && KF,
            QF = (null !== (CF = FF.materials) && void 0 !== CF ? CF : []).map(((FF, jF) => {
              var pF, HF, oF, vF;
              const WF = FF.pbrMetallicRoughness,
                tF = null === WF || void 0 === WF ? void 0 : WF.baseColorTexture;
              return {
                index: jF,
                name: FF.name,
                extras: FF.extras,
                unlit: YF && void 0 !== (null === (pF = FF.extensions) || void 0 === pF ? void 0 : pF.KHR_materials_unlit),
                pbr: WF ? {
                  baseColorFactor: WF.baseColorFactor,
                  metallicFactor: WF.metallicFactor,
                  roughnessFactor: WF.roughnessFactor
                } : null,
                baseColorTexture: tF ? {
                  texture: tF.index,
                  transform: XF && (null === (HF = tF.extensions) || void 0 === HF ? void 0 : HF.KHR_texture_transform) || null
                } : null,
                emissiveFactor: FF.emissiveFactor,
                alphaMode: null !== (oF = FF.alphaMode) && void 0 !== oF ? oF : "OPAQUE",
                alphaCutoff: FF.alphaCutoff,
                doubleSided: null !== (vF = FF.doubleSided) && void 0 !== vF && vF
              }
            })),
            mF = (null !== (qF = FF.textures) && void 0 !== qF ? qF : []).map(((jF, pF) => {
              var HF, oF;
              const vF = void 0 === jF.sampler ? fF : {
                index: jF.sampler,
                ...null === (HF = FF.samplers) || void 0 === HF ? void 0 : HF[jF.sampler]
              };
              return {
                index: pF,
                sampler: {
                  index: vF.index,
                  magFilter: vF.magFilter,
                  minFilter: vF.minFilter,
                  wrapS: vF.wrapS,
                  wrapT: vF.wrapT
                },
                image: null !== (oF = jF.source) && void 0 !== oF ? oF : -1
              }
            })),
            IF = (null !== (gF = FF.images) && void 0 !== gF ? gF : []).map(((FF, jF) => ({
              index: jF,
              name: FF.name,
              mimeType: FF.mimeType,
              bufferView: JF(FF.bufferView)
            }))),
            MF = null !== (iF = (0, LF.x)(FF)) && void 0 !== iF ? iF : 0;
          return {
            json: FF,
            rootNodes: null !== (lF = null === (sF = FF.scenes) || void 0 === sF || null === (ZF = sF[MF]) || void 0 === ZF ? void 0 : ZF.nodes) && void 0 !== lF ? lF : [],
            nodes: OF,
            meshes: bF,
            materials: QF,
            textures: mF,
            images: IF
          }
        }(pF, HF)
      } catch (vF) {
        throw vF instanceof LF.l ? vF : new LF.l(`reading the GLB failed: ${vF instanceof Error?vF.message:String(vF)}`)
      }
    }
    async function VF(FF, jF) {
      var pF, HF;
      const oF = FF.draco;
      if (!oF) throw new LF.l("not a Draco primitive");
      let vF;
      try {
        vF = await jF(oF.bufferView.bytes, oF.attributeIds, oF.expected)
      } catch (zF) {
        throw new LF.l(`Draco decoding failed: ${zF instanceof Error?zF.message:String(zF)}`)
      }
      const {
        vertices: WF,
        indices: tF,
        components: KF
      } = oF.expected;
      if (vF.totalVertices !== WF || (null !== (pF = null === (HF = vF.indices) || void 0 === HF ? void 0 : HF.length) && void 0 !== pF ? pF : 0) !== tF || vF.attributes.some((FF => FF.size !== KF[FF.kind] || FF.data.length !== WF * FF.size))) throw new LF.l("Draco decoding gave other counts than the accessors declare");
      for (const CF of vF.attributes) {
        const FF = oF.normalized[CF.kind];
        void 0 !== FF && (CF.normalized = FF)
      }
      return vF
    }
    const EF = new WeakMap;

    function dF(FF, jF) {
      var pF;
      const HF = null !== (pF = EF.get(FF)) && void 0 !== pF ? pF : jF(FF);
      return EF.set(FF, HF), HF
    }

    function nF(FF) {
      const jF = FF.bufferView,
        pF = 5125 === FF.componentType ? Uint32Array : Uint16Array,
        HF = jF.bytes.buffer,
        oF = jF.bytes.byteOffset + (FF.byteOffset || 0);
      return oF % pF.BYTES_PER_ELEMENT !== 0 ? new pF(HF.slice(oF, oF + FF.count * pF.BYTES_PER_ELEMENT), 0) : new pF(HF, oF, FF.count)
    }

    function BF(FF, jF) {
      if (FF.min && FF.max) return [new Float64Array(FF.min), new Float64Array(FF.max)];
      const pF = jF.find((FF => {
          let {
            kind: jF
          } = FF;
          return "position" === jF
        })),
        HF = pF ? (0, TF.j)(pF, FF.count) : new Float32Array(0);
      return (0, TF.t)(HF.length / 3, ((FF, jF) => HF[3 * FF + jF]))
    }

    function AF(FF) {
      const jF = FF.attributes.map((FF => {
          var jF, pF;
          let {
            kind: HF,
            accessor: oF
          } = FF;
          const {
            bufferView: vF,
            numComponents: WF
          } = oF;
          if (!vF) {
            return {
              kind: HF,
              data: dF(oF, (() => new Float32Array(WF * oF.count))),
              offset: 0,
              stride: 4 * WF,
              components: WF,
              glType: 5126,
              isNormalized: !1
            }
          }
          const tF = null !== (jF = vF.byteStride) && void 0 !== jF ? jF : WF * LF.d[oF.componentType];
          return {
            kind: HF,
            data: vF.bytes,
            offset: null !== (pF = oF.byteOffset) && void 0 !== pF ? pF : 0,
            stride: tF,
            components: WF,
            glType: oF.componentType,
            isNormalized: oF.normalized
          }
        })),
        pF = FF.indices,
        HF = pF && dF(pF, nF),
        oF = FF.position;
      return new TF.g(jF, HF, oF.count, ...BF(oF, jF))
    }
    const UF = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function eF(FF, jF) {
      const pF = jF.attributes.map((FF => {
        let {
          kind: jF,
          data: pF,
          size: HF,
          byteOffset: oF,
          byteStride: vF,
          normalized: WF
        } = FF;
        return {
          kind: jF,
          data: pF,
          offset: oF,
          stride: vF,
          components: HF,
          glType: 5120 + UF.indexOf(pF.constructor),
          isNormalized: WF
        }
      }));
      return new TF.g(pF, jF.indices, jF.totalVertices, ...BF(FF.position, pF))
    }

    function GF(FF) {
      const jF = FF.lastIndexOf("/");
      return jF < 0 ? FF : FF.substring(jF + 1)
    }

    function SF(FF) {
      const jF = FF.lastIndexOf("/");
      return jF < 0 ? "" : FF.substring(0, jF + 1)
    }

    function wF(FF) {
      return FF.name || `node${FF.index}`
    }
    const cF = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      uF = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      rF = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function kF(FF) {
      var jF, pF, HF, oF;
      const vF = null !== (jF = FF.minFilter) && void 0 !== jF ? jF : 9987;
      return 9729 === (null !== (pF = FF.magFilter) && void 0 !== pF ? pF : 9729) ? null !== (HF = uF[vF]) && void 0 !== HF ? HF : 3 : null !== (oF = rF[vF]) && void 0 !== oF ? oF : 4
    }
    const PF = {
      33071: 0,
      33648: 2
    };

    function NF(FF) {
      var jF;
      return null !== (jF = PF[null !== FF && void 0 !== FF ? FF : 10497]) && void 0 !== jF ? jF : 1
    }

    function Fj(FF) {
      return 9728 === FF.minFilter || 9729 === FF.minFilter
    }

    function jj(FF) {
      var jF, pF, HF;
      const oF = Float64Array.from(null !== (jF = FF.scale) && void 0 !== jF ? jF : [1, 1, 1]);
      return FF.hasCamera && (oF[0] = -1), {
        translation: Float64Array.from(null !== (pF = FF.translation) && void 0 !== pF ? pF : [0, 0, 0]),
        rotation: Float64Array.from(null !== (HF = FF.rotation) && void 0 !== HF ? HF : [0, 0, 0, 1]),
        scale: oF
      }
    }

    function pj(FF, jF) {
      let {
        translation: pF,
        rotation: HF,
        scale: oF
      } = FF;
      const vF = new Float32Array(16);
      return (0, MF.d)(oF, 0, HF, 0, pF, 0, vF), jF && (0, MF.m)(vF, jF, 0, vF), vF
    }
    class Hj {
      constructor(FF, jF, pF, HF) {
        this.model = FF, this.decode = jF, this.fileInfo = pF, this.uniqueRootUrl = HF, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const oF = new Set,
          vF = (jF, pF) => {
            const HF = FF.nodes[jF];
            if (this.parents.has(HF)) throw new LF.l(`/nodes/${jF}: Invalid recursive node hierarchy`);
            this.parents.set(HF, pF);
            const WF = null === HF.mesh ? [] : FF.meshes[HF.mesh].primitives,
              tF = WF.map((FF => {
                const jF = WF.length > 1;
                return {
                  name: jF ? `${wF(HF)}_primitive${FF.index}` : wF(HF),
                  node: HF,
                  primitive: FF,
                  part: jF,
                  geometry: null
                }
              }));
            this.uses.set(HF, tF);
            const KF = null !== HF.mesh && oF.has(HF.mesh);
            oF.add(HF.mesh), this.own.set(HF, KF ? [] : tF);
            for (const FF of HF.children) vF(FF, HF)
          };
        for (const WF of FF.rootNodes) vF(WF, null);
        this.primitives = FF.nodes.flatMap((FF => {
          var jF;
          return null !== (jF = this.own.get(FF)) && void 0 !== jF ? jF : []
        }))
      }
      decodeGeometries() {
        const FF = new Map;
        return Promise.all(this.primitives.map((async jF => {
          const {
            primitive: pF
          } = jF, HF = pF.draco;
          let oF = HF ? FF.get(HF.bufferView.index) : Promise.resolve(AF(pF));
          oF || (oF = VF(pF, this.decode).then((FF => eF(pF, FF))), FF.set(HF.bufferView.index, oF)), jF.geometry = await oF
        })))
      }
      parentOf(FF) {
        var jF;
        return null !== (jF = this.parents.get(FF)) && void 0 !== jF ? jF : null
      }
      meshesUnder(FF) {
        const jF = this.model.nodes.filter((FF => this.uses.has(FF)));
        for (const HF of jF) {
          const jF = this.uses.get(HF),
            pF = jF.find((jF => jF.name === FF));
          if (pF) return 1 === jF.length ? this.subtree(HF) : this.own.get(HF).includes(pF) ? [pF] : []
        }
        const pF = jF.find((jF => 1 !== this.uses.get(jF).length && wF(jF) === FF));
        return pF ? this.subtree(pF) : null
      }
      subtree(FF) {
        return [...this.own.get(FF), ...FF.children.flatMap((FF => this.subtree(this.model.nodes[FF])))]
      }
      worldMatrix(FF, jF, pF) {
        let HF = pj(jj(jF ? cF : {}), null);
        const oF = [];
        for (let WF = FF.part ? FF.node : this.parentOf(FF.node); WF; WF = this.parentOf(WF)) oF.unshift(WF);
        for (const WF of oF) HF = pj(jj(WF), HF);
        const vF = jj(FF.part ? {} : FF.node);
        return void 0 !== pF && vF.scale.fill(pF), pj(vF, HF)
      }
      floats(FF) {
        const {
          vertexAttributes: jF,
          vertexCount: pF
        } = FF.geometry;
        return new Map(jF.map((FF => [FF.kind, (0, TF.j)(FF, pF)])))
      }
      imageUrl(FF) {
        return function(FF, jF, pF) {
          let {
            name: HF
          } = jF;
          return `data:${FF}${HF}#image${pF}`
        }(this.uniqueRootUrl, this.fileInfo, FF)
      }
      textureDesc(FF, jF) {
        var pF;
        let {
          texture: HF,
          transform: oF
        } = FF;
        const {
          sampler: vF,
          image: WF
        } = this.model.textures[HF], {
          bufferView: tF,
          mimeType: KF,
          name: zF
        } = this.model.images[WF], CF = oF && {
          ...oF.offset ? {
            uOffset: oF.offset[0],
            vOffset: oF.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...oF.rotation ? {
            wAng: -oF.rotation
          } : {},
          ...oF.scale ? {
            uScale: oF.scale[0],
            vScale: oF.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(WF),
          noMipmap: Fj(vF),
          invertY: !1,
          samplingMode: kF(vF),
          data: {
            bytes: tF.bytes,
            mimeType: KF,
            label: zF,
            context: `/textures/${HF}`
          },
          sets: {
            wrapU: NF(vF.wrapS),
            wrapV: NF(vF.wrapT),
            ...CF,
            coordinatesIndex: null !== (pF = null === oF || void 0 === oF ? void 0 : oF.texCoord) && void 0 !== pF ? pF : 0,
            hasAlpha: jF
          }
        }
      }
    }
    async function oj(FF, jF, pF, HF, oF, vF) {
      let WF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const tF = function(FF, jF, pF) {
          return "string" !== typeof jF ? {
            url: "",
            rootUrl: FF,
            name: pF()
          } : jF ? jF.startsWith("data:") ? {
            url: jF,
            rootUrl: FF,
            name: ""
          } : FF ? {
            url: FF + jF,
            rootUrl: FF,
            name: jF
          } : {
            url: jF,
            rootUrl: SF(jF),
            name: GF(jF)
          } : {
            url: FF,
            rootUrl: SF(FF),
            name: GF(FF)
          }
        }(pF, FF, oF),
        KF = {};
      jF.addPendingData(KF);
      try {
        const pF = aF(await async function(FF, jF) {
            return "string" !== typeof jF ? jF : FF.url.startsWith("data:") ? (0, LF.q)(FF.url) : await (0, LF.u)(FF.url)
          }(tF, FF)),
          KF = new Hj(pF, HF, tF, function(FF, jF) {
            let {
              rootUrl: pF,
              name: HF
            } = FF;
            return !pF.startsWith("file:") && HF ? pF : `${pF}${jF()}/`
          }(tF, oF));
        return await vF(KF), jF.importedMeshesFiles && (jF.loadingPluginName = "hV", WF && jF.importedMeshesFiles.push(tF.url)), KF
      } finally {
        jF.removePendingData(KF)
      }
    }
    var vj = pF(39800),
      Wj = pF(39661),
      tj = pF(40217);

    function Kj(FF) {
      if (null === FF || void 0 === FF || !FF.min || !FF.max) return null;
      const [jF, pF, HF] = FF.min, [oF, vF, WF] = FF.max, {
        BoundingInfo: tF,
        wl: KF
      } = (0, vj.c)();
      return new tF(new KF(jF, pF, HF), new KF(oF, vF, WF))
    }

    function zj(FF) {
      (0, Wj.h)(FF) || (FF.geometry && FF.geometry.useBoundingInfoFromGeometry ? FF._updateBoundingInfo() : FF.refreshBoundingInfo(!0, !0))
    }
    class Cj {
      constructor(FF, jF) {
        this.CZ = FF, this.decode = jF, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(FF) {
        let jF = this.viewData.get(FF.index);
        return jF || (jF = this.bufferData.then((() => FF.bytes)), this.viewData.set(FF.index, jF)), jF
      }
      viewBuffer(FF) {
        let jF = this.viewBuffers.get(FF.index);
        return jF || (jF = this.viewBytes(FF).then((FF => new((0, vj.c)().oq)(this.CZ.Gl(), FF, !1))), this.viewBuffers.set(FF.index, jF)), jF
      }
      vertexBuffer(FF, jF) {
        const {
          kind: pF,
          data: HF
        } = jF, oF = `${FF.index}:${pF}`;
        let vF = this.vertexBuffers.get(oF);
        if (!vF) {
          const WF = FF.bufferView;
          vF = WF ? this.viewBuffer(WF).then((FF => this.layoutVertexBuffer(FF, jF))) : Promise.resolve(HF).then((FF => new((0, vj.c)().VertexBuffer)(this.CZ.Gl(), FF, pF, !1))), this.vertexBuffers.set(oF, vF)
        }
        return vF
      }
      layoutVertexBuffer(FF, jF) {
        let {
          kind: pF,
          offset: HF,
          stride: oF,
          components: vF,
          glType: WF,
          isNormalized: tF
        } = jF;
        const KF = this.CZ.Gl();
        return new((0, vj.c)().VertexBuffer)(KF, FF, pF, !1, void 0, oF, void 0, HF, vF, WF, tF, !0, void 0, !0)
      }
      load(FF, jF, pF) {
        const HF = (0, Wj.h)(pF),
          oF = FF => {
            HF || (pF._delayInfo = pF._delayInfo || [], -1 === pF._delayInfo.indexOf(FF) && pF._delayInfo.push(FF))
          },
          vF = jF.draco;
        if (vF) {
          for (const FF in vF.attributeIds) oF(FF);
          let WF = this.dracoGeometry.get(vF.bufferView.index);
          return WF || (WF = this.viewBytes(vF.bufferView).then((async () => {
            let oF;
            try {
              oF = await VF(jF, this.decode)
            } catch (KF) {
              throw new LF.l(`${FF}: ${KF instanceof Error?KF.message:String(KF)}`)
            }
            const vF = eF(jF, oF);
            if (HF) return vF;
            const WF = Kj(jF.position),
              tF = new((0, vj.c)().MirroredGeometry)(pF.name, this.CZ);
            WF && (tF._boundingInfo = WF, tF.useBoundingInfoFromGeometry = !0), vF.indexData && tF.setIndices(vF.indexData);
            for (const FF of vF.vertexAttributes) tF.setVerticesBuffer(this.layoutVertexBuffer(FF.data, FF), vF.vertexCount);
            return tF.link(vF), tF
          })), this.dracoGeometry.set(vF.bufferView.index, WF)), WF
        }
        const WF = [],
          tF = AF(jF);
        if (HF) return pF.isUnIndexed = !tF.indexData, pF.hasVertexAlpha = (0, tj.e)(jF), Promise.resolve(tF);
        const KF = new((0, vj.c)().MirroredGeometry)(pF.name, this.CZ),
          {
            indexData: zF
          } = tF;
        zF ? WF.push(this.viewBytes(jF.indices.bufferView).then((() => {
          KF.setIndices(zF)
        }))) : pF.isUnIndexed = !0;
        for (const [CF, {
            kind: qF,
            accessor: gF
          }] of jF.attributes.entries()) oF(qF), WF.push(this.vertexBuffer(gF, tF.vertexAttributes[CF]).then((FF => {
          if ("position" === FF.getKind()) {
            const FF = Kj(gF);
            FF && (KF._boundingInfo = FF, KF.useBoundingInfoFromGeometry = !0)
          }
          KF.setVerticesBuffer(FF, tF.vertexCount)
        })));
        return (0, tj.e)(jF) && (pF.hasVertexAlpha = !0), Promise.all(WF).then((() => (KF.link(tF), KF)))
      }
    }
    var qj, gj = pF(39590),
      ij = pF(39408),
      lj = pF(40224),
      sj = pF(39499),
      Zj = pF(39570),
      yj = pF(2511),
      Jj = pF(39538);

    function Rj(FF, jF) {
      FF.metadata = FF.metadata || {};
      const pF = FF._internalMetadata = FF._internalMetadata || {},
        HF = pF.hV = pF.hV || {};
      (HF.pointers = HF.pointers || []).push(jF)
    }

    function Dj(FF, jF) {
      if (jF && Object.keys(jF).length > 0) {
        const pF = FF.metadata = FF.metadata || {};
        (pF.hV = pF.hV || {}).extras = jF
      }
    }

    function hj(FF, jF) {
      jF.position = FF.translation ? ij.wl.FromArray(FF.translation) : ij.wl.Zero(), jF.rotationQuaternion = FF.rotation ? ij.Quaternion.FromArray(FF.rotation) : ij.Quaternion.Identity(), jF.Xq = FF.scale ? ij.wl.FromArray(FF.scale) : ij.wl.One()
    }
    class bj {
      constructor(FF, jF) {
        if (this.CZ = FF, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, jF) {
          const jF = FF.Gl(),
            pF = FF.aE.add((() => {
              this.dispose()
            })),
            HF = jF.el.add((() => {
              for (const FF of [...this.geometries, ...this.meshes, ...this.textures]) FF._rebuild()
            }));
          this.release = () => {
            FF.aE.remove(pF), jF.el.remove(HF)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const FF of this.meshes) this.CZ.ZvF(FF);
          for (const FF of this.materials) this.CZ.addMaterial(FF);
          for (const FF of this.geometries) this.CZ.addGeometry(FF);
          for (const FF of this.transformNodes) this.CZ.addTransformNode(FF);
          for (const FF of this.textures) this.CZ.addTexture(FF)
        }
      }
      dispose() {
        var FF;
        for (const jF of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const FF of jF.slice()) FF.dispose();
          jF.length = 0
        }
        null === (FF = this.release) || void 0 === FF || FF.call(this), this.release = null
      }
    }
    class Oj {
      constructor(FF, jF, pF, HF, oF, vF, WF) {
        this.asset = FF, this.CZ = jF, this.tree = pF, this.geometryData = oF, this.materials = vF, this.lite = WF, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = HF ? pF : null
      }
      create(FF) {
        if (this.lite) return FF();
        const jF = this.CZ;
        jF._blockEntityCollection = !!this.container;
        try {
          const jF = FF();
          return this.container && (jF._parentContainer = this.container), jF
        } finally {
          jF._blockEntityCollection = !1
        }
      }
      node(FF, jF) {
        return this.create((() => this.lite ? jF ? (0, lj.h)(this.lite, FF) : (0, lj.w)(this.lite, FF) : jF ? new((0, vj.c)().Mesh)(FF, this.CZ) : new((0, vj.c)().TransformNode)(FF, this.CZ)))
      }
      async load() {
        var FF;
        this.asset.model.json.nodes && this.createRoot();
        const jF = this.lite ? null : this.CZ,
          pF = null !== (FF = null === jF || void 0 === jF ? void 0 : jF.blockMaterialDirtyMechanism) && void 0 !== FF && FF;
        let HF;
        jF && (jF.blockMaterialDirtyMechanism = !0);
        try {
          HF = this.loadScene()
        } finally {
          null === jF || void 0 === jF || jF._forceBlockMaterialDirtyMechanism(pF)
        }
        await HF;
        const {
          root: oF,
          tree: vF
        } = this;
        oF && (oF.gR(!0), vF.meshes.push(oF), vF.rootNodes.push(oF));
        for (const tF of this.asset.model.nodes) {
          const FF = this.nodeObjects.get(tF.index);
          FF && ["TransformNode", "LiteNode"].includes(FF.getClassName()) && vF.transformNodes.push(FF);
          for (const jF of null !== (WF = this.nodePrimitives.get(tF.index)) && void 0 !== WF ? WF : []) {
            var WF;
            vF.meshes.push(jF);
            const FF = jF.geometry;
            FF && !vF.geometries.includes(FF) && vF.geometries.push(FF)
          }
        }
      }
      createRoot() {
        const FF = this.node("__root__", !0);
        this.root = FF, FF.gR(!1), this.CZ.useRightHandedSystem || hj(cF, FF)
      }
      loadScene() {
        const FF = [];
        for (const jF of this.asset.model.rootNodes) FF.push(this.loadNode(this.asset.model.nodes[jF], (FF => {
          FF.parent = this.root
        })));
        return FF.push(Promise.resolve()), Promise.all(FF).then((() => {}))
      }
      loadNode(FF, jF) {
        const pF = `/nodes/${FF.index}`,
          HF = [],
          oF = oF => {
            if (Rj(oF, pF), hj(FF, oF), FF.hasCamera && !this.CZ.useRightHandedSystem) {
              const {
                Xq: FF
              } = oF;
              FF.set(-1, FF.y, FF.z)
            }
            for (const jF of FF.children) HF.push(this.loadNode(this.asset.model.nodes[jF], (FF => {
              FF.parent = oF
            })));
            (pF => {
              Dj(pF, FF.extras), jF(pF)
            })(oF)
          };
        if (null === FF.mesh) {
          const jF = this.node(wF(FF), !1);
          this.nodeObjects.set(FF.index, jF), oF(jF)
        } else {
          const jF = this.asset.model.meshes[FF.mesh];
          HF.push(this.loadMesh(`/meshes/${jF.index}`, FF, jF, oF))
        }
        return Promise.all(HF).then((() => {
          for (const pF of null !== (jF = this.nodePrimitives.get(FF.index)) && void 0 !== jF ? jF : []) {
            var jF;
            zj(pF)
          }
          return this.nodeObjects.get(FF.index)
        }))
      }
      loadMesh(FF, jF, pF, HF) {
        const oF = [],
          vF = wF(jF);
        if (1 === pF.primitives.length) {
          const HF = pF.primitives[0];
          oF.push(this.loadPrimitive(`${FF}/primitives/${HF.index}`, vF, HF, (FF => {
            this.nodeObjects.set(jF.index, FF), this.nodePrimitives.set(jF.index, [FF])
          })))
        } else {
          const HF = this.node(vF, !1);
          this.nodeObjects.set(jF.index, HF);
          const WF = [];
          this.nodePrimitives.set(jF.index, WF);
          for (const jF of pF.primitives) oF.push(this.loadPrimitive(`${FF}/primitives/${jF.index}`, `${vF}_primitive${jF.index}`, jF, (FF => {
            FF.parent = HF, WF.push(FF)
          })))
        }
        const WF = this.nodeObjects.get(jF.index);
        return HF(WF), Promise.all(oF).then((() => WF))
      }
      loadPrimitive(FF, jF, pF, HF) {
        const oF = [],
          vF = this.node(jF, !0);
        if (vF.sideOrientation = this.CZ.useRightHandedSystem ? sj.c.CounterClockWiseSideOrientation : sj.c.ClockWiseSideOrientation, oF.push(this.geometryData.load(FF, pF, vF).then((FF => {
            if ((0, Wj.h)(vF)) {
              var jF, pF;
              const HF = FF;
              vF.replaceModel(HF, Int32Array.of(0, null !== (jF = null === (pF = HF.indexData) || void 0 === pF ? void 0 : pF.length) && void 0 !== jF ? jF : HF.vertexCount, 0, HF.vertexCount))
            } else this.create((() => (FF.applyToMesh(vF), FF)))
          }))), this.materials) {
          const FF = 0 === pF.mode ? sj.c.PointListDrawMode : sj.c.TriangleFillMode,
            jF = null === pF.material ? null : this.asset.model.materials[pF.material];
          oF.push(this.loadMaterial(jF, FF, (FF => {
            vF.material = FF
          })))
        }
        return Rj(vF, FF), HF(vF), Promise.all(oF).then((() => vF))
      }
      loadMaterial(FF, jF, pF) {
        var HF;
        const oF = `${null!==(HF=null===FF||void 0===FF?void 0:FF.index)&&void 0!==HF?HF:"default"}:${jF}`;
        let vF = this.materialData.get(oF);
        return vF || (vF = this.createMaterial(FF, jF), this.materialData.set(oF, vF)), pF(vF.material), vF.promise
      }
      createMaterial(FF, jF) {
        const pF = FF ? FF.name || `material${FF.index}` : "__GLTFLoader._default",
          {
            style: HF,
            unlit: oF
          } = this.materials;
        let vF;
        const WF = this.create((() => {
          const WF = (0, Jj.d)({
            name: pF,
            CZ: this.CZ,
            sets: {
              ...(0, tj.b)(this.asset, FF, HF, oF),
              fillMode: jF
            },
            unrendered: !0
          });
          return vF = WF.model, WF.mirror
        }));
        let tF = Promise.resolve();
        if (FF) {
          const jF = `/materials/${FF.index}`,
            HF = vF.diffuseTexture;
          if (HF && !HF.mirror) tF = new Promise((FF => setTimeout(FF)));
          else if (HF) {
            const oF = HF.mirror;
            oF._parentContainer = this.container, oF.name = `${pF} (Base Color)`, Rj(oF, `${jF}${FF.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(oF), tF = (0, Zj.y)(HF)
          }
          Dj(WF, FF.extras), Rj(WF, jF)
        }
        return this.tree.materials.push(WF), {
          material: WF,
          promise: tF
        }
      }
    }

    function Yj() {
      gj.e.dracoDecodes = bF.decodes, gj.e.dracoWorkersStarted = bF.workersStarted, gj.e.dracoMostWorkers = bF.mostWorkers
    }
    async function Xj(FF, jF, pF, oF, vF) {
      try {
        return await async function(FF, jF, pF, oF, vF, WF) {
          var tF;
          let KF;
          const zF = null === (tF = (0, yj.g)()) || void 0 === tF ? void 0 : tF.mq,
            CF = null !== zF && void 0 !== zF && zF.Zs && jF === zF.TE() ? zF : null,
            qF = vF && !CF;
          return await oj(FF, jF, pF, oF, HF.b, (FF => (KF = new bj(jF, qF), new Oj(FF, jF, KF, qF, new Cj(jF, oF), WF, CF).load())), !vF), KF
        }(FF, jF, pF, IF, oF, vF)
      } finally {
        Yj()
      }
    }
    async function Qj(FF, jF, pF, oF) {
      try {
        return await oj(FF, jF, pF, IF, HF.b, (FF => oF(FF, new Cj(jF, IF))))
      } finally {
        Yj()
      }
    }
    qj = tF, yF || (yF = {
      scriptUrl: new URL(qj.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(qj.wasmBinaryUrl, location.href).href
    })
  },
  38235: FF => {
    FF.exports = function(FF, jF, pF, HF) {
      var oF = self || window;
      try {
        try {
          var vF;
          try {
            vF = new oF.Blob([FF])
          } catch (zF) {
            (vF = new(oF.BlobBuilder || oF.WebKitBlobBuilder || oF.MozBlobBuilder || oF.MSBlobBuilder)).append(FF), vF = vF.getBlob()
          }
          var WF = oF.URL || oF.webkitURL,
            tF = WF.createObjectURL(vF),
            KF = new oF[jF](tF, pF);
          return WF.revokeObjectURL(tF), KF
        } catch (zF) {
          return new oF[jF]("data:application/javascript,".concat(encodeURIComponent(FF)), pF)
        }
      } catch (zF) {
        if (!HF) throw Error("Inline worker is not supported");
        return new oF[jF](HF, pF)
      }
    }
  },
  54936: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  54932: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);