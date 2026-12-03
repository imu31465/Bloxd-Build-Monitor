export const id = 263;
export const ids = [263];
export const modules = {
  56415: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      loadGlbAsset: () => KR,
      loadGlbTree: () => vR
    });
    var WI = sI(41089),
      QI = sI(157),
      TI = sI(1483);

    function eI(II) {
      return (0, QI.isDiscordClient)() ? `https://${TI.e.discordDomain}/${II.href}` : II.href
    }
    const gI = {
      scriptUrl: eI(new sI.U(sI(56421))),
      wasmBinaryUrl: eI(new sI.U(sI(56426)))
    };
    var MI = sI(2872),
      OI = sI(38866),
      lI = sI.n(OI);

    function AI() {
      return lI()('(()=>{class II extends Error{}function RI(RI,sI){const WI=RI._malloc(sI);if(0===WI)throw new II(`Draco: the decoder\'s heap refused ${sI} bytes`);return WI}function sI(sI,WI,QI,TI){let eI=null,gI=null,MI=null;try{eI=new sI.Decoder,gI=new sI.DecoderBuffer,gI.Init(WI,WI.byteLength);let OI=0;const lI=eI.GetEncodedGeometryType(gI);if(lI===sI.TRIANGULAR_MESH){const RI=new sI.Mesh;MI=RI;const WI=eI.DecodeBufferToMesh(gI,RI);if(!WI.ok()||0===RI.ptr)throw new II(WI.error_msg());OI=3*RI.num_faces()}else{if(lI!==sI.POINT_CLOUD)throw new II(`Draco: Cannot decode invalid geometry type ${lI}`);{const RI=new sI.PointCloud;MI=RI;const WI=eI.DecodeBufferToPointCloud(gI,RI);if(!WI.ok()||!RI.ptr)throw new II(WI.error_msg())}}const AI=MI.num_points();if(AI!==TI.vertices||OI!==TI.indices)throw new II(`Draco: decoded ${AI} vertices and ${OI} indices, the accessors declare ${TI.vertices} and ${TI.indices}`);const cI=function(II){return{[II.DT_FLOAT32]:Float32Array,[II.DT_INT8]:Int8Array,[II.DT_INT16]:Int16Array,[II.DT_INT32]:Int32Array,[II.DT_UINT8]:Uint8Array,[II.DT_UINT16]:Uint16Array,[II.DT_UINT32]:Uint32Array}}(sI),zI=[];for(const RI of Object.keys(QI)){const sI=QI[RI],WI=TI.components[RI],gI=eI.GetAttributeByUniqueId(MI,sI);if(!gI||0===gI.ptr)throw new II(`Draco: no attribute with id ${sI} (${RI})`);const OI=gI.data_type();if(!cI[OI])throw new II(`Draco: Cannot decode invalid data type ${OI}`);if(gI.num_components()!==WI)throw new II(`Draco: ${RI} decodes to ${gI.num_components()} components, its accessor declares ${WI}`);zI.push([RI,gI,cI[OI]])}let JI=null;if(lI===sI.TRIANGULAR_MESH){const II=4*OI,WI=RI(sI,II);try{eI.GetTrianglesUInt32Array(MI,II,WI),JI=new Uint32Array(OI),JI.set(new Uint32Array(sI.HEAPF32.buffer,WI,OI))}finally{sI._free(WI)}}const qI=[];for(const[II,WI,QI]of zI){const TI=WI.num_components(),gI=AI*TI,OI=gI*QI.BYTES_PER_ELEMENT,lI=RI(sI,OI);try{eI.GetAttributeDataArrayForAllPoints(MI,WI,WI.data_type(),OI,lI),qI.push({kind:II,data:new QI(sI.HEAPF32.buffer,lI,gI).slice(),size:TI,byteOffset:WI.byte_offset(),byteStride:WI.byte_stride(),normalized:WI.normalized()})}finally{sI._free(lI)}}return{indices:JI,attributes:qI,totalVertices:AI}}finally{MI&&sI.destroy(MI),gI&&sI.destroy(gI),eI&&sI.destroy(eI)}}const WI=self;let QI=null;self.onmessage=II=>{let{data:RI}=II;if("init"===RI.id){try{importScripts(RI.url),QI=DracoDecoderModule({wasmBinary:RI.wasmBinary}),WI.postMessage({id:"initDone"})}catch(OI){WI.postMessage({id:"initError",message:OI instanceof Error?OI.message:String(OI)})}return}const{seq:TI,data:eI,attributeIds:gI,expected:MI}=RI;QI?QI.then((II=>{try{const RI=sI(II,eI,gI,MI),QI=RI.attributes.map((II=>II.data.buffer));RI.indices&&QI.push(RI.indices.buffer),WI.postMessage({id:"decoded",seq:TI,...RI},QI)}catch(OI){WI.postMessage({id:"decodeError",seq:TI,message:OI instanceof Error?OI.message:String(OI)})}}),(II=>{WI.postMessage({id:"decodeError",seq:TI,message:II instanceof Error?II.message:String(II)})})):WI.postMessage({id:"decodeError",seq:TI,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, sI.p + "dracoDecode.worker.b6f3f0a1.worker.js")
    }
    var cI = sI(117),
      zI = sI(5847),
      JI = sI(389);
    const qI = 2;
    const XI = 1e3;
    let wI = null,
      EI = null;
    const kI = [],
      bI = [];
    let xI = 0;
    const SI = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let HI = null;

    function pI() {
      if (!wI) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: II,
        wasmBinaryUrl: RI
      } = wI;
      return EI ??= (0, MI.O)(RI), EI.catch((() => {
        EI = null
      })), SI.workersStarted++, Promise.all([EI, (0, JI.o)()]).then((RI => {
        let [sI] = RI;
        return new Promise(((RI, WI) => {
          const QI = new AI;
          QI.onerror = II => {
            QI.onmessage = null, QI.onerror = null, QI.terminate(), WI(new Error("Draco: the decode worker failed to start" + (II.message ? `: ${II.message}` : " (its script did not load)")))
          }, QI.onmessage = II => {
            let {
              data: sI
            } = II;
            QI.onmessage = null, QI.onerror = null, "initDone" === sI.id ? RI(QI) : (QI.terminate(), WI(new Error(`Draco: ${"initError"===sI.id?sI.message:"the worker did not start"}`)))
          };
          const TI = sI.slice().buffer,
            eI = {
              id: "init",
              url: II,
              wasmBinary: TI
            };
          QI.postMessage(eI, [TI])
        }))
      }))
    }

    function vI(II) {
      const RI = kI.indexOf(II); - 1 !== RI && kI.splice(RI, 1);
      const sI = bI.shift();
      sI && rI(sI)
    }

    function KI(II, RI) {
      II.busy = !0, II.releaseTimer && (clearTimeout(II.releaseTimer), II.releaseTimer = null);
      II.worker.then((sI => {
        const WI = xI++;
        sI.onmessage = QI => {
          let {
            data: TI
          } = QI;
          if (("decoded" === TI.id || "decodeError" === TI.id) && TI.seq === WI) {
            if (sI.onmessage = null, sI.onerror = null, "decoded" === TI.id) return SI.decodes++, RI.resolve({
              indices: TI.indices,
              attributes: TI.attributes,
              totalVertices: TI.totalVertices
            }), void(() => {
              const RI = bI.shift();
              RI ? KI(II, RI) : (II.busy = !1, II.releaseTimer = setTimeout((() => {
                const RI = kI.indexOf(II); - 1 !== RI && kI.splice(RI, 1), II.worker.then((II => {
                  II.terminate()
                }))
              }), XI))
            })();
            sI.terminate(), RI.reject(new Error(TI.message)), vI(II)
          }
        }, sI.onerror = WI => {
          sI.onmessage = null, sI.onerror = null, sI.terminate(), RI.reject(new Error(`Draco: the decode worker failed: ${WI.message}`)), vI(II)
        };
        const QI = {
          id: "decode",
          seq: WI,
          data: RI.data,
          attributeIds: RI.attributeIds,
          expected: RI.expected
        };
        sI.postMessage(QI, [RI.data.buffer])
      }), (sI => {
        RI.reject(sI instanceof Error ? sI : new Error(String(sI))), vI(II)
      }))
    }

    function rI(II) {
      const RI = kI.find((II => !II.busy));
      if (RI) KI(RI, II);
      else {
        if (HI ??= (0, zI.f)() ? 1 : function(II, RI) {
            const sI = II ? Math.max(1, Math.min(Math.floor(.5 * II), 4)) : 1;
            return RI ? Math.min(sI, qI) : sI
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, cI.isMobile)()), kI.length < HI) {
          const RI = {
            worker: pI(),
            busy: !0,
            releaseTimer: null
          };
          return kI.push(RI), SI.mostWorkers = Math.max(SI.mostWorkers, kI.length), void KI(RI, II)
        }
        bI.push(II)
      }
    }

    function dI(II, RI, sI) {
      return new Promise(((WI, QI) => {
        rI({
          data: new Int8Array(II.buffer, II.byteOffset, II.byteLength).slice(),
          attributeIds: RI,
          expected: sI,
          resolve: WI,
          reject: QI
        })
      }))
    }
    var jI = sI(40539),
      nI = sI(40550),
      ZI = sI(36815),
      LI = sI(36812);
    const CI = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function FI(II) {
      const RI = (0, LI.l)(II.byteLength);
      if (RI) throw new ZI.p(RI);
      const {
        json: sI,
        bin: WI
      } = (0, ZI.A)(II), QI = (0, LI.i)(sI, WI);
      if (QI) throw new ZI.p(QI);
      try {
        return function(II, RI) {
          var sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI;
          const wI = new Map,
            EI = sI => {
              let WI = wI.get(sI);
              if (!WI) {
                var QI;
                const TI = II.bufferViews[sI],
                  eI = null !== (QI = TI.byteOffset) && void 0 !== QI ? QI : 0;
                WI = {
                  index: sI,
                  bytes: RI.subarray(eI, eI + TI.byteLength),
                  byteStride: TI.byteStride
                }, wI.set(sI, WI)
              }
              return WI
            },
            kI = new Map,
            bI = RI => {
              let sI = kI.get(RI);
              if (!sI) {
                var WI;
                const QI = II.accessors[RI];
                sI = {
                  index: RI,
                  count: QI.count,
                  type: QI.type,
                  numComponents: ZI.t[QI.type],
                  componentType: QI.componentType,
                  normalized: null !== (WI = QI.normalized) && void 0 !== WI && WI,
                  byteOffset: QI.byteOffset,
                  bufferView: void 0 === QI.bufferView ? null : EI(QI.bufferView),
                  min: QI.min,
                  max: QI.max
                }, kI.set(RI, sI)
              }
              return sI
            },
            xI = null !== (sI = null === (WI = II.extensionsUsed) || void 0 === WI ? void 0 : WI.includes("KHR_draco_mesh_compression")) && void 0 !== sI && sI,
            SI = (null !== (QI = II.meshes) && void 0 !== QI ? QI : []).map(((RI, sI) => {
              const WI = RI.primitives.map(((RI, sI) => {
                var WI, QI, TI;
                const eI = xI ? null === (WI = RI.extensions) || void 0 === WI ? void 0 : WI.KHR_draco_mesh_compression : void 0;
                let gI = null;
                const MI = [];
                if (eI) {
                  const sI = {
                    vertices: II.accessors[RI.attributes.POSITION].count,
                    indices: void 0 === RI.indices ? 0 : II.accessors[RI.indices].count,
                    components: {}
                  };
                  gI = {
                    bufferView: EI(eI.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: sI
                  };
                  for (const [WI, QI] of ZI.i) {
                    const TI = eI.attributes[WI];
                    if (void 0 === TI) continue;
                    gI.attributeIds[QI] = TI;
                    const MI = RI.attributes[WI];
                    var OI;
                    if (void 0 !== MI) gI.normalized[QI] = null !== (OI = II.accessors[MI].normalized) && void 0 !== OI && OI, sI.components[QI] = ZI.t[II.accessors[MI].type]
                  }
                } else
                  for (const [II, lI] of ZI.i) {
                    const sI = RI.attributes[II];
                    void 0 !== sI && MI.push({
                      semantic: II,
                      kind: lI,
                      accessor: bI(sI)
                    })
                  }
                return {
                  index: sI,
                  mode: null !== (QI = RI.mode) && void 0 !== QI ? QI : 4,
                  attributes: MI,
                  indices: eI || void 0 === RI.indices ? null : bI(RI.indices),
                  position: void 0 === RI.attributes.POSITION ? null : bI(RI.attributes.POSITION),
                  material: null !== (TI = RI.material) && void 0 !== TI ? TI : null,
                  draco: gI
                }
              }));
              return {
                index: sI,
                name: RI.name,
                primitives: WI,
                extras: RI.extras
              }
            })),
            HI = (null !== (TI = II.nodes) && void 0 !== TI ? TI : []).map(((II, RI) => {
              var sI, WI;
              return {
                index: RI,
                name: II.name,
                children: null !== (sI = II.children) && void 0 !== sI ? sI : [],
                mesh: null !== (WI = II.mesh) && void 0 !== WI ? WI : null,
                translation: II.translation,
                rotation: II.rotation,
                scale: II.scale,
                hasCamera: void 0 !== II.camera,
                extras: II.extras
              }
            })),
            pI = null !== (eI = null === (gI = II.extensionsUsed) || void 0 === gI ? void 0 : gI.includes("KHR_materials_unlit")) && void 0 !== eI && eI,
            vI = null !== (MI = null === (OI = II.extensionsUsed) || void 0 === OI ? void 0 : OI.includes("KHR_texture_transform")) && void 0 !== MI && MI,
            KI = (null !== (lI = II.materials) && void 0 !== lI ? lI : []).map(((II, RI) => {
              var sI, WI, QI, TI;
              const eI = II.pbrMetallicRoughness,
                gI = null === eI || void 0 === eI ? void 0 : eI.baseColorTexture;
              return {
                index: RI,
                name: II.name,
                extras: II.extras,
                unlit: pI && void 0 !== (null === (sI = II.extensions) || void 0 === sI ? void 0 : sI.KHR_materials_unlit),
                pbr: eI ? {
                  baseColorFactor: eI.baseColorFactor,
                  metallicFactor: eI.metallicFactor,
                  roughnessFactor: eI.roughnessFactor
                } : null,
                baseColorTexture: gI ? {
                  texture: gI.index,
                  transform: vI && (null === (WI = gI.extensions) || void 0 === WI ? void 0 : WI.KHR_texture_transform) || null
                } : null,
                emissiveFactor: II.emissiveFactor,
                alphaMode: null !== (QI = II.alphaMode) && void 0 !== QI ? QI : "OPAQUE",
                alphaCutoff: II.alphaCutoff,
                doubleSided: null !== (TI = II.doubleSided) && void 0 !== TI && TI
              }
            })),
            rI = (null !== (AI = II.textures) && void 0 !== AI ? AI : []).map(((RI, sI) => {
              var WI, QI;
              const TI = void 0 === RI.sampler ? CI : {
                index: RI.sampler,
                ...null === (WI = II.samplers) || void 0 === WI ? void 0 : WI[RI.sampler]
              };
              return {
                index: sI,
                sampler: {
                  index: TI.index,
                  magFilter: TI.magFilter,
                  minFilter: TI.minFilter,
                  wrapS: TI.wrapS,
                  wrapT: TI.wrapT
                },
                image: null !== (QI = RI.source) && void 0 !== QI ? QI : -1
              }
            })),
            dI = (null !== (cI = II.images) && void 0 !== cI ? cI : []).map(((II, RI) => ({
              index: RI,
              name: II.name,
              mimeType: II.mimeType,
              bufferView: EI(II.bufferView)
            }))),
            jI = null !== (zI = (0, ZI.z)(II)) && void 0 !== zI ? zI : 0;
          return {
            json: II,
            rootNodes: null !== (JI = null === (qI = II.scenes) || void 0 === qI || null === (XI = qI[jI]) || void 0 === XI ? void 0 : XI.nodes) && void 0 !== JI ? JI : [],
            nodes: HI,
            meshes: SI,
            materials: KI,
            textures: rI,
            images: dI
          }
        }(sI, WI)
      } catch (TI) {
        throw TI instanceof ZI.l ? TI : new ZI.l(`reading the GLB failed: ${TI instanceof Error?TI.message:String(TI)}`)
      }
    }
    async function iI(II, RI) {
      var sI, WI;
      const QI = II.draco;
      if (!QI) throw new ZI.l("not a Draco primitive");
      let TI;
      try {
        TI = await RI(QI.bufferView.bytes, QI.attributeIds, QI.expected)
      } catch (OI) {
        throw new ZI.l(`Draco decoding failed: ${OI instanceof Error?OI.message:String(OI)}`)
      }
      const {
        vertices: eI,
        indices: gI,
        components: MI
      } = QI.expected;
      if (TI.totalVertices !== eI || (null !== (sI = null === (WI = TI.indices) || void 0 === WI ? void 0 : WI.length) && void 0 !== sI ? sI : 0) !== gI || TI.attributes.some((II => II.size !== MI[II.kind] || II.data.length !== eI * II.size))) throw new ZI.l("Draco decoding gave other counts than the accessors declare");
      for (const lI of TI.attributes) {
        const II = QI.normalized[lI.kind];
        void 0 !== II && (lI.normalized = II)
      }
      return TI
    }
    const mI = new WeakMap;

    function VI(II, RI) {
      var sI;
      const WI = null !== (sI = mI.get(II)) && void 0 !== sI ? sI : RI(II);
      return mI.set(II, WI), WI
    }

    function DI(II) {
      const RI = II.bufferView,
        sI = 5125 === II.componentType ? Uint32Array : Uint16Array,
        WI = RI.bytes.buffer,
        QI = RI.bytes.byteOffset + (II.byteOffset || 0);
      return QI % sI.BYTES_PER_ELEMENT !== 0 ? new sI(WI.slice(QI, QI + II.count * sI.BYTES_PER_ELEMENT), 0) : new sI(WI, QI, II.count)
    }

    function BI(II, RI) {
      if (II.min && II.max) return [new Float64Array(II.min), new Float64Array(II.max)];
      const sI = RI.find((II => {
          let {
            kind: RI
          } = II;
          return "position" === RI
        })),
        WI = sI ? (0, nI.g)(sI, II.count) : new Float32Array(0);
      return (0, nI.m)(WI.length / 3, ((II, RI) => WI[3 * II + RI]))
    }

    function tI(II) {
      const RI = II.attributes.map((II => {
          var RI, sI;
          let {
            kind: WI,
            accessor: QI
          } = II;
          const {
            bufferView: TI,
            numComponents: eI
          } = QI;
          if (!TI) {
            return {
              kind: WI,
              data: VI(QI, (() => new Float32Array(eI * QI.count))),
              offset: 0,
              stride: 4 * eI,
              components: eI,
              glType: 5126,
              isNormalized: !1
            }
          }
          const gI = null !== (RI = TI.byteStride) && void 0 !== RI ? RI : eI * ZI.d[QI.componentType];
          return {
            kind: WI,
            data: TI.bytes,
            offset: null !== (sI = QI.byteOffset) && void 0 !== sI ? sI : 0,
            stride: gI,
            components: eI,
            glType: QI.componentType,
            isNormalized: QI.normalized
          }
        })),
        sI = II.indices,
        WI = sI && VI(sI, DI),
        QI = II.position;
      return new nI.f(RI, WI, QI.count, ...BI(QI, RI))
    }
    const fI = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function YI(II, RI) {
      const sI = RI.attributes.map((II => {
        let {
          kind: RI,
          data: sI,
          size: WI,
          byteOffset: QI,
          byteStride: TI,
          normalized: eI
        } = II;
        return {
          kind: RI,
          data: sI,
          offset: QI,
          stride: TI,
          components: WI,
          glType: 5120 + fI.indexOf(sI.constructor),
          isNormalized: eI
        }
      }));
      return new nI.f(sI, RI.indices, RI.totalVertices, ...BI(II.position, sI))
    }

    function UI(II) {
      const RI = II.lastIndexOf("/");
      return RI < 0 ? II : II.substring(RI + 1)
    }

    function GI(II) {
      const RI = II.lastIndexOf("/");
      return RI < 0 ? "" : II.substring(0, RI + 1)
    }

    function uI(II) {
      return II.name || `node${II.index}`
    }
    const NI = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      aI = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      oI = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function PI(II) {
      var RI, sI, WI, QI;
      const TI = null !== (RI = II.minFilter) && void 0 !== RI ? RI : 9987;
      return 9729 === (null !== (sI = II.magFilter) && void 0 !== sI ? sI : 9729) ? null !== (WI = aI[TI]) && void 0 !== WI ? WI : 3 : null !== (QI = oI[TI]) && void 0 !== QI ? QI : 4
    }
    const yI = {
      33071: 0,
      33648: 2
    };

    function hI(II) {
      var RI;
      return null !== (RI = yI[null !== II && void 0 !== II ? II : 10497]) && void 0 !== RI ? RI : 1
    }

    function IR(II) {
      return 9728 === II.minFilter || 9729 === II.minFilter
    }

    function RR(II) {
      var RI, sI, WI;
      const QI = Float64Array.from(null !== (RI = II.scale) && void 0 !== RI ? RI : [1, 1, 1]);
      return II.hasCamera && (QI[0] = -1), {
        translation: Float64Array.from(null !== (sI = II.translation) && void 0 !== sI ? sI : [0, 0, 0]),
        rotation: Float64Array.from(null !== (WI = II.rotation) && void 0 !== WI ? WI : [0, 0, 0, 1]),
        scale: QI
      }
    }

    function sR(II, RI) {
      let {
        translation: sI,
        rotation: WI,
        scale: QI
      } = II;
      const TI = new Float32Array(16);
      return (0, jI.b)(QI, 0, WI, 0, sI, 0, TI), RI && (0, jI.k)(TI, RI, 0, TI), TI
    }
    class WR {
      constructor(II, RI, sI, WI) {
        this.model = II, this.decode = RI, this.fileInfo = sI, this.uniqueRootUrl = WI, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const QI = new Set,
          TI = (RI, sI) => {
            const WI = II.nodes[RI];
            if (this.parents.has(WI)) throw new ZI.l(`/nodes/${RI}: Invalid recursive node hierarchy`);
            this.parents.set(WI, sI);
            const eI = null === WI.mesh ? [] : II.meshes[WI.mesh].primitives,
              gI = eI.map((II => {
                const RI = eI.length > 1;
                return {
                  name: RI ? `${uI(WI)}_primitive${II.index}` : uI(WI),
                  node: WI,
                  primitive: II,
                  part: RI,
                  geometry: null
                }
              }));
            this.uses.set(WI, gI);
            const MI = null !== WI.mesh && QI.has(WI.mesh);
            QI.add(WI.mesh), this.own.set(WI, MI ? [] : gI);
            for (const II of WI.children) TI(II, WI)
          };
        for (const eI of II.rootNodes) TI(eI, null);
        this.primitives = II.nodes.flatMap((II => {
          var RI;
          return null !== (RI = this.own.get(II)) && void 0 !== RI ? RI : []
        }))
      }
      decodeGeometries() {
        const II = new Map;
        return Promise.all(this.primitives.map((async RI => {
          const {
            primitive: sI
          } = RI, WI = sI.draco;
          let QI = WI ? II.get(WI.bufferView.index) : Promise.resolve(tI(sI));
          QI || (QI = iI(sI, this.decode).then((II => YI(sI, II))), II.set(WI.bufferView.index, QI)), RI.geometry = await QI
        })))
      }
      parentOf(II) {
        var RI;
        return null !== (RI = this.parents.get(II)) && void 0 !== RI ? RI : null
      }
      meshesUnder(II) {
        const RI = this.model.nodes.filter((II => this.uses.has(II)));
        for (const WI of RI) {
          const RI = this.uses.get(WI),
            sI = RI.find((RI => RI.name === II));
          if (sI) return 1 === RI.length ? this.subtree(WI) : this.own.get(WI).includes(sI) ? [sI] : []
        }
        const sI = RI.find((RI => 1 !== this.uses.get(RI).length && uI(RI) === II));
        return sI ? this.subtree(sI) : null
      }
      subtree(II) {
        return [...this.own.get(II), ...II.children.flatMap((II => this.subtree(this.model.nodes[II])))]
      }
      worldMatrix(II, RI, sI) {
        let WI = sR(RR(RI ? NI : {}), null);
        const QI = [];
        for (let eI = II.part ? II.node : this.parentOf(II.node); eI; eI = this.parentOf(eI)) QI.unshift(eI);
        for (const eI of QI) WI = sR(RR(eI), WI);
        const TI = RR(II.part ? {} : II.node);
        return void 0 !== sI && TI.scale.fill(sI), sR(TI, WI)
      }
      floats(II) {
        const {
          vertexAttributes: RI,
          vertexCount: sI
        } = II.geometry;
        return new Map(RI.map((II => [II.kind, (0, nI.g)(II, sI)])))
      }
      imageUrl(II) {
        return function(II, RI, sI) {
          let {
            name: WI
          } = RI;
          return `data:${II}${WI}#image${sI}`
        }(this.uniqueRootUrl, this.fileInfo, II)
      }
      textureDesc(II, RI) {
        var sI;
        let {
          texture: WI,
          transform: QI
        } = II;
        const {
          sampler: TI,
          image: eI
        } = this.model.textures[WI], {
          bufferView: gI,
          mimeType: MI,
          name: OI
        } = this.model.images[eI], lI = QI && {
          ...QI.offset ? {
            uOffset: QI.offset[0],
            vOffset: QI.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...QI.rotation ? {
            wAng: -QI.rotation
          } : {},
          ...QI.scale ? {
            uScale: QI.scale[0],
            vScale: QI.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(eI),
          noMipmap: IR(TI),
          invertY: !1,
          samplingMode: PI(TI),
          data: {
            bytes: gI.bytes,
            mimeType: MI,
            label: OI,
            context: `/textures/${WI}`
          },
          sets: {
            wrapU: hI(TI.wrapS),
            wrapV: hI(TI.wrapT),
            ...lI,
            coordinatesIndex: null !== (sI = null === QI || void 0 === QI ? void 0 : QI.texCoord) && void 0 !== sI ? sI : 0,
            hasAlpha: RI
          }
        }
      }
    }
    async function QR(II, RI, sI, WI, QI, TI) {
      let eI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const gI = function(II, RI, sI) {
          return "string" !== typeof RI ? {
            url: "",
            rootUrl: II,
            name: sI()
          } : RI ? RI.startsWith("data:") ? {
            url: RI,
            rootUrl: II,
            name: ""
          } : II ? {
            url: II + RI,
            rootUrl: II,
            name: RI
          } : {
            url: RI,
            rootUrl: GI(RI),
            name: UI(RI)
          } : {
            url: II,
            rootUrl: GI(II),
            name: UI(II)
          }
        }(sI, II, QI),
        MI = {};
      RI.addPendingData(MI);
      try {
        const sI = FI(await async function(II, RI) {
            return "string" !== typeof RI ? RI : II.url.startsWith("data:") ? (0, ZI.w)(II.url) : await (0, ZI.y)(II.url)
          }(gI, II)),
          MI = new WR(sI, WI, gI, function(II, RI) {
            let {
              rootUrl: sI,
              name: WI
            } = II;
            return !sI.startsWith("file:") && WI ? sI : `${sI}${RI()}/`
          }(gI, QI));
        return await TI(MI), RI.importedMeshesFiles && (RI.loadingPluginName = "EY", eI && RI.importedMeshesFiles.push(gI.url)), MI
      } finally {
        RI.removePendingData(MI)
      }
    }
    var TR = sI(40654),
      eR = sI(40513),
      gR = sI(41073);

    function MR(II) {
      if (null === II || void 0 === II || !II.min || !II.max) return null;
      const [RI, sI, WI] = II.min, [QI, TI, eI] = II.max, {
        BoundingInfo: gI,
        VJ: MI
      } = (0, TR.d)();
      return new gI(new MI(RI, sI, WI), new MI(QI, TI, eI))
    }

    function OR(II) {
      (0, eR.f)(II) || (II.geometry && II.geometry.useBoundingInfoFromGeometry ? II._updateBoundingInfo() : II.refreshBoundingInfo(!0, !0))
    }
    class lR {
      constructor(II, RI) {
        this.Uq = II, this.decode = RI, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(II) {
        let RI = this.viewData.get(II.index);
        return RI || (RI = this.bufferData.then((() => II.bytes)), this.viewData.set(II.index, RI)), RI
      }
      viewBuffer(II) {
        let RI = this.viewBuffers.get(II.index);
        return RI || (RI = this.viewBytes(II).then((II => new((0, TR.d)().TA)(this.Uq.iJ(), II, !1))), this.viewBuffers.set(II.index, RI)), RI
      }
      vertexBuffer(II, RI) {
        const {
          kind: sI,
          data: WI
        } = RI, QI = `${II.index}:${sI}`;
        let TI = this.vertexBuffers.get(QI);
        if (!TI) {
          const eI = II.bufferView;
          TI = eI ? this.viewBuffer(eI).then((II => this.layoutVertexBuffer(II, RI))) : Promise.resolve(WI).then((II => new((0, TR.d)().VertexBuffer)(this.Uq.iJ(), II, sI, !1))), this.vertexBuffers.set(QI, TI)
        }
        return TI
      }
      layoutVertexBuffer(II, RI) {
        let {
          kind: sI,
          offset: WI,
          stride: QI,
          components: TI,
          glType: eI,
          isNormalized: gI
        } = RI;
        const MI = this.Uq.iJ();
        return new((0, TR.d)().VertexBuffer)(MI, II, sI, !1, void 0, QI, void 0, WI, TI, eI, gI, !0, void 0, !0)
      }
      load(II, RI, sI) {
        const WI = (0, eR.f)(sI),
          QI = II => {
            WI || (sI._delayInfo = sI._delayInfo || [], -1 === sI._delayInfo.indexOf(II) && sI._delayInfo.push(II))
          },
          TI = RI.draco;
        if (TI) {
          for (const II in TI.attributeIds) QI(II);
          let eI = this.dracoGeometry.get(TI.bufferView.index);
          return eI || (eI = this.viewBytes(TI.bufferView).then((async () => {
            let QI;
            try {
              QI = await iI(RI, this.decode)
            } catch (MI) {
              throw new ZI.l(`${II}: ${MI instanceof Error?MI.message:String(MI)}`)
            }
            const TI = YI(RI, QI);
            if (WI) return TI;
            const eI = MR(RI.position),
              gI = new((0, TR.d)().MirroredGeometry)(sI.name, this.Uq);
            eI && (gI._boundingInfo = eI, gI.useBoundingInfoFromGeometry = !0), TI.indexData && gI.setIndices(TI.indexData);
            for (const II of TI.vertexAttributes) gI.setVerticesBuffer(this.layoutVertexBuffer(II.data, II), TI.vertexCount);
            return gI.link(TI), gI
          })), this.dracoGeometry.set(TI.bufferView.index, eI)), eI
        }
        const eI = [],
          gI = tI(RI);
        if (WI) return sI.isUnIndexed = !gI.indexData, sI.hasVertexAlpha = (0, gR.c)(RI), Promise.resolve(gI);
        const MI = new((0, TR.d)().MirroredGeometry)(sI.name, this.Uq),
          {
            indexData: OI
          } = gI;
        OI ? eI.push(this.viewBytes(RI.indices.bufferView).then((() => {
          MI.setIndices(OI)
        }))) : sI.isUnIndexed = !0;
        for (const [lI, {
            kind: AI,
            accessor: cI
          }] of RI.attributes.entries()) QI(AI), eI.push(this.vertexBuffer(cI, gI.vertexAttributes[lI]).then((II => {
          if ("position" === II.getKind()) {
            const II = MR(cI);
            II && (MI._boundingInfo = II, MI.useBoundingInfoFromGeometry = !0)
          }
          MI.setVerticesBuffer(II, gI.vertexCount)
        })));
        return (0, gR.c)(RI) && (sI.hasVertexAlpha = !0), Promise.all(eI).then((() => (MI.link(gI), MI)))
      }
    }
    var AR, cR = sI(40455),
      zR = sI(40238),
      JR = sI(41081),
      qR = sI(40338),
      XR = sI(40432),
      wR = sI(2854),
      ER = sI(40401);

    function kR(II, RI) {
      II.metadata = II.metadata || {};
      const sI = II._internalMetadata = II._internalMetadata || {},
        WI = sI.EY = sI.EY || {};
      (WI.pointers = WI.pointers || []).push(RI)
    }

    function bR(II, RI) {
      if (RI && Object.keys(RI).length > 0) {
        const sI = II.metadata = II.metadata || {};
        (sI.EY = sI.EY || {}).extras = RI
      }
    }

    function xR(II, RI) {
      RI.position = II.translation ? zR.VJ.FromArray(II.translation) : zR.VJ.Zero(), RI.rotationQuaternion = II.rotation ? zR.Quaternion.FromArray(II.rotation) : zR.Quaternion.Identity(), RI.KA = II.scale ? zR.VJ.FromArray(II.scale) : zR.VJ.One()
    }
    class SR {
      constructor(II, RI) {
        if (this.Uq = II, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, RI) {
          const RI = II.iJ(),
            sI = II.aU.add((() => {
              this.dispose()
            })),
            WI = RI.FJ.add((() => {
              for (const II of [...this.geometries, ...this.meshes, ...this.textures]) II._rebuild()
            }));
          this.release = () => {
            II.aU.remove(sI), RI.FJ.remove(WI)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const II of this.meshes) this.Uq.MeI(II);
          for (const II of this.materials) this.Uq.addMaterial(II);
          for (const II of this.geometries) this.Uq.addGeometry(II);
          for (const II of this.transformNodes) this.Uq.addTransformNode(II);
          for (const II of this.textures) this.Uq.addTexture(II)
        }
      }
      dispose() {
        var II;
        for (const RI of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const II of RI.slice()) II.dispose();
          RI.length = 0
        }
        null === (II = this.release) || void 0 === II || II.call(this), this.release = null
      }
    }
    class HR {
      constructor(II, RI, sI, WI, QI, TI, eI) {
        this.asset = II, this.Uq = RI, this.tree = sI, this.geometryData = QI, this.materials = TI, this.lite = eI, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = WI ? sI : null
      }
      create(II) {
        if (this.lite) return II();
        const RI = this.Uq;
        RI._blockEntityCollection = !!this.container;
        try {
          const RI = II();
          return this.container && (RI._parentContainer = this.container), RI
        } finally {
          RI._blockEntityCollection = !1
        }
      }
      node(II, RI) {
        return this.create((() => this.lite ? RI ? (0, JR.g)(this.lite, II) : (0, JR.n)(this.lite, II) : RI ? new((0, TR.d)().Mesh)(II, this.Uq) : new((0, TR.d)().TransformNode)(II, this.Uq)))
      }
      async load() {
        var II;
        this.asset.model.json.nodes && this.createRoot();
        const RI = this.lite ? null : this.Uq,
          sI = null !== (II = null === RI || void 0 === RI ? void 0 : RI.blockMaterialDirtyMechanism) && void 0 !== II && II;
        let WI;
        RI && (RI.blockMaterialDirtyMechanism = !0);
        try {
          WI = this.loadScene()
        } finally {
          null === RI || void 0 === RI || RI._forceBlockMaterialDirtyMechanism(sI)
        }
        await WI;
        const {
          root: QI,
          tree: TI
        } = this;
        QI && (QI.lH(!0), TI.meshes.push(QI), TI.rootNodes.push(QI));
        for (const gI of this.asset.model.nodes) {
          const II = this.nodeObjects.get(gI.index);
          II && ["TransformNode", "LiteNode"].includes(II.getClassName()) && TI.transformNodes.push(II);
          for (const RI of null !== (eI = this.nodePrimitives.get(gI.index)) && void 0 !== eI ? eI : []) {
            var eI;
            TI.meshes.push(RI);
            const II = RI.geometry;
            II && !TI.geometries.includes(II) && TI.geometries.push(II)
          }
        }
      }
      createRoot() {
        const II = this.node("__root__", !0);
        this.root = II, II.lH(!1), this.Uq.useRightHandedSystem || xR(NI, II)
      }
      loadScene() {
        const II = [];
        for (const RI of this.asset.model.rootNodes) II.push(this.loadNode(this.asset.model.nodes[RI], (II => {
          II.parent = this.root
        })));
        return II.push(Promise.resolve()), Promise.all(II).then((() => {}))
      }
      loadNode(II, RI) {
        const sI = `/nodes/${II.index}`,
          WI = [],
          QI = QI => {
            if (kR(QI, sI), xR(II, QI), II.hasCamera && !this.Uq.useRightHandedSystem) {
              const {
                KA: II
              } = QI;
              II.set(-1, II.y, II.z)
            }
            for (const RI of II.children) WI.push(this.loadNode(this.asset.model.nodes[RI], (II => {
              II.parent = QI
            })));
            (sI => {
              bR(sI, II.extras), RI(sI)
            })(QI)
          };
        if (null === II.mesh) {
          const RI = this.node(uI(II), !1);
          this.nodeObjects.set(II.index, RI), QI(RI)
        } else {
          const RI = this.asset.model.meshes[II.mesh];
          WI.push(this.loadMesh(`/meshes/${RI.index}`, II, RI, QI))
        }
        return Promise.all(WI).then((() => {
          for (const sI of null !== (RI = this.nodePrimitives.get(II.index)) && void 0 !== RI ? RI : []) {
            var RI;
            OR(sI)
          }
          return this.nodeObjects.get(II.index)
        }))
      }
      loadMesh(II, RI, sI, WI) {
        const QI = [],
          TI = uI(RI);
        if (1 === sI.primitives.length) {
          const WI = sI.primitives[0];
          QI.push(this.loadPrimitive(`${II}/primitives/${WI.index}`, TI, WI, (II => {
            this.nodeObjects.set(RI.index, II), this.nodePrimitives.set(RI.index, [II])
          })))
        } else {
          const WI = this.node(TI, !1);
          this.nodeObjects.set(RI.index, WI);
          const eI = [];
          this.nodePrimitives.set(RI.index, eI);
          for (const RI of sI.primitives) QI.push(this.loadPrimitive(`${II}/primitives/${RI.index}`, `${TI}_primitive${RI.index}`, RI, (II => {
            II.parent = WI, eI.push(II)
          })))
        }
        const eI = this.nodeObjects.get(RI.index);
        return WI(eI), Promise.all(QI).then((() => eI))
      }
      loadPrimitive(II, RI, sI, WI) {
        const QI = [],
          TI = this.node(RI, !0);
        if (TI.sideOrientation = this.Uq.useRightHandedSystem ? qR.e.CounterClockWiseSideOrientation : qR.e.ClockWiseSideOrientation, QI.push(this.geometryData.load(II, sI, TI).then((II => {
            if ((0, eR.f)(TI)) {
              var RI, sI;
              const WI = II;
              TI.replaceModel(WI, Int32Array.of(0, null !== (RI = null === (sI = WI.indexData) || void 0 === sI ? void 0 : sI.length) && void 0 !== RI ? RI : WI.vertexCount, 0, WI.vertexCount))
            } else this.create((() => (II.applyToMesh(TI), II)))
          }))), this.materials) {
          const II = 0 === sI.mode ? qR.e.PointListDrawMode : qR.e.TriangleFillMode,
            RI = null === sI.material ? null : this.asset.model.materials[sI.material];
          QI.push(this.loadMaterial(RI, II, (II => {
            TI.material = II
          })))
        }
        return kR(TI, II), WI(TI), Promise.all(QI).then((() => TI))
      }
      loadMaterial(II, RI, sI) {
        var WI;
        const QI = `${null!==(WI=null===II||void 0===II?void 0:II.index)&&void 0!==WI?WI:"default"}:${RI}`;
        let TI = this.materialData.get(QI);
        return TI || (TI = this.createMaterial(II, RI), this.materialData.set(QI, TI)), sI(TI.material), TI.promise
      }
      createMaterial(II, RI) {
        const sI = II ? II.name || `material${II.index}` : "__GLTFLoader._default",
          {
            style: WI,
            unlit: QI
          } = this.materials;
        let TI;
        const eI = this.create((() => {
          const eI = (0, ER.e)({
            name: sI,
            Uq: this.Uq,
            sets: {
              ...(0, gR.b)(this.asset, II, WI, QI),
              fillMode: RI
            },
            unrendered: !0
          });
          return TI = eI.model, eI.mirror
        }));
        let gI = Promise.resolve();
        if (II) {
          const RI = `/materials/${II.index}`,
            WI = TI.diffuseTexture;
          if (WI && !WI.mirror) gI = new Promise((II => setTimeout(II)));
          else if (WI) {
            const QI = WI.mirror;
            QI._parentContainer = this.container, QI.name = `${sI} (Base Color)`, kR(QI, `${RI}${II.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(QI), gI = (0, XR.p)(WI)
          }
          bR(eI, II.extras), kR(eI, RI)
        }
        return this.tree.materials.push(eI), {
          material: eI,
          promise: gI
        }
      }
    }

    function pR() {
      cR.d.dracoDecodes = SI.decodes, cR.d.dracoWorkersStarted = SI.workersStarted, cR.d.dracoMostWorkers = SI.mostWorkers
    }
    async function vR(II, RI, sI, QI, TI) {
      try {
        return await async function(II, RI, sI, QI, TI, eI) {
          var gI;
          let MI;
          const OI = null === (gI = (0, wR.h)()) || void 0 === gI ? void 0 : gI.dA,
            lI = null !== OI && void 0 !== OI && OI.Qq && RI === OI.rU() ? OI : null,
            AI = TI && !lI;
          return await QR(II, RI, sI, QI, WI.e, (II => (MI = new SR(RI, AI), new HR(II, RI, MI, AI, new lR(RI, QI), eI, lI).load())), !TI), MI
        }(II, RI, sI, dI, QI, TI)
      } finally {
        pR()
      }
    }
    async function KR(II, RI, sI, QI) {
      try {
        return await QR(II, RI, sI, dI, WI.e, (II => QI(II, new lR(RI, dI))))
      } finally {
        pR()
      }
    }
    AR = gI, wI || (wI = {
      scriptUrl: new URL(AR.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(AR.wasmBinaryUrl, location.href).href
    })
  },
  38866: II => {
    II.exports = function(II, RI, sI, WI) {
      var QI = self || window;
      try {
        try {
          var TI;
          try {
            TI = new QI.Blob([II])
          } catch (OI) {
            (TI = new(QI.BlobBuilder || QI.WebKitBlobBuilder || QI.MozBlobBuilder || QI.MSBlobBuilder)).append(II), TI = TI.getBlob()
          }
          var eI = QI.URL || QI.webkitURL,
            gI = eI.createObjectURL(TI),
            MI = new QI[RI](gI, sI);
          return eI.revokeObjectURL(gI), MI
        } catch (OI) {
          return new QI[RI]("data:application/javascript,".concat(encodeURIComponent(II)), sI)
        }
      } catch (OI) {
        if (!WI) throw Error("Inline worker is not supported");
        return new QI[RI](WI, sI)
      }
    }
  },
  56426: (II, RI, sI) => {
    II.exports = sI.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  56421: (II, RI, sI) => {
    II.exports = sI.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);