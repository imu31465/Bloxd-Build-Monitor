export const id = 290;
export const ids = [290];
export const modules = {
  65467: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      loadGlbAsset: () => jQ,
      loadGlbTree: () => rQ
    });
    var lY = bY(42628),
      HY = bY(802),
      vY = bY(1529);

    function qY(YY) {
      return (0, HY.isThroughDiscordProxy)() ? `https://${vY.c.discordDomain}/${YY.href}` : YY.href
    }
    const BY = {
      scriptUrl: qY(new bY.U(bY(65472))),
      wasmBinaryUrl: qY(new bY.U(bY(65477)))
    };
    var VY = bY(3230),
      yY = bY(40798),
      pY = bY.n(yY);

    function ZY() {
      return pY()('(()=>{class YY extends Error{}function QY(QY,bY){const lY=QY._malloc(bY);if(0===lY)throw new YY(`Draco: the decoder\'s heap refused ${bY} bytes`);return lY}function bY(bY,lY,HY,vY){let qY=null,BY=null,VY=null;try{qY=new bY.Decoder,BY=new bY.DecoderBuffer,BY.Init(lY,lY.byteLength);let yY=0;const pY=qY.GetEncodedGeometryType(BY);if(pY===bY.TRIANGULAR_MESH){const QY=new bY.Mesh;VY=QY;const lY=qY.DecodeBufferToMesh(BY,QY);if(!lY.ok()||0===QY.ptr)throw new YY(lY.error_msg());yY=3*QY.num_faces()}else{if(pY!==bY.POINT_CLOUD)throw new YY(`Draco: Cannot decode invalid geometry type ${pY}`);{const QY=new bY.PointCloud;VY=QY;const lY=qY.DecodeBufferToPointCloud(BY,QY);if(!lY.ok()||!QY.ptr)throw new YY(lY.error_msg())}}const ZY=VY.num_points();if(ZY!==vY.vertices||yY!==vY.indices)throw new YY(`Draco: decoded ${ZY} vertices and ${yY} indices, the accessors declare ${vY.vertices} and ${vY.indices}`);const fY=function(YY){return{[YY.DT_FLOAT32]:Float32Array,[YY.DT_INT8]:Int8Array,[YY.DT_INT16]:Int16Array,[YY.DT_INT32]:Int32Array,[YY.DT_UINT8]:Uint8Array,[YY.DT_UINT16]:Uint16Array,[YY.DT_UINT32]:Uint32Array}}(bY),CY=[];for(const QY of Object.keys(HY)){const bY=HY[QY],lY=vY.components[QY],BY=qY.GetAttributeByUniqueId(VY,bY);if(!BY||0===BY.ptr)throw new YY(`Draco: no attribute with id ${bY} (${QY})`);const yY=BY.data_type();if(!fY[yY])throw new YY(`Draco: Cannot decode invalid data type ${yY}`);if(BY.num_components()!==lY)throw new YY(`Draco: ${QY} decodes to ${BY.num_components()} components, its accessor declares ${lY}`);CY.push([QY,BY,fY[yY]])}let oY=null;if(pY===bY.TRIANGULAR_MESH){const YY=4*yY,lY=QY(bY,YY);try{qY.GetTrianglesUInt32Array(VY,YY,lY),oY=new Uint32Array(yY),oY.set(new Uint32Array(bY.HEAPF32.buffer,lY,yY))}finally{bY._free(lY)}}const FY=[];for(const[YY,lY,HY]of CY){const vY=lY.num_components(),BY=ZY*vY,yY=BY*HY.BYTES_PER_ELEMENT,pY=QY(bY,yY);try{qY.GetAttributeDataArrayForAllPoints(VY,lY,lY.data_type(),yY,pY),FY.push({kind:YY,data:new HY(bY.HEAPF32.buffer,pY,BY).slice(),size:vY,byteOffset:lY.byte_offset(),byteStride:lY.byte_stride(),normalized:lY.normalized()})}finally{bY._free(pY)}}return{indices:oY,attributes:FY,totalVertices:ZY}}finally{VY&&bY.destroy(VY),BY&&bY.destroy(BY),qY&&bY.destroy(qY)}}const lY=self;let HY=null;self.onmessage=YY=>{let{data:QY}=YY;if("init"===QY.id){try{importScripts(QY.url),HY=DracoDecoderModule({wasmBinary:QY.wasmBinary}),lY.postMessage({id:"initDone"})}catch(yY){lY.postMessage({id:"initError",message:yY instanceof Error?yY.message:String(yY)})}return}const{seq:vY,data:qY,attributeIds:BY,expected:VY}=QY;HY?HY.then((YY=>{try{const QY=bY(YY,qY,BY,VY),HY=QY.attributes.map((YY=>YY.data.buffer));QY.indices&&HY.push(QY.indices.buffer),lY.postMessage({id:"decoded",seq:vY,...QY},HY)}catch(yY){lY.postMessage({id:"decodeError",seq:vY,message:yY instanceof Error?yY.message:String(yY)})}}),(YY=>{lY.postMessage({id:"decodeError",seq:vY,message:YY instanceof Error?YY.message:String(YY)})})):lY.postMessage({id:"decodeError",seq:vY,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, bY.p + "dracoDecode.worker.8fe3daa0.worker.js")
    }
    var fY = bY(105),
      CY = bY(6546),
      oY = bY(1021);
    const FY = 2;
    const xY = 1e3;
    let KY = null,
      eY = null;
    const DY = [],
      GY = [];
    let AY = 0;
    const LY = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let mY = null;

    function PY() {
      if (!KY) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: YY,
        wasmBinaryUrl: QY
      } = KY;
      return eY ??= (0, VY.E)(QY), eY.catch((() => {
        eY = null
      })), LY.workersStarted++, Promise.all([eY, (0, oY.k)()]).then((QY => {
        let [bY] = QY;
        return new Promise(((QY, lY) => {
          const HY = new ZY;
          HY.onerror = YY => {
            HY.onmessage = null, HY.onerror = null, HY.terminate(), lY(new Error("Draco: the decode worker failed to start" + (YY.message ? `: ${YY.message}` : " (its script did not load)")))
          }, HY.onmessage = YY => {
            let {
              data: bY
            } = YY;
            HY.onmessage = null, HY.onerror = null, "initDone" === bY.id ? QY(HY) : (HY.terminate(), lY(new Error(`Draco: ${"initError"===bY.id?bY.message:"the worker did not start"}`)))
          };
          const vY = bY.slice().buffer,
            qY = {
              id: "init",
              url: YY,
              wasmBinary: vY
            };
          HY.postMessage(qY, [vY])
        }))
      }))
    }

    function rY(YY) {
      const QY = DY.indexOf(YY); - 1 !== QY && DY.splice(QY, 1);
      const bY = GY.shift();
      bY && cY(bY)
    }

    function jY(YY, QY) {
      YY.busy = !0, YY.releaseTimer && (clearTimeout(YY.releaseTimer), YY.releaseTimer = null);
      YY.worker.then((bY => {
        const lY = AY++;
        bY.onmessage = HY => {
          let {
            data: vY
          } = HY;
          if (("decoded" === vY.id || "decodeError" === vY.id) && vY.seq === lY) {
            if (bY.onmessage = null, bY.onerror = null, "decoded" === vY.id) return LY.decodes++, QY.resolve({
              indices: vY.indices,
              attributes: vY.attributes,
              totalVertices: vY.totalVertices
            }), void(() => {
              const QY = GY.shift();
              QY ? jY(YY, QY) : (YY.busy = !1, YY.releaseTimer = setTimeout((() => {
                const QY = DY.indexOf(YY); - 1 !== QY && DY.splice(QY, 1), YY.worker.then((YY => {
                  YY.terminate()
                }))
              }), xY))
            })();
            bY.terminate(), QY.reject(new Error(vY.message)), rY(YY)
          }
        }, bY.onerror = lY => {
          bY.onmessage = null, bY.onerror = null, bY.terminate(), QY.reject(new Error(`Draco: the decode worker failed: ${lY.message}`)), rY(YY)
        };
        const HY = {
          id: "decode",
          seq: lY,
          data: QY.data,
          attributeIds: QY.attributeIds,
          expected: QY.expected
        };
        bY.postMessage(HY, [QY.data.buffer])
      }), (bY => {
        QY.reject(bY instanceof Error ? bY : new Error(String(bY))), rY(YY)
      }))
    }

    function cY(YY) {
      const QY = DY.find((YY => !YY.busy));
      if (QY) jY(QY, YY);
      else {
        if (mY ??= (0, CY.g)() ? 1 : function(YY, QY) {
            const bY = YY ? Math.max(1, Math.min(Math.floor(.5 * YY), 4)) : 1;
            return QY ? Math.min(bY, FY) : bY
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, fY.isMobile)()), DY.length < mY) {
          const QY = {
            worker: PY(),
            busy: !0,
            releaseTimer: null
          };
          return DY.push(QY), LY.mostWorkers = Math.max(LY.mostWorkers, DY.length), void jY(QY, YY)
        }
        GY.push(YY)
      }
    }

    function hY(YY, QY, bY) {
      return new Promise(((lY, HY) => {
        cY({
          data: new Int8Array(YY.buffer, YY.byteOffset, YY.byteLength).slice(),
          attributeIds: QY,
          expected: bY,
          resolve: lY,
          reject: HY
        })
      }))
    }
    var wY = bY(44052),
      dY = bY(44060),
      gY = bY(38764),
      zY = bY(38762);
    const iY = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function uY(YY) {
      const QY = (0, zY.g)(YY.byteLength);
      if (QY) throw new gY.o(QY);
      const {
        json: bY,
        bin: lY
      } = (0, gY.A)(YY), HY = (0, zY.f)(bY, lY);
      if (HY) throw new gY.o(HY);
      try {
        return function(YY, QY) {
          var bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY, fY, CY, oY, FY, xY;
          const KY = new Map,
            eY = bY => {
              let lY = KY.get(bY);
              if (!lY) {
                var HY;
                const vY = YY.bufferViews[bY],
                  qY = null !== (HY = vY.byteOffset) && void 0 !== HY ? HY : 0;
                lY = {
                  index: bY,
                  bytes: QY.subarray(qY, qY + vY.byteLength),
                  byteStride: vY.byteStride
                }, KY.set(bY, lY)
              }
              return lY
            },
            DY = new Map,
            GY = QY => {
              let bY = DY.get(QY);
              if (!bY) {
                var lY;
                const HY = YY.accessors[QY];
                bY = {
                  index: QY,
                  count: HY.count,
                  type: HY.type,
                  numComponents: gY.q[HY.type],
                  componentType: HY.componentType,
                  normalized: null !== (lY = HY.normalized) && void 0 !== lY && lY,
                  byteOffset: HY.byteOffset,
                  bufferView: void 0 === HY.bufferView ? null : eY(HY.bufferView),
                  min: HY.min,
                  max: HY.max
                }, DY.set(QY, bY)
              }
              return bY
            },
            AY = null !== (bY = null === (lY = YY.extensionsUsed) || void 0 === lY ? void 0 : lY.includes("KHR_draco_mesh_compression")) && void 0 !== bY && bY,
            LY = (null !== (HY = YY.meshes) && void 0 !== HY ? HY : []).map(((QY, bY) => {
              const lY = QY.primitives.map(((QY, bY) => {
                var lY, HY, vY;
                const qY = AY ? null === (lY = QY.extensions) || void 0 === lY ? void 0 : lY.KHR_draco_mesh_compression : void 0;
                let BY = null;
                const VY = [];
                if (qY) {
                  const bY = {
                    vertices: YY.accessors[QY.attributes.POSITION].count,
                    indices: void 0 === QY.indices ? 0 : YY.accessors[QY.indices].count,
                    components: {}
                  };
                  BY = {
                    bufferView: eY(qY.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: bY
                  };
                  for (const [lY, HY] of gY.h) {
                    const vY = qY.attributes[lY];
                    if (void 0 === vY) continue;
                    BY.attributeIds[HY] = vY;
                    const VY = QY.attributes[lY];
                    var yY;
                    if (void 0 !== VY) BY.normalized[HY] = null !== (yY = YY.accessors[VY].normalized) && void 0 !== yY && yY, bY.components[HY] = gY.q[YY.accessors[VY].type]
                  }
                } else
                  for (const [YY, pY] of gY.h) {
                    const bY = QY.attributes[YY];
                    void 0 !== bY && VY.push({
                      semantic: YY,
                      kind: pY,
                      accessor: GY(bY)
                    })
                  }
                return {
                  index: bY,
                  mode: null !== (HY = QY.mode) && void 0 !== HY ? HY : 4,
                  attributes: VY,
                  indices: qY || void 0 === QY.indices ? null : GY(QY.indices),
                  position: void 0 === QY.attributes.POSITION ? null : GY(QY.attributes.POSITION),
                  material: null !== (vY = QY.material) && void 0 !== vY ? vY : null,
                  draco: BY
                }
              }));
              return {
                index: bY,
                name: QY.name,
                primitives: lY,
                extras: QY.extras
              }
            })),
            mY = (null !== (vY = YY.nodes) && void 0 !== vY ? vY : []).map(((YY, QY) => {
              var bY, lY;
              return {
                index: QY,
                name: YY.name,
                children: null !== (bY = YY.children) && void 0 !== bY ? bY : [],
                mesh: null !== (lY = YY.mesh) && void 0 !== lY ? lY : null,
                translation: YY.translation,
                rotation: YY.rotation,
                scale: YY.scale,
                hasCamera: void 0 !== YY.camera,
                extras: YY.extras
              }
            })),
            PY = null !== (qY = null === (BY = YY.extensionsUsed) || void 0 === BY ? void 0 : BY.includes("KHR_materials_unlit")) && void 0 !== qY && qY,
            rY = null !== (VY = null === (yY = YY.extensionsUsed) || void 0 === yY ? void 0 : yY.includes("KHR_texture_transform")) && void 0 !== VY && VY,
            jY = (null !== (pY = YY.materials) && void 0 !== pY ? pY : []).map(((YY, QY) => {
              var bY, lY, HY, vY;
              const qY = YY.pbrMetallicRoughness,
                BY = null === qY || void 0 === qY ? void 0 : qY.baseColorTexture;
              return {
                index: QY,
                name: YY.name,
                extras: YY.extras,
                unlit: PY && void 0 !== (null === (bY = YY.extensions) || void 0 === bY ? void 0 : bY.KHR_materials_unlit),
                pbr: qY ? {
                  baseColorFactor: qY.baseColorFactor,
                  metallicFactor: qY.metallicFactor,
                  roughnessFactor: qY.roughnessFactor
                } : null,
                baseColorTexture: BY ? {
                  texture: BY.index,
                  transform: rY && (null === (lY = BY.extensions) || void 0 === lY ? void 0 : lY.KHR_texture_transform) || null
                } : null,
                emissiveFactor: YY.emissiveFactor,
                alphaMode: null !== (HY = YY.alphaMode) && void 0 !== HY ? HY : "OPAQUE",
                alphaCutoff: YY.alphaCutoff,
                doubleSided: null !== (vY = YY.doubleSided) && void 0 !== vY && vY
              }
            })),
            cY = (null !== (ZY = YY.textures) && void 0 !== ZY ? ZY : []).map(((QY, bY) => {
              var lY, HY;
              const vY = void 0 === QY.sampler ? iY : {
                index: QY.sampler,
                ...null === (lY = YY.samplers) || void 0 === lY ? void 0 : lY[QY.sampler]
              };
              return {
                index: bY,
                sampler: {
                  index: vY.index,
                  magFilter: vY.magFilter,
                  minFilter: vY.minFilter,
                  wrapS: vY.wrapS,
                  wrapT: vY.wrapT
                },
                image: null !== (HY = QY.source) && void 0 !== HY ? HY : -1
              }
            })),
            hY = (null !== (fY = YY.images) && void 0 !== fY ? fY : []).map(((YY, QY) => ({
              index: QY,
              name: YY.name,
              mimeType: YY.mimeType,
              bufferView: eY(YY.bufferView)
            }))),
            wY = null !== (CY = (0, gY.x)(YY)) && void 0 !== CY ? CY : 0;
          return {
            json: YY,
            rootNodes: null !== (oY = null === (FY = YY.scenes) || void 0 === FY || null === (xY = FY[wY]) || void 0 === xY ? void 0 : xY.nodes) && void 0 !== oY ? oY : [],
            nodes: mY,
            meshes: LY,
            materials: jY,
            textures: cY,
            images: hY
          }
        }(bY, lY)
      } catch (vY) {
        throw vY instanceof gY.k ? vY : new gY.k(`reading the GLB failed: ${vY instanceof Error?vY.message:String(vY)}`)
      }
    }
    async function OY(YY, QY) {
      var bY, lY;
      const HY = YY.draco;
      if (!HY) throw new gY.k("not a Draco primitive");
      let vY;
      try {
        vY = await QY(HY.bufferView.bytes, HY.attributeIds, HY.expected)
      } catch (yY) {
        throw new gY.k(`Draco decoding failed: ${yY instanceof Error?yY.message:String(yY)}`)
      }
      const {
        vertices: qY,
        indices: BY,
        components: VY
      } = HY.expected;
      if (vY.totalVertices !== qY || (null !== (bY = null === (lY = vY.indices) || void 0 === lY ? void 0 : lY.length) && void 0 !== bY ? bY : 0) !== BY || vY.attributes.some((YY => YY.size !== VY[YY.kind] || YY.data.length !== qY * YY.size))) throw new gY.k("Draco decoding gave other counts than the accessors declare");
      for (const pY of vY.attributes) {
        const YY = HY.normalized[pY.kind];
        void 0 !== YY && (pY.normalized = YY)
      }
      return vY
    }
    const WY = new WeakMap;

    function tY(YY, QY) {
      var bY;
      const lY = null !== (bY = WY.get(YY)) && void 0 !== bY ? bY : QY(YY);
      return WY.set(YY, lY), lY
    }

    function EY(YY) {
      const QY = YY.bufferView,
        bY = 5125 === YY.componentType ? Uint32Array : Uint16Array,
        lY = QY.bytes.buffer,
        HY = QY.bytes.byteOffset + (YY.byteOffset || 0);
      return HY % bY.BYTES_PER_ELEMENT !== 0 ? new bY(lY.slice(HY, HY + YY.count * bY.BYTES_PER_ELEMENT), 0) : new bY(lY, HY, YY.count)
    }

    function UY(YY, QY) {
      if (YY.min && YY.max) return [new Float64Array(YY.min), new Float64Array(YY.max)];
      const bY = QY.find((YY => {
          let {
            kind: QY
          } = YY;
          return "position" === QY
        })),
        lY = bY ? (0, dY.d)(bY, YY.count) : new Float32Array(0);
      return (0, dY.o)(lY.length / 3, ((YY, QY) => lY[3 * YY + QY]))
    }

    function NY(YY) {
      const QY = YY.attributes.map((YY => {
          var QY, bY;
          let {
            kind: lY,
            accessor: HY
          } = YY;
          const {
            bufferView: vY,
            numComponents: qY
          } = HY;
          if (!vY) {
            return {
              kind: lY,
              data: tY(HY, (() => new Float32Array(qY * HY.count))),
              offset: 0,
              stride: 4 * qY,
              components: qY,
              glType: 5126,
              isNormalized: !1
            }
          }
          const BY = null !== (QY = vY.byteStride) && void 0 !== QY ? QY : qY * gY.e[HY.componentType];
          return {
            kind: lY,
            data: vY.bytes,
            offset: null !== (bY = HY.byteOffset) && void 0 !== bY ? bY : 0,
            stride: BY,
            components: qY,
            glType: HY.componentType,
            isNormalized: HY.normalized
          }
        })),
        bY = YY.indices,
        lY = bY && tY(bY, EY),
        HY = YY.position;
      return new dY.c(QY, lY, HY.count, ...UY(HY, QY))
    }
    const IY = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function sY(YY, QY) {
      const bY = QY.attributes.map((YY => {
        let {
          kind: QY,
          data: bY,
          size: lY,
          byteOffset: HY,
          byteStride: vY,
          normalized: qY
        } = YY;
        return {
          kind: QY,
          data: bY,
          offset: HY,
          stride: vY,
          components: lY,
          glType: 5120 + IY.indexOf(bY.constructor),
          isNormalized: qY
        }
      }));
      return new dY.c(bY, QY.indices, QY.totalVertices, ...UY(YY.position, bY))
    }

    function nY(YY) {
      const QY = YY.lastIndexOf("/");
      return QY < 0 ? YY : YY.substring(QY + 1)
    }

    function MY(YY) {
      const QY = YY.lastIndexOf("/");
      return QY < 0 ? "" : YY.substring(0, QY + 1)
    }

    function aY(YY) {
      return YY.name || `node${YY.index}`
    }
    const XY = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      TY = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      RY = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function SY(YY) {
      var QY, bY, lY, HY;
      const vY = null !== (QY = YY.minFilter) && void 0 !== QY ? QY : 9987;
      return 9729 === (null !== (bY = YY.magFilter) && void 0 !== bY ? bY : 9729) ? null !== (lY = TY[vY]) && void 0 !== lY ? lY : 3 : null !== (HY = RY[vY]) && void 0 !== HY ? HY : 4
    }
    const JY = {
      33071: 0,
      33648: 2
    };

    function kY(YY) {
      var QY;
      return null !== (QY = JY[null !== YY && void 0 !== YY ? YY : 10497]) && void 0 !== QY ? QY : 1
    }

    function YQ(YY) {
      return 9728 === YY.minFilter || 9729 === YY.minFilter
    }

    function QQ(YY) {
      var QY, bY, lY;
      const HY = Float64Array.from(null !== (QY = YY.scale) && void 0 !== QY ? QY : [1, 1, 1]);
      return YY.hasCamera && (HY[0] = -1), {
        translation: Float64Array.from(null !== (bY = YY.translation) && void 0 !== bY ? bY : [0, 0, 0]),
        rotation: Float64Array.from(null !== (lY = YY.rotation) && void 0 !== lY ? lY : [0, 0, 0, 1]),
        scale: HY
      }
    }

    function bQ(YY, QY) {
      let {
        translation: bY,
        rotation: lY,
        scale: HY
      } = YY;
      const vY = new Float32Array(16);
      return (0, wY.c)(HY, 0, lY, 0, bY, 0, vY), QY && (0, wY.i)(vY, QY, 0, vY), vY
    }
    class lQ {
      constructor(YY, QY, bY, lY) {
        this.model = YY, this.decode = QY, this.fileInfo = bY, this.uniqueRootUrl = lY, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const HY = new Set,
          vY = (QY, bY) => {
            const lY = YY.nodes[QY];
            if (this.parents.has(lY)) throw new gY.k(`/nodes/${QY}: Invalid recursive node hierarchy`);
            this.parents.set(lY, bY);
            const qY = null === lY.mesh ? [] : YY.meshes[lY.mesh].primitives,
              BY = qY.map((YY => {
                const QY = qY.length > 1;
                return {
                  name: QY ? `${aY(lY)}_primitive${YY.index}` : aY(lY),
                  node: lY,
                  primitive: YY,
                  part: QY,
                  geometry: null
                }
              }));
            this.uses.set(lY, BY);
            const VY = null !== lY.mesh && HY.has(lY.mesh);
            HY.add(lY.mesh), this.own.set(lY, VY ? [] : BY);
            for (const YY of lY.children) vY(YY, lY)
          };
        for (const qY of YY.rootNodes) vY(qY, null);
        this.primitives = YY.nodes.flatMap((YY => {
          var QY;
          return null !== (QY = this.own.get(YY)) && void 0 !== QY ? QY : []
        }))
      }
      decodeGeometries() {
        const YY = new Map;
        return Promise.all(this.primitives.map((async QY => {
          const {
            primitive: bY
          } = QY, lY = bY.draco;
          let HY = lY ? YY.get(lY.bufferView.index) : Promise.resolve(NY(bY));
          HY || (HY = OY(bY, this.decode).then((YY => sY(bY, YY))), YY.set(lY.bufferView.index, HY)), QY.geometry = await HY
        })))
      }
      parentOf(YY) {
        var QY;
        return null !== (QY = this.parents.get(YY)) && void 0 !== QY ? QY : null
      }
      meshesUnder(YY) {
        const QY = this.model.nodes.filter((YY => this.uses.has(YY)));
        for (const lY of QY) {
          const QY = this.uses.get(lY),
            bY = QY.find((QY => QY.name === YY));
          if (bY) return 1 === QY.length ? this.subtree(lY) : this.own.get(lY).includes(bY) ? [bY] : []
        }
        const bY = QY.find((QY => 1 !== this.uses.get(QY).length && aY(QY) === YY));
        return bY ? this.subtree(bY) : null
      }
      subtree(YY) {
        return [...this.own.get(YY), ...YY.children.flatMap((YY => this.subtree(this.model.nodes[YY])))]
      }
      worldMatrix(YY, QY, bY) {
        let lY = bQ(QQ(QY ? XY : {}), null);
        const HY = [];
        for (let qY = YY.part ? YY.node : this.parentOf(YY.node); qY; qY = this.parentOf(qY)) HY.unshift(qY);
        for (const qY of HY) lY = bQ(QQ(qY), lY);
        const vY = QQ(YY.part ? {} : YY.node);
        return void 0 !== bY && vY.scale.fill(bY), bQ(vY, lY)
      }
      floats(YY) {
        const {
          vertexAttributes: QY,
          vertexCount: bY
        } = YY.geometry;
        return new Map(QY.map((YY => [YY.kind, (0, dY.d)(YY, bY)])))
      }
      imageUrl(YY) {
        return function(YY, QY, bY) {
          let {
            name: lY
          } = QY;
          return `data:${YY}${lY}#image${bY}`
        }(this.uniqueRootUrl, this.fileInfo, YY)
      }
      textureDesc(YY, QY) {
        var bY;
        let {
          texture: lY,
          transform: HY
        } = YY;
        const {
          sampler: vY,
          image: qY
        } = this.model.textures[lY], {
          bufferView: BY,
          mimeType: VY,
          name: yY
        } = this.model.images[qY], pY = HY && {
          ...HY.offset ? {
            uOffset: HY.offset[0],
            vOffset: HY.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...HY.rotation ? {
            wAng: -HY.rotation
          } : {},
          ...HY.scale ? {
            uScale: HY.scale[0],
            vScale: HY.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(qY),
          noMipmap: YQ(vY),
          invertY: !1,
          samplingMode: SY(vY),
          data: {
            bytes: BY.bytes,
            mimeType: VY,
            label: yY,
            context: `/textures/${lY}`
          },
          sets: {
            wrapU: kY(vY.wrapS),
            wrapV: kY(vY.wrapT),
            ...pY,
            coordinatesIndex: null !== (bY = null === HY || void 0 === HY ? void 0 : HY.texCoord) && void 0 !== bY ? bY : 0,
            hasAlpha: QY
          }
        }
      }
    }
    async function HQ(YY, QY, bY, lY, HY, vY) {
      let qY = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const BY = function(YY, QY, bY) {
          return "string" !== typeof QY ? {
            url: "",
            rootUrl: YY,
            name: bY()
          } : QY ? QY.startsWith("data:") ? {
            url: QY,
            rootUrl: YY,
            name: ""
          } : YY ? {
            url: YY + QY,
            rootUrl: YY,
            name: QY
          } : {
            url: QY,
            rootUrl: MY(QY),
            name: nY(QY)
          } : {
            url: YY,
            rootUrl: MY(YY),
            name: nY(YY)
          }
        }(bY, YY, HY),
        VY = {};
      QY.addPendingData(VY);
      try {
        const bY = uY(await async function(YY, QY) {
            return "string" !== typeof QY ? QY : YY.url.startsWith("data:") ? (0, gY.s)(YY.url) : await (0, gY.t)(YY.url)
          }(BY, YY)),
          VY = new lQ(bY, lY, BY, function(YY, QY) {
            let {
              rootUrl: bY,
              name: lY
            } = YY;
            return !bY.startsWith("file:") && lY ? bY : `${bY}${QY()}/`
          }(BY, HY));
        return await vY(VY), QY.importedMeshesFiles && (QY.loadingPluginName = "fn", qY && QY.importedMeshesFiles.push(BY.url)), VY
      } finally {
        QY.removePendingData(VY)
      }
    }
    var vQ = bY(44100),
      qQ = bY(44031),
      BQ = bY(44402);

    function VQ(YY) {
      if (null === YY || void 0 === YY || !YY.min || !YY.max) return null;
      const [QY, bY, lY] = YY.min, [HY, vY, qY] = YY.max, {
        BoundingInfo: BY,
        Rm: VY
      } = (0, vQ.e)();
      return new BY(new VY(QY, bY, lY), new VY(HY, vY, qY))
    }

    function yQ(YY) {
      (0, qQ.f)(YY) || (YY.geometry && YY.geometry.useBoundingInfoFromGeometry ? YY._updateBoundingInfo() : YY.refreshBoundingInfo(!0, !0))
    }
    class pQ {
      constructor(YY, QY) {
        this.KB = YY, this.decode = QY, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(YY) {
        let QY = this.viewData.get(YY.index);
        return QY || (QY = this.bufferData.then((() => YY.bytes)), this.viewData.set(YY.index, QY)), QY
      }
      viewBuffer(YY) {
        let QY = this.viewBuffers.get(YY.index);
        return QY || (QY = this.viewBytes(YY).then((YY => new((0, vQ.e)().Sp)(this.KB.GK(), YY, !1))), this.viewBuffers.set(YY.index, QY)), QY
      }
      vertexBuffer(YY, QY) {
        const {
          kind: bY,
          data: lY
        } = QY, HY = `${YY.index}:${bY}`;
        let vY = this.vertexBuffers.get(HY);
        if (!vY) {
          const qY = YY.bufferView;
          vY = qY ? this.viewBuffer(qY).then((YY => this.layoutVertexBuffer(YY, QY))) : Promise.resolve(lY).then((YY => new((0, vQ.e)().VertexBuffer)(this.KB.GK(), YY, bY, !1))), this.vertexBuffers.set(HY, vY)
        }
        return vY
      }
      layoutVertexBuffer(YY, QY) {
        let {
          kind: bY,
          offset: lY,
          stride: HY,
          components: vY,
          glType: qY,
          isNormalized: BY
        } = QY;
        const VY = this.KB.GK();
        return new((0, vQ.e)().VertexBuffer)(VY, YY, bY, !1, void 0, HY, void 0, lY, vY, qY, BY, !0, void 0, !0)
      }
      load(YY, QY, bY) {
        const lY = (0, qQ.f)(bY),
          HY = YY => {
            lY || (bY._delayInfo = bY._delayInfo || [], -1 === bY._delayInfo.indexOf(YY) && bY._delayInfo.push(YY))
          },
          vY = QY.draco;
        if (vY) {
          for (const YY in vY.attributeIds) HY(YY);
          let qY = this.dracoGeometry.get(vY.bufferView.index);
          return qY || (qY = this.viewBytes(vY.bufferView).then((async () => {
            let HY;
            try {
              HY = await OY(QY, this.decode)
            } catch (VY) {
              throw new gY.k(`${YY}: ${VY instanceof Error?VY.message:String(VY)}`)
            }
            const vY = sY(QY, HY);
            if (lY) return vY;
            const qY = VQ(QY.position),
              BY = new((0, vQ.e)().MirroredGeometry)(bY.name, this.KB);
            qY && (BY._boundingInfo = qY, BY.useBoundingInfoFromGeometry = !0), vY.indexData && BY.setIndices(vY.indexData);
            for (const YY of vY.vertexAttributes) BY.setVerticesBuffer(this.layoutVertexBuffer(YY.data, YY), vY.vertexCount);
            return BY.link(vY), BY
          })), this.dracoGeometry.set(vY.bufferView.index, qY)), qY
        }
        const qY = [],
          BY = NY(QY);
        if (lY) return bY.isUnIndexed = !BY.indexData, bY.hasVertexAlpha = (0, BQ.i)(QY), Promise.resolve(BY);
        const VY = new((0, vQ.e)().MirroredGeometry)(bY.name, this.KB),
          {
            indexData: yY
          } = BY;
        yY ? qY.push(this.viewBytes(QY.indices.bufferView).then((() => {
          VY.setIndices(yY)
        }))) : bY.isUnIndexed = !0;
        for (const [pY, {
            kind: ZY,
            accessor: fY
          }] of QY.attributes.entries()) HY(ZY), qY.push(this.vertexBuffer(fY, BY.vertexAttributes[pY]).then((YY => {
          if ("position" === YY.getKind()) {
            const YY = VQ(fY);
            YY && (VY._boundingInfo = YY, VY.useBoundingInfoFromGeometry = !0)
          }
          VY.setVerticesBuffer(YY, BY.vertexCount)
        })));
        return (0, BQ.i)(QY) && (bY.hasVertexAlpha = !0), Promise.all(qY).then((() => (VY.link(BY), VY)))
      }
    }
    var ZQ, fQ = bY(43964),
      CQ = bY(42996),
      oQ = bY(44305),
      FQ = bY(43893),
      xQ = bY(43945),
      KQ = bY(3213),
      eQ = bY(43928);

    function DQ(YY, QY) {
      YY.metadata = YY.metadata || {};
      const bY = YY._internalMetadata = YY._internalMetadata || {},
        lY = bY.fn = bY.fn || {};
      (lY.pointers = lY.pointers || []).push(QY)
    }

    function GQ(YY, QY) {
      if (QY && Object.keys(QY).length > 0) {
        const bY = YY.metadata = YY.metadata || {};
        (bY.fn = bY.fn || {}).extras = QY
      }
    }

    function AQ(YY, QY) {
      QY.position = YY.translation ? CQ.l.FromArray(YY.translation) : CQ.l.Zero(), QY.rotationQuaternion = YY.rotation ? CQ.i.FromArray(YY.rotation) : CQ.i.Identity(), QY.KZ = YY.scale ? CQ.l.FromArray(YY.scale) : CQ.l.One()
    }
    class LQ {
      constructor(YY, QY) {
        if (this.KB = YY, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, QY) {
          const QY = YY.GK(),
            bY = YY.h_.add((() => {
              this.dispose()
            })),
            lY = QY.YlY.add((() => {
              for (const YY of [...this.geometries, ...this.meshes, ...this.textures]) YY._rebuild()
            }));
          this.release = () => {
            YY.h_.remove(bY), QY.YlY.remove(lY)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const YY of this.meshes) this.KB.llY(YY);
          for (const YY of this.materials) this.KB.addMaterial(YY);
          for (const YY of this.geometries) this.KB.addGeometry(YY);
          for (const YY of this.transformNodes) this.KB.addTransformNode(YY);
          for (const YY of this.textures) this.KB.addTexture(YY)
        }
      }
      dispose() {
        var YY;
        for (const QY of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const YY of QY.slice()) YY.dispose();
          QY.length = 0
        }
        null === (YY = this.release) || void 0 === YY || YY.call(this), this.release = null
      }
    }
    class mQ {
      constructor(YY, QY, bY, lY, HY, vY, qY) {
        this.asset = YY, this.KB = QY, this.tree = bY, this.geometryData = HY, this.materials = vY, this.lite = qY, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = lY ? bY : null
      }
      create(YY) {
        if (this.lite) return YY();
        const QY = this.KB;
        QY._blockEntityCollection = !!this.container;
        try {
          const QY = YY();
          return this.container && (QY._parentContainer = this.container), QY
        } finally {
          QY._blockEntityCollection = !1
        }
      }
      node(YY, QY) {
        return this.create((() => this.lite ? QY ? (0, oQ.e)(this.lite, YY) : (0, oQ.m)(this.lite, YY) : QY ? new((0, vQ.e)().Mesh)(YY, this.KB) : new((0, vQ.e)().TransformNode)(YY, this.KB)))
      }
      async load() {
        var YY;
        this.asset.model.json.nodes && this.createRoot();
        const QY = this.lite ? null : this.KB,
          bY = null !== (YY = null === QY || void 0 === QY ? void 0 : QY.blockMaterialDirtyMechanism) && void 0 !== YY && YY;
        let lY;
        QY && (QY.blockMaterialDirtyMechanism = !0);
        try {
          lY = this.loadScene()
        } finally {
          null === QY || void 0 === QY || QY._forceBlockMaterialDirtyMechanism(bY)
        }
        await lY;
        const {
          root: HY,
          tree: vY
        } = this;
        HY && (HY.sG(!0), vY.meshes.push(HY), vY.rootNodes.push(HY));
        for (const BY of this.asset.model.nodes) {
          const YY = this.nodeObjects.get(BY.index);
          YY && ["TransformNode", "LiteNode"].includes(YY.getClassName()) && vY.transformNodes.push(YY);
          for (const QY of null !== (qY = this.nodePrimitives.get(BY.index)) && void 0 !== qY ? qY : []) {
            var qY;
            vY.meshes.push(QY);
            const YY = QY.geometry;
            YY && !vY.geometries.includes(YY) && vY.geometries.push(YY)
          }
        }
      }
      createRoot() {
        const YY = this.node("__root__", !0);
        this.root = YY, YY.sG(!1), this.KB.useRightHandedSystem || AQ(XY, YY)
      }
      loadScene() {
        const YY = [];
        for (const QY of this.asset.model.rootNodes) YY.push(this.loadNode(this.asset.model.nodes[QY], (YY => {
          YY.parent = this.root
        })));
        return YY.push(Promise.resolve()), Promise.all(YY).then((() => {}))
      }
      loadNode(YY, QY) {
        const bY = `/nodes/${YY.index}`,
          lY = [],
          HY = HY => {
            if (DQ(HY, bY), AQ(YY, HY), YY.hasCamera && !this.KB.useRightHandedSystem) {
              const {
                KZ: YY
              } = HY;
              YY.set(-1, YY.y, YY.z)
            }
            for (const QY of YY.children) lY.push(this.loadNode(this.asset.model.nodes[QY], (YY => {
              YY.parent = HY
            })));
            (bY => {
              GQ(bY, YY.extras), QY(bY)
            })(HY)
          };
        if (null === YY.mesh) {
          const QY = this.node(aY(YY), !1);
          this.nodeObjects.set(YY.index, QY), HY(QY)
        } else {
          const QY = this.asset.model.meshes[YY.mesh];
          lY.push(this.loadMesh(`/meshes/${QY.index}`, YY, QY, HY))
        }
        return Promise.all(lY).then((() => {
          for (const bY of null !== (QY = this.nodePrimitives.get(YY.index)) && void 0 !== QY ? QY : []) {
            var QY;
            yQ(bY)
          }
          return this.nodeObjects.get(YY.index)
        }))
      }
      loadMesh(YY, QY, bY, lY) {
        const HY = [],
          vY = aY(QY);
        if (1 === bY.primitives.length) {
          const lY = bY.primitives[0];
          HY.push(this.loadPrimitive(`${YY}/primitives/${lY.index}`, vY, lY, (YY => {
            this.nodeObjects.set(QY.index, YY), this.nodePrimitives.set(QY.index, [YY])
          })))
        } else {
          const lY = this.node(vY, !1);
          this.nodeObjects.set(QY.index, lY);
          const qY = [];
          this.nodePrimitives.set(QY.index, qY);
          for (const QY of bY.primitives) HY.push(this.loadPrimitive(`${YY}/primitives/${QY.index}`, `${vY}_primitive${QY.index}`, QY, (YY => {
            YY.parent = lY, qY.push(YY)
          })))
        }
        const qY = this.nodeObjects.get(QY.index);
        return lY(qY), Promise.all(HY).then((() => qY))
      }
      loadPrimitive(YY, QY, bY, lY) {
        const HY = [],
          vY = this.node(QY, !0);
        if (vY.sideOrientation = this.KB.useRightHandedSystem ? FQ.e.CounterClockWiseSideOrientation : FQ.e.ClockWiseSideOrientation, HY.push(this.geometryData.load(YY, bY, vY).then((YY => {
            if ((0, qQ.f)(vY)) {
              var QY, bY;
              const lY = YY;
              vY.replaceModel(lY, Int32Array.of(0, null !== (QY = null === (bY = lY.indexData) || void 0 === bY ? void 0 : bY.length) && void 0 !== QY ? QY : lY.vertexCount, 0, lY.vertexCount))
            } else this.create((() => (YY.applyToMesh(vY), YY)))
          }))), this.materials) {
          const YY = 0 === bY.mode ? FQ.e.PointListDrawMode : FQ.e.TriangleFillMode,
            QY = null === bY.material ? null : this.asset.model.materials[bY.material];
          HY.push(this.loadMaterial(QY, YY, (YY => {
            vY.material = YY
          })))
        }
        return DQ(vY, YY), lY(vY), Promise.all(HY).then((() => vY))
      }
      loadMaterial(YY, QY, bY) {
        var lY;
        const HY = `${null!==(lY=null===YY||void 0===YY?void 0:YY.index)&&void 0!==lY?lY:"default"}:${QY}`;
        let vY = this.materialData.get(HY);
        return vY || (vY = this.createMaterial(YY, QY), this.materialData.set(HY, vY)), bY(vY.material), vY.promise
      }
      createMaterial(YY, QY) {
        const bY = YY ? YY.name || `material${YY.index}` : "__GLTFLoader._default",
          {
            style: lY,
            unlit: HY
          } = this.materials;
        let vY;
        const qY = this.create((() => {
          const qY = (0, eQ.c)({
            name: bY,
            KB: this.KB,
            sets: {
              ...(0, BQ.e)(this.asset, YY, lY, HY),
              fillMode: QY
            },
            unrendered: !0
          });
          return vY = qY.model, qY.mirror
        }));
        let BY = Promise.resolve();
        if (YY) {
          const QY = `/materials/${YY.index}`,
            lY = vY.diffuseTexture;
          if (lY && !lY.mirror) BY = new Promise((YY => setTimeout(YY)));
          else if (lY) {
            const HY = lY.mirror;
            HY._parentContainer = this.container, HY.name = `${bY} (Base Color)`, DQ(HY, `${QY}${YY.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(HY), BY = (0, xQ.m)(lY)
          }
          GQ(qY, YY.extras), DQ(qY, QY)
        }
        return this.tree.materials.push(qY), {
          material: qY,
          promise: BY
        }
      }
    }

    function PQ() {
      fQ.g.dracoDecodes = LY.decodes, fQ.g.dracoWorkersStarted = LY.workersStarted, fQ.g.dracoMostWorkers = LY.mostWorkers
    }
    async function rQ(YY, QY, bY, HY, vY) {
      try {
        return await async function(YY, QY, bY, HY, vY, qY) {
          var BY;
          let VY;
          const yY = null === (BY = (0, KQ.d)()) || void 0 === BY ? void 0 : BY.DZ,
            pY = null !== yY && void 0 !== yY && yY.zW && QY === yY.F_() ? yY : null,
            ZY = vY && !pY;
          return await HQ(YY, QY, bY, HY, lY.c, (YY => (VY = new LQ(QY, ZY), new mQ(YY, QY, VY, ZY, new pQ(QY, HY), qY, pY).load())), !vY), VY
        }(YY, QY, bY, hY, HY, vY)
      } finally {
        PQ()
      }
    }
    async function jQ(YY, QY, bY, HY) {
      try {
        return await HQ(YY, QY, bY, hY, lY.c, (YY => HY(YY, new pQ(QY, hY))))
      } finally {
        PQ()
      }
    }
    ZQ = BY, KY || (KY = {
      scriptUrl: new URL(ZQ.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(ZQ.wasmBinaryUrl, location.href).href
    })
  },
  40798: YY => {
    YY.exports = function(YY, QY, bY, lY) {
      var HY = self || window;
      try {
        try {
          var vY;
          try {
            vY = new HY.Blob([YY])
          } catch (yY) {
            (vY = new(HY.BlobBuilder || HY.WebKitBlobBuilder || HY.MozBlobBuilder || HY.MSBlobBuilder)).append(YY), vY = vY.getBlob()
          }
          var qY = HY.URL || HY.webkitURL,
            BY = qY.createObjectURL(vY),
            VY = new HY[QY](BY, bY);
          return qY.revokeObjectURL(BY), VY
        } catch (yY) {
          return new HY[QY]("data:application/javascript,".concat(encodeURIComponent(YY)), bY)
        }
      } catch (yY) {
        if (!lY) throw Error("Inline worker is not supported");
        return new HY[QY](lY, bY)
      }
    }
  },
  65472: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  65477: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);