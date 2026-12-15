export const id = 303;
export const ids = [303];
export const modules = {
  66154: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      loadGlbAsset: () => CJ,
      loadGlbTree: () => cJ
    });
    var kD = FD(43318),
      sD = FD(791),
      UD = FD(1459);

    function xD(DD) {
      return (0, sD.isThroughDiscordProxy)() ? `https://${UD.e.discordDomain}/${DD.href}` : DD.href
    }
    const dD = {
      scriptUrl: xD(new FD.U(FD(66158))),
      wasmBinaryUrl: xD(new FD.U(FD(66163)))
    };
    var uD = FD(3297),
      pD = FD(41146),
      zD = FD.n(pD);

    function jD() {
      return zD()('(()=>{class DD extends Error{}function JD(JD,FD){const kD=JD._malloc(FD);if(0===kD)throw new DD(`Draco: the decoder\'s heap refused ${FD} bytes`);return kD}function FD(FD,kD,sD,UD){let xD=null,dD=null,uD=null;try{xD=new FD.Decoder,dD=new FD.DecoderBuffer,dD.Init(kD,kD.byteLength);let pD=0;const zD=xD.GetEncodedGeometryType(dD);if(zD===FD.TRIANGULAR_MESH){const JD=new FD.Mesh;uD=JD;const kD=xD.DecodeBufferToMesh(dD,JD);if(!kD.ok()||0===JD.ptr)throw new DD(kD.error_msg());pD=3*JD.num_faces()}else{if(zD!==FD.POINT_CLOUD)throw new DD(`Draco: Cannot decode invalid geometry type ${zD}`);{const JD=new FD.PointCloud;uD=JD;const kD=xD.DecodeBufferToPointCloud(dD,JD);if(!kD.ok()||!JD.ptr)throw new DD(kD.error_msg())}}const jD=uD.num_points();if(jD!==UD.vertices||pD!==UD.indices)throw new DD(`Draco: decoded ${jD} vertices and ${pD} indices, the accessors declare ${UD.vertices} and ${UD.indices}`);const tD=function(DD){return{[DD.DT_FLOAT32]:Float32Array,[DD.DT_INT8]:Int8Array,[DD.DT_INT16]:Int16Array,[DD.DT_INT32]:Int32Array,[DD.DT_UINT8]:Uint8Array,[DD.DT_UINT16]:Uint16Array,[DD.DT_UINT32]:Uint32Array}}(FD),eD=[];for(const JD of Object.keys(sD)){const FD=sD[JD],kD=UD.components[JD],dD=xD.GetAttributeByUniqueId(uD,FD);if(!dD||0===dD.ptr)throw new DD(`Draco: no attribute with id ${FD} (${JD})`);const pD=dD.data_type();if(!tD[pD])throw new DD(`Draco: Cannot decode invalid data type ${pD}`);if(dD.num_components()!==kD)throw new DD(`Draco: ${JD} decodes to ${dD.num_components()} components, its accessor declares ${kD}`);eD.push([JD,dD,tD[pD]])}let yD=null;if(zD===FD.TRIANGULAR_MESH){const DD=4*pD,kD=JD(FD,DD);try{xD.GetTrianglesUInt32Array(uD,DD,kD),yD=new Uint32Array(pD),yD.set(new Uint32Array(FD.HEAPF32.buffer,kD,pD))}finally{FD._free(kD)}}const hD=[];for(const[DD,kD,sD]of eD){const UD=kD.num_components(),dD=jD*UD,pD=dD*sD.BYTES_PER_ELEMENT,zD=JD(FD,pD);try{xD.GetAttributeDataArrayForAllPoints(uD,kD,kD.data_type(),pD,zD),hD.push({kind:DD,data:new sD(FD.HEAPF32.buffer,zD,dD).slice(),size:UD,byteOffset:kD.byte_offset(),byteStride:kD.byte_stride(),normalized:kD.normalized()})}finally{FD._free(zD)}}return{indices:yD,attributes:hD,totalVertices:jD}}finally{uD&&FD.destroy(uD),dD&&FD.destroy(dD),xD&&FD.destroy(xD)}}const kD=self;let sD=null;self.onmessage=DD=>{let{data:JD}=DD;if("init"===JD.id){try{importScripts(JD.url),sD=DracoDecoderModule({wasmBinary:JD.wasmBinary}),kD.postMessage({id:"initDone"})}catch(pD){kD.postMessage({id:"initError",message:pD instanceof Error?pD.message:String(pD)})}return}const{seq:UD,data:xD,attributeIds:dD,expected:uD}=JD;sD?sD.then((DD=>{try{const JD=FD(DD,xD,dD,uD),sD=JD.attributes.map((DD=>DD.data.buffer));JD.indices&&sD.push(JD.indices.buffer),kD.postMessage({id:"decoded",seq:UD,...JD},sD)}catch(pD){kD.postMessage({id:"decodeError",seq:UD,message:pD instanceof Error?pD.message:String(pD)})}}),(DD=>{kD.postMessage({id:"decodeError",seq:UD,message:DD instanceof Error?DD.message:String(DD)})})):kD.postMessage({id:"decodeError",seq:UD,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, FD.p + "dracoDecode.worker.4070542a.worker.js")
    }
    var tD = FD(105),
      eD = FD(6623),
      yD = FD(977);
    const hD = 2;
    const rD = 1e3;
    let GD = null,
      BD = null;
    const LD = [],
      SD = [];
    let fD = 0;
    const nD = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let qD = null;

    function ID() {
      if (!GD) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: DD,
        wasmBinaryUrl: JD
      } = GD;
      return BD ??= (0, uD.y)(JD), BD.catch((() => {
        BD = null
      })), nD.workersStarted++, Promise.all([BD, (0, yD.l)()]).then((JD => {
        let [FD] = JD;
        return new Promise(((JD, kD) => {
          const sD = new jD;
          sD.onerror = DD => {
            sD.onmessage = null, sD.onerror = null, sD.terminate(), kD(new Error("Draco: the decode worker failed to start" + (DD.message ? `: ${DD.message}` : " (its script did not load)")))
          }, sD.onmessage = DD => {
            let {
              data: FD
            } = DD;
            sD.onmessage = null, sD.onerror = null, "initDone" === FD.id ? JD(sD) : (sD.terminate(), kD(new Error(`Draco: ${"initError"===FD.id?FD.message:"the worker did not start"}`)))
          };
          const UD = FD.slice().buffer,
            xD = {
              id: "init",
              url: DD,
              wasmBinary: UD
            };
          sD.postMessage(xD, [UD])
        }))
      }))
    }

    function cD(DD) {
      const JD = LD.indexOf(DD); - 1 !== JD && LD.splice(JD, 1);
      const FD = SD.shift();
      FD && ZD(FD)
    }

    function CD(DD, JD) {
      DD.busy = !0, DD.releaseTimer && (clearTimeout(DD.releaseTimer), DD.releaseTimer = null);
      DD.worker.then((FD => {
        const kD = fD++;
        FD.onmessage = sD => {
          let {
            data: UD
          } = sD;
          if (("decoded" === UD.id || "decodeError" === UD.id) && UD.seq === kD) {
            if (FD.onmessage = null, FD.onerror = null, "decoded" === UD.id) return nD.decodes++, JD.resolve({
              indices: UD.indices,
              attributes: UD.attributes,
              totalVertices: UD.totalVertices
            }), void(() => {
              const JD = SD.shift();
              JD ? CD(DD, JD) : (DD.busy = !1, DD.releaseTimer = setTimeout((() => {
                const JD = LD.indexOf(DD); - 1 !== JD && LD.splice(JD, 1), DD.worker.then((DD => {
                  DD.terminate()
                }))
              }), rD))
            })();
            FD.terminate(), JD.reject(new Error(UD.message)), cD(DD)
          }
        }, FD.onerror = kD => {
          FD.onmessage = null, FD.onerror = null, FD.terminate(), JD.reject(new Error(`Draco: the decode worker failed: ${kD.message}`)), cD(DD)
        };
        const sD = {
          id: "decode",
          seq: kD,
          data: JD.data,
          attributeIds: JD.attributeIds,
          expected: JD.expected
        };
        FD.postMessage(sD, [JD.data.buffer])
      }), (FD => {
        JD.reject(FD instanceof Error ? FD : new Error(String(FD))), cD(DD)
      }))
    }

    function ZD(DD) {
      const JD = LD.find((DD => !DD.busy));
      if (JD) CD(JD, DD);
      else {
        if (qD ??= (0, eD.g)() ? 1 : function(DD, JD) {
            const FD = DD ? Math.max(1, Math.min(Math.floor(.5 * DD), 4)) : 1;
            return JD ? Math.min(FD, hD) : FD
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, tD.isMobile)()), LD.length < qD) {
          const JD = {
            worker: ID(),
            busy: !0,
            releaseTimer: null
          };
          return LD.push(JD), nD.mostWorkers = Math.max(nD.mostWorkers, LD.length), void CD(JD, DD)
        }
        SD.push(DD)
      }
    }

    function VD(DD, JD, FD) {
      return new Promise(((kD, sD) => {
        ZD({
          data: new Int8Array(DD.buffer, DD.byteOffset, DD.byteLength).slice(),
          attributeIds: JD,
          expected: FD,
          resolve: kD,
          reject: sD
        })
      }))
    }
    var bD = FD(45057),
      TD = FD(45067),
      iD = FD(39107),
      mD = FD(39102);
    const KD = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function ED(DD) {
      const JD = (0, mD.i)(DD.byteLength);
      if (JD) throw new iD.n(JD);
      const {
        json: FD,
        bin: kD
      } = (0, iD.y)(DD), sD = (0, mD.h)(FD, kD);
      if (sD) throw new iD.n(sD);
      try {
        return function(DD, JD) {
          var FD, kD, sD, UD, xD, dD, uD, pD, zD, jD, tD, eD, yD, hD, rD;
          const GD = new Map,
            BD = FD => {
              let kD = GD.get(FD);
              if (!kD) {
                var sD;
                const UD = DD.bufferViews[FD],
                  xD = null !== (sD = UD.byteOffset) && void 0 !== sD ? sD : 0;
                kD = {
                  index: FD,
                  bytes: JD.subarray(xD, xD + UD.byteLength),
                  byteStride: UD.byteStride
                }, GD.set(FD, kD)
              }
              return kD
            },
            LD = new Map,
            SD = JD => {
              let FD = LD.get(JD);
              if (!FD) {
                var kD;
                const sD = DD.accessors[JD];
                FD = {
                  index: JD,
                  count: sD.count,
                  type: sD.type,
                  numComponents: iD.q[sD.type],
                  componentType: sD.componentType,
                  normalized: null !== (kD = sD.normalized) && void 0 !== kD && kD,
                  byteOffset: sD.byteOffset,
                  bufferView: void 0 === sD.bufferView ? null : BD(sD.bufferView),
                  min: sD.min,
                  max: sD.max
                }, LD.set(JD, FD)
              }
              return FD
            },
            fD = null !== (FD = null === (kD = DD.extensionsUsed) || void 0 === kD ? void 0 : kD.includes("KHR_draco_mesh_compression")) && void 0 !== FD && FD,
            nD = (null !== (sD = DD.meshes) && void 0 !== sD ? sD : []).map(((JD, FD) => {
              const kD = JD.primitives.map(((JD, FD) => {
                var kD, sD, UD;
                const xD = fD ? null === (kD = JD.extensions) || void 0 === kD ? void 0 : kD.KHR_draco_mesh_compression : void 0;
                let dD = null;
                const uD = [];
                if (xD) {
                  const FD = {
                    vertices: DD.accessors[JD.attributes.POSITION].count,
                    indices: void 0 === JD.indices ? 0 : DD.accessors[JD.indices].count,
                    components: {}
                  };
                  dD = {
                    bufferView: BD(xD.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: FD
                  };
                  for (const [kD, sD] of iD.i) {
                    const UD = xD.attributes[kD];
                    if (void 0 === UD) continue;
                    dD.attributeIds[sD] = UD;
                    const uD = JD.attributes[kD];
                    var pD;
                    if (void 0 !== uD) dD.normalized[sD] = null !== (pD = DD.accessors[uD].normalized) && void 0 !== pD && pD, FD.components[sD] = iD.q[DD.accessors[uD].type]
                  }
                } else
                  for (const [DD, zD] of iD.i) {
                    const FD = JD.attributes[DD];
                    void 0 !== FD && uD.push({
                      semantic: DD,
                      kind: zD,
                      accessor: SD(FD)
                    })
                  }
                return {
                  index: FD,
                  mode: null !== (sD = JD.mode) && void 0 !== sD ? sD : 4,
                  attributes: uD,
                  indices: xD || void 0 === JD.indices ? null : SD(JD.indices),
                  position: void 0 === JD.attributes.POSITION ? null : SD(JD.attributes.POSITION),
                  material: null !== (UD = JD.material) && void 0 !== UD ? UD : null,
                  draco: dD
                }
              }));
              return {
                index: FD,
                name: JD.name,
                primitives: kD,
                extras: JD.extras
              }
            })),
            qD = (null !== (UD = DD.nodes) && void 0 !== UD ? UD : []).map(((DD, JD) => {
              var FD, kD;
              return {
                index: JD,
                name: DD.name,
                children: null !== (FD = DD.children) && void 0 !== FD ? FD : [],
                mesh: null !== (kD = DD.mesh) && void 0 !== kD ? kD : null,
                translation: DD.translation,
                rotation: DD.rotation,
                scale: DD.scale,
                hasCamera: void 0 !== DD.camera,
                extras: DD.extras
              }
            })),
            ID = null !== (xD = null === (dD = DD.extensionsUsed) || void 0 === dD ? void 0 : dD.includes("KHR_materials_unlit")) && void 0 !== xD && xD,
            cD = null !== (uD = null === (pD = DD.extensionsUsed) || void 0 === pD ? void 0 : pD.includes("KHR_texture_transform")) && void 0 !== uD && uD,
            CD = (null !== (zD = DD.materials) && void 0 !== zD ? zD : []).map(((DD, JD) => {
              var FD, kD, sD, UD;
              const xD = DD.pbrMetallicRoughness,
                dD = null === xD || void 0 === xD ? void 0 : xD.baseColorTexture;
              return {
                index: JD,
                name: DD.name,
                extras: DD.extras,
                unlit: ID && void 0 !== (null === (FD = DD.extensions) || void 0 === FD ? void 0 : FD.KHR_materials_unlit),
                pbr: xD ? {
                  baseColorFactor: xD.baseColorFactor,
                  metallicFactor: xD.metallicFactor,
                  roughnessFactor: xD.roughnessFactor
                } : null,
                baseColorTexture: dD ? {
                  texture: dD.index,
                  transform: cD && (null === (kD = dD.extensions) || void 0 === kD ? void 0 : kD.KHR_texture_transform) || null
                } : null,
                emissiveFactor: DD.emissiveFactor,
                alphaMode: null !== (sD = DD.alphaMode) && void 0 !== sD ? sD : "OPAQUE",
                alphaCutoff: DD.alphaCutoff,
                doubleSided: null !== (UD = DD.doubleSided) && void 0 !== UD && UD
              }
            })),
            ZD = (null !== (jD = DD.textures) && void 0 !== jD ? jD : []).map(((JD, FD) => {
              var kD, sD;
              const UD = void 0 === JD.sampler ? KD : {
                index: JD.sampler,
                ...null === (kD = DD.samplers) || void 0 === kD ? void 0 : kD[JD.sampler]
              };
              return {
                index: FD,
                sampler: {
                  index: UD.index,
                  magFilter: UD.magFilter,
                  minFilter: UD.minFilter,
                  wrapS: UD.wrapS,
                  wrapT: UD.wrapT
                },
                image: null !== (sD = JD.source) && void 0 !== sD ? sD : -1
              }
            })),
            VD = (null !== (tD = DD.images) && void 0 !== tD ? tD : []).map(((DD, JD) => ({
              index: JD,
              name: DD.name,
              mimeType: DD.mimeType,
              bufferView: BD(DD.bufferView)
            }))),
            bD = null !== (eD = (0, iD.w)(DD)) && void 0 !== eD ? eD : 0;
          return {
            json: DD,
            rootNodes: null !== (yD = null === (hD = DD.scenes) || void 0 === hD || null === (rD = hD[bD]) || void 0 === rD ? void 0 : rD.nodes) && void 0 !== yD ? yD : [],
            nodes: qD,
            meshes: nD,
            materials: CD,
            textures: ZD,
            images: VD
          }
        }(FD, kD)
      } catch (UD) {
        throw UD instanceof iD.k ? UD : new iD.k(`reading the GLB failed: ${UD instanceof Error?UD.message:String(UD)}`)
      }
    }
    async function YD(DD, JD) {
      var FD, kD;
      const sD = DD.draco;
      if (!sD) throw new iD.k("not a Draco primitive");
      let UD;
      try {
        UD = await JD(sD.bufferView.bytes, sD.attributeIds, sD.expected)
      } catch (pD) {
        throw new iD.k(`Draco decoding failed: ${pD instanceof Error?pD.message:String(pD)}`)
      }
      const {
        vertices: xD,
        indices: dD,
        components: uD
      } = sD.expected;
      if (UD.totalVertices !== xD || (null !== (FD = null === (kD = UD.indices) || void 0 === kD ? void 0 : kD.length) && void 0 !== FD ? FD : 0) !== dD || UD.attributes.some((DD => DD.size !== uD[DD.kind] || DD.data.length !== xD * DD.size))) throw new iD.k("Draco decoding gave other counts than the accessors declare");
      for (const zD of UD.attributes) {
        const DD = sD.normalized[zD.kind];
        void 0 !== DD && (zD.normalized = DD)
      }
      return UD
    }
    const MD = new WeakMap;

    function ND(DD, JD) {
      var FD;
      const kD = null !== (FD = MD.get(DD)) && void 0 !== FD ? FD : JD(DD);
      return MD.set(DD, kD), kD
    }

    function aD(DD) {
      const JD = DD.bufferView,
        FD = 5125 === DD.componentType ? Uint32Array : Uint16Array,
        kD = JD.bytes.buffer,
        sD = JD.bytes.byteOffset + (DD.byteOffset || 0);
      return sD % FD.BYTES_PER_ELEMENT !== 0 ? new FD(kD.slice(sD, sD + DD.count * FD.BYTES_PER_ELEMENT), 0) : new FD(kD, sD, DD.count)
    }

    function RD(DD, JD) {
      if (DD.min && DD.max) return [new Float64Array(DD.min), new Float64Array(DD.max)];
      const FD = JD.find((DD => {
          let {
            kind: JD
          } = DD;
          return "position" === JD
        })),
        kD = FD ? (0, TD.i)(FD, DD.count) : new Float32Array(0);
      return (0, TD.u)(kD.length / 3, ((DD, JD) => kD[3 * DD + JD]))
    }

    function HD(DD) {
      const JD = DD.attributes.map((DD => {
          var JD, FD;
          let {
            kind: kD,
            accessor: sD
          } = DD;
          const {
            bufferView: UD,
            numComponents: xD
          } = sD;
          if (!UD) {
            return {
              kind: kD,
              data: ND(sD, (() => new Float32Array(xD * sD.count))),
              offset: 0,
              stride: 4 * xD,
              components: xD,
              glType: 5126,
              isNormalized: !1
            }
          }
          const dD = null !== (JD = UD.byteStride) && void 0 !== JD ? JD : xD * iD.c[sD.componentType];
          return {
            kind: kD,
            data: UD.bytes,
            offset: null !== (FD = sD.byteOffset) && void 0 !== FD ? FD : 0,
            stride: dD,
            components: xD,
            glType: sD.componentType,
            isNormalized: sD.normalized
          }
        })),
        FD = DD.indices,
        kD = FD && ND(FD, aD),
        sD = DD.position;
      return new TD.g(JD, kD, sD.count, ...RD(sD, JD))
    }
    const oD = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function gD(DD, JD) {
      const FD = JD.attributes.map((DD => {
        let {
          kind: JD,
          data: FD,
          size: kD,
          byteOffset: sD,
          byteStride: UD,
          normalized: xD
        } = DD;
        return {
          kind: JD,
          data: FD,
          offset: sD,
          stride: UD,
          components: kD,
          glType: 5120 + oD.indexOf(FD.constructor),
          isNormalized: xD
        }
      }));
      return new TD.g(FD, JD.indices, JD.totalVertices, ...RD(DD.position, FD))
    }

    function vD(DD) {
      const JD = DD.lastIndexOf("/");
      return JD < 0 ? DD : DD.substring(JD + 1)
    }

    function PD(DD) {
      const JD = DD.lastIndexOf("/");
      return JD < 0 ? "" : DD.substring(0, JD + 1)
    }

    function lD(DD) {
      return DD.name || `node${DD.index}`
    }
    const OD = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      QD = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      XD = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function wD(DD) {
      var JD, FD, kD, sD;
      const UD = null !== (JD = DD.minFilter) && void 0 !== JD ? JD : 9987;
      return 9729 === (null !== (FD = DD.magFilter) && void 0 !== FD ? FD : 9729) ? null !== (kD = QD[UD]) && void 0 !== kD ? kD : 3 : null !== (sD = XD[UD]) && void 0 !== sD ? sD : 4
    }
    const WD = {
      33071: 0,
      33648: 2
    };

    function AD(DD) {
      var JD;
      return null !== (JD = WD[null !== DD && void 0 !== DD ? DD : 10497]) && void 0 !== JD ? JD : 1
    }

    function DJ(DD) {
      return 9728 === DD.minFilter || 9729 === DD.minFilter
    }

    function JJ(DD) {
      var JD, FD, kD;
      const sD = Float64Array.from(null !== (JD = DD.scale) && void 0 !== JD ? JD : [1, 1, 1]);
      return DD.hasCamera && (sD[0] = -1), {
        translation: Float64Array.from(null !== (FD = DD.translation) && void 0 !== FD ? FD : [0, 0, 0]),
        rotation: Float64Array.from(null !== (kD = DD.rotation) && void 0 !== kD ? kD : [0, 0, 0, 1]),
        scale: sD
      }
    }

    function FJ(DD, JD) {
      let {
        translation: FD,
        rotation: kD,
        scale: sD
      } = DD;
      const UD = new Float32Array(16);
      return (0, bD.e)(sD, 0, kD, 0, FD, 0, UD), JD && (0, bD.n)(UD, JD, 0, UD), UD
    }
    class kJ {
      constructor(DD, JD, FD, kD) {
        this.model = DD, this.decode = JD, this.fileInfo = FD, this.uniqueRootUrl = kD, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const sD = new Set,
          UD = (JD, FD) => {
            const kD = DD.nodes[JD];
            if (this.parents.has(kD)) throw new iD.k(`/nodes/${JD}: Invalid recursive node hierarchy`);
            this.parents.set(kD, FD);
            const xD = null === kD.mesh ? [] : DD.meshes[kD.mesh].primitives,
              dD = xD.map((DD => {
                const JD = xD.length > 1;
                return {
                  name: JD ? `${lD(kD)}_primitive${DD.index}` : lD(kD),
                  node: kD,
                  primitive: DD,
                  part: JD,
                  geometry: null
                }
              }));
            this.uses.set(kD, dD);
            const uD = null !== kD.mesh && sD.has(kD.mesh);
            sD.add(kD.mesh), this.own.set(kD, uD ? [] : dD);
            for (const DD of kD.children) UD(DD, kD)
          };
        for (const xD of DD.rootNodes) UD(xD, null);
        this.primitives = DD.nodes.flatMap((DD => {
          var JD;
          return null !== (JD = this.own.get(DD)) && void 0 !== JD ? JD : []
        }))
      }
      decodeGeometries() {
        const DD = new Map;
        return Promise.all(this.primitives.map((async JD => {
          const {
            primitive: FD
          } = JD, kD = FD.draco;
          let sD = kD ? DD.get(kD.bufferView.index) : Promise.resolve(HD(FD));
          sD || (sD = YD(FD, this.decode).then((DD => gD(FD, DD))), DD.set(kD.bufferView.index, sD)), JD.geometry = await sD
        })))
      }
      parentOf(DD) {
        var JD;
        return null !== (JD = this.parents.get(DD)) && void 0 !== JD ? JD : null
      }
      meshesUnder(DD) {
        const JD = this.model.nodes.filter((DD => this.uses.has(DD)));
        for (const kD of JD) {
          const JD = this.uses.get(kD),
            FD = JD.find((JD => JD.name === DD));
          if (FD) return 1 === JD.length ? this.subtree(kD) : this.own.get(kD).includes(FD) ? [FD] : []
        }
        const FD = JD.find((JD => 1 !== this.uses.get(JD).length && lD(JD) === DD));
        return FD ? this.subtree(FD) : null
      }
      subtree(DD) {
        return [...this.own.get(DD), ...DD.children.flatMap((DD => this.subtree(this.model.nodes[DD])))]
      }
      worldMatrix(DD, JD, FD) {
        let kD = FJ(JJ(JD ? OD : {}), null);
        const sD = [];
        for (let xD = DD.part ? DD.node : this.parentOf(DD.node); xD; xD = this.parentOf(xD)) sD.unshift(xD);
        for (const xD of sD) kD = FJ(JJ(xD), kD);
        const UD = JJ(DD.part ? {} : DD.node);
        return void 0 !== FD && UD.scale.fill(FD), FJ(UD, kD)
      }
      floats(DD) {
        const {
          vertexAttributes: JD,
          vertexCount: FD
        } = DD.geometry;
        return new Map(JD.map((DD => [DD.kind, (0, TD.i)(DD, FD)])))
      }
      imageUrl(DD) {
        return function(DD, JD, FD) {
          let {
            name: kD
          } = JD;
          return `data:${DD}${kD}#image${FD}`
        }(this.uniqueRootUrl, this.fileInfo, DD)
      }
      textureDesc(DD, JD) {
        var FD;
        let {
          texture: kD,
          transform: sD
        } = DD;
        const {
          sampler: UD,
          image: xD
        } = this.model.textures[kD], {
          bufferView: dD,
          mimeType: uD,
          name: pD
        } = this.model.images[xD], zD = sD && {
          ...sD.offset ? {
            uOffset: sD.offset[0],
            vOffset: sD.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...sD.rotation ? {
            wAng: -sD.rotation
          } : {},
          ...sD.scale ? {
            uScale: sD.scale[0],
            vScale: sD.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(xD),
          noMipmap: DJ(UD),
          invertY: !1,
          samplingMode: wD(UD),
          data: {
            bytes: dD.bytes,
            mimeType: uD,
            label: pD,
            context: `/textures/${kD}`
          },
          sets: {
            wrapU: AD(UD.wrapS),
            wrapV: AD(UD.wrapT),
            ...zD,
            coordinatesIndex: null !== (FD = null === sD || void 0 === sD ? void 0 : sD.texCoord) && void 0 !== FD ? FD : 0,
            hasAlpha: JD
          }
        }
      }
    }
    async function sJ(DD, JD, FD, kD, sD, UD) {
      let xD = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const dD = function(DD, JD, FD) {
          return "string" !== typeof JD ? {
            url: "",
            rootUrl: DD,
            name: FD()
          } : JD ? JD.startsWith("data:") ? {
            url: JD,
            rootUrl: DD,
            name: ""
          } : DD ? {
            url: DD + JD,
            rootUrl: DD,
            name: JD
          } : {
            url: JD,
            rootUrl: PD(JD),
            name: vD(JD)
          } : {
            url: DD,
            rootUrl: PD(DD),
            name: vD(DD)
          }
        }(FD, DD, sD),
        uD = {};
      JD.addPendingData(uD);
      try {
        const FD = ED(await async function(DD, JD) {
            return "string" !== typeof JD ? JD : DD.url.startsWith("data:") ? (0, iD.s)(DD.url) : await (0, iD.u)(DD.url)
          }(dD, DD)),
          uD = new kJ(FD, kD, dD, function(DD, JD) {
            let {
              rootUrl: FD,
              name: kD
            } = DD;
            return !FD.startsWith("file:") && kD ? FD : `${FD}${JD()}/`
          }(dD, sD));
        return await UD(uD), JD.importedMeshesFiles && (JD.loadingPluginName = "OE", xD && JD.importedMeshesFiles.push(dD.url)), uD
      } finally {
        JD.removePendingData(uD)
      }
    }
    var UJ = FD(45097),
      xJ = FD(45023),
      dJ = FD(45338);

    function uJ(DD) {
      if (null === DD || void 0 === DD || !DD.min || !DD.max) return null;
      const [JD, FD, kD] = DD.min, [sD, UD, xD] = DD.max, {
        BoundingInfo: dD,
        mC: uD
      } = (0, UJ.e)();
      return new dD(new uD(JD, FD, kD), new uD(sD, UD, xD))
    }

    function pJ(DD) {
      (0, xJ.f)(DD) || (DD.geometry && DD.geometry.useBoundingInfoFromGeometry ? DD._updateBoundingInfo() : DD.refreshBoundingInfo(!0, !0))
    }
    class zJ {
      constructor(DD, JD) {
        this.OF = DD, this.decode = JD, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(DD) {
        let JD = this.viewData.get(DD.index);
        return JD || (JD = this.bufferData.then((() => DD.bytes)), this.viewData.set(DD.index, JD)), JD
      }
      viewBuffer(DD) {
        let JD = this.viewBuffers.get(DD.index);
        return JD || (JD = this.viewBytes(DD).then((DD => new((0, UJ.e)().jj)(this.OF.vG(), DD, !1))), this.viewBuffers.set(DD.index, JD)), JD
      }
      vertexBuffer(DD, JD) {
        const {
          kind: FD,
          data: kD
        } = JD, sD = `${DD.index}:${FD}`;
        let UD = this.vertexBuffers.get(sD);
        if (!UD) {
          const xD = DD.bufferView;
          UD = xD ? this.viewBuffer(xD).then((DD => this.layoutVertexBuffer(DD, JD))) : Promise.resolve(kD).then((DD => new((0, UJ.e)().VertexBuffer)(this.OF.vG(), DD, FD, !1))), this.vertexBuffers.set(sD, UD)
        }
        return UD
      }
      layoutVertexBuffer(DD, JD) {
        let {
          kind: FD,
          offset: kD,
          stride: sD,
          components: UD,
          glType: xD,
          isNormalized: dD
        } = JD;
        const uD = this.OF.vG();
        return new((0, UJ.e)().VertexBuffer)(uD, DD, FD, !1, void 0, sD, void 0, kD, UD, xD, dD, !0, void 0, !0)
      }
      load(DD, JD, FD) {
        const kD = (0, xJ.f)(FD),
          sD = DD => {
            kD || (FD._delayInfo = FD._delayInfo || [], -1 === FD._delayInfo.indexOf(DD) && FD._delayInfo.push(DD))
          },
          UD = JD.draco;
        if (UD) {
          for (const DD in UD.attributeIds) sD(DD);
          let xD = this.dracoGeometry.get(UD.bufferView.index);
          return xD || (xD = this.viewBytes(UD.bufferView).then((async () => {
            let sD;
            try {
              sD = await YD(JD, this.decode)
            } catch (uD) {
              throw new iD.k(`${DD}: ${uD instanceof Error?uD.message:String(uD)}`)
            }
            const UD = gD(JD, sD);
            if (kD) return UD;
            const xD = uJ(JD.position),
              dD = new((0, UJ.e)().MirroredGeometry)(FD.name, this.OF);
            xD && (dD._boundingInfo = xD, dD.useBoundingInfoFromGeometry = !0), UD.indexData && dD.setIndices(UD.indexData);
            for (const DD of UD.vertexAttributes) dD.setVerticesBuffer(this.layoutVertexBuffer(DD.data, DD), UD.vertexCount);
            return dD.link(UD), dD
          })), this.dracoGeometry.set(UD.bufferView.index, xD)), xD
        }
        const xD = [],
          dD = HD(JD);
        if (kD) return FD.isUnIndexed = !dD.indexData, FD.hasVertexAlpha = (0, dJ.d)(JD), Promise.resolve(dD);
        const uD = new((0, UJ.e)().MirroredGeometry)(FD.name, this.OF),
          {
            indexData: pD
          } = dD;
        pD ? xD.push(this.viewBytes(JD.indices.bufferView).then((() => {
          uD.setIndices(pD)
        }))) : FD.isUnIndexed = !0;
        for (const [zD, {
            kind: jD,
            accessor: tD
          }] of JD.attributes.entries()) sD(jD), xD.push(this.vertexBuffer(tD, dD.vertexAttributes[zD]).then((DD => {
          if ("position" === DD.getKind()) {
            const DD = uJ(tD);
            DD && (uD._boundingInfo = DD, uD.useBoundingInfoFromGeometry = !0)
          }
          uD.setVerticesBuffer(DD, dD.vertexCount)
        })));
        return (0, dJ.d)(JD) && (FD.hasVertexAlpha = !0), Promise.all(xD).then((() => (uD.link(dD), uD)))
      }
    }
    var jJ, tJ = FD(44962),
      eJ = FD(43682),
      yJ = FD(45267),
      hJ = FD(44888),
      rJ = FD(44953),
      GJ = FD(3278),
      BJ = FD(44925);

    function LJ(DD, JD) {
      DD.metadata = DD.metadata || {};
      const FD = DD._internalMetadata = DD._internalMetadata || {},
        kD = FD.OE = FD.OE || {};
      (kD.pointers = kD.pointers || []).push(JD)
    }

    function SJ(DD, JD) {
      if (JD && Object.keys(JD).length > 0) {
        const FD = DD.metadata = DD.metadata || {};
        (FD.OE = FD.OE || {}).extras = JD
      }
    }

    function fJ(DD, JD) {
      JD.position = DD.translation ? eJ.g.FromArray(DD.translation) : eJ.g.Zero(), JD.rotationQuaternion = DD.rotation ? eJ.e.FromArray(DD.rotation) : eJ.e.Identity(), JD.ij = DD.scale ? eJ.g.FromArray(DD.scale) : eJ.g.One()
    }
    class nJ {
      constructor(DD, JD) {
        if (this.OF = DD, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, JD) {
          const JD = DD.vG(),
            FD = DD.J9.add((() => {
              this.dispose()
            })),
            kD = JD.IFD.add((() => {
              for (const DD of [...this.geometries, ...this.meshes, ...this.textures]) DD._rebuild()
            }));
          this.release = () => {
            DD.J9.remove(FD), JD.IFD.remove(kD)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const DD of this.meshes) this.OF.ZFD(DD);
          for (const DD of this.materials) this.OF.addMaterial(DD);
          for (const DD of this.geometries) this.OF.addGeometry(DD);
          for (const DD of this.transformNodes) this.OF.addTransformNode(DD);
          for (const DD of this.textures) this.OF.addTexture(DD)
        }
      }
      dispose() {
        var DD;
        for (const JD of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const DD of JD.slice()) DD.dispose();
          JD.length = 0
        }
        null === (DD = this.release) || void 0 === DD || DD.call(this), this.release = null
      }
    }
    class qJ {
      constructor(DD, JD, FD, kD, sD, UD, xD) {
        this.asset = DD, this.OF = JD, this.tree = FD, this.geometryData = sD, this.materials = UD, this.lite = xD, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = kD ? FD : null
      }
      create(DD) {
        if (this.lite) return DD();
        const JD = this.OF;
        JD._blockEntityCollection = !!this.container;
        try {
          const JD = DD();
          return this.container && (JD._parentContainer = this.container), JD
        } finally {
          JD._blockEntityCollection = !1
        }
      }
      node(DD, JD) {
        return this.create((() => this.lite ? JD ? (0, yJ.b)(this.lite, DD) : (0, yJ.i)(this.lite, DD) : JD ? new((0, UJ.e)().Mesh)(DD, this.OF) : new((0, UJ.e)().TransformNode)(DD, this.OF)))
      }
      async load() {
        var DD;
        this.asset.model.json.nodes && this.createRoot();
        const JD = this.lite ? null : this.OF,
          FD = null !== (DD = null === JD || void 0 === JD ? void 0 : JD.blockMaterialDirtyMechanism) && void 0 !== DD && DD;
        let kD;
        JD && (JD.blockMaterialDirtyMechanism = !0);
        try {
          kD = this.loadScene()
        } finally {
          null === JD || void 0 === JD || JD._forceBlockMaterialDirtyMechanism(FD)
        }
        await kD;
        const {
          root: sD,
          tree: UD
        } = this;
        sD && (sD.pI(!0), UD.meshes.push(sD), UD.rootNodes.push(sD));
        for (const dD of this.asset.model.nodes) {
          const DD = this.nodeObjects.get(dD.index);
          DD && ["TransformNode", "LiteNode"].includes(DD.getClassName()) && UD.transformNodes.push(DD);
          for (const JD of null !== (xD = this.nodePrimitives.get(dD.index)) && void 0 !== xD ? xD : []) {
            var xD;
            UD.meshes.push(JD);
            const DD = JD.geometry;
            DD && !UD.geometries.includes(DD) && UD.geometries.push(DD)
          }
        }
      }
      createRoot() {
        const DD = this.node("__root__", !0);
        this.root = DD, DD.pI(!1), this.OF.useRightHandedSystem || fJ(OD, DD)
      }
      loadScene() {
        const DD = [];
        for (const JD of this.asset.model.rootNodes) DD.push(this.loadNode(this.asset.model.nodes[JD], (DD => {
          DD.parent = this.root
        })));
        return DD.push(Promise.resolve()), Promise.all(DD).then((() => {}))
      }
      loadNode(DD, JD) {
        const FD = `/nodes/${DD.index}`,
          kD = [],
          sD = sD => {
            if (LJ(sD, FD), fJ(DD, sD), DD.hasCamera && !this.OF.useRightHandedSystem) {
              const {
                ij: DD
              } = sD;
              DD.set(-1, DD.y, DD.z)
            }
            for (const JD of DD.children) kD.push(this.loadNode(this.asset.model.nodes[JD], (DD => {
              DD.parent = sD
            })));
            (FD => {
              SJ(FD, DD.extras), JD(FD)
            })(sD)
          };
        if (null === DD.mesh) {
          const JD = this.node(lD(DD), !1);
          this.nodeObjects.set(DD.index, JD), sD(JD)
        } else {
          const JD = this.asset.model.meshes[DD.mesh];
          kD.push(this.loadMesh(`/meshes/${JD.index}`, DD, JD, sD))
        }
        return Promise.all(kD).then((() => {
          for (const FD of null !== (JD = this.nodePrimitives.get(DD.index)) && void 0 !== JD ? JD : []) {
            var JD;
            pJ(FD)
          }
          return this.nodeObjects.get(DD.index)
        }))
      }
      loadMesh(DD, JD, FD, kD) {
        const sD = [],
          UD = lD(JD);
        if (1 === FD.primitives.length) {
          const kD = FD.primitives[0];
          sD.push(this.loadPrimitive(`${DD}/primitives/${kD.index}`, UD, kD, (DD => {
            this.nodeObjects.set(JD.index, DD), this.nodePrimitives.set(JD.index, [DD])
          })))
        } else {
          const kD = this.node(UD, !1);
          this.nodeObjects.set(JD.index, kD);
          const xD = [];
          this.nodePrimitives.set(JD.index, xD);
          for (const JD of FD.primitives) sD.push(this.loadPrimitive(`${DD}/primitives/${JD.index}`, `${UD}_primitive${JD.index}`, JD, (DD => {
            DD.parent = kD, xD.push(DD)
          })))
        }
        const xD = this.nodeObjects.get(JD.index);
        return kD(xD), Promise.all(sD).then((() => xD))
      }
      loadPrimitive(DD, JD, FD, kD) {
        const sD = [],
          UD = this.node(JD, !0);
        if (UD.sideOrientation = this.OF.useRightHandedSystem ? hJ.b.CounterClockWiseSideOrientation : hJ.b.ClockWiseSideOrientation, sD.push(this.geometryData.load(DD, FD, UD).then((DD => {
            if ((0, xJ.f)(UD)) {
              var JD, FD;
              const kD = DD;
              UD.replaceModel(kD, Int32Array.of(0, null !== (JD = null === (FD = kD.indexData) || void 0 === FD ? void 0 : FD.length) && void 0 !== JD ? JD : kD.vertexCount, 0, kD.vertexCount))
            } else this.create((() => (DD.applyToMesh(UD), DD)))
          }))), this.materials) {
          const DD = 0 === FD.mode ? hJ.b.PointListDrawMode : hJ.b.TriangleFillMode,
            JD = null === FD.material ? null : this.asset.model.materials[FD.material];
          sD.push(this.loadMaterial(JD, DD, (DD => {
            UD.material = DD
          })))
        }
        return LJ(UD, DD), kD(UD), Promise.all(sD).then((() => UD))
      }
      loadMaterial(DD, JD, FD) {
        var kD;
        const sD = `${null!==(kD=null===DD||void 0===DD?void 0:DD.index)&&void 0!==kD?kD:"default"}:${JD}`;
        let UD = this.materialData.get(sD);
        return UD || (UD = this.createMaterial(DD, JD), this.materialData.set(sD, UD)), FD(UD.material), UD.promise
      }
      createMaterial(DD, JD) {
        const FD = DD ? DD.name || `material${DD.index}` : "__GLTFLoader._default",
          {
            style: kD,
            unlit: sD
          } = this.materials;
        let UD;
        const xD = this.create((() => {
          const xD = (0, BJ.g)({
            name: FD,
            OF: this.OF,
            sets: {
              ...(0, dJ.b)(this.asset, DD, kD, sD),
              fillMode: JD
            },
            unrendered: !0
          });
          return UD = xD.model, xD.mirror
        }));
        let dD = Promise.resolve();
        if (DD) {
          const JD = `/materials/${DD.index}`,
            kD = UD.diffuseTexture;
          if (kD && !kD.mirror) dD = new Promise((DD => setTimeout(DD)));
          else if (kD) {
            const sD = kD.mirror;
            sD._parentContainer = this.container, sD.name = `${FD} (Base Color)`, LJ(sD, `${JD}${DD.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(sD), dD = (0, rJ.k)(kD)
          }
          SJ(xD, DD.extras), LJ(xD, JD)
        }
        return this.tree.materials.push(xD), {
          material: xD,
          promise: dD
        }
      }
    }

    function IJ() {
      tJ.e.dracoDecodes = nD.decodes, tJ.e.dracoWorkersStarted = nD.workersStarted, tJ.e.dracoMostWorkers = nD.mostWorkers
    }
    async function cJ(DD, JD, FD, sD, UD) {
      try {
        return await async function(DD, JD, FD, sD, UD, xD) {
          var dD;
          let uD;
          const pD = null === (dD = (0, GJ.e)()) || void 0 === dD ? void 0 : dD.Kj,
            zD = null !== pD && void 0 !== pD && pD.oV && JD === pD.pW() ? pD : null,
            jD = UD && !zD;
          return await sJ(DD, JD, FD, sD, kD.b, (DD => (uD = new nJ(JD, jD), new qJ(DD, JD, uD, jD, new zJ(JD, sD), xD, zD).load())), !UD), uD
        }(DD, JD, FD, VD, sD, UD)
      } finally {
        IJ()
      }
    }
    async function CJ(DD, JD, FD, sD) {
      try {
        return await sJ(DD, JD, FD, VD, kD.b, (DD => sD(DD, new zJ(JD, VD))))
      } finally {
        IJ()
      }
    }
    jJ = dD, GD || (GD = {
      scriptUrl: new URL(jJ.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(jJ.wasmBinaryUrl, location.href).href
    })
  },
  41146: DD => {
    DD.exports = function(DD, JD, FD, kD) {
      var sD = self || window;
      try {
        try {
          var UD;
          try {
            UD = new sD.Blob([DD])
          } catch (pD) {
            (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
          }
          var xD = sD.URL || sD.webkitURL,
            dD = xD.createObjectURL(UD),
            uD = new sD[JD](dD, FD);
          return xD.revokeObjectURL(dD), uD
        } catch (pD) {
          return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
        }
      } catch (pD) {
        if (!kD) throw Error("Inline worker is not supported");
        return new sD[JD](kD, FD)
      }
    }
  },
  66163: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  66158: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);