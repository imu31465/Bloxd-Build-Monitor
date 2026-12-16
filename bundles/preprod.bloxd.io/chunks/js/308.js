export const id = 308;
export const ids = [308];
export const modules = {
  66641: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      loadGlbAsset: () => CJ,
      loadGlbTree: () => nJ
    });
    var pI = iI(43657),
      rI = iI(870),
      mI = iI(1576);

    function EI(II) {
      return (0, rI.isThroughDiscordProxy)() ? `https://${mI.b.discordDomain}/${II.href}` : II.href
    }
    const gI = {
      scriptUrl: EI(new iI.U(iI(66649))),
      wasmBinaryUrl: EI(new iI.U(iI(66656)))
    };
    var wI = iI(3461),
      MI = iI(41562),
      uI = iI.n(MI);

    function xI() {
      return uI()('(()=>{class II extends Error{}function JI(JI,iI){const pI=JI._malloc(iI);if(0===pI)throw new II(`Draco: the decoder\'s heap refused ${iI} bytes`);return pI}function iI(iI,pI,rI,mI){let EI=null,gI=null,wI=null;try{EI=new iI.Decoder,gI=new iI.DecoderBuffer,gI.Init(pI,pI.byteLength);let MI=0;const uI=EI.GetEncodedGeometryType(gI);if(uI===iI.TRIANGULAR_MESH){const JI=new iI.Mesh;wI=JI;const pI=EI.DecodeBufferToMesh(gI,JI);if(!pI.ok()||0===JI.ptr)throw new II(pI.error_msg());MI=3*JI.num_faces()}else{if(uI!==iI.POINT_CLOUD)throw new II(`Draco: Cannot decode invalid geometry type ${uI}`);{const JI=new iI.PointCloud;wI=JI;const pI=EI.DecodeBufferToPointCloud(gI,JI);if(!pI.ok()||!JI.ptr)throw new II(pI.error_msg())}}const xI=wI.num_points();if(xI!==mI.vertices||MI!==mI.indices)throw new II(`Draco: decoded ${xI} vertices and ${MI} indices, the accessors declare ${mI.vertices} and ${mI.indices}`);const kI=function(II){return{[II.DT_FLOAT32]:Float32Array,[II.DT_INT8]:Int8Array,[II.DT_INT16]:Int16Array,[II.DT_INT32]:Int32Array,[II.DT_UINT8]:Uint8Array,[II.DT_UINT16]:Uint16Array,[II.DT_UINT32]:Uint32Array}}(iI),eI=[];for(const JI of Object.keys(rI)){const iI=rI[JI],pI=mI.components[JI],gI=EI.GetAttributeByUniqueId(wI,iI);if(!gI||0===gI.ptr)throw new II(`Draco: no attribute with id ${iI} (${JI})`);const MI=gI.data_type();if(!kI[MI])throw new II(`Draco: Cannot decode invalid data type ${MI}`);if(gI.num_components()!==pI)throw new II(`Draco: ${JI} decodes to ${gI.num_components()} components, its accessor declares ${pI}`);eI.push([JI,gI,kI[MI]])}let PI=null;if(uI===iI.TRIANGULAR_MESH){const II=4*MI,pI=JI(iI,II);try{EI.GetTrianglesUInt32Array(wI,II,pI),PI=new Uint32Array(MI),PI.set(new Uint32Array(iI.HEAPF32.buffer,pI,MI))}finally{iI._free(pI)}}const DI=[];for(const[II,pI,rI]of eI){const mI=pI.num_components(),gI=xI*mI,MI=gI*rI.BYTES_PER_ELEMENT,uI=JI(iI,MI);try{EI.GetAttributeDataArrayForAllPoints(wI,pI,pI.data_type(),MI,uI),DI.push({kind:II,data:new rI(iI.HEAPF32.buffer,uI,gI).slice(),size:mI,byteOffset:pI.byte_offset(),byteStride:pI.byte_stride(),normalized:pI.normalized()})}finally{iI._free(uI)}}return{indices:PI,attributes:DI,totalVertices:xI}}finally{wI&&iI.destroy(wI),gI&&iI.destroy(gI),EI&&iI.destroy(EI)}}const pI=self;let rI=null;self.onmessage=II=>{let{data:JI}=II;if("init"===JI.id){try{importScripts(JI.url),rI=DracoDecoderModule({wasmBinary:JI.wasmBinary}),pI.postMessage({id:"initDone"})}catch(MI){pI.postMessage({id:"initError",message:MI instanceof Error?MI.message:String(MI)})}return}const{seq:mI,data:EI,attributeIds:gI,expected:wI}=JI;rI?rI.then((II=>{try{const JI=iI(II,EI,gI,wI),rI=JI.attributes.map((II=>II.data.buffer));JI.indices&&rI.push(JI.indices.buffer),pI.postMessage({id:"decoded",seq:mI,...JI},rI)}catch(MI){pI.postMessage({id:"decodeError",seq:mI,message:MI instanceof Error?MI.message:String(MI)})}}),(II=>{pI.postMessage({id:"decodeError",seq:mI,message:II instanceof Error?II.message:String(II)})})):pI.postMessage({id:"decodeError",seq:mI,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, iI.p + "dracoDecode.worker.a668e234.worker.js")
    }
    var kI = iI(114),
      eI = iI(6911),
      PI = iI(1029);
    const DI = 2;
    const LI = 1e3;
    let XI = null,
      HI = null;
    const qI = [],
      hI = [];
    let ZI = 0;
    const KI = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let yI = null;

    function cI() {
      if (!XI) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: II,
        wasmBinaryUrl: JI
      } = XI;
      return HI ??= (0, wI.z)(JI), HI.catch((() => {
        HI = null
      })), KI.workersStarted++, Promise.all([HI, (0, PI.i)()]).then((JI => {
        let [iI] = JI;
        return new Promise(((JI, pI) => {
          const rI = new xI;
          rI.onerror = II => {
            rI.onmessage = null, rI.onerror = null, rI.terminate(), pI(new Error("Draco: the decode worker failed to start" + (II.message ? `: ${II.message}` : " (its script did not load)")))
          }, rI.onmessage = II => {
            let {
              data: iI
            } = II;
            rI.onmessage = null, rI.onerror = null, "initDone" === iI.id ? JI(rI) : (rI.terminate(), pI(new Error(`Draco: ${"initError"===iI.id?iI.message:"the worker did not start"}`)))
          };
          const mI = iI.slice().buffer,
            EI = {
              id: "init",
              url: II,
              wasmBinary: mI
            };
          rI.postMessage(EI, [mI])
        }))
      }))
    }

    function nI(II) {
      const JI = qI.indexOf(II); - 1 !== JI && qI.splice(JI, 1);
      const iI = hI.shift();
      iI && FI(iI)
    }

    function CI(II, JI) {
      II.busy = !0, II.releaseTimer && (clearTimeout(II.releaseTimer), II.releaseTimer = null);
      II.worker.then((iI => {
        const pI = ZI++;
        iI.onmessage = rI => {
          let {
            data: mI
          } = rI;
          if (("decoded" === mI.id || "decodeError" === mI.id) && mI.seq === pI) {
            if (iI.onmessage = null, iI.onerror = null, "decoded" === mI.id) return KI.decodes++, JI.resolve({
              indices: mI.indices,
              attributes: mI.attributes,
              totalVertices: mI.totalVertices
            }), void(() => {
              const JI = hI.shift();
              JI ? CI(II, JI) : (II.busy = !1, II.releaseTimer = setTimeout((() => {
                const JI = qI.indexOf(II); - 1 !== JI && qI.splice(JI, 1), II.worker.then((II => {
                  II.terminate()
                }))
              }), LI))
            })();
            iI.terminate(), JI.reject(new Error(mI.message)), nI(II)
          }
        }, iI.onerror = pI => {
          iI.onmessage = null, iI.onerror = null, iI.terminate(), JI.reject(new Error(`Draco: the decode worker failed: ${pI.message}`)), nI(II)
        };
        const rI = {
          id: "decode",
          seq: pI,
          data: JI.data,
          attributeIds: JI.attributeIds,
          expected: JI.expected
        };
        iI.postMessage(rI, [JI.data.buffer])
      }), (iI => {
        JI.reject(iI instanceof Error ? iI : new Error(String(iI))), nI(II)
      }))
    }

    function FI(II) {
      const JI = qI.find((II => !II.busy));
      if (JI) CI(JI, II);
      else {
        if (yI ??= (0, eI.e)() ? 1 : function(II, JI) {
            const iI = II ? Math.max(1, Math.min(Math.floor(.5 * II), 4)) : 1;
            return JI ? Math.min(iI, DI) : iI
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, kI.isMobile)()), qI.length < yI) {
          const JI = {
            worker: cI(),
            busy: !0,
            releaseTimer: null
          };
          return qI.push(JI), KI.mostWorkers = Math.max(KI.mostWorkers, qI.length), void CI(JI, II)
        }
        hI.push(II)
      }
    }

    function NI(II, JI, iI) {
      return new Promise(((pI, rI) => {
        FI({
          data: new Int8Array(II.buffer, II.byteOffset, II.byteLength).slice(),
          attributeIds: JI,
          expected: iI,
          resolve: pI,
          reject: rI
        })
      }))
    }
    var AI = iI(45511),
      VI = iI(45520),
      bI = iI(6238),
      WI = iI(6230);
    const GI = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function jI(II) {
      const JI = (0, WI.i)(II.byteLength);
      if (JI) throw new bI.t(JI);
      const {
        json: iI,
        bin: pI
      } = (0, bI.H)(II), rI = (0, WI.e)(iI, pI);
      if (rI) throw new bI.t(rI);
      try {
        return function(II, JI) {
          var iI, pI, rI, mI, EI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI;
          const XI = new Map,
            HI = iI => {
              let pI = XI.get(iI);
              if (!pI) {
                var rI;
                const mI = II.bufferViews[iI],
                  EI = null !== (rI = mI.byteOffset) && void 0 !== rI ? rI : 0;
                pI = {
                  index: iI,
                  bytes: JI.subarray(EI, EI + mI.byteLength),
                  byteStride: mI.byteStride
                }, XI.set(iI, pI)
              }
              return pI
            },
            qI = new Map,
            hI = JI => {
              let iI = qI.get(JI);
              if (!iI) {
                var pI;
                const rI = II.accessors[JI];
                iI = {
                  index: JI,
                  count: rI.count,
                  type: rI.type,
                  numComponents: bI.v[rI.type],
                  componentType: rI.componentType,
                  normalized: null !== (pI = rI.normalized) && void 0 !== pI && pI,
                  byteOffset: rI.byteOffset,
                  bufferView: void 0 === rI.bufferView ? null : HI(rI.bufferView),
                  min: rI.min,
                  max: rI.max
                }, qI.set(JI, iI)
              }
              return iI
            },
            ZI = null !== (iI = null === (pI = II.extensionsUsed) || void 0 === pI ? void 0 : pI.includes("KHR_draco_mesh_compression")) && void 0 !== iI && iI,
            KI = (null !== (rI = II.meshes) && void 0 !== rI ? rI : []).map(((JI, iI) => {
              const pI = JI.primitives.map(((JI, iI) => {
                var pI, rI, mI;
                const EI = ZI ? null === (pI = JI.extensions) || void 0 === pI ? void 0 : pI.KHR_draco_mesh_compression : void 0;
                let gI = null;
                const wI = [];
                if (EI) {
                  const iI = {
                    vertices: II.accessors[JI.attributes.POSITION].count,
                    indices: void 0 === JI.indices ? 0 : II.accessors[JI.indices].count,
                    components: {}
                  };
                  gI = {
                    bufferView: HI(EI.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: iI
                  };
                  for (const [pI, rI] of bI.k) {
                    const mI = EI.attributes[pI];
                    if (void 0 === mI) continue;
                    gI.attributeIds[rI] = mI;
                    const wI = JI.attributes[pI];
                    var MI;
                    if (void 0 !== wI) gI.normalized[rI] = null !== (MI = II.accessors[wI].normalized) && void 0 !== MI && MI, iI.components[rI] = bI.v[II.accessors[wI].type]
                  }
                } else
                  for (const [II, uI] of bI.k) {
                    const iI = JI.attributes[II];
                    void 0 !== iI && wI.push({
                      semantic: II,
                      kind: uI,
                      accessor: hI(iI)
                    })
                  }
                return {
                  index: iI,
                  mode: null !== (rI = JI.mode) && void 0 !== rI ? rI : 4,
                  attributes: wI,
                  indices: EI || void 0 === JI.indices ? null : hI(JI.indices),
                  position: void 0 === JI.attributes.POSITION ? null : hI(JI.attributes.POSITION),
                  material: null !== (mI = JI.material) && void 0 !== mI ? mI : null,
                  draco: gI
                }
              }));
              return {
                index: iI,
                name: JI.name,
                primitives: pI,
                extras: JI.extras
              }
            })),
            yI = (null !== (mI = II.nodes) && void 0 !== mI ? mI : []).map(((II, JI) => {
              var iI, pI;
              return {
                index: JI,
                name: II.name,
                children: null !== (iI = II.children) && void 0 !== iI ? iI : [],
                mesh: null !== (pI = II.mesh) && void 0 !== pI ? pI : null,
                translation: II.translation,
                rotation: II.rotation,
                scale: II.scale,
                hasCamera: void 0 !== II.camera,
                extras: II.extras
              }
            })),
            cI = null !== (EI = null === (gI = II.extensionsUsed) || void 0 === gI ? void 0 : gI.includes("KHR_materials_unlit")) && void 0 !== EI && EI,
            nI = null !== (wI = null === (MI = II.extensionsUsed) || void 0 === MI ? void 0 : MI.includes("KHR_texture_transform")) && void 0 !== wI && wI,
            CI = (null !== (uI = II.materials) && void 0 !== uI ? uI : []).map(((II, JI) => {
              var iI, pI, rI, mI;
              const EI = II.pbrMetallicRoughness,
                gI = null === EI || void 0 === EI ? void 0 : EI.baseColorTexture;
              return {
                index: JI,
                name: II.name,
                extras: II.extras,
                unlit: cI && void 0 !== (null === (iI = II.extensions) || void 0 === iI ? void 0 : iI.KHR_materials_unlit),
                pbr: EI ? {
                  baseColorFactor: EI.baseColorFactor,
                  metallicFactor: EI.metallicFactor,
                  roughnessFactor: EI.roughnessFactor
                } : null,
                baseColorTexture: gI ? {
                  texture: gI.index,
                  transform: nI && (null === (pI = gI.extensions) || void 0 === pI ? void 0 : pI.KHR_texture_transform) || null
                } : null,
                emissiveFactor: II.emissiveFactor,
                alphaMode: null !== (rI = II.alphaMode) && void 0 !== rI ? rI : "OPAQUE",
                alphaCutoff: II.alphaCutoff,
                doubleSided: null !== (mI = II.doubleSided) && void 0 !== mI && mI
              }
            })),
            FI = (null !== (xI = II.textures) && void 0 !== xI ? xI : []).map(((JI, iI) => {
              var pI, rI;
              const mI = void 0 === JI.sampler ? GI : {
                index: JI.sampler,
                ...null === (pI = II.samplers) || void 0 === pI ? void 0 : pI[JI.sampler]
              };
              return {
                index: iI,
                sampler: {
                  index: mI.index,
                  magFilter: mI.magFilter,
                  minFilter: mI.minFilter,
                  wrapS: mI.wrapS,
                  wrapT: mI.wrapT
                },
                image: null !== (rI = JI.source) && void 0 !== rI ? rI : -1
              }
            })),
            NI = (null !== (kI = II.images) && void 0 !== kI ? kI : []).map(((II, JI) => ({
              index: JI,
              name: II.name,
              mimeType: II.mimeType,
              bufferView: HI(II.bufferView)
            }))),
            AI = null !== (eI = (0, bI.G)(II)) && void 0 !== eI ? eI : 0;
          return {
            json: II,
            rootNodes: null !== (PI = null === (DI = II.scenes) || void 0 === DI || null === (LI = DI[AI]) || void 0 === LI ? void 0 : LI.nodes) && void 0 !== PI ? PI : [],
            nodes: yI,
            meshes: KI,
            materials: CI,
            textures: FI,
            images: NI
          }
        }(iI, pI)
      } catch (mI) {
        throw mI instanceof bI.o ? mI : new bI.o(`reading the GLB failed: ${mI instanceof Error?mI.message:String(mI)}`)
      }
    }
    async function oI(II, JI) {
      var iI, pI;
      const rI = II.draco;
      if (!rI) throw new bI.o("not a Draco primitive");
      let mI;
      try {
        mI = await JI(rI.bufferView.bytes, rI.attributeIds, rI.expected)
      } catch (MI) {
        throw new bI.o(`Draco decoding failed: ${MI instanceof Error?MI.message:String(MI)}`)
      }
      const {
        vertices: EI,
        indices: gI,
        components: wI
      } = rI.expected;
      if (mI.totalVertices !== EI || (null !== (iI = null === (pI = mI.indices) || void 0 === pI ? void 0 : pI.length) && void 0 !== iI ? iI : 0) !== gI || mI.attributes.some((II => II.size !== wI[II.kind] || II.data.length !== EI * II.size))) throw new bI.o("Draco decoding gave other counts than the accessors declare");
      for (const uI of mI.attributes) {
        const II = rI.normalized[uI.kind];
        void 0 !== II && (uI.normalized = II)
      }
      return mI
    }
    const fI = new WeakMap;

    function sI(II, JI) {
      var iI;
      const pI = null !== (iI = fI.get(II)) && void 0 !== iI ? iI : JI(II);
      return fI.set(II, pI), pI
    }

    function tI(II) {
      const JI = II.bufferView,
        iI = 5125 === II.componentType ? Uint32Array : Uint16Array,
        pI = JI.bytes.buffer,
        rI = JI.bytes.byteOffset + (II.byteOffset || 0);
      return rI % iI.BYTES_PER_ELEMENT !== 0 ? new iI(pI.slice(rI, rI + II.count * iI.BYTES_PER_ELEMENT), 0) : new iI(pI, rI, II.count)
    }

    function SI(II, JI) {
      if (II.min && II.max) return [new Float64Array(II.min), new Float64Array(II.max)];
      const iI = JI.find((II => {
          let {
            kind: JI
          } = II;
          return "position" === JI
        })),
        pI = iI ? (0, VI.f)(iI, II.count) : new Float32Array(0);
      return (0, VI.v)(pI.length / 3, ((II, JI) => pI[3 * II + JI]))
    }

    function TI(II) {
      const JI = II.attributes.map((II => {
          var JI, iI;
          let {
            kind: pI,
            accessor: rI
          } = II;
          const {
            bufferView: mI,
            numComponents: EI
          } = rI;
          if (!mI) {
            return {
              kind: pI,
              data: sI(rI, (() => new Float32Array(EI * rI.count))),
              offset: 0,
              stride: 4 * EI,
              components: EI,
              glType: 5126,
              isNormalized: !1
            }
          }
          const gI = null !== (JI = mI.byteStride) && void 0 !== JI ? JI : EI * bI.d[rI.componentType];
          return {
            kind: pI,
            data: mI.bytes,
            offset: null !== (iI = rI.byteOffset) && void 0 !== iI ? iI : 0,
            stride: gI,
            components: EI,
            glType: rI.componentType,
            isNormalized: rI.normalized
          }
        })),
        iI = II.indices,
        pI = iI && sI(iI, tI),
        rI = II.position;
      return new VI.e(JI, pI, rI.count, ...SI(rI, JI))
    }
    const dI = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function aI(II, JI) {
      const iI = JI.attributes.map((II => {
        let {
          kind: JI,
          data: iI,
          size: pI,
          byteOffset: rI,
          byteStride: mI,
          normalized: EI
        } = II;
        return {
          kind: JI,
          data: iI,
          offset: rI,
          stride: mI,
          components: pI,
          glType: 5120 + dI.indexOf(iI.constructor),
          isNormalized: EI
        }
      }));
      return new VI.e(iI, JI.indices, JI.totalVertices, ...SI(II.position, iI))
    }

    function OI(II) {
      const JI = II.lastIndexOf("/");
      return JI < 0 ? II : II.substring(JI + 1)
    }

    function YI(II) {
      const JI = II.lastIndexOf("/");
      return JI < 0 ? "" : II.substring(0, JI + 1)
    }

    function RI(II) {
      return II.name || `node${II.index}`
    }
    const QI = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      UI = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      lI = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function vI(II) {
      var JI, iI, pI, rI;
      const mI = null !== (JI = II.minFilter) && void 0 !== JI ? JI : 9987;
      return 9729 === (null !== (iI = II.magFilter) && void 0 !== iI ? iI : 9729) ? null !== (pI = UI[mI]) && void 0 !== pI ? pI : 3 : null !== (rI = lI[mI]) && void 0 !== rI ? rI : 4
    }
    const zI = {
      33071: 0,
      33648: 2
    };

    function BI(II) {
      var JI;
      return null !== (JI = zI[null !== II && void 0 !== II ? II : 10497]) && void 0 !== JI ? JI : 1
    }

    function IJ(II) {
      return 9728 === II.minFilter || 9729 === II.minFilter
    }

    function JJ(II) {
      var JI, iI, pI;
      const rI = Float64Array.from(null !== (JI = II.scale) && void 0 !== JI ? JI : [1, 1, 1]);
      return II.hasCamera && (rI[0] = -1), {
        translation: Float64Array.from(null !== (iI = II.translation) && void 0 !== iI ? iI : [0, 0, 0]),
        rotation: Float64Array.from(null !== (pI = II.rotation) && void 0 !== pI ? pI : [0, 0, 0, 1]),
        scale: rI
      }
    }

    function iJ(II, JI) {
      let {
        translation: iI,
        rotation: pI,
        scale: rI
      } = II;
      const mI = new Float32Array(16);
      return (0, AI.d)(rI, 0, pI, 0, iI, 0, mI), JI && (0, AI.k)(mI, JI, 0, mI), mI
    }
    class pJ {
      constructor(II, JI, iI, pI) {
        this.model = II, this.decode = JI, this.fileInfo = iI, this.uniqueRootUrl = pI, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const rI = new Set,
          mI = (JI, iI) => {
            const pI = II.nodes[JI];
            if (this.parents.has(pI)) throw new bI.o(`/nodes/${JI}: Invalid recursive node hierarchy`);
            this.parents.set(pI, iI);
            const EI = null === pI.mesh ? [] : II.meshes[pI.mesh].primitives,
              gI = EI.map((II => {
                const JI = EI.length > 1;
                return {
                  name: JI ? `${RI(pI)}_primitive${II.index}` : RI(pI),
                  node: pI,
                  primitive: II,
                  part: JI,
                  geometry: null
                }
              }));
            this.uses.set(pI, gI);
            const wI = null !== pI.mesh && rI.has(pI.mesh);
            rI.add(pI.mesh), this.own.set(pI, wI ? [] : gI);
            for (const II of pI.children) mI(II, pI)
          };
        for (const EI of II.rootNodes) mI(EI, null);
        this.primitives = II.nodes.flatMap((II => {
          var JI;
          return null !== (JI = this.own.get(II)) && void 0 !== JI ? JI : []
        }))
      }
      decodeGeometries() {
        const II = new Map;
        return Promise.all(this.primitives.map((async JI => {
          const {
            primitive: iI
          } = JI, pI = iI.draco;
          let rI = pI ? II.get(pI.bufferView.index) : Promise.resolve(TI(iI));
          rI || (rI = oI(iI, this.decode).then((II => aI(iI, II))), II.set(pI.bufferView.index, rI)), JI.geometry = await rI
        })))
      }
      parentOf(II) {
        var JI;
        return null !== (JI = this.parents.get(II)) && void 0 !== JI ? JI : null
      }
      meshesUnder(II) {
        const JI = this.model.nodes.filter((II => this.uses.has(II)));
        for (const pI of JI) {
          const JI = this.uses.get(pI),
            iI = JI.find((JI => JI.name === II));
          if (iI) return 1 === JI.length ? this.subtree(pI) : this.own.get(pI).includes(iI) ? [iI] : []
        }
        const iI = JI.find((JI => 1 !== this.uses.get(JI).length && RI(JI) === II));
        return iI ? this.subtree(iI) : null
      }
      subtree(II) {
        return [...this.own.get(II), ...II.children.flatMap((II => this.subtree(this.model.nodes[II])))]
      }
      worldMatrix(II, JI, iI) {
        let pI = iJ(JJ(JI ? QI : {}), null);
        const rI = [];
        for (let EI = II.part ? II.node : this.parentOf(II.node); EI; EI = this.parentOf(EI)) rI.unshift(EI);
        for (const EI of rI) pI = iJ(JJ(EI), pI);
        const mI = JJ(II.part ? {} : II.node);
        return void 0 !== iI && mI.scale.fill(iI), iJ(mI, pI)
      }
      floats(II) {
        const {
          vertexAttributes: JI,
          vertexCount: iI
        } = II.geometry;
        return new Map(JI.map((II => [II.kind, (0, VI.f)(II, iI)])))
      }
      imageUrl(II) {
        return function(II, JI, iI) {
          let {
            name: pI
          } = JI;
          return `data:${II}${pI}#image${iI}`
        }(this.uniqueRootUrl, this.fileInfo, II)
      }
      textureDesc(II, JI) {
        var iI;
        let {
          texture: pI,
          transform: rI
        } = II;
        const {
          sampler: mI,
          image: EI
        } = this.model.textures[pI], {
          bufferView: gI,
          mimeType: wI,
          name: MI
        } = this.model.images[EI], uI = rI && {
          ...rI.offset ? {
            uOffset: rI.offset[0],
            vOffset: rI.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...rI.rotation ? {
            wAng: -rI.rotation
          } : {},
          ...rI.scale ? {
            uScale: rI.scale[0],
            vScale: rI.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(EI),
          noMipmap: IJ(mI),
          invertY: !1,
          samplingMode: vI(mI),
          data: {
            bytes: gI.bytes,
            mimeType: wI,
            label: MI,
            context: `/textures/${pI}`
          },
          sets: {
            wrapU: BI(mI.wrapS),
            wrapV: BI(mI.wrapT),
            ...uI,
            coordinatesIndex: null !== (iI = null === rI || void 0 === rI ? void 0 : rI.texCoord) && void 0 !== iI ? iI : 0,
            hasAlpha: JI
          }
        }
      }
    }
    async function rJ(II, JI, iI, pI, rI, mI) {
      let EI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const gI = function(II, JI, iI) {
          return "string" !== typeof JI ? {
            url: "",
            rootUrl: II,
            name: iI()
          } : JI ? JI.startsWith("data:") ? {
            url: JI,
            rootUrl: II,
            name: ""
          } : II ? {
            url: II + JI,
            rootUrl: II,
            name: JI
          } : {
            url: JI,
            rootUrl: YI(JI),
            name: OI(JI)
          } : {
            url: II,
            rootUrl: YI(II),
            name: OI(II)
          }
        }(iI, II, rI),
        wI = {};
      JI.addPendingData(wI);
      try {
        const iI = jI(await async function(II, JI) {
            return "string" !== typeof JI ? JI : II.url.startsWith("data:") ? (0, bI.z)(II.url) : await (0, bI.C)(II.url)
          }(gI, II)),
          wI = new pJ(iI, pI, gI, function(II, JI) {
            let {
              rootUrl: iI,
              name: pI
            } = II;
            return !iI.startsWith("file:") && pI ? iI : `${iI}${JI()}/`
          }(gI, rI));
        return await mI(wI), JI.importedMeshesFiles && (JI.loadingPluginName = "rV", EI && JI.importedMeshesFiles.push(gI.url)), wI
      } finally {
        JI.removePendingData(wI)
      }
    }
    var mJ = iI(45565),
      EJ = iI(45479),
      gJ = iI(45853);

    function wJ(II) {
      if (null === II || void 0 === II || !II.min || !II.max) return null;
      const [JI, iI, pI] = II.min, [rI, mI, EI] = II.max, {
        BoundingInfo: gI,
        pC: wI
      } = (0, mJ.d)();
      return new gI(new wI(JI, iI, pI), new wI(rI, mI, EI))
    }

    function MJ(II) {
      (0, EJ.e)(II) || (II.geometry && II.geometry.useBoundingInfoFromGeometry ? II._updateBoundingInfo() : II.refreshBoundingInfo(!0, !0))
    }
    class uJ {
      constructor(II, JI) {
        this.ip = II, this.decode = JI, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(II) {
        let JI = this.viewData.get(II.index);
        return JI || (JI = this.bufferData.then((() => II.bytes)), this.viewData.set(II.index, JI)), JI
      }
      viewBuffer(II) {
        let JI = this.viewBuffers.get(II.index);
        return JI || (JI = this.viewBytes(II).then((II => new((0, mJ.d)().ux)(this.ip.DH(), II, !1))), this.viewBuffers.set(II.index, JI)), JI
      }
      vertexBuffer(II, JI) {
        const {
          kind: iI,
          data: pI
        } = JI, rI = `${II.index}:${iI}`;
        let mI = this.vertexBuffers.get(rI);
        if (!mI) {
          const EI = II.bufferView;
          mI = EI ? this.viewBuffer(EI).then((II => this.layoutVertexBuffer(II, JI))) : Promise.resolve(pI).then((II => new((0, mJ.d)().VertexBuffer)(this.ip.DH(), II, iI, !1))), this.vertexBuffers.set(rI, mI)
        }
        return mI
      }
      layoutVertexBuffer(II, JI) {
        let {
          kind: iI,
          offset: pI,
          stride: rI,
          components: mI,
          glType: EI,
          isNormalized: gI
        } = JI;
        const wI = this.ip.DH();
        return new((0, mJ.d)().VertexBuffer)(wI, II, iI, !1, void 0, rI, void 0, pI, mI, EI, gI, !0, void 0, !0)
      }
      load(II, JI, iI) {
        const pI = (0, EJ.e)(iI),
          rI = II => {
            pI || (iI._delayInfo = iI._delayInfo || [], -1 === iI._delayInfo.indexOf(II) && iI._delayInfo.push(II))
          },
          mI = JI.draco;
        if (mI) {
          for (const II in mI.attributeIds) rI(II);
          let EI = this.dracoGeometry.get(mI.bufferView.index);
          return EI || (EI = this.viewBytes(mI.bufferView).then((async () => {
            let rI;
            try {
              rI = await oI(JI, this.decode)
            } catch (wI) {
              throw new bI.o(`${II}: ${wI instanceof Error?wI.message:String(wI)}`)
            }
            const mI = aI(JI, rI);
            if (pI) return mI;
            const EI = wJ(JI.position),
              gI = new((0, mJ.d)().MirroredGeometry)(iI.name, this.ip);
            EI && (gI._boundingInfo = EI, gI.useBoundingInfoFromGeometry = !0), mI.indexData && gI.setIndices(mI.indexData);
            for (const II of mI.vertexAttributes) gI.setVerticesBuffer(this.layoutVertexBuffer(II.data, II), mI.vertexCount);
            return gI.link(mI), gI
          })), this.dracoGeometry.set(mI.bufferView.index, EI)), EI
        }
        const EI = [],
          gI = TI(JI);
        if (pI) return iI.isUnIndexed = !gI.indexData, iI.hasVertexAlpha = (0, gJ.f)(JI), Promise.resolve(gI);
        const wI = new((0, mJ.d)().MirroredGeometry)(iI.name, this.ip),
          {
            indexData: MI
          } = gI;
        MI ? EI.push(this.viewBytes(JI.indices.bufferView).then((() => {
          wI.setIndices(MI)
        }))) : iI.isUnIndexed = !0;
        for (const [uI, {
            kind: xI,
            accessor: kI
          }] of JI.attributes.entries()) rI(xI), EI.push(this.vertexBuffer(kI, gI.vertexAttributes[uI]).then((II => {
          if ("position" === II.getKind()) {
            const II = wJ(kI);
            II && (wI._boundingInfo = II, wI.useBoundingInfoFromGeometry = !0)
          }
          wI.setVerticesBuffer(II, gI.vertexCount)
        })));
        return (0, gJ.f)(JI) && (iI.hasVertexAlpha = !0), Promise.all(EI).then((() => (wI.link(gI), wI)))
      }
    }
    var xJ, kJ = iI(45406),
      eJ = iI(44021),
      PJ = iI(45759),
      DJ = iI(45313),
      LJ = iI(45385),
      XJ = iI(3445),
      HJ = iI(45356);

    function qJ(II, JI) {
      II.metadata = II.metadata || {};
      const iI = II._internalMetadata = II._internalMetadata || {},
        pI = iI.rV = iI.rV || {};
      (pI.pointers = pI.pointers || []).push(JI)
    }

    function hJ(II, JI) {
      if (JI && Object.keys(JI).length > 0) {
        const iI = II.metadata = II.metadata || {};
        (iI.rV = iI.rV || {}).extras = JI
      }
    }

    function ZJ(II, JI) {
      JI.position = II.translation ? eJ.j.FromArray(II.translation) : eJ.j.Zero(), JI.rotationQuaternion = II.rotation ? eJ.e.FromArray(II.rotation) : eJ.e.Identity(), JI.Gx = II.scale ? eJ.j.FromArray(II.scale) : eJ.j.One()
    }
    class KJ {
      constructor(II, JI) {
        if (this.ip = II, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, JI) {
          const JI = II.DH(),
            iI = II.y_.add((() => {
              this.dispose()
            })),
            pI = JI.siI.add((() => {
              for (const II of [...this.geometries, ...this.meshes, ...this.textures]) II._rebuild()
            }));
          this.release = () => {
            II.y_.remove(iI), JI.siI.remove(pI)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const II of this.meshes) this.ip.TiI(II);
          for (const II of this.materials) this.ip.addMaterial(II);
          for (const II of this.geometries) this.ip.addGeometry(II);
          for (const II of this.transformNodes) this.ip.addTransformNode(II);
          for (const II of this.textures) this.ip.addTexture(II)
        }
      }
      dispose() {
        var II;
        for (const JI of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const II of JI.slice()) II.dispose();
          JI.length = 0
        }
        null === (II = this.release) || void 0 === II || II.call(this), this.release = null
      }
    }
    class yJ {
      constructor(II, JI, iI, pI, rI, mI, EI) {
        this.asset = II, this.ip = JI, this.tree = iI, this.geometryData = rI, this.materials = mI, this.lite = EI, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = pI ? iI : null
      }
      create(II) {
        if (this.lite) return II();
        const JI = this.ip;
        JI._blockEntityCollection = !!this.container;
        try {
          const JI = II();
          return this.container && (JI._parentContainer = this.container), JI
        } finally {
          JI._blockEntityCollection = !1
        }
      }
      node(II, JI) {
        return this.create((() => this.lite ? JI ? (0, PJ.b)(this.lite, II) : (0, PJ.k)(this.lite, II) : JI ? new((0, mJ.d)().Mesh)(II, this.ip) : new((0, mJ.d)().TransformNode)(II, this.ip)))
      }
      async load() {
        var II;
        this.asset.model.json.nodes && this.createRoot();
        const JI = this.lite ? null : this.ip,
          iI = null !== (II = null === JI || void 0 === JI ? void 0 : JI.blockMaterialDirtyMechanism) && void 0 !== II && II;
        let pI;
        JI && (JI.blockMaterialDirtyMechanism = !0);
        try {
          pI = this.loadScene()
        } finally {
          null === JI || void 0 === JI || JI._forceBlockMaterialDirtyMechanism(iI)
        }
        await pI;
        const {
          root: rI,
          tree: mI
        } = this;
        rI && (rI.Iy(!0), mI.meshes.push(rI), mI.rootNodes.push(rI));
        for (const gI of this.asset.model.nodes) {
          const II = this.nodeObjects.get(gI.index);
          II && ["TransformNode", "LiteNode"].includes(II.getClassName()) && mI.transformNodes.push(II);
          for (const JI of null !== (EI = this.nodePrimitives.get(gI.index)) && void 0 !== EI ? EI : []) {
            var EI;
            mI.meshes.push(JI);
            const II = JI.geometry;
            II && !mI.geometries.includes(II) && mI.geometries.push(II)
          }
        }
      }
      createRoot() {
        const II = this.node("__root__", !0);
        this.root = II, II.Iy(!1), this.ip.useRightHandedSystem || ZJ(QI, II)
      }
      loadScene() {
        const II = [];
        for (const JI of this.asset.model.rootNodes) II.push(this.loadNode(this.asset.model.nodes[JI], (II => {
          II.parent = this.root
        })));
        return II.push(Promise.resolve()), Promise.all(II).then((() => {}))
      }
      loadNode(II, JI) {
        const iI = `/nodes/${II.index}`,
          pI = [],
          rI = rI => {
            if (qJ(rI, iI), ZJ(II, rI), II.hasCamera && !this.ip.useRightHandedSystem) {
              const {
                Gx: II
              } = rI;
              II.set(-1, II.y, II.z)
            }
            for (const JI of II.children) pI.push(this.loadNode(this.asset.model.nodes[JI], (II => {
              II.parent = rI
            })));
            (iI => {
              hJ(iI, II.extras), JI(iI)
            })(rI)
          };
        if (null === II.mesh) {
          const JI = this.node(RI(II), !1);
          this.nodeObjects.set(II.index, JI), rI(JI)
        } else {
          const JI = this.asset.model.meshes[II.mesh];
          pI.push(this.loadMesh(`/meshes/${JI.index}`, II, JI, rI))
        }
        return Promise.all(pI).then((() => {
          for (const iI of null !== (JI = this.nodePrimitives.get(II.index)) && void 0 !== JI ? JI : []) {
            var JI;
            MJ(iI)
          }
          return this.nodeObjects.get(II.index)
        }))
      }
      loadMesh(II, JI, iI, pI) {
        const rI = [],
          mI = RI(JI);
        if (1 === iI.primitives.length) {
          const pI = iI.primitives[0];
          rI.push(this.loadPrimitive(`${II}/primitives/${pI.index}`, mI, pI, (II => {
            this.nodeObjects.set(JI.index, II), this.nodePrimitives.set(JI.index, [II])
          })))
        } else {
          const pI = this.node(mI, !1);
          this.nodeObjects.set(JI.index, pI);
          const EI = [];
          this.nodePrimitives.set(JI.index, EI);
          for (const JI of iI.primitives) rI.push(this.loadPrimitive(`${II}/primitives/${JI.index}`, `${mI}_primitive${JI.index}`, JI, (II => {
            II.parent = pI, EI.push(II)
          })))
        }
        const EI = this.nodeObjects.get(JI.index);
        return pI(EI), Promise.all(rI).then((() => EI))
      }
      loadPrimitive(II, JI, iI, pI) {
        const rI = [],
          mI = this.node(JI, !0);
        if (mI.sideOrientation = this.ip.useRightHandedSystem ? DJ.e.CounterClockWiseSideOrientation : DJ.e.ClockWiseSideOrientation, rI.push(this.geometryData.load(II, iI, mI).then((II => {
            if ((0, EJ.e)(mI)) {
              var JI, iI;
              const pI = II;
              mI.replaceModel(pI, Int32Array.of(0, null !== (JI = null === (iI = pI.indexData) || void 0 === iI ? void 0 : iI.length) && void 0 !== JI ? JI : pI.vertexCount, 0, pI.vertexCount))
            } else this.create((() => (II.applyToMesh(mI), II)))
          }))), this.materials) {
          const II = 0 === iI.mode ? DJ.e.PointListDrawMode : DJ.e.TriangleFillMode,
            JI = null === iI.material ? null : this.asset.model.materials[iI.material];
          rI.push(this.loadMaterial(JI, II, (II => {
            mI.material = II
          })))
        }
        return qJ(mI, II), pI(mI), Promise.all(rI).then((() => mI))
      }
      loadMaterial(II, JI, iI) {
        var pI;
        const rI = `${null!==(pI=null===II||void 0===II?void 0:II.index)&&void 0!==pI?pI:"default"}:${JI}`;
        let mI = this.materialData.get(rI);
        return mI || (mI = this.createMaterial(II, JI), this.materialData.set(rI, mI)), iI(mI.material), mI.promise
      }
      createMaterial(II, JI) {
        const iI = II ? II.name || `material${II.index}` : "__GLTFLoader._default",
          {
            style: pI,
            unlit: rI
          } = this.materials;
        let mI;
        const EI = this.create((() => {
          const EI = (0, HJ.f)({
            name: iI,
            ip: this.ip,
            sets: {
              ...(0, gJ.d)(this.asset, II, pI, rI),
              fillMode: JI
            },
            unrendered: !0
          });
          return mI = EI.model, EI.mirror
        }));
        let gI = Promise.resolve();
        if (II) {
          const JI = `/materials/${II.index}`,
            pI = mI.diffuseTexture;
          if (pI && !pI.mirror) gI = new Promise((II => setTimeout(II)));
          else if (pI) {
            const rI = pI.mirror;
            rI._parentContainer = this.container, rI.name = `${iI} (Base Color)`, qJ(rI, `${JI}${II.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(rI), gI = (0, LJ.j)(pI)
          }
          hJ(EI, II.extras), qJ(EI, JI)
        }
        return this.tree.materials.push(EI), {
          material: EI,
          promise: gI
        }
      }
    }

    function cJ() {
      kJ.d.dracoDecodes = KI.decodes, kJ.d.dracoWorkersStarted = KI.workersStarted, kJ.d.dracoMostWorkers = KI.mostWorkers
    }
    async function nJ(II, JI, iI, rI, mI) {
      try {
        return await async function(II, JI, iI, rI, mI, EI) {
          var gI;
          let wI;
          const MI = null === (gI = (0, XJ.h)()) || void 0 === gI ? void 0 : gI.ox,
            uI = null !== MI && void 0 !== MI && MI.lF && JI === MI.k_() ? MI : null,
            xI = mI && !uI;
          return await rJ(II, JI, iI, rI, pI.b, (II => (wI = new KJ(JI, xI), new yJ(II, JI, wI, xI, new uJ(JI, rI), EI, uI).load())), !mI), wI
        }(II, JI, iI, NI, rI, mI)
      } finally {
        cJ()
      }
    }
    async function CJ(II, JI, iI, rI) {
      try {
        return await rJ(II, JI, iI, NI, pI.b, (II => rI(II, new uJ(JI, NI))))
      } finally {
        cJ()
      }
    }
    xJ = gI, XI || (XI = {
      scriptUrl: new URL(xJ.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(xJ.wasmBinaryUrl, location.href).href
    })
  },
  41562: II => {
    II.exports = function(II, JI, iI, pI) {
      var rI = self || window;
      try {
        try {
          var mI;
          try {
            mI = new rI.Blob([II])
          } catch (MI) {
            (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
          }
          var EI = rI.URL || rI.webkitURL,
            gI = EI.createObjectURL(mI),
            wI = new rI[JI](gI, iI);
          return EI.revokeObjectURL(gI), wI
        } catch (MI) {
          return new rI[JI]("data:application/javascript,".concat(encodeURIComponent(II)), iI)
        }
      } catch (MI) {
        if (!pI) throw Error("Inline worker is not supported");
        return new rI[JI](pI, iI)
      }
    }
  },
  66656: (II, JI, iI) => {
    II.exports = iI.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  66649: (II, JI, iI) => {
    II.exports = iI.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);