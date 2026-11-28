export const id = 238;
export const ids = [238];
export const modules = {
  54084: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      loadGlbAsset: () => HZ,
      loadGlbTree: () => EZ
    });
    var eJ = cJ(39407),
      sJ = cJ(119),
      nJ = cJ(1220);

    function WJ(JJ) {
      return (0, sJ.isDiscordClient)() ? `https://${nJ.e.discordDomain}/${JJ.href}` : JJ.href
    }
    const PJ = {
      scriptUrl: WJ(new cJ.U(cJ(54089))),
      wasmBinaryUrl: WJ(new cJ.U(cJ(54098)))
    };
    var xJ = cJ(2414),
      FJ = cJ(37563),
      iJ = cJ.n(FJ);

    function hJ() {
      return iJ()('(()=>{class JJ extends Error{}function ZJ(ZJ,cJ){const eJ=ZJ._malloc(cJ);if(0===eJ)throw new JJ(`Draco: the decoder\'s heap refused ${cJ} bytes`);return eJ}function cJ(cJ,eJ,sJ,nJ){let WJ=null,PJ=null,xJ=null;try{WJ=new cJ.Decoder,PJ=new cJ.DecoderBuffer,PJ.Init(eJ,eJ.byteLength);let FJ=0;const iJ=WJ.GetEncodedGeometryType(PJ);if(iJ===cJ.TRIANGULAR_MESH){const ZJ=new cJ.Mesh;xJ=ZJ;const eJ=WJ.DecodeBufferToMesh(PJ,ZJ);if(!eJ.ok()||0===ZJ.ptr)throw new JJ(eJ.error_msg());FJ=3*ZJ.num_faces()}else{if(iJ!==cJ.POINT_CLOUD)throw new JJ(`Draco: Cannot decode invalid geometry type ${iJ}`);{const ZJ=new cJ.PointCloud;xJ=ZJ;const eJ=WJ.DecodeBufferToPointCloud(PJ,ZJ);if(!eJ.ok()||!ZJ.ptr)throw new JJ(eJ.error_msg())}}const hJ=xJ.num_points();if(hJ!==nJ.vertices||FJ!==nJ.indices)throw new JJ(`Draco: decoded ${hJ} vertices and ${FJ} indices, the accessors declare ${nJ.vertices} and ${nJ.indices}`);const SJ=function(JJ){return{[JJ.DT_FLOAT32]:Float32Array,[JJ.DT_INT8]:Int8Array,[JJ.DT_INT16]:Int16Array,[JJ.DT_INT32]:Int32Array,[JJ.DT_UINT8]:Uint8Array,[JJ.DT_UINT16]:Uint16Array,[JJ.DT_UINT32]:Uint32Array}}(cJ),RJ=[];for(const ZJ of Object.keys(sJ)){const cJ=sJ[ZJ],eJ=nJ.components[ZJ],PJ=WJ.GetAttributeByUniqueId(xJ,cJ);if(!PJ||0===PJ.ptr)throw new JJ(`Draco: no attribute with id ${cJ} (${ZJ})`);const FJ=PJ.data_type();if(!SJ[FJ])throw new JJ(`Draco: Cannot decode invalid data type ${FJ}`);if(PJ.num_components()!==eJ)throw new JJ(`Draco: ${ZJ} decodes to ${PJ.num_components()} components, its accessor declares ${eJ}`);RJ.push([ZJ,PJ,SJ[FJ]])}let CJ=null;if(iJ===cJ.TRIANGULAR_MESH){const JJ=4*FJ,eJ=ZJ(cJ,JJ);try{WJ.GetTrianglesUInt32Array(xJ,JJ,eJ),CJ=new Uint32Array(FJ),CJ.set(new Uint32Array(cJ.HEAPF32.buffer,eJ,FJ))}finally{cJ._free(eJ)}}const tJ=[];for(const[JJ,eJ,sJ]of RJ){const nJ=eJ.num_components(),PJ=hJ*nJ,FJ=PJ*sJ.BYTES_PER_ELEMENT,iJ=ZJ(cJ,FJ);try{WJ.GetAttributeDataArrayForAllPoints(xJ,eJ,eJ.data_type(),FJ,iJ),tJ.push({kind:JJ,data:new sJ(cJ.HEAPF32.buffer,iJ,PJ).slice(),size:nJ,byteOffset:eJ.byte_offset(),byteStride:eJ.byte_stride(),normalized:eJ.normalized()})}finally{cJ._free(iJ)}}return{indices:CJ,attributes:tJ,totalVertices:hJ}}finally{xJ&&cJ.destroy(xJ),PJ&&cJ.destroy(PJ),WJ&&cJ.destroy(WJ)}}const eJ=self;let sJ=null;self.onmessage=JJ=>{let{data:ZJ}=JJ;if("init"===ZJ.id){try{importScripts(ZJ.url),sJ=DracoDecoderModule({wasmBinary:ZJ.wasmBinary}),eJ.postMessage({id:"initDone"})}catch(FJ){eJ.postMessage({id:"initError",message:FJ instanceof Error?FJ.message:String(FJ)})}return}const{seq:nJ,data:WJ,attributeIds:PJ,expected:xJ}=ZJ;sJ?sJ.then((JJ=>{try{const ZJ=cJ(JJ,WJ,PJ,xJ),sJ=ZJ.attributes.map((JJ=>JJ.data.buffer));ZJ.indices&&sJ.push(ZJ.indices.buffer),eJ.postMessage({id:"decoded",seq:nJ,...ZJ},sJ)}catch(FJ){eJ.postMessage({id:"decodeError",seq:nJ,message:FJ instanceof Error?FJ.message:String(FJ)})}}),(JJ=>{eJ.postMessage({id:"decodeError",seq:nJ,message:JJ instanceof Error?JJ.message:String(JJ)})})):eJ.postMessage({id:"decodeError",seq:nJ,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, cJ.p + "dracoDecode.worker.4ab08c06.worker.js")
    }
    var SJ = cJ(80),
      RJ = cJ(5180),
      CJ = cJ(336);
    const tJ = 2;
    const gJ = 1e3;
    let pJ = null,
      qJ = null;
    const jJ = [],
      IJ = [];
    let wJ = 0;
    const LJ = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let AJ = null;

    function bJ() {
      if (!pJ) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: JJ,
        wasmBinaryUrl: ZJ
      } = pJ;
      return qJ ??= (0, xJ.G)(ZJ), qJ.catch((() => {
        qJ = null
      })), LJ.workersStarted++, Promise.all([qJ, (0, CJ.p)()]).then((ZJ => {
        let [cJ] = ZJ;
        return new Promise(((ZJ, eJ) => {
          const sJ = new hJ;
          sJ.onerror = JJ => {
            sJ.onmessage = null, sJ.onerror = null, sJ.terminate(), eJ(new Error("Draco: the decode worker failed to start" + (JJ.message ? `: ${JJ.message}` : " (its script did not load)")))
          }, sJ.onmessage = JJ => {
            let {
              data: cJ
            } = JJ;
            sJ.onmessage = null, sJ.onerror = null, "initDone" === cJ.id ? ZJ(sJ) : (sJ.terminate(), eJ(new Error(`Draco: ${"initError"===cJ.id?cJ.message:"the worker did not start"}`)))
          };
          const nJ = cJ.slice().buffer,
            WJ = {
              id: "init",
              url: JJ,
              wasmBinary: nJ
            };
          sJ.postMessage(WJ, [nJ])
        }))
      }))
    }

    function EJ(JJ) {
      const ZJ = jJ.indexOf(JJ); - 1 !== ZJ && jJ.splice(ZJ, 1);
      const cJ = IJ.shift();
      cJ && aJ(cJ)
    }

    function HJ(JJ, ZJ) {
      JJ.busy = !0, JJ.releaseTimer && (clearTimeout(JJ.releaseTimer), JJ.releaseTimer = null);
      JJ.worker.then((cJ => {
        const eJ = wJ++;
        cJ.onmessage = sJ => {
          let {
            data: nJ
          } = sJ;
          if (("decoded" === nJ.id || "decodeError" === nJ.id) && nJ.seq === eJ) {
            if (cJ.onmessage = null, cJ.onerror = null, "decoded" === nJ.id) return LJ.decodes++, ZJ.resolve({
              indices: nJ.indices,
              attributes: nJ.attributes,
              totalVertices: nJ.totalVertices
            }), void(() => {
              const ZJ = IJ.shift();
              ZJ ? HJ(JJ, ZJ) : (JJ.busy = !1, JJ.releaseTimer = setTimeout((() => {
                const ZJ = jJ.indexOf(JJ); - 1 !== ZJ && jJ.splice(ZJ, 1), JJ.worker.then((JJ => {
                  JJ.terminate()
                }))
              }), gJ))
            })();
            cJ.terminate(), ZJ.reject(new Error(nJ.message)), EJ(JJ)
          }
        }, cJ.onerror = eJ => {
          cJ.onmessage = null, cJ.onerror = null, cJ.terminate(), ZJ.reject(new Error(`Draco: the decode worker failed: ${eJ.message}`)), EJ(JJ)
        };
        const sJ = {
          id: "decode",
          seq: eJ,
          data: ZJ.data,
          attributeIds: ZJ.attributeIds,
          expected: ZJ.expected
        };
        cJ.postMessage(sJ, [ZJ.data.buffer])
      }), (cJ => {
        ZJ.reject(cJ instanceof Error ? cJ : new Error(String(cJ))), EJ(JJ)
      }))
    }

    function aJ(JJ) {
      const ZJ = jJ.find((JJ => !JJ.busy));
      if (ZJ) HJ(ZJ, JJ);
      else {
        if (AJ ??= (0, RJ.h)() ? 1 : function(JJ, ZJ) {
            const cJ = JJ ? Math.max(1, Math.min(Math.floor(.5 * JJ), 4)) : 1;
            return ZJ ? Math.min(cJ, tJ) : cJ
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, SJ.isMobile)()), jJ.length < AJ) {
          const ZJ = {
            worker: bJ(),
            busy: !0,
            releaseTimer: null
          };
          return jJ.push(ZJ), LJ.mostWorkers = Math.max(LJ.mostWorkers, jJ.length), void HJ(ZJ, JJ)
        }
        IJ.push(JJ)
      }
    }

    function vJ(JJ, ZJ, cJ) {
      return new Promise(((eJ, sJ) => {
        aJ({
          data: new Int8Array(JJ.buffer, JJ.byteOffset, JJ.byteLength).slice(),
          attributeIds: ZJ,
          expected: cJ,
          resolve: eJ,
          reject: sJ
        })
      }))
    }
    var zJ = cJ(38878),
      QJ = cJ(38889),
      VJ = cJ(35561),
      GJ = cJ(35555);
    const kJ = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function dJ(JJ) {
      const ZJ = (0, GJ.i)(JJ.byteLength);
      if (ZJ) throw new VJ.q(ZJ);
      const {
        json: cJ,
        bin: eJ
      } = (0, VJ.G)(JJ), sJ = (0, GJ.f)(cJ, eJ);
      if (sJ) throw new VJ.q(sJ);
      try {
        return function(JJ, ZJ) {
          var cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ;
          const pJ = new Map,
            qJ = cJ => {
              let eJ = pJ.get(cJ);
              if (!eJ) {
                var sJ;
                const nJ = JJ.bufferViews[cJ],
                  WJ = null !== (sJ = nJ.byteOffset) && void 0 !== sJ ? sJ : 0;
                eJ = {
                  index: cJ,
                  bytes: ZJ.subarray(WJ, WJ + nJ.byteLength),
                  byteStride: nJ.byteStride
                }, pJ.set(cJ, eJ)
              }
              return eJ
            },
            jJ = new Map,
            IJ = ZJ => {
              let cJ = jJ.get(ZJ);
              if (!cJ) {
                var eJ;
                const sJ = JJ.accessors[ZJ];
                cJ = {
                  index: ZJ,
                  count: sJ.count,
                  type: sJ.type,
                  numComponents: VJ.u[sJ.type],
                  componentType: sJ.componentType,
                  normalized: null !== (eJ = sJ.normalized) && void 0 !== eJ && eJ,
                  byteOffset: sJ.byteOffset,
                  bufferView: void 0 === sJ.bufferView ? null : qJ(sJ.bufferView),
                  min: sJ.min,
                  max: sJ.max
                }, jJ.set(ZJ, cJ)
              }
              return cJ
            },
            wJ = null !== (cJ = null === (eJ = JJ.extensionsUsed) || void 0 === eJ ? void 0 : eJ.includes("KHR_draco_mesh_compression")) && void 0 !== cJ && cJ,
            LJ = (null !== (sJ = JJ.meshes) && void 0 !== sJ ? sJ : []).map(((ZJ, cJ) => {
              const eJ = ZJ.primitives.map(((ZJ, cJ) => {
                var eJ, sJ, nJ;
                const WJ = wJ ? null === (eJ = ZJ.extensions) || void 0 === eJ ? void 0 : eJ.KHR_draco_mesh_compression : void 0;
                let PJ = null;
                const xJ = [];
                if (WJ) {
                  const cJ = {
                    vertices: JJ.accessors[ZJ.attributes.POSITION].count,
                    indices: void 0 === ZJ.indices ? 0 : JJ.accessors[ZJ.indices].count,
                    components: {}
                  };
                  PJ = {
                    bufferView: qJ(WJ.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: cJ
                  };
                  for (const [eJ, sJ] of VJ.m) {
                    const nJ = WJ.attributes[eJ];
                    if (void 0 === nJ) continue;
                    PJ.attributeIds[sJ] = nJ;
                    const xJ = ZJ.attributes[eJ];
                    var FJ;
                    if (void 0 !== xJ) PJ.normalized[sJ] = null !== (FJ = JJ.accessors[xJ].normalized) && void 0 !== FJ && FJ, cJ.components[sJ] = VJ.u[JJ.accessors[xJ].type]
                  }
                } else
                  for (const [JJ, iJ] of VJ.m) {
                    const cJ = ZJ.attributes[JJ];
                    void 0 !== cJ && xJ.push({
                      semantic: JJ,
                      kind: iJ,
                      accessor: IJ(cJ)
                    })
                  }
                return {
                  index: cJ,
                  mode: null !== (sJ = ZJ.mode) && void 0 !== sJ ? sJ : 4,
                  attributes: xJ,
                  indices: WJ || void 0 === ZJ.indices ? null : IJ(ZJ.indices),
                  position: void 0 === ZJ.attributes.POSITION ? null : IJ(ZJ.attributes.POSITION),
                  material: null !== (nJ = ZJ.material) && void 0 !== nJ ? nJ : null,
                  draco: PJ
                }
              }));
              return {
                index: cJ,
                name: ZJ.name,
                primitives: eJ,
                extras: ZJ.extras
              }
            })),
            AJ = (null !== (nJ = JJ.nodes) && void 0 !== nJ ? nJ : []).map(((JJ, ZJ) => {
              var cJ, eJ;
              return {
                index: ZJ,
                name: JJ.name,
                children: null !== (cJ = JJ.children) && void 0 !== cJ ? cJ : [],
                mesh: null !== (eJ = JJ.mesh) && void 0 !== eJ ? eJ : null,
                translation: JJ.translation,
                rotation: JJ.rotation,
                scale: JJ.scale,
                hasCamera: void 0 !== JJ.camera,
                extras: JJ.extras
              }
            })),
            bJ = null !== (WJ = null === (PJ = JJ.extensionsUsed) || void 0 === PJ ? void 0 : PJ.includes("KHR_materials_unlit")) && void 0 !== WJ && WJ,
            EJ = null !== (xJ = null === (FJ = JJ.extensionsUsed) || void 0 === FJ ? void 0 : FJ.includes("KHR_texture_transform")) && void 0 !== xJ && xJ,
            HJ = (null !== (iJ = JJ.materials) && void 0 !== iJ ? iJ : []).map(((JJ, ZJ) => {
              var cJ, eJ, sJ, nJ;
              const WJ = JJ.pbrMetallicRoughness,
                PJ = null === WJ || void 0 === WJ ? void 0 : WJ.baseColorTexture;
              return {
                index: ZJ,
                name: JJ.name,
                extras: JJ.extras,
                unlit: bJ && void 0 !== (null === (cJ = JJ.extensions) || void 0 === cJ ? void 0 : cJ.KHR_materials_unlit),
                pbr: WJ ? {
                  baseColorFactor: WJ.baseColorFactor,
                  metallicFactor: WJ.metallicFactor,
                  roughnessFactor: WJ.roughnessFactor
                } : null,
                baseColorTexture: PJ ? {
                  texture: PJ.index,
                  transform: EJ && (null === (eJ = PJ.extensions) || void 0 === eJ ? void 0 : eJ.KHR_texture_transform) || null
                } : null,
                emissiveFactor: JJ.emissiveFactor,
                alphaMode: null !== (sJ = JJ.alphaMode) && void 0 !== sJ ? sJ : "OPAQUE",
                alphaCutoff: JJ.alphaCutoff,
                doubleSided: null !== (nJ = JJ.doubleSided) && void 0 !== nJ && nJ
              }
            })),
            aJ = (null !== (hJ = JJ.textures) && void 0 !== hJ ? hJ : []).map(((ZJ, cJ) => {
              var eJ, sJ;
              const nJ = void 0 === ZJ.sampler ? kJ : {
                index: ZJ.sampler,
                ...null === (eJ = JJ.samplers) || void 0 === eJ ? void 0 : eJ[ZJ.sampler]
              };
              return {
                index: cJ,
                sampler: {
                  index: nJ.index,
                  magFilter: nJ.magFilter,
                  minFilter: nJ.minFilter,
                  wrapS: nJ.wrapS,
                  wrapT: nJ.wrapT
                },
                image: null !== (sJ = ZJ.source) && void 0 !== sJ ? sJ : -1
              }
            })),
            vJ = (null !== (SJ = JJ.images) && void 0 !== SJ ? SJ : []).map(((JJ, ZJ) => ({
              index: ZJ,
              name: JJ.name,
              mimeType: JJ.mimeType,
              bufferView: qJ(JJ.bufferView)
            }))),
            zJ = null !== (RJ = (0, VJ.D)(JJ)) && void 0 !== RJ ? RJ : 0;
          return {
            json: JJ,
            rootNodes: null !== (CJ = null === (tJ = JJ.scenes) || void 0 === tJ || null === (gJ = tJ[zJ]) || void 0 === gJ ? void 0 : gJ.nodes) && void 0 !== CJ ? CJ : [],
            nodes: AJ,
            meshes: LJ,
            materials: HJ,
            textures: aJ,
            images: vJ
          }
        }(cJ, eJ)
      } catch (nJ) {
        throw nJ instanceof VJ.o ? nJ : new VJ.o(`reading the GLB failed: ${nJ instanceof Error?nJ.message:String(nJ)}`)
      }
    }
    async function MJ(JJ, ZJ) {
      var cJ, eJ;
      const sJ = JJ.draco;
      if (!sJ) throw new VJ.o("not a Draco primitive");
      let nJ;
      try {
        nJ = await ZJ(sJ.bufferView.bytes, sJ.attributeIds, sJ.expected)
      } catch (FJ) {
        throw new VJ.o(`Draco decoding failed: ${FJ instanceof Error?FJ.message:String(FJ)}`)
      }
      const {
        vertices: WJ,
        indices: PJ,
        components: xJ
      } = sJ.expected;
      if (nJ.totalVertices !== WJ || (null !== (cJ = null === (eJ = nJ.indices) || void 0 === eJ ? void 0 : eJ.length) && void 0 !== cJ ? cJ : 0) !== PJ || nJ.attributes.some((JJ => JJ.size !== xJ[JJ.kind] || JJ.data.length !== WJ * JJ.size))) throw new VJ.o("Draco decoding gave other counts than the accessors declare");
      for (const iJ of nJ.attributes) {
        const JJ = sJ.normalized[iJ.kind];
        void 0 !== JJ && (iJ.normalized = JJ)
      }
      return nJ
    }
    const YJ = new WeakMap;

    function uJ(JJ, ZJ) {
      var cJ;
      const eJ = null !== (cJ = YJ.get(JJ)) && void 0 !== cJ ? cJ : ZJ(JJ);
      return YJ.set(JJ, eJ), eJ
    }

    function OJ(JJ) {
      const ZJ = JJ.bufferView,
        cJ = 5125 === JJ.componentType ? Uint32Array : Uint16Array,
        eJ = ZJ.bytes.buffer,
        sJ = ZJ.bytes.byteOffset + (JJ.byteOffset || 0);
      return sJ % cJ.BYTES_PER_ELEMENT !== 0 ? new cJ(eJ.slice(sJ, sJ + JJ.count * cJ.BYTES_PER_ELEMENT), 0) : new cJ(eJ, sJ, JJ.count)
    }

    function KJ(JJ, ZJ) {
      if (JJ.min && JJ.max) return [new Float64Array(JJ.min), new Float64Array(JJ.max)];
      const cJ = ZJ.find((JJ => {
          let {
            kind: ZJ
          } = JJ;
          return "position" === ZJ
        })),
        eJ = cJ ? (0, QJ.i)(cJ, JJ.count) : new Float32Array(0);
      return (0, QJ.p)(eJ.length / 3, ((JJ, ZJ) => eJ[3 * JJ + ZJ]))
    }

    function lJ(JJ) {
      const ZJ = JJ.attributes.map((JJ => {
          var ZJ, cJ;
          let {
            kind: eJ,
            accessor: sJ
          } = JJ;
          const {
            bufferView: nJ,
            numComponents: WJ
          } = sJ;
          if (!nJ) {
            return {
              kind: eJ,
              data: uJ(sJ, (() => new Float32Array(WJ * sJ.count))),
              offset: 0,
              stride: 4 * WJ,
              components: WJ,
              glType: 5126,
              isNormalized: !1
            }
          }
          const PJ = null !== (ZJ = nJ.byteStride) && void 0 !== ZJ ? ZJ : WJ * VJ.e[sJ.componentType];
          return {
            kind: eJ,
            data: nJ.bytes,
            offset: null !== (cJ = sJ.byteOffset) && void 0 !== cJ ? cJ : 0,
            stride: PJ,
            components: WJ,
            glType: sJ.componentType,
            isNormalized: sJ.normalized
          }
        })),
        cJ = JJ.indices,
        eJ = cJ && uJ(cJ, OJ),
        sJ = JJ.position;
      return new QJ.h(ZJ, eJ, sJ.count, ...KJ(sJ, ZJ))
    }
    const NJ = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function yJ(JJ, ZJ) {
      const cJ = ZJ.attributes.map((JJ => {
        let {
          kind: ZJ,
          data: cJ,
          size: eJ,
          byteOffset: sJ,
          byteStride: nJ,
          normalized: WJ
        } = JJ;
        return {
          kind: ZJ,
          data: cJ,
          offset: sJ,
          stride: nJ,
          components: eJ,
          glType: 5120 + NJ.indexOf(cJ.constructor),
          isNormalized: WJ
        }
      }));
      return new QJ.h(cJ, ZJ.indices, ZJ.totalVertices, ...KJ(JJ.position, cJ))
    }

    function DJ(JJ) {
      const ZJ = JJ.lastIndexOf("/");
      return ZJ < 0 ? JJ : JJ.substring(ZJ + 1)
    }

    function BJ(JJ) {
      const ZJ = JJ.lastIndexOf("/");
      return ZJ < 0 ? "" : JJ.substring(0, ZJ + 1)
    }

    function rJ(JJ) {
      return JJ.name || `node${JJ.index}`
    }
    const mJ = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      fJ = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      XJ = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function UJ(JJ) {
      var ZJ, cJ, eJ, sJ;
      const nJ = null !== (ZJ = JJ.minFilter) && void 0 !== ZJ ? ZJ : 9987;
      return 9729 === (null !== (cJ = JJ.magFilter) && void 0 !== cJ ? cJ : 9729) ? null !== (eJ = fJ[nJ]) && void 0 !== eJ ? eJ : 3 : null !== (sJ = XJ[nJ]) && void 0 !== sJ ? sJ : 4
    }
    const TJ = {
      33071: 0,
      33648: 2
    };

    function oJ(JJ) {
      var ZJ;
      return null !== (ZJ = TJ[null !== JJ && void 0 !== JJ ? JJ : 10497]) && void 0 !== ZJ ? ZJ : 1
    }

    function JZ(JJ) {
      return 9728 === JJ.minFilter || 9729 === JJ.minFilter
    }

    function ZZ(JJ) {
      var ZJ, cJ, eJ;
      const sJ = Float64Array.from(null !== (ZJ = JJ.scale) && void 0 !== ZJ ? ZJ : [1, 1, 1]);
      return JJ.hasCamera && (sJ[0] = -1), {
        translation: Float64Array.from(null !== (cJ = JJ.translation) && void 0 !== cJ ? cJ : [0, 0, 0]),
        rotation: Float64Array.from(null !== (eJ = JJ.rotation) && void 0 !== eJ ? eJ : [0, 0, 0, 1]),
        scale: sJ
      }
    }

    function cZ(JJ, ZJ) {
      let {
        translation: cJ,
        rotation: eJ,
        scale: sJ
      } = JJ;
      const nJ = new Float32Array(16);
      return (0, zJ.d)(sJ, 0, eJ, 0, cJ, 0, nJ), ZJ && (0, zJ.n)(nJ, ZJ, 0, nJ), nJ
    }
    class eZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.model = JJ, this.decode = ZJ, this.fileInfo = cJ, this.uniqueRootUrl = eJ, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const sJ = new Set,
          nJ = (ZJ, cJ) => {
            const eJ = JJ.nodes[ZJ];
            if (this.parents.has(eJ)) throw new VJ.o(`/nodes/${ZJ}: Invalid recursive node hierarchy`);
            this.parents.set(eJ, cJ);
            const WJ = null === eJ.mesh ? [] : JJ.meshes[eJ.mesh].primitives,
              PJ = WJ.map((JJ => {
                const ZJ = WJ.length > 1;
                return {
                  name: ZJ ? `${rJ(eJ)}_primitive${JJ.index}` : rJ(eJ),
                  node: eJ,
                  primitive: JJ,
                  part: ZJ,
                  geometry: null
                }
              }));
            this.uses.set(eJ, PJ);
            const xJ = null !== eJ.mesh && sJ.has(eJ.mesh);
            sJ.add(eJ.mesh), this.own.set(eJ, xJ ? [] : PJ);
            for (const JJ of eJ.children) nJ(JJ, eJ)
          };
        for (const WJ of JJ.rootNodes) nJ(WJ, null);
        this.primitives = JJ.nodes.flatMap((JJ => {
          var ZJ;
          return null !== (ZJ = this.own.get(JJ)) && void 0 !== ZJ ? ZJ : []
        }))
      }
      decodeGeometries() {
        const JJ = new Map;
        return Promise.all(this.primitives.map((async ZJ => {
          const {
            primitive: cJ
          } = ZJ, eJ = cJ.draco;
          let sJ = eJ ? JJ.get(eJ.bufferView.index) : Promise.resolve(lJ(cJ));
          sJ || (sJ = MJ(cJ, this.decode).then((JJ => yJ(cJ, JJ))), JJ.set(eJ.bufferView.index, sJ)), ZJ.geometry = await sJ
        })))
      }
      parentOf(JJ) {
        var ZJ;
        return null !== (ZJ = this.parents.get(JJ)) && void 0 !== ZJ ? ZJ : null
      }
      meshesUnder(JJ) {
        const ZJ = this.model.nodes.filter((JJ => this.uses.has(JJ)));
        for (const eJ of ZJ) {
          const ZJ = this.uses.get(eJ),
            cJ = ZJ.find((ZJ => ZJ.name === JJ));
          if (cJ) return 1 === ZJ.length ? this.subtree(eJ) : this.own.get(eJ).includes(cJ) ? [cJ] : []
        }
        const cJ = ZJ.find((ZJ => 1 !== this.uses.get(ZJ).length && rJ(ZJ) === JJ));
        return cJ ? this.subtree(cJ) : null
      }
      subtree(JJ) {
        return [...this.own.get(JJ), ...JJ.children.flatMap((JJ => this.subtree(this.model.nodes[JJ])))]
      }
      worldMatrix(JJ, ZJ, cJ) {
        let eJ = cZ(ZZ(ZJ ? mJ : {}), null);
        const sJ = [];
        for (let WJ = JJ.part ? JJ.node : this.parentOf(JJ.node); WJ; WJ = this.parentOf(WJ)) sJ.unshift(WJ);
        for (const WJ of sJ) eJ = cZ(ZZ(WJ), eJ);
        const nJ = ZZ(JJ.part ? {} : JJ.node);
        return void 0 !== cJ && nJ.scale.fill(cJ), cZ(nJ, eJ)
      }
      floats(JJ) {
        const {
          vertexAttributes: ZJ,
          vertexCount: cJ
        } = JJ.geometry;
        return new Map(ZJ.map((JJ => [JJ.kind, (0, QJ.i)(JJ, cJ)])))
      }
      imageUrl(JJ) {
        return function(JJ, ZJ, cJ) {
          let {
            name: eJ
          } = ZJ;
          return `data:${JJ}${eJ}#image${cJ}`
        }(this.uniqueRootUrl, this.fileInfo, JJ)
      }
      textureDesc(JJ, ZJ) {
        var cJ;
        let {
          texture: eJ,
          transform: sJ
        } = JJ;
        const {
          sampler: nJ,
          image: WJ
        } = this.model.textures[eJ], {
          bufferView: PJ,
          mimeType: xJ,
          name: FJ
        } = this.model.images[WJ], iJ = sJ && {
          ...sJ.offset ? {
            uOffset: sJ.offset[0],
            vOffset: sJ.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...sJ.rotation ? {
            wAng: -sJ.rotation
          } : {},
          ...sJ.scale ? {
            uScale: sJ.scale[0],
            vScale: sJ.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(WJ),
          noMipmap: JZ(nJ),
          invertY: !1,
          samplingMode: UJ(nJ),
          data: {
            bytes: PJ.bytes,
            mimeType: xJ,
            label: FJ,
            context: `/textures/${eJ}`
          },
          sets: {
            wrapU: oJ(nJ.wrapS),
            wrapV: oJ(nJ.wrapT),
            ...iJ,
            coordinatesIndex: null !== (cJ = null === sJ || void 0 === sJ ? void 0 : sJ.texCoord) && void 0 !== cJ ? cJ : 0,
            hasAlpha: ZJ
          }
        }
      }
    }
    async function sZ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      let WJ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const PJ = function(JJ, ZJ, cJ) {
          return "string" !== typeof ZJ ? {
            url: "",
            rootUrl: JJ,
            name: cJ()
          } : ZJ ? ZJ.startsWith("data:") ? {
            url: ZJ,
            rootUrl: JJ,
            name: ""
          } : JJ ? {
            url: JJ + ZJ,
            rootUrl: JJ,
            name: ZJ
          } : {
            url: ZJ,
            rootUrl: BJ(ZJ),
            name: DJ(ZJ)
          } : {
            url: JJ,
            rootUrl: BJ(JJ),
            name: DJ(JJ)
          }
        }(cJ, JJ, sJ),
        xJ = {};
      ZJ.addPendingData(xJ);
      try {
        const cJ = dJ(await async function(JJ, ZJ) {
            return "string" !== typeof ZJ ? ZJ : JJ.url.startsWith("data:") ? (0, VJ.y)(JJ.url) : await (0, VJ.C)(JJ.url)
          }(PJ, JJ)),
          xJ = new eZ(cJ, eJ, PJ, function(JJ, ZJ) {
            let {
              rootUrl: cJ,
              name: eJ
            } = JJ;
            return !cJ.startsWith("file:") && eJ ? cJ : `${cJ}${ZJ()}/`
          }(PJ, sJ));
        return await nJ(xJ), ZJ.importedMeshesFiles && (ZJ.loadingPluginName = "Zk", WJ && ZJ.importedMeshesFiles.push(PJ.url)), xJ
      } finally {
        ZJ.removePendingData(xJ)
      }
    }
    var nZ = cJ(39004),
      WZ = cJ(38857),
      PZ = cJ(39396);

    function xZ(JJ) {
      if (null === JJ || void 0 === JJ || !JJ.min || !JJ.max) return null;
      const [ZJ, cJ, eJ] = JJ.min, [sJ, nJ, WJ] = JJ.max, {
        BoundingInfo: PJ,
        Jt: xJ
      } = (0, nZ.d)();
      return new PJ(new xJ(ZJ, cJ, eJ), new xJ(sJ, nJ, WJ))
    }

    function FZ(JJ) {
      (0, WZ.d)(JJ) || (JJ.geometry && JJ.geometry.useBoundingInfoFromGeometry ? JJ._updateBoundingInfo() : JJ.refreshBoundingInfo(!0, !0))
    }
    class iZ {
      constructor(JJ, ZJ) {
        this.hg = JJ, this.decode = ZJ, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(JJ) {
        let ZJ = this.viewData.get(JJ.index);
        return ZJ || (ZJ = this.bufferData.then((() => JJ.bytes)), this.viewData.set(JJ.index, ZJ)), ZJ
      }
      viewBuffer(JJ) {
        let ZJ = this.viewBuffers.get(JJ.index);
        return ZJ || (ZJ = this.viewBytes(JJ).then((JJ => new((0, nZ.d)().qh)(this.hg.TC(), JJ, !1))), this.viewBuffers.set(JJ.index, ZJ)), ZJ
      }
      vertexBuffer(JJ, ZJ) {
        const {
          kind: cJ,
          data: eJ
        } = ZJ, sJ = `${JJ.index}:${cJ}`;
        let nJ = this.vertexBuffers.get(sJ);
        if (!nJ) {
          const WJ = JJ.bufferView;
          nJ = WJ ? this.viewBuffer(WJ).then((JJ => this.layoutVertexBuffer(JJ, ZJ))) : Promise.resolve(eJ).then((JJ => new((0, nZ.d)().VertexBuffer)(this.hg.TC(), JJ, cJ, !1))), this.vertexBuffers.set(sJ, nJ)
        }
        return nJ
      }
      layoutVertexBuffer(JJ, ZJ) {
        let {
          kind: cJ,
          offset: eJ,
          stride: sJ,
          components: nJ,
          glType: WJ,
          isNormalized: PJ
        } = ZJ;
        const xJ = this.hg.TC();
        return new((0, nZ.d)().VertexBuffer)(xJ, JJ, cJ, !1, void 0, sJ, void 0, eJ, nJ, WJ, PJ, !0, void 0, !0)
      }
      load(JJ, ZJ, cJ) {
        const eJ = (0, WZ.d)(cJ),
          sJ = JJ => {
            eJ || (cJ._delayInfo = cJ._delayInfo || [], -1 === cJ._delayInfo.indexOf(JJ) && cJ._delayInfo.push(JJ))
          },
          nJ = ZJ.draco;
        if (nJ) {
          for (const JJ in nJ.attributeIds) sJ(JJ);
          let WJ = this.dracoGeometry.get(nJ.bufferView.index);
          return WJ || (WJ = this.viewBytes(nJ.bufferView).then((async () => {
            let sJ;
            try {
              sJ = await MJ(ZJ, this.decode)
            } catch (xJ) {
              throw new VJ.o(`${JJ}: ${xJ instanceof Error?xJ.message:String(xJ)}`)
            }
            const nJ = yJ(ZJ, sJ);
            if (eJ) return nJ;
            const WJ = xZ(ZJ.position),
              PJ = new((0, nZ.d)().MirroredGeometry)(cJ.name, this.hg);
            WJ && (PJ._boundingInfo = WJ, PJ.useBoundingInfoFromGeometry = !0), nJ.indexData && PJ.setIndices(nJ.indexData);
            for (const JJ of nJ.vertexAttributes) PJ.setVerticesBuffer(this.layoutVertexBuffer(JJ.data, JJ), nJ.vertexCount);
            return PJ.link(nJ), PJ
          })), this.dracoGeometry.set(nJ.bufferView.index, WJ)), WJ
        }
        const WJ = [],
          PJ = lJ(ZJ);
        if (eJ) return cJ.isUnIndexed = !PJ.indexData, cJ.hasVertexAlpha = (0, PZ.h)(ZJ), Promise.resolve(PJ);
        const xJ = new((0, nZ.d)().MirroredGeometry)(cJ.name, this.hg),
          {
            indexData: FJ
          } = PJ;
        FJ ? WJ.push(this.viewBytes(ZJ.indices.bufferView).then((() => {
          xJ.setIndices(FJ)
        }))) : cJ.isUnIndexed = !0;
        for (const [iJ, {
            kind: hJ,
            accessor: SJ
          }] of ZJ.attributes.entries()) sJ(hJ), WJ.push(this.vertexBuffer(SJ, PJ.vertexAttributes[iJ]).then((JJ => {
          if ("position" === JJ.getKind()) {
            const JJ = xZ(SJ);
            JJ && (xJ._boundingInfo = JJ, xJ.useBoundingInfoFromGeometry = !0)
          }
          xJ.setVerticesBuffer(JJ, PJ.vertexCount)
        })));
        return (0, PZ.h)(ZJ) && (cJ.hasVertexAlpha = !0), Promise.all(WJ).then((() => (xJ.link(PJ), xJ)))
      }
    }
    var hZ, SZ = cJ(38788),
      RZ = cJ(38576),
      CZ = cJ(39405),
      tZ = cJ(38697),
      gZ = cJ(38766),
      pZ = cJ(2396),
      qZ = cJ(38734);

    function jZ(JJ, ZJ) {
      JJ.metadata = JJ.metadata || {};
      const cJ = JJ._internalMetadata = JJ._internalMetadata || {},
        eJ = cJ.Zk = cJ.Zk || {};
      (eJ.pointers = eJ.pointers || []).push(ZJ)
    }

    function IZ(JJ, ZJ) {
      if (ZJ && Object.keys(ZJ).length > 0) {
        const cJ = JJ.metadata = JJ.metadata || {};
        (cJ.Zk = cJ.Zk || {}).extras = ZJ
      }
    }

    function wZ(JJ, ZJ) {
      ZJ.position = JJ.translation ? RZ.Jt.FromArray(JJ.translation) : RZ.Jt.Zero(), ZJ.rotationQuaternion = JJ.rotation ? RZ.Quaternion.FromArray(JJ.rotation) : RZ.Quaternion.Identity(), ZJ.Nh = JJ.scale ? RZ.Jt.FromArray(JJ.scale) : RZ.Jt.One()
    }
    class LZ {
      constructor(JJ, ZJ) {
        if (this.hg = JJ, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, ZJ) {
          const ZJ = JJ.TC(),
            cJ = JJ.XM.add((() => {
              this.dispose()
            })),
            eJ = ZJ.UC.add((() => {
              for (const JJ of [...this.geometries, ...this.meshes, ...this.textures]) JJ._rebuild()
            }));
          this.release = () => {
            JJ.XM.remove(cJ), ZJ.UC.remove(eJ)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const JJ of this.meshes) this.hg.jsJ(JJ);
          for (const JJ of this.materials) this.hg.addMaterial(JJ);
          for (const JJ of this.geometries) this.hg.addGeometry(JJ);
          for (const JJ of this.transformNodes) this.hg.addTransformNode(JJ);
          for (const JJ of this.textures) this.hg.addTexture(JJ)
        }
      }
      dispose() {
        var JJ;
        for (const ZJ of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const JJ of ZJ.slice()) JJ.dispose();
          ZJ.length = 0
        }
        null === (JJ = this.release) || void 0 === JJ || JJ.call(this), this.release = null
      }
    }
    class AZ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        this.asset = JJ, this.hg = ZJ, this.tree = cJ, this.geometryData = sJ, this.materials = nJ, this.lite = WJ, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = eJ ? cJ : null
      }
      create(JJ) {
        if (this.lite) return JJ();
        const ZJ = this.hg;
        ZJ._blockEntityCollection = !!this.container;
        try {
          const ZJ = JJ();
          return this.container && (ZJ._parentContainer = this.container), ZJ
        } finally {
          ZJ._blockEntityCollection = !1
        }
      }
      node(JJ, ZJ) {
        return this.create((() => this.lite ? ZJ ? (0, CZ.f)(this.lite, JJ) : (0, CZ.q)(this.lite, JJ) : ZJ ? new((0, nZ.d)().Mesh)(JJ, this.hg) : new((0, nZ.d)().TransformNode)(JJ, this.hg)))
      }
      async load() {
        var JJ;
        this.asset.model.json.nodes && this.createRoot();
        const ZJ = this.lite ? null : this.hg,
          cJ = null !== (JJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.blockMaterialDirtyMechanism) && void 0 !== JJ && JJ;
        let eJ;
        ZJ && (ZJ.blockMaterialDirtyMechanism = !0);
        try {
          eJ = this.loadScene()
        } finally {
          null === ZJ || void 0 === ZJ || ZJ._forceBlockMaterialDirtyMechanism(cJ)
        }
        await eJ;
        const {
          root: sJ,
          tree: nJ
        } = this;
        sJ && (sJ.Xw(!0), nJ.meshes.push(sJ), nJ.rootNodes.push(sJ));
        for (const PJ of this.asset.model.nodes) {
          const JJ = this.nodeObjects.get(PJ.index);
          JJ && ["TransformNode", "LiteNode"].includes(JJ.getClassName()) && nJ.transformNodes.push(JJ);
          for (const ZJ of null !== (WJ = this.nodePrimitives.get(PJ.index)) && void 0 !== WJ ? WJ : []) {
            var WJ;
            nJ.meshes.push(ZJ);
            const JJ = ZJ.geometry;
            JJ && !nJ.geometries.includes(JJ) && nJ.geometries.push(JJ)
          }
        }
      }
      createRoot() {
        const JJ = this.node("__root__", !0);
        this.root = JJ, JJ.Xw(!1), this.hg.useRightHandedSystem || wZ(mJ, JJ)
      }
      loadScene() {
        const JJ = [];
        for (const ZJ of this.asset.model.rootNodes) JJ.push(this.loadNode(this.asset.model.nodes[ZJ], (JJ => {
          JJ.parent = this.root
        })));
        return JJ.push(Promise.resolve()), Promise.all(JJ).then((() => {}))
      }
      loadNode(JJ, ZJ) {
        const cJ = `/nodes/${JJ.index}`,
          eJ = [],
          sJ = sJ => {
            if (jZ(sJ, cJ), wZ(JJ, sJ), JJ.hasCamera && !this.hg.useRightHandedSystem) {
              const {
                Nh: JJ
              } = sJ;
              JJ.set(-1, JJ.y, JJ.z)
            }
            for (const ZJ of JJ.children) eJ.push(this.loadNode(this.asset.model.nodes[ZJ], (JJ => {
              JJ.parent = sJ
            })));
            (cJ => {
              IZ(cJ, JJ.extras), ZJ(cJ)
            })(sJ)
          };
        if (null === JJ.mesh) {
          const ZJ = this.node(rJ(JJ), !1);
          this.nodeObjects.set(JJ.index, ZJ), sJ(ZJ)
        } else {
          const ZJ = this.asset.model.meshes[JJ.mesh];
          eJ.push(this.loadMesh(`/meshes/${ZJ.index}`, JJ, ZJ, sJ))
        }
        return Promise.all(eJ).then((() => {
          for (const cJ of null !== (ZJ = this.nodePrimitives.get(JJ.index)) && void 0 !== ZJ ? ZJ : []) {
            var ZJ;
            FZ(cJ)
          }
          return this.nodeObjects.get(JJ.index)
        }))
      }
      loadMesh(JJ, ZJ, cJ, eJ) {
        const sJ = [],
          nJ = rJ(ZJ);
        if (1 === cJ.primitives.length) {
          const eJ = cJ.primitives[0];
          sJ.push(this.loadPrimitive(`${JJ}/primitives/${eJ.index}`, nJ, eJ, (JJ => {
            this.nodeObjects.set(ZJ.index, JJ), this.nodePrimitives.set(ZJ.index, [JJ])
          })))
        } else {
          const eJ = this.node(nJ, !1);
          this.nodeObjects.set(ZJ.index, eJ);
          const WJ = [];
          this.nodePrimitives.set(ZJ.index, WJ);
          for (const ZJ of cJ.primitives) sJ.push(this.loadPrimitive(`${JJ}/primitives/${ZJ.index}`, `${nJ}_primitive${ZJ.index}`, ZJ, (JJ => {
            JJ.parent = eJ, WJ.push(JJ)
          })))
        }
        const WJ = this.nodeObjects.get(ZJ.index);
        return eJ(WJ), Promise.all(sJ).then((() => WJ))
      }
      loadPrimitive(JJ, ZJ, cJ, eJ) {
        const sJ = [],
          nJ = this.node(ZJ, !0);
        if (nJ.sideOrientation = this.hg.useRightHandedSystem ? tZ.e.CounterClockWiseSideOrientation : tZ.e.ClockWiseSideOrientation, sJ.push(this.geometryData.load(JJ, cJ, nJ).then((JJ => {
            if ((0, WZ.d)(nJ)) {
              var ZJ, cJ;
              const eJ = JJ;
              nJ.replaceModel(eJ, Int32Array.of(0, null !== (ZJ = null === (cJ = eJ.indexData) || void 0 === cJ ? void 0 : cJ.length) && void 0 !== ZJ ? ZJ : eJ.vertexCount, 0, eJ.vertexCount))
            } else this.create((() => (JJ.applyToMesh(nJ), JJ)))
          }))), this.materials) {
          const JJ = 0 === cJ.mode ? tZ.e.PointListDrawMode : tZ.e.TriangleFillMode,
            ZJ = null === cJ.material ? null : this.asset.model.materials[cJ.material];
          sJ.push(this.loadMaterial(ZJ, JJ, (JJ => {
            nJ.material = JJ
          })))
        }
        return jZ(nJ, JJ), eJ(nJ), Promise.all(sJ).then((() => nJ))
      }
      loadMaterial(JJ, ZJ, cJ) {
        var eJ;
        const sJ = `${null!==(eJ=null===JJ||void 0===JJ?void 0:JJ.index)&&void 0!==eJ?eJ:"default"}:${ZJ}`;
        let nJ = this.materialData.get(sJ);
        return nJ || (nJ = this.createMaterial(JJ, ZJ), this.materialData.set(sJ, nJ)), cJ(nJ.material), nJ.promise
      }
      createMaterial(JJ, ZJ) {
        const cJ = JJ ? JJ.name || `material${JJ.index}` : "__GLTFLoader._default",
          {
            style: eJ,
            unlit: sJ
          } = this.materials;
        let nJ;
        const WJ = this.create((() => {
          const WJ = (0, qZ.b)({
            name: cJ,
            hg: this.hg,
            sets: {
              ...(0, PZ.d)(this.asset, JJ, eJ, sJ),
              fillMode: ZJ
            },
            unrendered: !0
          });
          return nJ = WJ.model, WJ.mirror
        }));
        let PJ = Promise.resolve();
        if (JJ) {
          const ZJ = `/materials/${JJ.index}`,
            eJ = nJ.diffuseTexture;
          if (eJ && !eJ.mirror) PJ = new Promise((JJ => setTimeout(JJ)));
          else if (eJ) {
            const sJ = eJ.mirror;
            sJ._parentContainer = this.container, sJ.name = `${cJ} (Base Color)`, jZ(sJ, `${ZJ}${JJ.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(sJ), PJ = (0, gZ.t)(eJ)
          }
          IZ(WJ, JJ.extras), jZ(WJ, ZJ)
        }
        return this.tree.materials.push(WJ), {
          material: WJ,
          promise: PJ
        }
      }
    }

    function bZ() {
      SZ.e.dracoDecodes = LJ.decodes, SZ.e.dracoWorkersStarted = LJ.workersStarted, SZ.e.dracoMostWorkers = LJ.mostWorkers
    }
    async function EZ(JJ, ZJ, cJ, sJ, nJ) {
      try {
        return await async function(JJ, ZJ, cJ, sJ, nJ, WJ) {
          var PJ;
          let xJ;
          const FJ = null === (PJ = (0, pZ.e)()) || void 0 === PJ ? void 0 : PJ.Dh,
            iJ = null !== FJ && void 0 !== FJ && FJ.Lt && ZJ === FJ.rM() ? FJ : null,
            hJ = nJ && !iJ;
          return await sZ(JJ, ZJ, cJ, sJ, eJ.c, (JJ => (xJ = new LZ(ZJ, hJ), new AZ(JJ, ZJ, xJ, hJ, new iZ(ZJ, sJ), WJ, iJ).load())), !nJ), xJ
        }(JJ, ZJ, cJ, vJ, sJ, nJ)
      } finally {
        bZ()
      }
    }
    async function HZ(JJ, ZJ, cJ, sJ) {
      try {
        return await sZ(JJ, ZJ, cJ, vJ, eJ.c, (JJ => sJ(JJ, new iZ(ZJ, vJ))))
      } finally {
        bZ()
      }
    }
    hZ = PJ, pJ || (pJ = {
      scriptUrl: new URL(hZ.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(hZ.wasmBinaryUrl, location.href).href
    })
  },
  37563: JJ => {
    JJ.exports = function(JJ, ZJ, cJ, eJ) {
      var sJ = self || window;
      try {
        try {
          var nJ;
          try {
            nJ = new sJ.Blob([JJ])
          } catch (FJ) {
            (nJ = new(sJ.BlobBuilder || sJ.WebKitBlobBuilder || sJ.MozBlobBuilder || sJ.MSBlobBuilder)).append(JJ), nJ = nJ.getBlob()
          }
          var WJ = sJ.URL || sJ.webkitURL,
            PJ = WJ.createObjectURL(nJ),
            xJ = new sJ[ZJ](PJ, cJ);
          return WJ.revokeObjectURL(PJ), xJ
        } catch (FJ) {
          return new sJ[ZJ]("data:application/javascript,".concat(encodeURIComponent(JJ)), cJ)
        }
      } catch (FJ) {
        if (!eJ) throw Error("Inline worker is not supported");
        return new sJ[ZJ](eJ, cJ)
      }
    }
  },
  54089: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  54098: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);