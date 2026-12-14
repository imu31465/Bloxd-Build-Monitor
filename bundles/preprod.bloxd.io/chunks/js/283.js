export const id = 283;
export const ids = [283];
export const modules = {
  63974: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      loadGlbAsset: () => lw,
      loadGlbTree: () => Uw
    });
    var dT = NT(41328),
      yT = NT(792),
      rT = NT(1432);

    function xT(TT) {
      return (0, yT.isThroughDiscordProxy)() ? `https://${rT.e.discordDomain}/${TT.href}` : TT.href
    }
    const YT = {
      scriptUrl: xT(new NT.U(NT(63980))),
      wasmBinaryUrl: xT(new NT.U(NT(63986)))
    };
    var GT = NT(3213),
      oT = NT(39531),
      VT = NT.n(oT);

    function hT() {
      return VT()('(()=>{class TT extends Error{}function wT(wT,NT){const dT=wT._malloc(NT);if(0===dT)throw new TT(`Draco: the decoder\'s heap refused ${NT} bytes`);return dT}function NT(NT,dT,yT,rT){let xT=null,YT=null,GT=null;try{xT=new NT.Decoder,YT=new NT.DecoderBuffer,YT.Init(dT,dT.byteLength);let oT=0;const VT=xT.GetEncodedGeometryType(YT);if(VT===NT.TRIANGULAR_MESH){const wT=new NT.Mesh;GT=wT;const dT=xT.DecodeBufferToMesh(YT,wT);if(!dT.ok()||0===wT.ptr)throw new TT(dT.error_msg());oT=3*wT.num_faces()}else{if(VT!==NT.POINT_CLOUD)throw new TT(`Draco: Cannot decode invalid geometry type ${VT}`);{const wT=new NT.PointCloud;GT=wT;const dT=xT.DecodeBufferToPointCloud(YT,wT);if(!dT.ok()||!wT.ptr)throw new TT(dT.error_msg())}}const hT=GT.num_points();if(hT!==rT.vertices||oT!==rT.indices)throw new TT(`Draco: decoded ${hT} vertices and ${oT} indices, the accessors declare ${rT.vertices} and ${rT.indices}`);const mT=function(TT){return{[TT.DT_FLOAT32]:Float32Array,[TT.DT_INT8]:Int8Array,[TT.DT_INT16]:Int16Array,[TT.DT_INT32]:Int32Array,[TT.DT_UINT8]:Uint8Array,[TT.DT_UINT16]:Uint16Array,[TT.DT_UINT32]:Uint32Array}}(NT),WT=[];for(const wT of Object.keys(yT)){const NT=yT[wT],dT=rT.components[wT],YT=xT.GetAttributeByUniqueId(GT,NT);if(!YT||0===YT.ptr)throw new TT(`Draco: no attribute with id ${NT} (${wT})`);const oT=YT.data_type();if(!mT[oT])throw new TT(`Draco: Cannot decode invalid data type ${oT}`);if(YT.num_components()!==dT)throw new TT(`Draco: ${wT} decodes to ${YT.num_components()} components, its accessor declares ${dT}`);WT.push([wT,YT,mT[oT]])}let BT=null;if(VT===NT.TRIANGULAR_MESH){const TT=4*oT,dT=wT(NT,TT);try{xT.GetTrianglesUInt32Array(GT,TT,dT),BT=new Uint32Array(oT),BT.set(new Uint32Array(NT.HEAPF32.buffer,dT,oT))}finally{NT._free(dT)}}const FT=[];for(const[TT,dT,yT]of WT){const rT=dT.num_components(),YT=hT*rT,oT=YT*yT.BYTES_PER_ELEMENT,VT=wT(NT,oT);try{xT.GetAttributeDataArrayForAllPoints(GT,dT,dT.data_type(),oT,VT),FT.push({kind:TT,data:new yT(NT.HEAPF32.buffer,VT,YT).slice(),size:rT,byteOffset:dT.byte_offset(),byteStride:dT.byte_stride(),normalized:dT.normalized()})}finally{NT._free(VT)}}return{indices:BT,attributes:FT,totalVertices:hT}}finally{GT&&NT.destroy(GT),YT&&NT.destroy(YT),xT&&NT.destroy(xT)}}const dT=self;let yT=null;self.onmessage=TT=>{let{data:wT}=TT;if("init"===wT.id){try{importScripts(wT.url),yT=DracoDecoderModule({wasmBinary:wT.wasmBinary}),dT.postMessage({id:"initDone"})}catch(oT){dT.postMessage({id:"initError",message:oT instanceof Error?oT.message:String(oT)})}return}const{seq:rT,data:xT,attributeIds:YT,expected:GT}=wT;yT?yT.then((TT=>{try{const wT=NT(TT,xT,YT,GT),yT=wT.attributes.map((TT=>TT.data.buffer));wT.indices&&yT.push(wT.indices.buffer),dT.postMessage({id:"decoded",seq:rT,...wT},yT)}catch(oT){dT.postMessage({id:"decodeError",seq:rT,message:oT instanceof Error?oT.message:String(oT)})}}),(TT=>{dT.postMessage({id:"decodeError",seq:rT,message:TT instanceof Error?TT.message:String(TT)})})):dT.postMessage({id:"decodeError",seq:rT,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, NT.p + "dracoDecode.worker.d58a2cbf.worker.js")
    }
    var mT = NT(120),
      WT = NT(6377),
      BT = NT(991);
    const FT = 2;
    const RT = 1e3;
    let ST = null,
      AT = null;
    const DT = [],
      MT = [];
    let uT = 0;
    const fT = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let kT = null;

    function XT() {
      if (!ST) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: TT,
        wasmBinaryUrl: wT
      } = ST;
      return AT ??= (0, GT.L)(wT), AT.catch((() => {
        AT = null
      })), fT.workersStarted++, Promise.all([AT, (0, BT.f)()]).then((wT => {
        let [NT] = wT;
        return new Promise(((wT, dT) => {
          const yT = new hT;
          yT.onerror = TT => {
            yT.onmessage = null, yT.onerror = null, yT.terminate(), dT(new Error("Draco: the decode worker failed to start" + (TT.message ? `: ${TT.message}` : " (its script did not load)")))
          }, yT.onmessage = TT => {
            let {
              data: NT
            } = TT;
            yT.onmessage = null, yT.onerror = null, "initDone" === NT.id ? wT(yT) : (yT.terminate(), dT(new Error(`Draco: ${"initError"===NT.id?NT.message:"the worker did not start"}`)))
          };
          const rT = NT.slice().buffer,
            xT = {
              id: "init",
              url: TT,
              wasmBinary: rT
            };
          yT.postMessage(xT, [rT])
        }))
      }))
    }

    function UT(TT) {
      const wT = DT.indexOf(TT); - 1 !== wT && DT.splice(wT, 1);
      const NT = MT.shift();
      NT && bT(NT)
    }

    function lT(TT, wT) {
      TT.busy = !0, TT.releaseTimer && (clearTimeout(TT.releaseTimer), TT.releaseTimer = null);
      TT.worker.then((NT => {
        const dT = uT++;
        NT.onmessage = yT => {
          let {
            data: rT
          } = yT;
          if (("decoded" === rT.id || "decodeError" === rT.id) && rT.seq === dT) {
            if (NT.onmessage = null, NT.onerror = null, "decoded" === rT.id) return fT.decodes++, wT.resolve({
              indices: rT.indices,
              attributes: rT.attributes,
              totalVertices: rT.totalVertices
            }), void(() => {
              const wT = MT.shift();
              wT ? lT(TT, wT) : (TT.busy = !1, TT.releaseTimer = setTimeout((() => {
                const wT = DT.indexOf(TT); - 1 !== wT && DT.splice(wT, 1), TT.worker.then((TT => {
                  TT.terminate()
                }))
              }), RT))
            })();
            NT.terminate(), wT.reject(new Error(rT.message)), UT(TT)
          }
        }, NT.onerror = dT => {
          NT.onmessage = null, NT.onerror = null, NT.terminate(), wT.reject(new Error(`Draco: the decode worker failed: ${dT.message}`)), UT(TT)
        };
        const yT = {
          id: "decode",
          seq: dT,
          data: wT.data,
          attributeIds: wT.attributeIds,
          expected: wT.expected
        };
        NT.postMessage(yT, [wT.data.buffer])
      }), (NT => {
        wT.reject(NT instanceof Error ? NT : new Error(String(NT))), UT(TT)
      }))
    }

    function bT(TT) {
      const wT = DT.find((TT => !TT.busy));
      if (wT) lT(wT, TT);
      else {
        if (kT ??= (0, WT.e)() ? 1 : function(TT, wT) {
            const NT = TT ? Math.max(1, Math.min(Math.floor(.5 * TT), 4)) : 1;
            return wT ? Math.min(NT, FT) : NT
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, mT.isMobile)()), DT.length < kT) {
          const wT = {
            worker: XT(),
            busy: !0,
            releaseTimer: null
          };
          return DT.push(wT), fT.mostWorkers = Math.max(fT.mostWorkers, DT.length), void lT(wT, TT)
        }
        MT.push(TT)
      }
    }

    function gT(TT, wT, NT) {
      return new Promise(((dT, yT) => {
        bT({
          data: new Int8Array(TT.buffer, TT.byteOffset, TT.byteLength).slice(),
          attributeIds: wT,
          expected: NT,
          resolve: dT,
          reject: yT
        })
      }))
    }
    var eT = NT(42658),
      LT = NT(42668),
      ET = NT(37634),
      iT = NT(37625);
    const cT = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function KT(TT) {
      const wT = (0, iT.g)(TT.byteLength);
      if (wT) throw new ET.o(wT);
      const {
        json: NT,
        bin: dT
      } = (0, ET.y)(TT), yT = (0, iT.e)(NT, dT);
      if (yT) throw new ET.o(yT);
      try {
        return function(TT, wT) {
          var NT, dT, yT, rT, xT, YT, GT, oT, VT, hT, mT, WT, BT, FT, RT;
          const ST = new Map,
            AT = NT => {
              let dT = ST.get(NT);
              if (!dT) {
                var yT;
                const rT = TT.bufferViews[NT],
                  xT = null !== (yT = rT.byteOffset) && void 0 !== yT ? yT : 0;
                dT = {
                  index: NT,
                  bytes: wT.subarray(xT, xT + rT.byteLength),
                  byteStride: rT.byteStride
                }, ST.set(NT, dT)
              }
              return dT
            },
            DT = new Map,
            MT = wT => {
              let NT = DT.get(wT);
              if (!NT) {
                var dT;
                const yT = TT.accessors[wT];
                NT = {
                  index: wT,
                  count: yT.count,
                  type: yT.type,
                  numComponents: ET.q[yT.type],
                  componentType: yT.componentType,
                  normalized: null !== (dT = yT.normalized) && void 0 !== dT && dT,
                  byteOffset: yT.byteOffset,
                  bufferView: void 0 === yT.bufferView ? null : AT(yT.bufferView),
                  min: yT.min,
                  max: yT.max
                }, DT.set(wT, NT)
              }
              return NT
            },
            uT = null !== (NT = null === (dT = TT.extensionsUsed) || void 0 === dT ? void 0 : dT.includes("KHR_draco_mesh_compression")) && void 0 !== NT && NT,
            fT = (null !== (yT = TT.meshes) && void 0 !== yT ? yT : []).map(((wT, NT) => {
              const dT = wT.primitives.map(((wT, NT) => {
                var dT, yT, rT;
                const xT = uT ? null === (dT = wT.extensions) || void 0 === dT ? void 0 : dT.KHR_draco_mesh_compression : void 0;
                let YT = null;
                const GT = [];
                if (xT) {
                  const NT = {
                    vertices: TT.accessors[wT.attributes.POSITION].count,
                    indices: void 0 === wT.indices ? 0 : TT.accessors[wT.indices].count,
                    components: {}
                  };
                  YT = {
                    bufferView: AT(xT.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: NT
                  };
                  for (const [dT, yT] of ET.i) {
                    const rT = xT.attributes[dT];
                    if (void 0 === rT) continue;
                    YT.attributeIds[yT] = rT;
                    const GT = wT.attributes[dT];
                    var oT;
                    if (void 0 !== GT) YT.normalized[yT] = null !== (oT = TT.accessors[GT].normalized) && void 0 !== oT && oT, NT.components[yT] = ET.q[TT.accessors[GT].type]
                  }
                } else
                  for (const [TT, VT] of ET.i) {
                    const NT = wT.attributes[TT];
                    void 0 !== NT && GT.push({
                      semantic: TT,
                      kind: VT,
                      accessor: MT(NT)
                    })
                  }
                return {
                  index: NT,
                  mode: null !== (yT = wT.mode) && void 0 !== yT ? yT : 4,
                  attributes: GT,
                  indices: xT || void 0 === wT.indices ? null : MT(wT.indices),
                  position: void 0 === wT.attributes.POSITION ? null : MT(wT.attributes.POSITION),
                  material: null !== (rT = wT.material) && void 0 !== rT ? rT : null,
                  draco: YT
                }
              }));
              return {
                index: NT,
                name: wT.name,
                primitives: dT,
                extras: wT.extras
              }
            })),
            kT = (null !== (rT = TT.nodes) && void 0 !== rT ? rT : []).map(((TT, wT) => {
              var NT, dT;
              return {
                index: wT,
                name: TT.name,
                children: null !== (NT = TT.children) && void 0 !== NT ? NT : [],
                mesh: null !== (dT = TT.mesh) && void 0 !== dT ? dT : null,
                translation: TT.translation,
                rotation: TT.rotation,
                scale: TT.scale,
                hasCamera: void 0 !== TT.camera,
                extras: TT.extras
              }
            })),
            XT = null !== (xT = null === (YT = TT.extensionsUsed) || void 0 === YT ? void 0 : YT.includes("KHR_materials_unlit")) && void 0 !== xT && xT,
            UT = null !== (GT = null === (oT = TT.extensionsUsed) || void 0 === oT ? void 0 : oT.includes("KHR_texture_transform")) && void 0 !== GT && GT,
            lT = (null !== (VT = TT.materials) && void 0 !== VT ? VT : []).map(((TT, wT) => {
              var NT, dT, yT, rT;
              const xT = TT.pbrMetallicRoughness,
                YT = null === xT || void 0 === xT ? void 0 : xT.baseColorTexture;
              return {
                index: wT,
                name: TT.name,
                extras: TT.extras,
                unlit: XT && void 0 !== (null === (NT = TT.extensions) || void 0 === NT ? void 0 : NT.KHR_materials_unlit),
                pbr: xT ? {
                  baseColorFactor: xT.baseColorFactor,
                  metallicFactor: xT.metallicFactor,
                  roughnessFactor: xT.roughnessFactor
                } : null,
                baseColorTexture: YT ? {
                  texture: YT.index,
                  transform: UT && (null === (dT = YT.extensions) || void 0 === dT ? void 0 : dT.KHR_texture_transform) || null
                } : null,
                emissiveFactor: TT.emissiveFactor,
                alphaMode: null !== (yT = TT.alphaMode) && void 0 !== yT ? yT : "OPAQUE",
                alphaCutoff: TT.alphaCutoff,
                doubleSided: null !== (rT = TT.doubleSided) && void 0 !== rT && rT
              }
            })),
            bT = (null !== (hT = TT.textures) && void 0 !== hT ? hT : []).map(((wT, NT) => {
              var dT, yT;
              const rT = void 0 === wT.sampler ? cT : {
                index: wT.sampler,
                ...null === (dT = TT.samplers) || void 0 === dT ? void 0 : dT[wT.sampler]
              };
              return {
                index: NT,
                sampler: {
                  index: rT.index,
                  magFilter: rT.magFilter,
                  minFilter: rT.minFilter,
                  wrapS: rT.wrapS,
                  wrapT: rT.wrapT
                },
                image: null !== (yT = wT.source) && void 0 !== yT ? yT : -1
              }
            })),
            gT = (null !== (mT = TT.images) && void 0 !== mT ? mT : []).map(((TT, wT) => ({
              index: wT,
              name: TT.name,
              mimeType: TT.mimeType,
              bufferView: AT(TT.bufferView)
            }))),
            eT = null !== (WT = (0, ET.v)(TT)) && void 0 !== WT ? WT : 0;
          return {
            json: TT,
            rootNodes: null !== (BT = null === (FT = TT.scenes) || void 0 === FT || null === (RT = FT[eT]) || void 0 === RT ? void 0 : RT.nodes) && void 0 !== BT ? BT : [],
            nodes: kT,
            meshes: fT,
            materials: lT,
            textures: bT,
            images: gT
          }
        }(NT, dT)
      } catch (rT) {
        throw rT instanceof ET.k ? rT : new ET.k(`reading the GLB failed: ${rT instanceof Error?rT.message:String(rT)}`)
      }
    }
    async function jT(TT, wT) {
      var NT, dT;
      const yT = TT.draco;
      if (!yT) throw new ET.k("not a Draco primitive");
      let rT;
      try {
        rT = await wT(yT.bufferView.bytes, yT.attributeIds, yT.expected)
      } catch (oT) {
        throw new ET.k(`Draco decoding failed: ${oT instanceof Error?oT.message:String(oT)}`)
      }
      const {
        vertices: xT,
        indices: YT,
        components: GT
      } = yT.expected;
      if (rT.totalVertices !== xT || (null !== (NT = null === (dT = rT.indices) || void 0 === dT ? void 0 : dT.length) && void 0 !== NT ? NT : 0) !== YT || rT.attributes.some((TT => TT.size !== GT[TT.kind] || TT.data.length !== xT * TT.size))) throw new ET.k("Draco decoding gave other counts than the accessors declare");
      for (const VT of rT.attributes) {
        const TT = yT.normalized[VT.kind];
        void 0 !== TT && (VT.normalized = TT)
      }
      return rT
    }
    const PT = new WeakMap;

    function qT(TT, wT) {
      var NT;
      const dT = null !== (NT = PT.get(TT)) && void 0 !== NT ? NT : wT(TT);
      return PT.set(TT, dT), dT
    }

    function zT(TT) {
      const wT = TT.bufferView,
        NT = 5125 === TT.componentType ? Uint32Array : Uint16Array,
        dT = wT.bytes.buffer,
        yT = wT.bytes.byteOffset + (TT.byteOffset || 0);
      return yT % NT.BYTES_PER_ELEMENT !== 0 ? new NT(dT.slice(yT, yT + TT.count * NT.BYTES_PER_ELEMENT), 0) : new NT(dT, yT, TT.count)
    }

    function sT(TT, wT) {
      if (TT.min && TT.max) return [new Float64Array(TT.min), new Float64Array(TT.max)];
      const NT = wT.find((TT => {
          let {
            kind: wT
          } = TT;
          return "position" === wT
        })),
        dT = NT ? (0, LT.i)(NT, TT.count) : new Float32Array(0);
      return (0, LT.p)(dT.length / 3, ((TT, wT) => dT[3 * TT + wT]))
    }

    function aT(TT) {
      const wT = TT.attributes.map((TT => {
          var wT, NT;
          let {
            kind: dT,
            accessor: yT
          } = TT;
          const {
            bufferView: rT,
            numComponents: xT
          } = yT;
          if (!rT) {
            return {
              kind: dT,
              data: qT(yT, (() => new Float32Array(xT * yT.count))),
              offset: 0,
              stride: 4 * xT,
              components: xT,
              glType: 5126,
              isNormalized: !1
            }
          }
          const YT = null !== (wT = rT.byteStride) && void 0 !== wT ? wT : xT * ET.b[yT.componentType];
          return {
            kind: dT,
            data: rT.bytes,
            offset: null !== (NT = yT.byteOffset) && void 0 !== NT ? NT : 0,
            stride: YT,
            components: xT,
            glType: yT.componentType,
            isNormalized: yT.normalized
          }
        })),
        NT = TT.indices,
        dT = NT && qT(NT, zT),
        yT = TT.position;
      return new LT.h(wT, dT, yT.count, ...sT(yT, wT))
    }
    const pT = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function nT(TT, wT) {
      const NT = wT.attributes.map((TT => {
        let {
          kind: wT,
          data: NT,
          size: dT,
          byteOffset: yT,
          byteStride: rT,
          normalized: xT
        } = TT;
        return {
          kind: wT,
          data: NT,
          offset: yT,
          stride: rT,
          components: dT,
          glType: 5120 + pT.indexOf(NT.constructor),
          isNormalized: xT
        }
      }));
      return new LT.h(NT, wT.indices, wT.totalVertices, ...sT(TT.position, NT))
    }

    function vT(TT) {
      const wT = TT.lastIndexOf("/");
      return wT < 0 ? TT : TT.substring(wT + 1)
    }

    function JT(TT) {
      const wT = TT.lastIndexOf("/");
      return wT < 0 ? "" : TT.substring(0, wT + 1)
    }

    function OT(TT) {
      return TT.name || `node${TT.index}`
    }
    const CT = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      ZT = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      IT = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function tT(TT) {
      var wT, NT, dT, yT;
      const rT = null !== (wT = TT.minFilter) && void 0 !== wT ? wT : 9987;
      return 9729 === (null !== (NT = TT.magFilter) && void 0 !== NT ? NT : 9729) ? null !== (dT = ZT[rT]) && void 0 !== dT ? dT : 3 : null !== (yT = IT[rT]) && void 0 !== yT ? yT : 4
    }
    const QT = {
      33071: 0,
      33648: 2
    };

    function HT(TT) {
      var wT;
      return null !== (wT = QT[null !== TT && void 0 !== TT ? TT : 10497]) && void 0 !== wT ? wT : 1
    }

    function Tw(TT) {
      return 9728 === TT.minFilter || 9729 === TT.minFilter
    }

    function ww(TT) {
      var wT, NT, dT;
      const yT = Float64Array.from(null !== (wT = TT.scale) && void 0 !== wT ? wT : [1, 1, 1]);
      return TT.hasCamera && (yT[0] = -1), {
        translation: Float64Array.from(null !== (NT = TT.translation) && void 0 !== NT ? NT : [0, 0, 0]),
        rotation: Float64Array.from(null !== (dT = TT.rotation) && void 0 !== dT ? dT : [0, 0, 0, 1]),
        scale: yT
      }
    }

    function Nw(TT, wT) {
      let {
        translation: NT,
        rotation: dT,
        scale: yT
      } = TT;
      const rT = new Float32Array(16);
      return (0, eT.b)(yT, 0, dT, 0, NT, 0, rT), wT && (0, eT.i)(rT, wT, 0, rT), rT
    }
    class dw {
      constructor(TT, wT, NT, dT) {
        this.model = TT, this.decode = wT, this.fileInfo = NT, this.uniqueRootUrl = dT, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const yT = new Set,
          rT = (wT, NT) => {
            const dT = TT.nodes[wT];
            if (this.parents.has(dT)) throw new ET.k(`/nodes/${wT}: Invalid recursive node hierarchy`);
            this.parents.set(dT, NT);
            const xT = null === dT.mesh ? [] : TT.meshes[dT.mesh].primitives,
              YT = xT.map((TT => {
                const wT = xT.length > 1;
                return {
                  name: wT ? `${OT(dT)}_primitive${TT.index}` : OT(dT),
                  node: dT,
                  primitive: TT,
                  part: wT,
                  geometry: null
                }
              }));
            this.uses.set(dT, YT);
            const GT = null !== dT.mesh && yT.has(dT.mesh);
            yT.add(dT.mesh), this.own.set(dT, GT ? [] : YT);
            for (const TT of dT.children) rT(TT, dT)
          };
        for (const xT of TT.rootNodes) rT(xT, null);
        this.primitives = TT.nodes.flatMap((TT => {
          var wT;
          return null !== (wT = this.own.get(TT)) && void 0 !== wT ? wT : []
        }))
      }
      decodeGeometries() {
        const TT = new Map;
        return Promise.all(this.primitives.map((async wT => {
          const {
            primitive: NT
          } = wT, dT = NT.draco;
          let yT = dT ? TT.get(dT.bufferView.index) : Promise.resolve(aT(NT));
          yT || (yT = jT(NT, this.decode).then((TT => nT(NT, TT))), TT.set(dT.bufferView.index, yT)), wT.geometry = await yT
        })))
      }
      parentOf(TT) {
        var wT;
        return null !== (wT = this.parents.get(TT)) && void 0 !== wT ? wT : null
      }
      meshesUnder(TT) {
        const wT = this.model.nodes.filter((TT => this.uses.has(TT)));
        for (const dT of wT) {
          const wT = this.uses.get(dT),
            NT = wT.find((wT => wT.name === TT));
          if (NT) return 1 === wT.length ? this.subtree(dT) : this.own.get(dT).includes(NT) ? [NT] : []
        }
        const NT = wT.find((wT => 1 !== this.uses.get(wT).length && OT(wT) === TT));
        return NT ? this.subtree(NT) : null
      }
      subtree(TT) {
        return [...this.own.get(TT), ...TT.children.flatMap((TT => this.subtree(this.model.nodes[TT])))]
      }
      worldMatrix(TT, wT, NT) {
        let dT = Nw(ww(wT ? CT : {}), null);
        const yT = [];
        for (let xT = TT.part ? TT.node : this.parentOf(TT.node); xT; xT = this.parentOf(xT)) yT.unshift(xT);
        for (const xT of yT) dT = Nw(ww(xT), dT);
        const rT = ww(TT.part ? {} : TT.node);
        return void 0 !== NT && rT.scale.fill(NT), Nw(rT, dT)
      }
      floats(TT) {
        const {
          vertexAttributes: wT,
          vertexCount: NT
        } = TT.geometry;
        return new Map(wT.map((TT => [TT.kind, (0, LT.i)(TT, NT)])))
      }
      imageUrl(TT) {
        return function(TT, wT, NT) {
          let {
            name: dT
          } = wT;
          return `data:${TT}${dT}#image${NT}`
        }(this.uniqueRootUrl, this.fileInfo, TT)
      }
      textureDesc(TT, wT) {
        var NT;
        let {
          texture: dT,
          transform: yT
        } = TT;
        const {
          sampler: rT,
          image: xT
        } = this.model.textures[dT], {
          bufferView: YT,
          mimeType: GT,
          name: oT
        } = this.model.images[xT], VT = yT && {
          ...yT.offset ? {
            uOffset: yT.offset[0],
            vOffset: yT.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...yT.rotation ? {
            wAng: -yT.rotation
          } : {},
          ...yT.scale ? {
            uScale: yT.scale[0],
            vScale: yT.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(xT),
          noMipmap: Tw(rT),
          invertY: !1,
          samplingMode: tT(rT),
          data: {
            bytes: YT.bytes,
            mimeType: GT,
            label: oT,
            context: `/textures/${dT}`
          },
          sets: {
            wrapU: HT(rT.wrapS),
            wrapV: HT(rT.wrapT),
            ...VT,
            coordinatesIndex: null !== (NT = null === yT || void 0 === yT ? void 0 : yT.texCoord) && void 0 !== NT ? NT : 0,
            hasAlpha: wT
          }
        }
      }
    }
    async function yw(TT, wT, NT, dT, yT, rT) {
      let xT = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const YT = function(TT, wT, NT) {
          return "string" !== typeof wT ? {
            url: "",
            rootUrl: TT,
            name: NT()
          } : wT ? wT.startsWith("data:") ? {
            url: wT,
            rootUrl: TT,
            name: ""
          } : TT ? {
            url: TT + wT,
            rootUrl: TT,
            name: wT
          } : {
            url: wT,
            rootUrl: JT(wT),
            name: vT(wT)
          } : {
            url: TT,
            rootUrl: JT(TT),
            name: vT(TT)
          }
        }(NT, TT, yT),
        GT = {};
      wT.addPendingData(GT);
      try {
        const NT = KT(await async function(TT, wT) {
            return "string" !== typeof wT ? wT : TT.url.startsWith("data:") ? (0, ET.t)(TT.url) : await (0, ET.u)(TT.url)
          }(YT, TT)),
          GT = new dw(NT, dT, YT, function(TT, wT) {
            let {
              rootUrl: NT,
              name: dT
            } = TT;
            return !NT.startsWith("file:") && dT ? NT : `${NT}${wT()}/`
          }(YT, yT));
        return await rT(GT), wT.importedMeshesFiles && (wT.loadingPluginName = "JC", xT && wT.importedMeshesFiles.push(YT.url)), GT
      } finally {
        wT.removePendingData(GT)
      }
    }
    var rw = NT(42712),
      xw = NT(42632),
      Yw = NT(42963);

    function Gw(TT) {
      if (null === TT || void 0 === TT || !TT.min || !TT.max) return null;
      const [wT, NT, dT] = TT.min, [yT, rT, xT] = TT.max, {
        BoundingInfo: YT,
        sE: GT
      } = (0, rw.c)();
      return new YT(new GT(wT, NT, dT), new GT(yT, rT, xT))
    }

    function ow(TT) {
      (0, xw.f)(TT) || (TT.geometry && TT.geometry.useBoundingInfoFromGeometry ? TT._updateBoundingInfo() : TT.refreshBoundingInfo(!0, !0))
    }
    class Vw {
      constructor(TT, wT) {
        this.AN = TT, this.decode = wT, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(TT) {
        let wT = this.viewData.get(TT.index);
        return wT || (wT = this.bufferData.then((() => TT.bytes)), this.viewData.set(TT.index, wT)), wT
      }
      viewBuffer(TT) {
        let wT = this.viewBuffers.get(TT.index);
        return wT || (wT = this.viewBytes(TT).then((TT => new((0, rw.c)().Uh)(this.AN.bS(), TT, !1))), this.viewBuffers.set(TT.index, wT)), wT
      }
      vertexBuffer(TT, wT) {
        const {
          kind: NT,
          data: dT
        } = wT, yT = `${TT.index}:${NT}`;
        let rT = this.vertexBuffers.get(yT);
        if (!rT) {
          const xT = TT.bufferView;
          rT = xT ? this.viewBuffer(xT).then((TT => this.layoutVertexBuffer(TT, wT))) : Promise.resolve(dT).then((TT => new((0, rw.c)().VertexBuffer)(this.AN.bS(), TT, NT, !1))), this.vertexBuffers.set(yT, rT)
        }
        return rT
      }
      layoutVertexBuffer(TT, wT) {
        let {
          kind: NT,
          offset: dT,
          stride: yT,
          components: rT,
          glType: xT,
          isNormalized: YT
        } = wT;
        const GT = this.AN.bS();
        return new((0, rw.c)().VertexBuffer)(GT, TT, NT, !1, void 0, yT, void 0, dT, rT, xT, YT, !0, void 0, !0)
      }
      load(TT, wT, NT) {
        const dT = (0, xw.f)(NT),
          yT = TT => {
            dT || (NT._delayInfo = NT._delayInfo || [], -1 === NT._delayInfo.indexOf(TT) && NT._delayInfo.push(TT))
          },
          rT = wT.draco;
        if (rT) {
          for (const TT in rT.attributeIds) yT(TT);
          let xT = this.dracoGeometry.get(rT.bufferView.index);
          return xT || (xT = this.viewBytes(rT.bufferView).then((async () => {
            let yT;
            try {
              yT = await jT(wT, this.decode)
            } catch (GT) {
              throw new ET.k(`${TT}: ${GT instanceof Error?GT.message:String(GT)}`)
            }
            const rT = nT(wT, yT);
            if (dT) return rT;
            const xT = Gw(wT.position),
              YT = new((0, rw.c)().MirroredGeometry)(NT.name, this.AN);
            xT && (YT._boundingInfo = xT, YT.useBoundingInfoFromGeometry = !0), rT.indexData && YT.setIndices(rT.indexData);
            for (const TT of rT.vertexAttributes) YT.setVerticesBuffer(this.layoutVertexBuffer(TT.data, TT), rT.vertexCount);
            return YT.link(rT), YT
          })), this.dracoGeometry.set(rT.bufferView.index, xT)), xT
        }
        const xT = [],
          YT = aT(wT);
        if (dT) return NT.isUnIndexed = !YT.indexData, NT.hasVertexAlpha = (0, Yw.e)(wT), Promise.resolve(YT);
        const GT = new((0, rw.c)().MirroredGeometry)(NT.name, this.AN),
          {
            indexData: oT
          } = YT;
        oT ? xT.push(this.viewBytes(wT.indices.bufferView).then((() => {
          GT.setIndices(oT)
        }))) : NT.isUnIndexed = !0;
        for (const [VT, {
            kind: hT,
            accessor: mT
          }] of wT.attributes.entries()) yT(hT), xT.push(this.vertexBuffer(mT, YT.vertexAttributes[VT]).then((TT => {
          if ("position" === TT.getKind()) {
            const TT = Gw(mT);
            TT && (GT._boundingInfo = TT, GT.useBoundingInfoFromGeometry = !0)
          }
          GT.setVerticesBuffer(TT, YT.vertexCount)
        })));
        return (0, Yw.e)(wT) && (NT.hasVertexAlpha = !0), Promise.all(xT).then((() => (GT.link(YT), GT)))
      }
    }
    var hw, mw = NT(42580),
      Ww = NT(41699),
      Bw = NT(42887),
      Fw = NT(42504),
      Rw = NT(42562),
      Sw = NT(3200),
      Aw = NT(42538);

    function Dw(TT, wT) {
      TT.metadata = TT.metadata || {};
      const NT = TT._internalMetadata = TT._internalMetadata || {},
        dT = NT.JC = NT.JC || {};
      (dT.pointers = dT.pointers || []).push(wT)
    }

    function Mw(TT, wT) {
      if (wT && Object.keys(wT).length > 0) {
        const NT = TT.metadata = TT.metadata || {};
        (NT.JC = NT.JC || {}).extras = wT
      }
    }

    function uw(TT, wT) {
      wT.position = TT.translation ? Ww.m.FromArray(TT.translation) : Ww.m.Zero(), wT.rotationQuaternion = TT.rotation ? Ww.h.FromArray(TT.rotation) : Ww.h.Identity(), wT.Ih = TT.scale ? Ww.m.FromArray(TT.scale) : Ww.m.One()
    }
    class fw {
      constructor(TT, wT) {
        if (this.AN = TT, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, wT) {
          const wT = TT.bS(),
            NT = TT.hTT.add((() => {
              this.dispose()
            })),
            dT = wT.FdT.add((() => {
              for (const TT of [...this.geometries, ...this.meshes, ...this.textures]) TT._rebuild()
            }));
          this.release = () => {
            TT.hTT.remove(NT), wT.FdT.remove(dT)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const TT of this.meshes) this.AN.AdT(TT);
          for (const TT of this.materials) this.AN.addMaterial(TT);
          for (const TT of this.geometries) this.AN.addGeometry(TT);
          for (const TT of this.transformNodes) this.AN.addTransformNode(TT);
          for (const TT of this.textures) this.AN.addTexture(TT)
        }
      }
      dispose() {
        var TT;
        for (const wT of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const TT of wT.slice()) TT.dispose();
          wT.length = 0
        }
        null === (TT = this.release) || void 0 === TT || TT.call(this), this.release = null
      }
    }
    class kw {
      constructor(TT, wT, NT, dT, yT, rT, xT) {
        this.asset = TT, this.AN = wT, this.tree = NT, this.geometryData = yT, this.materials = rT, this.lite = xT, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = dT ? NT : null
      }
      create(TT) {
        if (this.lite) return TT();
        const wT = this.AN;
        wT._blockEntityCollection = !!this.container;
        try {
          const wT = TT();
          return this.container && (wT._parentContainer = this.container), wT
        } finally {
          wT._blockEntityCollection = !1
        }
      }
      node(TT, wT) {
        return this.create((() => this.lite ? wT ? (0, Bw.b)(this.lite, TT) : (0, Bw.h)(this.lite, TT) : wT ? new((0, rw.c)().Mesh)(TT, this.AN) : new((0, rw.c)().TransformNode)(TT, this.AN)))
      }
      async load() {
        var TT;
        this.asset.model.json.nodes && this.createRoot();
        const wT = this.lite ? null : this.AN,
          NT = null !== (TT = null === wT || void 0 === wT ? void 0 : wT.blockMaterialDirtyMechanism) && void 0 !== TT && TT;
        let dT;
        wT && (wT.blockMaterialDirtyMechanism = !0);
        try {
          dT = this.loadScene()
        } finally {
          null === wT || void 0 === wT || wT._forceBlockMaterialDirtyMechanism(NT)
        }
        await dT;
        const {
          root: yT,
          tree: rT
        } = this;
        yT && (yT.PU(!0), rT.meshes.push(yT), rT.rootNodes.push(yT));
        for (const YT of this.asset.model.nodes) {
          const TT = this.nodeObjects.get(YT.index);
          TT && ["TransformNode", "LiteNode"].includes(TT.getClassName()) && rT.transformNodes.push(TT);
          for (const wT of null !== (xT = this.nodePrimitives.get(YT.index)) && void 0 !== xT ? xT : []) {
            var xT;
            rT.meshes.push(wT);
            const TT = wT.geometry;
            TT && !rT.geometries.includes(TT) && rT.geometries.push(TT)
          }
        }
      }
      createRoot() {
        const TT = this.node("__root__", !0);
        this.root = TT, TT.PU(!1), this.AN.useRightHandedSystem || uw(CT, TT)
      }
      loadScene() {
        const TT = [];
        for (const wT of this.asset.model.rootNodes) TT.push(this.loadNode(this.asset.model.nodes[wT], (TT => {
          TT.parent = this.root
        })));
        return TT.push(Promise.resolve()), Promise.all(TT).then((() => {}))
      }
      loadNode(TT, wT) {
        const NT = `/nodes/${TT.index}`,
          dT = [],
          yT = yT => {
            if (Dw(yT, NT), uw(TT, yT), TT.hasCamera && !this.AN.useRightHandedSystem) {
              const {
                Ih: TT
              } = yT;
              TT.set(-1, TT.y, TT.z)
            }
            for (const wT of TT.children) dT.push(this.loadNode(this.asset.model.nodes[wT], (TT => {
              TT.parent = yT
            })));
            (NT => {
              Mw(NT, TT.extras), wT(NT)
            })(yT)
          };
        if (null === TT.mesh) {
          const wT = this.node(OT(TT), !1);
          this.nodeObjects.set(TT.index, wT), yT(wT)
        } else {
          const wT = this.asset.model.meshes[TT.mesh];
          dT.push(this.loadMesh(`/meshes/${wT.index}`, TT, wT, yT))
        }
        return Promise.all(dT).then((() => {
          for (const NT of null !== (wT = this.nodePrimitives.get(TT.index)) && void 0 !== wT ? wT : []) {
            var wT;
            ow(NT)
          }
          return this.nodeObjects.get(TT.index)
        }))
      }
      loadMesh(TT, wT, NT, dT) {
        const yT = [],
          rT = OT(wT);
        if (1 === NT.primitives.length) {
          const dT = NT.primitives[0];
          yT.push(this.loadPrimitive(`${TT}/primitives/${dT.index}`, rT, dT, (TT => {
            this.nodeObjects.set(wT.index, TT), this.nodePrimitives.set(wT.index, [TT])
          })))
        } else {
          const dT = this.node(rT, !1);
          this.nodeObjects.set(wT.index, dT);
          const xT = [];
          this.nodePrimitives.set(wT.index, xT);
          for (const wT of NT.primitives) yT.push(this.loadPrimitive(`${TT}/primitives/${wT.index}`, `${rT}_primitive${wT.index}`, wT, (TT => {
            TT.parent = dT, xT.push(TT)
          })))
        }
        const xT = this.nodeObjects.get(wT.index);
        return dT(xT), Promise.all(yT).then((() => xT))
      }
      loadPrimitive(TT, wT, NT, dT) {
        const yT = [],
          rT = this.node(wT, !0);
        if (rT.sideOrientation = this.AN.useRightHandedSystem ? Fw.b.CounterClockWiseSideOrientation : Fw.b.ClockWiseSideOrientation, yT.push(this.geometryData.load(TT, NT, rT).then((TT => {
            if ((0, xw.f)(rT)) {
              var wT, NT;
              const dT = TT;
              rT.replaceModel(dT, Int32Array.of(0, null !== (wT = null === (NT = dT.indexData) || void 0 === NT ? void 0 : NT.length) && void 0 !== wT ? wT : dT.vertexCount, 0, dT.vertexCount))
            } else this.create((() => (TT.applyToMesh(rT), TT)))
          }))), this.materials) {
          const TT = 0 === NT.mode ? Fw.b.PointListDrawMode : Fw.b.TriangleFillMode,
            wT = null === NT.material ? null : this.asset.model.materials[NT.material];
          yT.push(this.loadMaterial(wT, TT, (TT => {
            rT.material = TT
          })))
        }
        return Dw(rT, TT), dT(rT), Promise.all(yT).then((() => rT))
      }
      loadMaterial(TT, wT, NT) {
        var dT;
        const yT = `${null!==(dT=null===TT||void 0===TT?void 0:TT.index)&&void 0!==dT?dT:"default"}:${wT}`;
        let rT = this.materialData.get(yT);
        return rT || (rT = this.createMaterial(TT, wT), this.materialData.set(yT, rT)), NT(rT.material), rT.promise
      }
      createMaterial(TT, wT) {
        const NT = TT ? TT.name || `material${TT.index}` : "__GLTFLoader._default",
          {
            style: dT,
            unlit: yT
          } = this.materials;
        let rT;
        const xT = this.create((() => {
          const xT = (0, Aw.d)({
            name: NT,
            AN: this.AN,
            sets: {
              ...(0, Yw.d)(this.asset, TT, dT, yT),
              fillMode: wT
            },
            unrendered: !0
          });
          return rT = xT.model, xT.mirror
        }));
        let YT = Promise.resolve();
        if (TT) {
          const wT = `/materials/${TT.index}`,
            dT = rT.diffuseTexture;
          if (dT && !dT.mirror) YT = new Promise((TT => setTimeout(TT)));
          else if (dT) {
            const yT = dT.mirror;
            yT._parentContainer = this.container, yT.name = `${NT} (Base Color)`, Dw(yT, `${wT}${TT.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(yT), YT = (0, Rw.m)(dT)
          }
          Mw(xT, TT.extras), Dw(xT, wT)
        }
        return this.tree.materials.push(xT), {
          material: xT,
          promise: YT
        }
      }
    }

    function Xw() {
      mw.d.dracoDecodes = fT.decodes, mw.d.dracoWorkersStarted = fT.workersStarted, mw.d.dracoMostWorkers = fT.mostWorkers
    }
    async function Uw(TT, wT, NT, yT, rT) {
      try {
        return await async function(TT, wT, NT, yT, rT, xT) {
          var YT;
          let GT;
          const oT = null === (YT = (0, Sw.e)()) || void 0 === YT ? void 0 : YT.Hh,
            VT = null !== oT && void 0 !== oT && oT.oq && wT === oT.dTT() ? oT : null,
            hT = rT && !VT;
          return await yw(TT, wT, NT, yT, dT.c, (TT => (GT = new fw(wT, hT), new kw(TT, wT, GT, hT, new Vw(wT, yT), xT, VT).load())), !rT), GT
        }(TT, wT, NT, gT, yT, rT)
      } finally {
        Xw()
      }
    }
    async function lw(TT, wT, NT, yT) {
      try {
        return await yw(TT, wT, NT, gT, dT.c, (TT => yT(TT, new Vw(wT, gT))))
      } finally {
        Xw()
      }
    }
    hw = YT, ST || (ST = {
      scriptUrl: new URL(hw.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(hw.wasmBinaryUrl, location.href).href
    })
  },
  39531: TT => {
    TT.exports = function(TT, wT, NT, dT) {
      var yT = self || window;
      try {
        try {
          var rT;
          try {
            rT = new yT.Blob([TT])
          } catch (oT) {
            (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
          }
          var xT = yT.URL || yT.webkitURL,
            YT = xT.createObjectURL(rT),
            GT = new yT[wT](YT, NT);
          return xT.revokeObjectURL(YT), GT
        } catch (oT) {
          return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
        }
      } catch (oT) {
        if (!dT) throw Error("Inline worker is not supported");
        return new yT[wT](dT, NT)
      }
    }
  },
  63986: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  63980: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);