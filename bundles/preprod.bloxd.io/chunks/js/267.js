export const id = 267;
export const ids = [267];
export const modules = {
  57566: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      loadGlbAsset: () => YJ,
      loadGlbTree: () => aJ
    });
    var AP = RP(41835),
      fP = RP(832),
      sP = RP(1462);

    function SP(PP) {
      return (0, fP.isThroughDiscordProxy)() ? `https://${sP.d.discordDomain}/${PP.href}` : PP.href
    }
    const GP = {
      scriptUrl: SP(new RP.U(RP(57571))),
      wasmBinaryUrl: SP(new RP.U(RP(57575)))
    };
    var lP = RP(3042),
      wP = RP(39393),
      IP = RP.n(wP);

    function gP() {
      return IP()('(()=>{class PP extends Error{}function JP(JP,RP){const AP=JP._malloc(RP);if(0===AP)throw new PP(`Draco: the decoder\'s heap refused ${RP} bytes`);return AP}function RP(RP,AP,fP,sP){let SP=null,GP=null,lP=null;try{SP=new RP.Decoder,GP=new RP.DecoderBuffer,GP.Init(AP,AP.byteLength);let wP=0;const IP=SP.GetEncodedGeometryType(GP);if(IP===RP.TRIANGULAR_MESH){const JP=new RP.Mesh;lP=JP;const AP=SP.DecodeBufferToMesh(GP,JP);if(!AP.ok()||0===JP.ptr)throw new PP(AP.error_msg());wP=3*JP.num_faces()}else{if(IP!==RP.POINT_CLOUD)throw new PP(`Draco: Cannot decode invalid geometry type ${IP}`);{const JP=new RP.PointCloud;lP=JP;const AP=SP.DecodeBufferToPointCloud(GP,JP);if(!AP.ok()||!JP.ptr)throw new PP(AP.error_msg())}}const gP=lP.num_points();if(gP!==sP.vertices||wP!==sP.indices)throw new PP(`Draco: decoded ${gP} vertices and ${wP} indices, the accessors declare ${sP.vertices} and ${sP.indices}`);const jP=function(PP){return{[PP.DT_FLOAT32]:Float32Array,[PP.DT_INT8]:Int8Array,[PP.DT_INT16]:Int16Array,[PP.DT_INT32]:Int32Array,[PP.DT_UINT8]:Uint8Array,[PP.DT_UINT16]:Uint16Array,[PP.DT_UINT32]:Uint32Array}}(RP),vP=[];for(const JP of Object.keys(fP)){const RP=fP[JP],AP=sP.components[JP],GP=SP.GetAttributeByUniqueId(lP,RP);if(!GP||0===GP.ptr)throw new PP(`Draco: no attribute with id ${RP} (${JP})`);const wP=GP.data_type();if(!jP[wP])throw new PP(`Draco: Cannot decode invalid data type ${wP}`);if(GP.num_components()!==AP)throw new PP(`Draco: ${JP} decodes to ${GP.num_components()} components, its accessor declares ${AP}`);vP.push([JP,GP,jP[wP]])}let yP=null;if(IP===RP.TRIANGULAR_MESH){const PP=4*wP,AP=JP(RP,PP);try{SP.GetTrianglesUInt32Array(lP,PP,AP),yP=new Uint32Array(wP),yP.set(new Uint32Array(RP.HEAPF32.buffer,AP,wP))}finally{RP._free(AP)}}const zP=[];for(const[PP,AP,fP]of vP){const sP=AP.num_components(),GP=gP*sP,wP=GP*fP.BYTES_PER_ELEMENT,IP=JP(RP,wP);try{SP.GetAttributeDataArrayForAllPoints(lP,AP,AP.data_type(),wP,IP),zP.push({kind:PP,data:new fP(RP.HEAPF32.buffer,IP,GP).slice(),size:sP,byteOffset:AP.byte_offset(),byteStride:AP.byte_stride(),normalized:AP.normalized()})}finally{RP._free(IP)}}return{indices:yP,attributes:zP,totalVertices:gP}}finally{lP&&RP.destroy(lP),GP&&RP.destroy(GP),SP&&RP.destroy(SP)}}const AP=self;let fP=null;self.onmessage=PP=>{let{data:JP}=PP;if("init"===JP.id){try{importScripts(JP.url),fP=DracoDecoderModule({wasmBinary:JP.wasmBinary}),AP.postMessage({id:"initDone"})}catch(wP){AP.postMessage({id:"initError",message:wP instanceof Error?wP.message:String(wP)})}return}const{seq:sP,data:SP,attributeIds:GP,expected:lP}=JP;fP?fP.then((PP=>{try{const JP=RP(PP,SP,GP,lP),fP=JP.attributes.map((PP=>PP.data.buffer));JP.indices&&fP.push(JP.indices.buffer),AP.postMessage({id:"decoded",seq:sP,...JP},fP)}catch(wP){AP.postMessage({id:"decodeError",seq:sP,message:wP instanceof Error?wP.message:String(wP)})}}),(PP=>{AP.postMessage({id:"decodeError",seq:sP,message:PP instanceof Error?PP.message:String(PP)})})):AP.postMessage({id:"decodeError",seq:sP,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, RP.p + "dracoDecode.worker.23b3168a.worker.js")
    }
    var jP = RP(115),
      vP = RP(5993),
      yP = RP(1020);
    const zP = 2;
    const pP = 1e3;
    let xP = null,
      LP = null;
    const HP = [],
      ZP = [];
    let nP = 0;
    const DP = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let TP = null;

    function hP() {
      if (!xP) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: PP,
        wasmBinaryUrl: JP
      } = xP;
      return LP ??= (0, lP.G)(JP), LP.catch((() => {
        LP = null
      })), DP.workersStarted++, Promise.all([LP, (0, yP.m)()]).then((JP => {
        let [RP] = JP;
        return new Promise(((JP, AP) => {
          const fP = new gP;
          fP.onerror = PP => {
            fP.onmessage = null, fP.onerror = null, fP.terminate(), AP(new Error("Draco: the decode worker failed to start" + (PP.message ? `: ${PP.message}` : " (its script did not load)")))
          }, fP.onmessage = PP => {
            let {
              data: RP
            } = PP;
            fP.onmessage = null, fP.onerror = null, "initDone" === RP.id ? JP(fP) : (fP.terminate(), AP(new Error(`Draco: ${"initError"===RP.id?RP.message:"the worker did not start"}`)))
          };
          const sP = RP.slice().buffer,
            SP = {
              id: "init",
              url: PP,
              wasmBinary: sP
            };
          fP.postMessage(SP, [sP])
        }))
      }))
    }

    function aP(PP) {
      const JP = HP.indexOf(PP); - 1 !== JP && HP.splice(JP, 1);
      const RP = ZP.shift();
      RP && iP(RP)
    }

    function YP(PP, JP) {
      PP.busy = !0, PP.releaseTimer && (clearTimeout(PP.releaseTimer), PP.releaseTimer = null);
      PP.worker.then((RP => {
        const AP = nP++;
        RP.onmessage = fP => {
          let {
            data: sP
          } = fP;
          if (("decoded" === sP.id || "decodeError" === sP.id) && sP.seq === AP) {
            if (RP.onmessage = null, RP.onerror = null, "decoded" === sP.id) return DP.decodes++, JP.resolve({
              indices: sP.indices,
              attributes: sP.attributes,
              totalVertices: sP.totalVertices
            }), void(() => {
              const JP = ZP.shift();
              JP ? YP(PP, JP) : (PP.busy = !1, PP.releaseTimer = setTimeout((() => {
                const JP = HP.indexOf(PP); - 1 !== JP && HP.splice(JP, 1), PP.worker.then((PP => {
                  PP.terminate()
                }))
              }), pP))
            })();
            RP.terminate(), JP.reject(new Error(sP.message)), aP(PP)
          }
        }, RP.onerror = AP => {
          RP.onmessage = null, RP.onerror = null, RP.terminate(), JP.reject(new Error(`Draco: the decode worker failed: ${AP.message}`)), aP(PP)
        };
        const fP = {
          id: "decode",
          seq: AP,
          data: JP.data,
          attributeIds: JP.attributeIds,
          expected: JP.expected
        };
        RP.postMessage(fP, [JP.data.buffer])
      }), (RP => {
        JP.reject(RP instanceof Error ? RP : new Error(String(RP))), aP(PP)
      }))
    }

    function iP(PP) {
      const JP = HP.find((PP => !PP.busy));
      if (JP) YP(JP, PP);
      else {
        if (TP ??= (0, vP.f)() ? 1 : function(PP, JP) {
            const RP = PP ? Math.max(1, Math.min(Math.floor(.5 * PP), 4)) : 1;
            return JP ? Math.min(RP, zP) : RP
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, jP.isMobile)()), HP.length < TP) {
          const JP = {
            worker: hP(),
            busy: !0,
            releaseTimer: null
          };
          return HP.push(JP), DP.mostWorkers = Math.max(DP.mostWorkers, HP.length), void YP(JP, PP)
        }
        ZP.push(PP)
      }
    }

    function WP(PP, JP, RP) {
      return new Promise(((AP, fP) => {
        iP({
          data: new Int8Array(PP.buffer, PP.byteOffset, PP.byteLength).slice(),
          attributeIds: JP,
          expected: RP,
          resolve: AP,
          reject: fP
        })
      }))
    }
    var mP = RP(41273),
      OP = RP(41282),
      rP = RP(37339),
      XP = RP(37337);
    const oP = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function NP(PP) {
      const JP = (0, XP.g)(PP.byteLength);
      if (JP) throw new rP.p(JP);
      const {
        json: RP,
        bin: AP
      } = (0, rP.y)(PP), fP = (0, XP.f)(RP, AP);
      if (fP) throw new rP.p(fP);
      try {
        return function(PP, JP) {
          var RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP;
          const xP = new Map,
            LP = RP => {
              let AP = xP.get(RP);
              if (!AP) {
                var fP;
                const sP = PP.bufferViews[RP],
                  SP = null !== (fP = sP.byteOffset) && void 0 !== fP ? fP : 0;
                AP = {
                  index: RP,
                  bytes: JP.subarray(SP, SP + sP.byteLength),
                  byteStride: sP.byteStride
                }, xP.set(RP, AP)
              }
              return AP
            },
            HP = new Map,
            ZP = JP => {
              let RP = HP.get(JP);
              if (!RP) {
                var AP;
                const fP = PP.accessors[JP];
                RP = {
                  index: JP,
                  count: fP.count,
                  type: fP.type,
                  numComponents: rP.r[fP.type],
                  componentType: fP.componentType,
                  normalized: null !== (AP = fP.normalized) && void 0 !== AP && AP,
                  byteOffset: fP.byteOffset,
                  bufferView: void 0 === fP.bufferView ? null : LP(fP.bufferView),
                  min: fP.min,
                  max: fP.max
                }, HP.set(JP, RP)
              }
              return RP
            },
            nP = null !== (RP = null === (AP = PP.extensionsUsed) || void 0 === AP ? void 0 : AP.includes("KHR_draco_mesh_compression")) && void 0 !== RP && RP,
            DP = (null !== (fP = PP.meshes) && void 0 !== fP ? fP : []).map(((JP, RP) => {
              const AP = JP.primitives.map(((JP, RP) => {
                var AP, fP, sP;
                const SP = nP ? null === (AP = JP.extensions) || void 0 === AP ? void 0 : AP.KHR_draco_mesh_compression : void 0;
                let GP = null;
                const lP = [];
                if (SP) {
                  const RP = {
                    vertices: PP.accessors[JP.attributes.POSITION].count,
                    indices: void 0 === JP.indices ? 0 : PP.accessors[JP.indices].count,
                    components: {}
                  };
                  GP = {
                    bufferView: LP(SP.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: RP
                  };
                  for (const [AP, fP] of rP.i) {
                    const sP = SP.attributes[AP];
                    if (void 0 === sP) continue;
                    GP.attributeIds[fP] = sP;
                    const lP = JP.attributes[AP];
                    var wP;
                    if (void 0 !== lP) GP.normalized[fP] = null !== (wP = PP.accessors[lP].normalized) && void 0 !== wP && wP, RP.components[fP] = rP.r[PP.accessors[lP].type]
                  }
                } else
                  for (const [PP, IP] of rP.i) {
                    const RP = JP.attributes[PP];
                    void 0 !== RP && lP.push({
                      semantic: PP,
                      kind: IP,
                      accessor: ZP(RP)
                    })
                  }
                return {
                  index: RP,
                  mode: null !== (fP = JP.mode) && void 0 !== fP ? fP : 4,
                  attributes: lP,
                  indices: SP || void 0 === JP.indices ? null : ZP(JP.indices),
                  position: void 0 === JP.attributes.POSITION ? null : ZP(JP.attributes.POSITION),
                  material: null !== (sP = JP.material) && void 0 !== sP ? sP : null,
                  draco: GP
                }
              }));
              return {
                index: RP,
                name: JP.name,
                primitives: AP,
                extras: JP.extras
              }
            })),
            TP = (null !== (sP = PP.nodes) && void 0 !== sP ? sP : []).map(((PP, JP) => {
              var RP, AP;
              return {
                index: JP,
                name: PP.name,
                children: null !== (RP = PP.children) && void 0 !== RP ? RP : [],
                mesh: null !== (AP = PP.mesh) && void 0 !== AP ? AP : null,
                translation: PP.translation,
                rotation: PP.rotation,
                scale: PP.scale,
                hasCamera: void 0 !== PP.camera,
                extras: PP.extras
              }
            })),
            hP = null !== (SP = null === (GP = PP.extensionsUsed) || void 0 === GP ? void 0 : GP.includes("KHR_materials_unlit")) && void 0 !== SP && SP,
            aP = null !== (lP = null === (wP = PP.extensionsUsed) || void 0 === wP ? void 0 : wP.includes("KHR_texture_transform")) && void 0 !== lP && lP,
            YP = (null !== (IP = PP.materials) && void 0 !== IP ? IP : []).map(((PP, JP) => {
              var RP, AP, fP, sP;
              const SP = PP.pbrMetallicRoughness,
                GP = null === SP || void 0 === SP ? void 0 : SP.baseColorTexture;
              return {
                index: JP,
                name: PP.name,
                extras: PP.extras,
                unlit: hP && void 0 !== (null === (RP = PP.extensions) || void 0 === RP ? void 0 : RP.KHR_materials_unlit),
                pbr: SP ? {
                  baseColorFactor: SP.baseColorFactor,
                  metallicFactor: SP.metallicFactor,
                  roughnessFactor: SP.roughnessFactor
                } : null,
                baseColorTexture: GP ? {
                  texture: GP.index,
                  transform: aP && (null === (AP = GP.extensions) || void 0 === AP ? void 0 : AP.KHR_texture_transform) || null
                } : null,
                emissiveFactor: PP.emissiveFactor,
                alphaMode: null !== (fP = PP.alphaMode) && void 0 !== fP ? fP : "OPAQUE",
                alphaCutoff: PP.alphaCutoff,
                doubleSided: null !== (sP = PP.doubleSided) && void 0 !== sP && sP
              }
            })),
            iP = (null !== (gP = PP.textures) && void 0 !== gP ? gP : []).map(((JP, RP) => {
              var AP, fP;
              const sP = void 0 === JP.sampler ? oP : {
                index: JP.sampler,
                ...null === (AP = PP.samplers) || void 0 === AP ? void 0 : AP[JP.sampler]
              };
              return {
                index: RP,
                sampler: {
                  index: sP.index,
                  magFilter: sP.magFilter,
                  minFilter: sP.minFilter,
                  wrapS: sP.wrapS,
                  wrapT: sP.wrapT
                },
                image: null !== (fP = JP.source) && void 0 !== fP ? fP : -1
              }
            })),
            WP = (null !== (jP = PP.images) && void 0 !== jP ? jP : []).map(((PP, JP) => ({
              index: JP,
              name: PP.name,
              mimeType: PP.mimeType,
              bufferView: LP(PP.bufferView)
            }))),
            mP = null !== (vP = (0, rP.x)(PP)) && void 0 !== vP ? vP : 0;
          return {
            json: PP,
            rootNodes: null !== (yP = null === (zP = PP.scenes) || void 0 === zP || null === (pP = zP[mP]) || void 0 === pP ? void 0 : pP.nodes) && void 0 !== yP ? yP : [],
            nodes: TP,
            meshes: DP,
            materials: YP,
            textures: iP,
            images: WP
          }
        }(RP, AP)
      } catch (sP) {
        throw sP instanceof rP.l ? sP : new rP.l(`reading the GLB failed: ${sP instanceof Error?sP.message:String(sP)}`)
      }
    }
    async function cP(PP, JP) {
      var RP, AP;
      const fP = PP.draco;
      if (!fP) throw new rP.l("not a Draco primitive");
      let sP;
      try {
        sP = await JP(fP.bufferView.bytes, fP.attributeIds, fP.expected)
      } catch (wP) {
        throw new rP.l(`Draco decoding failed: ${wP instanceof Error?wP.message:String(wP)}`)
      }
      const {
        vertices: SP,
        indices: GP,
        components: lP
      } = fP.expected;
      if (sP.totalVertices !== SP || (null !== (RP = null === (AP = sP.indices) || void 0 === AP ? void 0 : AP.length) && void 0 !== RP ? RP : 0) !== GP || sP.attributes.some((PP => PP.size !== lP[PP.kind] || PP.data.length !== SP * PP.size))) throw new rP.l("Draco decoding gave other counts than the accessors declare");
      for (const IP of sP.attributes) {
        const PP = fP.normalized[IP.kind];
        void 0 !== PP && (IP.normalized = PP)
      }
      return sP
    }
    const FP = new WeakMap;

    function kP(PP, JP) {
      var RP;
      const AP = null !== (RP = FP.get(PP)) && void 0 !== RP ? RP : JP(PP);
      return FP.set(PP, AP), AP
    }

    function qP(PP) {
      const JP = PP.bufferView,
        RP = 5125 === PP.componentType ? Uint32Array : Uint16Array,
        AP = JP.bytes.buffer,
        fP = JP.bytes.byteOffset + (PP.byteOffset || 0);
      return fP % RP.BYTES_PER_ELEMENT !== 0 ? new RP(AP.slice(fP, fP + PP.count * RP.BYTES_PER_ELEMENT), 0) : new RP(AP, fP, PP.count)
    }

    function eP(PP, JP) {
      if (PP.min && PP.max) return [new Float64Array(PP.min), new Float64Array(PP.max)];
      const RP = JP.find((PP => {
          let {
            kind: JP
          } = PP;
          return "position" === JP
        })),
        AP = RP ? (0, OP.k)(RP, PP.count) : new Float32Array(0);
      return (0, OP.s)(AP.length / 3, ((PP, JP) => AP[3 * PP + JP]))
    }

    function dP(PP) {
      const JP = PP.attributes.map((PP => {
          var JP, RP;
          let {
            kind: AP,
            accessor: fP
          } = PP;
          const {
            bufferView: sP,
            numComponents: SP
          } = fP;
          if (!sP) {
            return {
              kind: AP,
              data: kP(fP, (() => new Float32Array(SP * fP.count))),
              offset: 0,
              stride: 4 * SP,
              components: SP,
              glType: 5126,
              isNormalized: !1
            }
          }
          const GP = null !== (JP = sP.byteStride) && void 0 !== JP ? JP : SP * rP.d[fP.componentType];
          return {
            kind: AP,
            data: sP.bytes,
            offset: null !== (RP = fP.byteOffset) && void 0 !== RP ? RP : 0,
            stride: GP,
            components: SP,
            glType: fP.componentType,
            isNormalized: fP.normalized
          }
        })),
        RP = PP.indices,
        AP = RP && kP(RP, qP),
        fP = PP.position;
      return new OP.g(JP, AP, fP.count, ...eP(fP, JP))
    }
    const KP = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function BP(PP, JP) {
      const RP = JP.attributes.map((PP => {
        let {
          kind: JP,
          data: RP,
          size: AP,
          byteOffset: fP,
          byteStride: sP,
          normalized: SP
        } = PP;
        return {
          kind: JP,
          data: RP,
          offset: fP,
          stride: sP,
          components: AP,
          glType: 5120 + KP.indexOf(RP.constructor),
          isNormalized: SP
        }
      }));
      return new OP.g(RP, JP.indices, JP.totalVertices, ...eP(PP.position, RP))
    }

    function QP(PP) {
      const JP = PP.lastIndexOf("/");
      return JP < 0 ? PP : PP.substring(JP + 1)
    }

    function CP(PP) {
      const JP = PP.lastIndexOf("/");
      return JP < 0 ? "" : PP.substring(0, JP + 1)
    }

    function MP(PP) {
      return PP.name || `node${PP.index}`
    }
    const UP = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      tP = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      bP = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function VP(PP) {
      var JP, RP, AP, fP;
      const sP = null !== (JP = PP.minFilter) && void 0 !== JP ? JP : 9987;
      return 9729 === (null !== (RP = PP.magFilter) && void 0 !== RP ? RP : 9729) ? null !== (AP = tP[sP]) && void 0 !== AP ? AP : 3 : null !== (fP = bP[sP]) && void 0 !== fP ? fP : 4
    }
    const EP = {
      33071: 0,
      33648: 2
    };

    function uP(PP) {
      var JP;
      return null !== (JP = EP[null !== PP && void 0 !== PP ? PP : 10497]) && void 0 !== JP ? JP : 1
    }

    function PJ(PP) {
      return 9728 === PP.minFilter || 9729 === PP.minFilter
    }

    function JJ(PP) {
      var JP, RP, AP;
      const fP = Float64Array.from(null !== (JP = PP.scale) && void 0 !== JP ? JP : [1, 1, 1]);
      return PP.hasCamera && (fP[0] = -1), {
        translation: Float64Array.from(null !== (RP = PP.translation) && void 0 !== RP ? RP : [0, 0, 0]),
        rotation: Float64Array.from(null !== (AP = PP.rotation) && void 0 !== AP ? AP : [0, 0, 0, 1]),
        scale: fP
      }
    }

    function RJ(PP, JP) {
      let {
        translation: RP,
        rotation: AP,
        scale: fP
      } = PP;
      const sP = new Float32Array(16);
      return (0, mP.e)(fP, 0, AP, 0, RP, 0, sP), JP && (0, mP.n)(sP, JP, 0, sP), sP
    }
    class AJ {
      constructor(PP, JP, RP, AP) {
        this.model = PP, this.decode = JP, this.fileInfo = RP, this.uniqueRootUrl = AP, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const fP = new Set,
          sP = (JP, RP) => {
            const AP = PP.nodes[JP];
            if (this.parents.has(AP)) throw new rP.l(`/nodes/${JP}: Invalid recursive node hierarchy`);
            this.parents.set(AP, RP);
            const SP = null === AP.mesh ? [] : PP.meshes[AP.mesh].primitives,
              GP = SP.map((PP => {
                const JP = SP.length > 1;
                return {
                  name: JP ? `${MP(AP)}_primitive${PP.index}` : MP(AP),
                  node: AP,
                  primitive: PP,
                  part: JP,
                  geometry: null
                }
              }));
            this.uses.set(AP, GP);
            const lP = null !== AP.mesh && fP.has(AP.mesh);
            fP.add(AP.mesh), this.own.set(AP, lP ? [] : GP);
            for (const PP of AP.children) sP(PP, AP)
          };
        for (const SP of PP.rootNodes) sP(SP, null);
        this.primitives = PP.nodes.flatMap((PP => {
          var JP;
          return null !== (JP = this.own.get(PP)) && void 0 !== JP ? JP : []
        }))
      }
      decodeGeometries() {
        const PP = new Map;
        return Promise.all(this.primitives.map((async JP => {
          const {
            primitive: RP
          } = JP, AP = RP.draco;
          let fP = AP ? PP.get(AP.bufferView.index) : Promise.resolve(dP(RP));
          fP || (fP = cP(RP, this.decode).then((PP => BP(RP, PP))), PP.set(AP.bufferView.index, fP)), JP.geometry = await fP
        })))
      }
      parentOf(PP) {
        var JP;
        return null !== (JP = this.parents.get(PP)) && void 0 !== JP ? JP : null
      }
      meshesUnder(PP) {
        const JP = this.model.nodes.filter((PP => this.uses.has(PP)));
        for (const AP of JP) {
          const JP = this.uses.get(AP),
            RP = JP.find((JP => JP.name === PP));
          if (RP) return 1 === JP.length ? this.subtree(AP) : this.own.get(AP).includes(RP) ? [RP] : []
        }
        const RP = JP.find((JP => 1 !== this.uses.get(JP).length && MP(JP) === PP));
        return RP ? this.subtree(RP) : null
      }
      subtree(PP) {
        return [...this.own.get(PP), ...PP.children.flatMap((PP => this.subtree(this.model.nodes[PP])))]
      }
      worldMatrix(PP, JP, RP) {
        let AP = RJ(JJ(JP ? UP : {}), null);
        const fP = [];
        for (let SP = PP.part ? PP.node : this.parentOf(PP.node); SP; SP = this.parentOf(SP)) fP.unshift(SP);
        for (const SP of fP) AP = RJ(JJ(SP), AP);
        const sP = JJ(PP.part ? {} : PP.node);
        return void 0 !== RP && sP.scale.fill(RP), RJ(sP, AP)
      }
      floats(PP) {
        const {
          vertexAttributes: JP,
          vertexCount: RP
        } = PP.geometry;
        return new Map(JP.map((PP => [PP.kind, (0, OP.k)(PP, RP)])))
      }
      imageUrl(PP) {
        return function(PP, JP, RP) {
          let {
            name: AP
          } = JP;
          return `data:${PP}${AP}#image${RP}`
        }(this.uniqueRootUrl, this.fileInfo, PP)
      }
      textureDesc(PP, JP) {
        var RP;
        let {
          texture: AP,
          transform: fP
        } = PP;
        const {
          sampler: sP,
          image: SP
        } = this.model.textures[AP], {
          bufferView: GP,
          mimeType: lP,
          name: wP
        } = this.model.images[SP], IP = fP && {
          ...fP.offset ? {
            uOffset: fP.offset[0],
            vOffset: fP.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...fP.rotation ? {
            wAng: -fP.rotation
          } : {},
          ...fP.scale ? {
            uScale: fP.scale[0],
            vScale: fP.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(SP),
          noMipmap: PJ(sP),
          invertY: !1,
          samplingMode: VP(sP),
          data: {
            bytes: GP.bytes,
            mimeType: lP,
            label: wP,
            context: `/textures/${AP}`
          },
          sets: {
            wrapU: uP(sP.wrapS),
            wrapV: uP(sP.wrapT),
            ...IP,
            coordinatesIndex: null !== (RP = null === fP || void 0 === fP ? void 0 : fP.texCoord) && void 0 !== RP ? RP : 0,
            hasAlpha: JP
          }
        }
      }
    }
    async function fJ(PP, JP, RP, AP, fP, sP) {
      let SP = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const GP = function(PP, JP, RP) {
          return "string" !== typeof JP ? {
            url: "",
            rootUrl: PP,
            name: RP()
          } : JP ? JP.startsWith("data:") ? {
            url: JP,
            rootUrl: PP,
            name: ""
          } : PP ? {
            url: PP + JP,
            rootUrl: PP,
            name: JP
          } : {
            url: JP,
            rootUrl: CP(JP),
            name: QP(JP)
          } : {
            url: PP,
            rootUrl: CP(PP),
            name: QP(PP)
          }
        }(RP, PP, fP),
        lP = {};
      JP.addPendingData(lP);
      try {
        const RP = NP(await async function(PP, JP) {
            return "string" !== typeof JP ? JP : PP.url.startsWith("data:") ? (0, rP.u)(PP.url) : await (0, rP.v)(PP.url)
          }(GP, PP)),
          lP = new AJ(RP, AP, GP, function(PP, JP) {
            let {
              rootUrl: RP,
              name: AP
            } = PP;
            return !RP.startsWith("file:") && AP ? RP : `${RP}${JP()}/`
          }(GP, fP));
        return await sP(lP), JP.importedMeshesFiles && (JP.loadingPluginName = "JC", SP && JP.importedMeshesFiles.push(GP.url)), lP
      } finally {
        JP.removePendingData(lP)
      }
    }
    var sJ = RP(41397),
      SJ = RP(41252),
      GJ = RP(41816);

    function lJ(PP) {
      if (null === PP || void 0 === PP || !PP.min || !PP.max) return null;
      const [JP, RP, AP] = PP.min, [fP, sP, SP] = PP.max, {
        BoundingInfo: GP,
        Cy: lP
      } = (0, sJ.c)();
      return new GP(new lP(JP, RP, AP), new lP(fP, sP, SP))
    }

    function wJ(PP) {
      (0, SJ.f)(PP) || (PP.geometry && PP.geometry.useBoundingInfoFromGeometry ? PP._updateBoundingInfo() : PP.refreshBoundingInfo(!0, !0))
    }
    class IJ {
      constructor(PP, JP) {
        this.Rp = PP, this.decode = JP, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(PP) {
        let JP = this.viewData.get(PP.index);
        return JP || (JP = this.bufferData.then((() => PP.bytes)), this.viewData.set(PP.index, JP)), JP
      }
      viewBuffer(PP) {
        let JP = this.viewBuffers.get(PP.index);
        return JP || (JP = this.viewBytes(PP).then((PP => new((0, sJ.c)().Ig)(this.Rp.Ky(), PP, !1))), this.viewBuffers.set(PP.index, JP)), JP
      }
      vertexBuffer(PP, JP) {
        const {
          kind: RP,
          data: AP
        } = JP, fP = `${PP.index}:${RP}`;
        let sP = this.vertexBuffers.get(fP);
        if (!sP) {
          const SP = PP.bufferView;
          sP = SP ? this.viewBuffer(SP).then((PP => this.layoutVertexBuffer(PP, JP))) : Promise.resolve(AP).then((PP => new((0, sJ.c)().VertexBuffer)(this.Rp.Ky(), PP, RP, !1))), this.vertexBuffers.set(fP, sP)
        }
        return sP
      }
      layoutVertexBuffer(PP, JP) {
        let {
          kind: RP,
          offset: AP,
          stride: fP,
          components: sP,
          glType: SP,
          isNormalized: GP
        } = JP;
        const lP = this.Rp.Ky();
        return new((0, sJ.c)().VertexBuffer)(lP, PP, RP, !1, void 0, fP, void 0, AP, sP, SP, GP, !0, void 0, !0)
      }
      load(PP, JP, RP) {
        const AP = (0, SJ.f)(RP),
          fP = PP => {
            AP || (RP._delayInfo = RP._delayInfo || [], -1 === RP._delayInfo.indexOf(PP) && RP._delayInfo.push(PP))
          },
          sP = JP.draco;
        if (sP) {
          for (const PP in sP.attributeIds) fP(PP);
          let SP = this.dracoGeometry.get(sP.bufferView.index);
          return SP || (SP = this.viewBytes(sP.bufferView).then((async () => {
            let fP;
            try {
              fP = await cP(JP, this.decode)
            } catch (lP) {
              throw new rP.l(`${PP}: ${lP instanceof Error?lP.message:String(lP)}`)
            }
            const sP = BP(JP, fP);
            if (AP) return sP;
            const SP = lJ(JP.position),
              GP = new((0, sJ.c)().MirroredGeometry)(RP.name, this.Rp);
            SP && (GP._boundingInfo = SP, GP.useBoundingInfoFromGeometry = !0), sP.indexData && GP.setIndices(sP.indexData);
            for (const PP of sP.vertexAttributes) GP.setVerticesBuffer(this.layoutVertexBuffer(PP.data, PP), sP.vertexCount);
            return GP.link(sP), GP
          })), this.dracoGeometry.set(sP.bufferView.index, SP)), SP
        }
        const SP = [],
          GP = dP(JP);
        if (AP) return RP.isUnIndexed = !GP.indexData, RP.hasVertexAlpha = (0, GJ.d)(JP), Promise.resolve(GP);
        const lP = new((0, sJ.c)().MirroredGeometry)(RP.name, this.Rp),
          {
            indexData: wP
          } = GP;
        wP ? SP.push(this.viewBytes(JP.indices.bufferView).then((() => {
          lP.setIndices(wP)
        }))) : RP.isUnIndexed = !0;
        for (const [IP, {
            kind: gP,
            accessor: jP
          }] of JP.attributes.entries()) fP(gP), SP.push(this.vertexBuffer(jP, GP.vertexAttributes[IP]).then((PP => {
          if ("position" === PP.getKind()) {
            const PP = lJ(jP);
            PP && (lP._boundingInfo = PP, lP.useBoundingInfoFromGeometry = !0)
          }
          lP.setVerticesBuffer(PP, GP.vertexCount)
        })));
        return (0, GJ.d)(JP) && (RP.hasVertexAlpha = !0), Promise.all(SP).then((() => (lP.link(GP), lP)))
      }
    }
    var gJ, jJ = RP(41176),
      vJ = RP(40965),
      yJ = RP(41827),
      zJ = RP(41079),
      pJ = RP(41148),
      xJ = RP(3016),
      LJ = RP(41117);

    function HJ(PP, JP) {
      PP.metadata = PP.metadata || {};
      const RP = PP._internalMetadata = PP._internalMetadata || {},
        AP = RP.JC = RP.JC || {};
      (AP.pointers = AP.pointers || []).push(JP)
    }

    function ZJ(PP, JP) {
      if (JP && Object.keys(JP).length > 0) {
        const RP = PP.metadata = PP.metadata || {};
        (RP.JC = RP.JC || {}).extras = JP
      }
    }

    function nJ(PP, JP) {
      JP.position = PP.translation ? vJ.Cy.FromArray(PP.translation) : vJ.Cy.Zero(), JP.rotationQuaternion = PP.rotation ? vJ.Quaternion.FromArray(PP.rotation) : vJ.Quaternion.Identity(), JP.rg = PP.scale ? vJ.Cy.FromArray(PP.scale) : vJ.Cy.One()
    }
    class DJ {
      constructor(PP, JP) {
        if (this.Rp = PP, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, JP) {
          const JP = PP.Ky(),
            RP = PP.PU.add((() => {
              this.dispose()
            })),
            AP = JP.ey.add((() => {
              for (const PP of [...this.geometries, ...this.meshes, ...this.textures]) PP._rebuild()
            }));
          this.release = () => {
            PP.PU.remove(RP), JP.ey.remove(AP)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const PP of this.meshes) this.Rp.JGP(PP);
          for (const PP of this.materials) this.Rp.addMaterial(PP);
          for (const PP of this.geometries) this.Rp.addGeometry(PP);
          for (const PP of this.transformNodes) this.Rp.addTransformNode(PP);
          for (const PP of this.textures) this.Rp.addTexture(PP)
        }
      }
      dispose() {
        var PP;
        for (const JP of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const PP of JP.slice()) PP.dispose();
          JP.length = 0
        }
        null === (PP = this.release) || void 0 === PP || PP.call(this), this.release = null
      }
    }
    class TJ {
      constructor(PP, JP, RP, AP, fP, sP, SP) {
        this.asset = PP, this.Rp = JP, this.tree = RP, this.geometryData = fP, this.materials = sP, this.lite = SP, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = AP ? RP : null
      }
      create(PP) {
        if (this.lite) return PP();
        const JP = this.Rp;
        JP._blockEntityCollection = !!this.container;
        try {
          const JP = PP();
          return this.container && (JP._parentContainer = this.container), JP
        } finally {
          JP._blockEntityCollection = !1
        }
      }
      node(PP, JP) {
        return this.create((() => this.lite ? JP ? (0, yJ.h)(this.lite, PP) : (0, yJ.q)(this.lite, PP) : JP ? new((0, sJ.c)().Mesh)(PP, this.Rp) : new((0, sJ.c)().TransformNode)(PP, this.Rp)))
      }
      async load() {
        var PP;
        this.asset.model.json.nodes && this.createRoot();
        const JP = this.lite ? null : this.Rp,
          RP = null !== (PP = null === JP || void 0 === JP ? void 0 : JP.blockMaterialDirtyMechanism) && void 0 !== PP && PP;
        let AP;
        JP && (JP.blockMaterialDirtyMechanism = !0);
        try {
          AP = this.loadScene()
        } finally {
          null === JP || void 0 === JP || JP._forceBlockMaterialDirtyMechanism(RP)
        }
        await AP;
        const {
          root: fP,
          tree: sP
        } = this;
        fP && (fP.lD(!0), sP.meshes.push(fP), sP.rootNodes.push(fP));
        for (const GP of this.asset.model.nodes) {
          const PP = this.nodeObjects.get(GP.index);
          PP && ["TransformNode", "LiteNode"].includes(PP.getClassName()) && sP.transformNodes.push(PP);
          for (const JP of null !== (SP = this.nodePrimitives.get(GP.index)) && void 0 !== SP ? SP : []) {
            var SP;
            sP.meshes.push(JP);
            const PP = JP.geometry;
            PP && !sP.geometries.includes(PP) && sP.geometries.push(PP)
          }
        }
      }
      createRoot() {
        const PP = this.node("__root__", !0);
        this.root = PP, PP.lD(!1), this.Rp.useRightHandedSystem || nJ(UP, PP)
      }
      loadScene() {
        const PP = [];
        for (const JP of this.asset.model.rootNodes) PP.push(this.loadNode(this.asset.model.nodes[JP], (PP => {
          PP.parent = this.root
        })));
        return PP.push(Promise.resolve()), Promise.all(PP).then((() => {}))
      }
      loadNode(PP, JP) {
        const RP = `/nodes/${PP.index}`,
          AP = [],
          fP = fP => {
            if (HJ(fP, RP), nJ(PP, fP), PP.hasCamera && !this.Rp.useRightHandedSystem) {
              const {
                rg: PP
              } = fP;
              PP.set(-1, PP.y, PP.z)
            }
            for (const JP of PP.children) AP.push(this.loadNode(this.asset.model.nodes[JP], (PP => {
              PP.parent = fP
            })));
            (RP => {
              ZJ(RP, PP.extras), JP(RP)
            })(fP)
          };
        if (null === PP.mesh) {
          const JP = this.node(MP(PP), !1);
          this.nodeObjects.set(PP.index, JP), fP(JP)
        } else {
          const JP = this.asset.model.meshes[PP.mesh];
          AP.push(this.loadMesh(`/meshes/${JP.index}`, PP, JP, fP))
        }
        return Promise.all(AP).then((() => {
          for (const RP of null !== (JP = this.nodePrimitives.get(PP.index)) && void 0 !== JP ? JP : []) {
            var JP;
            wJ(RP)
          }
          return this.nodeObjects.get(PP.index)
        }))
      }
      loadMesh(PP, JP, RP, AP) {
        const fP = [],
          sP = MP(JP);
        if (1 === RP.primitives.length) {
          const AP = RP.primitives[0];
          fP.push(this.loadPrimitive(`${PP}/primitives/${AP.index}`, sP, AP, (PP => {
            this.nodeObjects.set(JP.index, PP), this.nodePrimitives.set(JP.index, [PP])
          })))
        } else {
          const AP = this.node(sP, !1);
          this.nodeObjects.set(JP.index, AP);
          const SP = [];
          this.nodePrimitives.set(JP.index, SP);
          for (const JP of RP.primitives) fP.push(this.loadPrimitive(`${PP}/primitives/${JP.index}`, `${sP}_primitive${JP.index}`, JP, (PP => {
            PP.parent = AP, SP.push(PP)
          })))
        }
        const SP = this.nodeObjects.get(JP.index);
        return AP(SP), Promise.all(fP).then((() => SP))
      }
      loadPrimitive(PP, JP, RP, AP) {
        const fP = [],
          sP = this.node(JP, !0);
        if (sP.sideOrientation = this.Rp.useRightHandedSystem ? zJ.d.CounterClockWiseSideOrientation : zJ.d.ClockWiseSideOrientation, fP.push(this.geometryData.load(PP, RP, sP).then((PP => {
            if ((0, SJ.f)(sP)) {
              var JP, RP;
              const AP = PP;
              sP.replaceModel(AP, Int32Array.of(0, null !== (JP = null === (RP = AP.indexData) || void 0 === RP ? void 0 : RP.length) && void 0 !== JP ? JP : AP.vertexCount, 0, AP.vertexCount))
            } else this.create((() => (PP.applyToMesh(sP), PP)))
          }))), this.materials) {
          const PP = 0 === RP.mode ? zJ.d.PointListDrawMode : zJ.d.TriangleFillMode,
            JP = null === RP.material ? null : this.asset.model.materials[RP.material];
          fP.push(this.loadMaterial(JP, PP, (PP => {
            sP.material = PP
          })))
        }
        return HJ(sP, PP), AP(sP), Promise.all(fP).then((() => sP))
      }
      loadMaterial(PP, JP, RP) {
        var AP;
        const fP = `${null!==(AP=null===PP||void 0===PP?void 0:PP.index)&&void 0!==AP?AP:"default"}:${JP}`;
        let sP = this.materialData.get(fP);
        return sP || (sP = this.createMaterial(PP, JP), this.materialData.set(fP, sP)), RP(sP.material), sP.promise
      }
      createMaterial(PP, JP) {
        const RP = PP ? PP.name || `material${PP.index}` : "__GLTFLoader._default",
          {
            style: AP,
            unlit: fP
          } = this.materials;
        let sP;
        const SP = this.create((() => {
          const SP = (0, LJ.d)({
            name: RP,
            Rp: this.Rp,
            sets: {
              ...(0, GJ.c)(this.asset, PP, AP, fP),
              fillMode: JP
            },
            unrendered: !0
          });
          return sP = SP.model, SP.mirror
        }));
        let GP = Promise.resolve();
        if (PP) {
          const JP = `/materials/${PP.index}`,
            AP = sP.diffuseTexture;
          if (AP && !AP.mirror) GP = new Promise((PP => setTimeout(PP)));
          else if (AP) {
            const fP = AP.mirror;
            fP._parentContainer = this.container, fP.name = `${RP} (Base Color)`, HJ(fP, `${JP}${PP.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(fP), GP = (0, pJ.v)(AP)
          }
          ZJ(SP, PP.extras), HJ(SP, JP)
        }
        return this.tree.materials.push(SP), {
          material: SP,
          promise: GP
        }
      }
    }

    function hJ() {
      jJ.f.dracoDecodes = DP.decodes, jJ.f.dracoWorkersStarted = DP.workersStarted, jJ.f.dracoMostWorkers = DP.mostWorkers
    }
    async function aJ(PP, JP, RP, fP, sP) {
      try {
        return await async function(PP, JP, RP, fP, sP, SP) {
          var GP;
          let lP;
          const wP = null === (GP = (0, xJ.h)()) || void 0 === GP ? void 0 : GP.og,
            IP = null !== wP && void 0 !== wP && wP.jz && JP === wP.YM() ? wP : null,
            gP = sP && !IP;
          return await fJ(PP, JP, RP, fP, AP.e, (PP => (lP = new DJ(JP, gP), new TJ(PP, JP, lP, gP, new IJ(JP, fP), SP, IP).load())), !sP), lP
        }(PP, JP, RP, WP, fP, sP)
      } finally {
        hJ()
      }
    }
    async function YJ(PP, JP, RP, fP) {
      try {
        return await fJ(PP, JP, RP, WP, AP.e, (PP => fP(PP, new IJ(JP, WP))))
      } finally {
        hJ()
      }
    }
    gJ = GP, xP || (xP = {
      scriptUrl: new URL(gJ.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(gJ.wasmBinaryUrl, location.href).href
    })
  },
  39393: PP => {
    PP.exports = function(PP, JP, RP, AP) {
      var fP = self || window;
      try {
        try {
          var sP;
          try {
            sP = new fP.Blob([PP])
          } catch (wP) {
            (sP = new(fP.BlobBuilder || fP.WebKitBlobBuilder || fP.MozBlobBuilder || fP.MSBlobBuilder)).append(PP), sP = sP.getBlob()
          }
          var SP = fP.URL || fP.webkitURL,
            GP = SP.createObjectURL(sP),
            lP = new fP[JP](GP, RP);
          return SP.revokeObjectURL(GP), lP
        } catch (wP) {
          return new fP[JP]("data:application/javascript,".concat(encodeURIComponent(PP)), RP)
        }
      } catch (wP) {
        if (!AP) throw Error("Inline worker is not supported");
        return new fP[JP](AP, RP)
      }
    }
  },
  57575: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  57571: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);