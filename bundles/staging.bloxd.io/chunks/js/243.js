export const id = 243;
export const ids = [243];
export const modules = {
  54361: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      loadGlbAsset: () => SD,
      loadGlbTree: () => jD
    });
    var oC = lC(40003),
      aC = lC(157),
      PC = lC(1323);

    function AC(CC) {
      return (0, aC.isDiscordClient)() ? `https://${PC.c.discordDomain}/${CC.href}` : CC.href
    }
    const KC = {
      scriptUrl: AC(new lC.U(lC(54369))),
      wasmBinaryUrl: AC(new lC.U(lC(54375)))
    };
    var LC = lC(2571),
      vC = lC(37970),
      bC = lC.n(vC);

    function cC() {
      return bC()('(()=>{class CC extends Error{}function DC(DC,lC){const oC=DC._malloc(lC);if(0===oC)throw new CC(`Draco: the decoder\'s heap refused ${lC} bytes`);return oC}function lC(lC,oC,aC,PC){let AC=null,KC=null,LC=null;try{AC=new lC.Decoder,KC=new lC.DecoderBuffer,KC.Init(oC,oC.byteLength);let vC=0;const bC=AC.GetEncodedGeometryType(KC);if(bC===lC.TRIANGULAR_MESH){const DC=new lC.Mesh;LC=DC;const oC=AC.DecodeBufferToMesh(KC,DC);if(!oC.ok()||0===DC.ptr)throw new CC(oC.error_msg());vC=3*DC.num_faces()}else{if(bC!==lC.POINT_CLOUD)throw new CC(`Draco: Cannot decode invalid geometry type ${bC}`);{const DC=new lC.PointCloud;LC=DC;const oC=AC.DecodeBufferToPointCloud(KC,DC);if(!oC.ok()||!DC.ptr)throw new CC(oC.error_msg())}}const cC=LC.num_points();if(cC!==PC.vertices||vC!==PC.indices)throw new CC(`Draco: decoded ${cC} vertices and ${vC} indices, the accessors declare ${PC.vertices} and ${PC.indices}`);const hC=function(CC){return{[CC.DT_FLOAT32]:Float32Array,[CC.DT_INT8]:Int8Array,[CC.DT_INT16]:Int16Array,[CC.DT_INT32]:Int32Array,[CC.DT_UINT8]:Uint8Array,[CC.DT_UINT16]:Uint16Array,[CC.DT_UINT32]:Uint32Array}}(lC),kC=[];for(const DC of Object.keys(aC)){const lC=aC[DC],oC=PC.components[DC],KC=AC.GetAttributeByUniqueId(LC,lC);if(!KC||0===KC.ptr)throw new CC(`Draco: no attribute with id ${lC} (${DC})`);const vC=KC.data_type();if(!hC[vC])throw new CC(`Draco: Cannot decode invalid data type ${vC}`);if(KC.num_components()!==oC)throw new CC(`Draco: ${DC} decodes to ${KC.num_components()} components, its accessor declares ${oC}`);kC.push([DC,KC,hC[vC]])}let QC=null;if(bC===lC.TRIANGULAR_MESH){const CC=4*vC,oC=DC(lC,CC);try{AC.GetTrianglesUInt32Array(LC,CC,oC),QC=new Uint32Array(vC),QC.set(new Uint32Array(lC.HEAPF32.buffer,oC,vC))}finally{lC._free(oC)}}const rC=[];for(const[CC,oC,aC]of kC){const PC=oC.num_components(),KC=cC*PC,vC=KC*aC.BYTES_PER_ELEMENT,bC=DC(lC,vC);try{AC.GetAttributeDataArrayForAllPoints(LC,oC,oC.data_type(),vC,bC),rC.push({kind:CC,data:new aC(lC.HEAPF32.buffer,bC,KC).slice(),size:PC,byteOffset:oC.byte_offset(),byteStride:oC.byte_stride(),normalized:oC.normalized()})}finally{lC._free(bC)}}return{indices:QC,attributes:rC,totalVertices:cC}}finally{LC&&lC.destroy(LC),KC&&lC.destroy(KC),AC&&lC.destroy(AC)}}const oC=self;let aC=null;self.onmessage=CC=>{let{data:DC}=CC;if("init"===DC.id){try{importScripts(DC.url),aC=DracoDecoderModule({wasmBinary:DC.wasmBinary}),oC.postMessage({id:"initDone"})}catch(vC){oC.postMessage({id:"initError",message:vC instanceof Error?vC.message:String(vC)})}return}const{seq:PC,data:AC,attributeIds:KC,expected:LC}=DC;aC?aC.then((CC=>{try{const DC=lC(CC,AC,KC,LC),aC=DC.attributes.map((CC=>CC.data.buffer));DC.indices&&aC.push(DC.indices.buffer),oC.postMessage({id:"decoded",seq:PC,...DC},aC)}catch(vC){oC.postMessage({id:"decodeError",seq:PC,message:vC instanceof Error?vC.message:String(vC)})}}),(CC=>{oC.postMessage({id:"decodeError",seq:PC,message:CC instanceof Error?CC.message:String(CC)})})):oC.postMessage({id:"decodeError",seq:PC,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, lC.p + "dracoDecode.worker.0c76b158.worker.js")
    }
    var hC = lC(125),
      kC = lC(5424),
      QC = lC(346);
    const rC = 2;
    const yC = 1e3;
    let iC = null,
      XC = null;
    const RC = [],
      EC = [];
    let xC = 0;
    const nC = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let wC = null;

    function uC() {
      if (!iC) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: CC,
        wasmBinaryUrl: DC
      } = iC;
      return XC ??= (0, LC.R)(DC), XC.catch((() => {
        XC = null
      })), nC.workersStarted++, Promise.all([XC, (0, QC.o)()]).then((DC => {
        let [lC] = DC;
        return new Promise(((DC, oC) => {
          const aC = new cC;
          aC.onerror = CC => {
            aC.onmessage = null, aC.onerror = null, aC.terminate(), oC(new Error("Draco: the decode worker failed to start" + (CC.message ? `: ${CC.message}` : " (its script did not load)")))
          }, aC.onmessage = CC => {
            let {
              data: lC
            } = CC;
            aC.onmessage = null, aC.onerror = null, "initDone" === lC.id ? DC(aC) : (aC.terminate(), oC(new Error(`Draco: ${"initError"===lC.id?lC.message:"the worker did not start"}`)))
          };
          const PC = lC.slice().buffer,
            AC = {
              id: "init",
              url: CC,
              wasmBinary: PC
            };
          aC.postMessage(AC, [PC])
        }))
      }))
    }

    function jC(CC) {
      const DC = RC.indexOf(CC); - 1 !== DC && RC.splice(DC, 1);
      const lC = EC.shift();
      lC && BC(lC)
    }

    function SC(CC, DC) {
      CC.busy = !0, CC.releaseTimer && (clearTimeout(CC.releaseTimer), CC.releaseTimer = null);
      CC.worker.then((lC => {
        const oC = xC++;
        lC.onmessage = aC => {
          let {
            data: PC
          } = aC;
          if (("decoded" === PC.id || "decodeError" === PC.id) && PC.seq === oC) {
            if (lC.onmessage = null, lC.onerror = null, "decoded" === PC.id) return nC.decodes++, DC.resolve({
              indices: PC.indices,
              attributes: PC.attributes,
              totalVertices: PC.totalVertices
            }), void(() => {
              const DC = EC.shift();
              DC ? SC(CC, DC) : (CC.busy = !1, CC.releaseTimer = setTimeout((() => {
                const DC = RC.indexOf(CC); - 1 !== DC && RC.splice(DC, 1), CC.worker.then((CC => {
                  CC.terminate()
                }))
              }), yC))
            })();
            lC.terminate(), DC.reject(new Error(PC.message)), jC(CC)
          }
        }, lC.onerror = oC => {
          lC.onmessage = null, lC.onerror = null, lC.terminate(), DC.reject(new Error(`Draco: the decode worker failed: ${oC.message}`)), jC(CC)
        };
        const aC = {
          id: "decode",
          seq: oC,
          data: DC.data,
          attributeIds: DC.attributeIds,
          expected: DC.expected
        };
        lC.postMessage(aC, [DC.data.buffer])
      }), (lC => {
        DC.reject(lC instanceof Error ? lC : new Error(String(lC))), jC(CC)
      }))
    }

    function BC(CC) {
      const DC = RC.find((CC => !CC.busy));
      if (DC) SC(DC, CC);
      else {
        if (wC ??= (0, kC.g)() ? 1 : function(CC, DC) {
            const lC = CC ? Math.max(1, Math.min(Math.floor(.5 * CC), 4)) : 1;
            return DC ? Math.min(lC, rC) : lC
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hC.isMobile)()), RC.length < wC) {
          const DC = {
            worker: uC(),
            busy: !0,
            releaseTimer: null
          };
          return RC.push(DC), nC.mostWorkers = Math.max(nC.mostWorkers, RC.length), void SC(DC, CC)
        }
        EC.push(CC)
      }
    }

    function sC(CC, DC, lC) {
      return new Promise(((oC, aC) => {
        BC({
          data: new Int8Array(CC.buffer, CC.byteOffset, CC.byteLength).slice(),
          attributeIds: DC,
          expected: lC,
          resolve: oC,
          reject: aC
        })
      }))
    }
    var ZC = lC(39441),
      UC = lC(39458),
      TC = lC(36004),
      dC = lC(35997);
    const MC = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function IC(CC) {
      const DC = (0, dC.i)(CC.byteLength);
      if (DC) throw new TC.n(DC);
      const {
        json: lC,
        bin: oC
      } = (0, TC.w)(CC), aC = (0, dC.f)(lC, oC);
      if (aC) throw new TC.n(aC);
      try {
        return function(CC, DC) {
          var lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC;
          const iC = new Map,
            XC = lC => {
              let oC = iC.get(lC);
              if (!oC) {
                var aC;
                const PC = CC.bufferViews[lC],
                  AC = null !== (aC = PC.byteOffset) && void 0 !== aC ? aC : 0;
                oC = {
                  index: lC,
                  bytes: DC.subarray(AC, AC + PC.byteLength),
                  byteStride: PC.byteStride
                }, iC.set(lC, oC)
              }
              return oC
            },
            RC = new Map,
            EC = DC => {
              let lC = RC.get(DC);
              if (!lC) {
                var oC;
                const aC = CC.accessors[DC];
                lC = {
                  index: DC,
                  count: aC.count,
                  type: aC.type,
                  numComponents: TC.p[aC.type],
                  componentType: aC.componentType,
                  normalized: null !== (oC = aC.normalized) && void 0 !== oC && oC,
                  byteOffset: aC.byteOffset,
                  bufferView: void 0 === aC.bufferView ? null : XC(aC.bufferView),
                  min: aC.min,
                  max: aC.max
                }, RC.set(DC, lC)
              }
              return lC
            },
            xC = null !== (lC = null === (oC = CC.extensionsUsed) || void 0 === oC ? void 0 : oC.includes("KHR_draco_mesh_compression")) && void 0 !== lC && lC,
            nC = (null !== (aC = CC.meshes) && void 0 !== aC ? aC : []).map(((DC, lC) => {
              const oC = DC.primitives.map(((DC, lC) => {
                var oC, aC, PC;
                const AC = xC ? null === (oC = DC.extensions) || void 0 === oC ? void 0 : oC.KHR_draco_mesh_compression : void 0;
                let KC = null;
                const LC = [];
                if (AC) {
                  const lC = {
                    vertices: CC.accessors[DC.attributes.POSITION].count,
                    indices: void 0 === DC.indices ? 0 : CC.accessors[DC.indices].count,
                    components: {}
                  };
                  KC = {
                    bufferView: XC(AC.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: lC
                  };
                  for (const [oC, aC] of TC.h) {
                    const PC = AC.attributes[oC];
                    if (void 0 === PC) continue;
                    KC.attributeIds[aC] = PC;
                    const LC = DC.attributes[oC];
                    var vC;
                    if (void 0 !== LC) KC.normalized[aC] = null !== (vC = CC.accessors[LC].normalized) && void 0 !== vC && vC, lC.components[aC] = TC.p[CC.accessors[LC].type]
                  }
                } else
                  for (const [CC, bC] of TC.h) {
                    const lC = DC.attributes[CC];
                    void 0 !== lC && LC.push({
                      semantic: CC,
                      kind: bC,
                      accessor: EC(lC)
                    })
                  }
                return {
                  index: lC,
                  mode: null !== (aC = DC.mode) && void 0 !== aC ? aC : 4,
                  attributes: LC,
                  indices: AC || void 0 === DC.indices ? null : EC(DC.indices),
                  position: void 0 === DC.attributes.POSITION ? null : EC(DC.attributes.POSITION),
                  material: null !== (PC = DC.material) && void 0 !== PC ? PC : null,
                  draco: KC
                }
              }));
              return {
                index: lC,
                name: DC.name,
                primitives: oC,
                extras: DC.extras
              }
            })),
            wC = (null !== (PC = CC.nodes) && void 0 !== PC ? PC : []).map(((CC, DC) => {
              var lC, oC;
              return {
                index: DC,
                name: CC.name,
                children: null !== (lC = CC.children) && void 0 !== lC ? lC : [],
                mesh: null !== (oC = CC.mesh) && void 0 !== oC ? oC : null,
                translation: CC.translation,
                rotation: CC.rotation,
                scale: CC.scale,
                hasCamera: void 0 !== CC.camera,
                extras: CC.extras
              }
            })),
            uC = null !== (AC = null === (KC = CC.extensionsUsed) || void 0 === KC ? void 0 : KC.includes("KHR_materials_unlit")) && void 0 !== AC && AC,
            jC = null !== (LC = null === (vC = CC.extensionsUsed) || void 0 === vC ? void 0 : vC.includes("KHR_texture_transform")) && void 0 !== LC && LC,
            SC = (null !== (bC = CC.materials) && void 0 !== bC ? bC : []).map(((CC, DC) => {
              var lC, oC, aC, PC;
              const AC = CC.pbrMetallicRoughness,
                KC = null === AC || void 0 === AC ? void 0 : AC.baseColorTexture;
              return {
                index: DC,
                name: CC.name,
                extras: CC.extras,
                unlit: uC && void 0 !== (null === (lC = CC.extensions) || void 0 === lC ? void 0 : lC.KHR_materials_unlit),
                pbr: AC ? {
                  baseColorFactor: AC.baseColorFactor,
                  metallicFactor: AC.metallicFactor,
                  roughnessFactor: AC.roughnessFactor
                } : null,
                baseColorTexture: KC ? {
                  texture: KC.index,
                  transform: jC && (null === (oC = KC.extensions) || void 0 === oC ? void 0 : oC.KHR_texture_transform) || null
                } : null,
                emissiveFactor: CC.emissiveFactor,
                alphaMode: null !== (aC = CC.alphaMode) && void 0 !== aC ? aC : "OPAQUE",
                alphaCutoff: CC.alphaCutoff,
                doubleSided: null !== (PC = CC.doubleSided) && void 0 !== PC && PC
              }
            })),
            BC = (null !== (cC = CC.textures) && void 0 !== cC ? cC : []).map(((DC, lC) => {
              var oC, aC;
              const PC = void 0 === DC.sampler ? MC : {
                index: DC.sampler,
                ...null === (oC = CC.samplers) || void 0 === oC ? void 0 : oC[DC.sampler]
              };
              return {
                index: lC,
                sampler: {
                  index: PC.index,
                  magFilter: PC.magFilter,
                  minFilter: PC.minFilter,
                  wrapS: PC.wrapS,
                  wrapT: PC.wrapT
                },
                image: null !== (aC = DC.source) && void 0 !== aC ? aC : -1
              }
            })),
            sC = (null !== (hC = CC.images) && void 0 !== hC ? hC : []).map(((CC, DC) => ({
              index: DC,
              name: CC.name,
              mimeType: CC.mimeType,
              bufferView: XC(CC.bufferView)
            }))),
            ZC = null !== (kC = (0, TC.u)(CC)) && void 0 !== kC ? kC : 0;
          return {
            json: CC,
            rootNodes: null !== (QC = null === (rC = CC.scenes) || void 0 === rC || null === (yC = rC[ZC]) || void 0 === yC ? void 0 : yC.nodes) && void 0 !== QC ? QC : [],
            nodes: wC,
            meshes: nC,
            materials: SC,
            textures: BC,
            images: sC
          }
        }(lC, oC)
      } catch (PC) {
        throw PC instanceof TC.j ? PC : new TC.j(`reading the GLB failed: ${PC instanceof Error?PC.message:String(PC)}`)
      }
    }
    async function eC(CC, DC) {
      var lC, oC;
      const aC = CC.draco;
      if (!aC) throw new TC.j("not a Draco primitive");
      let PC;
      try {
        PC = await DC(aC.bufferView.bytes, aC.attributeIds, aC.expected)
      } catch (vC) {
        throw new TC.j(`Draco decoding failed: ${vC instanceof Error?vC.message:String(vC)}`)
      }
      const {
        vertices: AC,
        indices: KC,
        components: LC
      } = aC.expected;
      if (PC.totalVertices !== AC || (null !== (lC = null === (oC = PC.indices) || void 0 === oC ? void 0 : oC.length) && void 0 !== lC ? lC : 0) !== KC || PC.attributes.some((CC => CC.size !== LC[CC.kind] || CC.data.length !== AC * CC.size))) throw new TC.j("Draco decoding gave other counts than the accessors declare");
      for (const bC of PC.attributes) {
        const CC = aC.normalized[bC.kind];
        void 0 !== CC && (bC.normalized = CC)
      }
      return PC
    }
    const qC = new WeakMap;

    function tC(CC, DC) {
      var lC;
      const oC = null !== (lC = qC.get(CC)) && void 0 !== lC ? lC : DC(CC);
      return qC.set(CC, oC), oC
    }

    function FC(CC) {
      const DC = CC.bufferView,
        lC = 5125 === CC.componentType ? Uint32Array : Uint16Array,
        oC = DC.bytes.buffer,
        aC = DC.bytes.byteOffset + (CC.byteOffset || 0);
      return aC % lC.BYTES_PER_ELEMENT !== 0 ? new lC(oC.slice(aC, aC + CC.count * lC.BYTES_PER_ELEMENT), 0) : new lC(oC, aC, CC.count)
    }

    function JC(CC, DC) {
      if (CC.min && CC.max) return [new Float64Array(CC.min), new Float64Array(CC.max)];
      const lC = DC.find((CC => {
          let {
            kind: DC
          } = CC;
          return "position" === DC
        })),
        oC = lC ? (0, UC.m)(lC, CC.count) : new Float32Array(0);
      return (0, UC.y)(oC.length / 3, ((CC, DC) => oC[3 * CC + DC]))
    }

    function OC(CC) {
      const DC = CC.attributes.map((CC => {
          var DC, lC;
          let {
            kind: oC,
            accessor: aC
          } = CC;
          const {
            bufferView: PC,
            numComponents: AC
          } = aC;
          if (!PC) {
            return {
              kind: oC,
              data: tC(aC, (() => new Float32Array(AC * aC.count))),
              offset: 0,
              stride: 4 * AC,
              components: AC,
              glType: 5126,
              isNormalized: !1
            }
          }
          const KC = null !== (DC = PC.byteStride) && void 0 !== DC ? DC : AC * TC.c[aC.componentType];
          return {
            kind: oC,
            data: PC.bytes,
            offset: null !== (lC = aC.byteOffset) && void 0 !== lC ? lC : 0,
            stride: KC,
            components: AC,
            glType: aC.componentType,
            isNormalized: aC.normalized
          }
        })),
        lC = CC.indices,
        oC = lC && tC(lC, FC),
        aC = CC.position;
      return new UC.i(DC, oC, aC.count, ...JC(aC, DC))
    }
    const VC = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function HC(CC, DC) {
      const lC = DC.attributes.map((CC => {
        let {
          kind: DC,
          data: lC,
          size: oC,
          byteOffset: aC,
          byteStride: PC,
          normalized: AC
        } = CC;
        return {
          kind: DC,
          data: lC,
          offset: aC,
          stride: PC,
          components: oC,
          glType: 5120 + VC.indexOf(lC.constructor),
          isNormalized: AC
        }
      }));
      return new UC.i(lC, DC.indices, DC.totalVertices, ...JC(CC.position, lC))
    }

    function WC(CC) {
      const DC = CC.lastIndexOf("/");
      return DC < 0 ? CC : CC.substring(DC + 1)
    }

    function mC(CC) {
      const DC = CC.lastIndexOf("/");
      return DC < 0 ? "" : CC.substring(0, DC + 1)
    }

    function fC(CC) {
      return CC.name || `node${CC.index}`
    }
    const GC = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      gC = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      zC = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function YC(CC) {
      var DC, lC, oC, aC;
      const PC = null !== (DC = CC.minFilter) && void 0 !== DC ? DC : 9987;
      return 9729 === (null !== (lC = CC.magFilter) && void 0 !== lC ? lC : 9729) ? null !== (oC = gC[PC]) && void 0 !== oC ? oC : 3 : null !== (aC = zC[PC]) && void 0 !== aC ? aC : 4
    }
    const NC = {
      33071: 0,
      33648: 2
    };

    function pC(CC) {
      var DC;
      return null !== (DC = NC[null !== CC && void 0 !== CC ? CC : 10497]) && void 0 !== DC ? DC : 1
    }

    function CD(CC) {
      return 9728 === CC.minFilter || 9729 === CC.minFilter
    }

    function DD(CC) {
      var DC, lC, oC;
      const aC = Float64Array.from(null !== (DC = CC.scale) && void 0 !== DC ? DC : [1, 1, 1]);
      return CC.hasCamera && (aC[0] = -1), {
        translation: Float64Array.from(null !== (lC = CC.translation) && void 0 !== lC ? lC : [0, 0, 0]),
        rotation: Float64Array.from(null !== (oC = CC.rotation) && void 0 !== oC ? oC : [0, 0, 0, 1]),
        scale: aC
      }
    }

    function lD(CC, DC) {
      let {
        translation: lC,
        rotation: oC,
        scale: aC
      } = CC;
      const PC = new Float32Array(16);
      return (0, ZC.e)(aC, 0, oC, 0, lC, 0, PC), DC && (0, ZC.q)(PC, DC, 0, PC), PC
    }
    class oD {
      constructor(CC, DC, lC, oC) {
        this.model = CC, this.decode = DC, this.fileInfo = lC, this.uniqueRootUrl = oC, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const aC = new Set,
          PC = (DC, lC) => {
            const oC = CC.nodes[DC];
            if (this.parents.has(oC)) throw new TC.j(`/nodes/${DC}: Invalid recursive node hierarchy`);
            this.parents.set(oC, lC);
            const AC = null === oC.mesh ? [] : CC.meshes[oC.mesh].primitives,
              KC = AC.map((CC => {
                const DC = AC.length > 1;
                return {
                  name: DC ? `${fC(oC)}_primitive${CC.index}` : fC(oC),
                  node: oC,
                  primitive: CC,
                  part: DC,
                  geometry: null
                }
              }));
            this.uses.set(oC, KC);
            const LC = null !== oC.mesh && aC.has(oC.mesh);
            aC.add(oC.mesh), this.own.set(oC, LC ? [] : KC);
            for (const CC of oC.children) PC(CC, oC)
          };
        for (const AC of CC.rootNodes) PC(AC, null);
        this.primitives = CC.nodes.flatMap((CC => {
          var DC;
          return null !== (DC = this.own.get(CC)) && void 0 !== DC ? DC : []
        }))
      }
      decodeGeometries() {
        const CC = new Map;
        return Promise.all(this.primitives.map((async DC => {
          const {
            primitive: lC
          } = DC, oC = lC.draco;
          let aC = oC ? CC.get(oC.bufferView.index) : Promise.resolve(OC(lC));
          aC || (aC = eC(lC, this.decode).then((CC => HC(lC, CC))), CC.set(oC.bufferView.index, aC)), DC.geometry = await aC
        })))
      }
      parentOf(CC) {
        var DC;
        return null !== (DC = this.parents.get(CC)) && void 0 !== DC ? DC : null
      }
      meshesUnder(CC) {
        const DC = this.model.nodes.filter((CC => this.uses.has(CC)));
        for (const oC of DC) {
          const DC = this.uses.get(oC),
            lC = DC.find((DC => DC.name === CC));
          if (lC) return 1 === DC.length ? this.subtree(oC) : this.own.get(oC).includes(lC) ? [lC] : []
        }
        const lC = DC.find((DC => 1 !== this.uses.get(DC).length && fC(DC) === CC));
        return lC ? this.subtree(lC) : null
      }
      subtree(CC) {
        return [...this.own.get(CC), ...CC.children.flatMap((CC => this.subtree(this.model.nodes[CC])))]
      }
      worldMatrix(CC, DC, lC) {
        let oC = lD(DD(DC ? GC : {}), null);
        const aC = [];
        for (let AC = CC.part ? CC.node : this.parentOf(CC.node); AC; AC = this.parentOf(AC)) aC.unshift(AC);
        for (const AC of aC) oC = lD(DD(AC), oC);
        const PC = DD(CC.part ? {} : CC.node);
        return void 0 !== lC && PC.scale.fill(lC), lD(PC, oC)
      }
      floats(CC) {
        const {
          vertexAttributes: DC,
          vertexCount: lC
        } = CC.geometry;
        return new Map(DC.map((CC => [CC.kind, (0, UC.m)(CC, lC)])))
      }
      imageUrl(CC) {
        return function(CC, DC, lC) {
          let {
            name: oC
          } = DC;
          return `data:${CC}${oC}#image${lC}`
        }(this.uniqueRootUrl, this.fileInfo, CC)
      }
      textureDesc(CC, DC) {
        var lC;
        let {
          texture: oC,
          transform: aC
        } = CC;
        const {
          sampler: PC,
          image: AC
        } = this.model.textures[oC], {
          bufferView: KC,
          mimeType: LC,
          name: vC
        } = this.model.images[AC], bC = aC && {
          ...aC.offset ? {
            uOffset: aC.offset[0],
            vOffset: aC.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...aC.rotation ? {
            wAng: -aC.rotation
          } : {},
          ...aC.scale ? {
            uScale: aC.scale[0],
            vScale: aC.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(AC),
          noMipmap: CD(PC),
          invertY: !1,
          samplingMode: YC(PC),
          data: {
            bytes: KC.bytes,
            mimeType: LC,
            label: vC,
            context: `/textures/${oC}`
          },
          sets: {
            wrapU: pC(PC.wrapS),
            wrapV: pC(PC.wrapT),
            ...bC,
            coordinatesIndex: null !== (lC = null === aC || void 0 === aC ? void 0 : aC.texCoord) && void 0 !== lC ? lC : 0,
            hasAlpha: DC
          }
        }
      }
    }
    async function aD(CC, DC, lC, oC, aC, PC) {
      let AC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const KC = function(CC, DC, lC) {
          return "string" !== typeof DC ? {
            url: "",
            rootUrl: CC,
            name: lC()
          } : DC ? DC.startsWith("data:") ? {
            url: DC,
            rootUrl: CC,
            name: ""
          } : CC ? {
            url: CC + DC,
            rootUrl: CC,
            name: DC
          } : {
            url: DC,
            rootUrl: mC(DC),
            name: WC(DC)
          } : {
            url: CC,
            rootUrl: mC(CC),
            name: WC(CC)
          }
        }(lC, CC, aC),
        LC = {};
      DC.addPendingData(LC);
      try {
        const lC = IC(await async function(CC, DC) {
            return "string" !== typeof DC ? DC : CC.url.startsWith("data:") ? (0, TC.q)(CC.url) : await (0, TC.t)(CC.url)
          }(KC, CC)),
          LC = new oD(lC, oC, KC, function(CC, DC) {
            let {
              rootUrl: lC,
              name: oC
            } = CC;
            return !lC.startsWith("file:") && oC ? lC : `${lC}${DC()}/`
          }(KC, aC));
        return await PC(LC), DC.importedMeshesFiles && (DC.loadingPluginName = "KV", AC && DC.importedMeshesFiles.push(KC.url)), LC
      } finally {
        DC.removePendingData(LC)
      }
    }
    var PD = lC(39576),
      AD = lC(39425),
      KD = lC(39984);

    function LD(CC) {
      if (null === CC || void 0 === CC || !CC.min || !CC.max) return null;
      const [DC, lC, oC] = CC.min, [aC, PC, AC] = CC.max, {
        BoundingInfo: KC,
        tQ: LC
      } = (0, PD.d)();
      return new KC(new LC(DC, lC, oC), new LC(aC, PC, AC))
    }

    function vD(CC) {
      (0, AD.g)(CC) || (CC.geometry && CC.geometry.useBoundingInfoFromGeometry ? CC._updateBoundingInfo() : CC.refreshBoundingInfo(!0, !0))
    }
    class bD {
      constructor(CC, DC) {
        this.mr = CC, this.decode = DC, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(CC) {
        let DC = this.viewData.get(CC.index);
        return DC || (DC = this.bufferData.then((() => CC.bytes)), this.viewData.set(CC.index, DC)), DC
      }
      viewBuffer(CC) {
        let DC = this.viewBuffers.get(CC.index);
        return DC || (DC = this.viewBytes(CC).then((CC => new((0, PD.d)().Yb)(this.mr.eQ(), CC, !1))), this.viewBuffers.set(CC.index, DC)), DC
      }
      vertexBuffer(CC, DC) {
        const {
          kind: lC,
          data: oC
        } = DC, aC = `${CC.index}:${lC}`;
        let PC = this.vertexBuffers.get(aC);
        if (!PC) {
          const AC = CC.bufferView;
          PC = AC ? this.viewBuffer(AC).then((CC => this.layoutVertexBuffer(CC, DC))) : Promise.resolve(oC).then((CC => new((0, PD.d)().VertexBuffer)(this.mr.eQ(), CC, lC, !1))), this.vertexBuffers.set(aC, PC)
        }
        return PC
      }
      layoutVertexBuffer(CC, DC) {
        let {
          kind: lC,
          offset: oC,
          stride: aC,
          components: PC,
          glType: AC,
          isNormalized: KC
        } = DC;
        const LC = this.mr.eQ();
        return new((0, PD.d)().VertexBuffer)(LC, CC, lC, !1, void 0, aC, void 0, oC, PC, AC, KC, !0, void 0, !0)
      }
      load(CC, DC, lC) {
        const oC = (0, AD.g)(lC),
          aC = CC => {
            oC || (lC._delayInfo = lC._delayInfo || [], -1 === lC._delayInfo.indexOf(CC) && lC._delayInfo.push(CC))
          },
          PC = DC.draco;
        if (PC) {
          for (const CC in PC.attributeIds) aC(CC);
          let AC = this.dracoGeometry.get(PC.bufferView.index);
          return AC || (AC = this.viewBytes(PC.bufferView).then((async () => {
            let aC;
            try {
              aC = await eC(DC, this.decode)
            } catch (LC) {
              throw new TC.j(`${CC}: ${LC instanceof Error?LC.message:String(LC)}`)
            }
            const PC = HC(DC, aC);
            if (oC) return PC;
            const AC = LD(DC.position),
              KC = new((0, PD.d)().MirroredGeometry)(lC.name, this.mr);
            AC && (KC._boundingInfo = AC, KC.useBoundingInfoFromGeometry = !0), PC.indexData && KC.setIndices(PC.indexData);
            for (const CC of PC.vertexAttributes) KC.setVerticesBuffer(this.layoutVertexBuffer(CC.data, CC), PC.vertexCount);
            return KC.link(PC), KC
          })), this.dracoGeometry.set(PC.bufferView.index, AC)), AC
        }
        const AC = [],
          KC = OC(DC);
        if (oC) return lC.isUnIndexed = !KC.indexData, lC.hasVertexAlpha = (0, KD.f)(DC), Promise.resolve(KC);
        const LC = new((0, PD.d)().MirroredGeometry)(lC.name, this.mr),
          {
            indexData: vC
          } = KC;
        vC ? AC.push(this.viewBytes(DC.indices.bufferView).then((() => {
          LC.setIndices(vC)
        }))) : lC.isUnIndexed = !0;
        for (const [bC, {
            kind: cC,
            accessor: hC
          }] of DC.attributes.entries()) aC(cC), AC.push(this.vertexBuffer(hC, KC.vertexAttributes[bC]).then((CC => {
          if ("position" === CC.getKind()) {
            const CC = LD(hC);
            CC && (LC._boundingInfo = CC, LC.useBoundingInfoFromGeometry = !0)
          }
          LC.setVerticesBuffer(CC, KC.vertexCount)
        })));
        return (0, KD.f)(DC) && (lC.hasVertexAlpha = !0), Promise.all(AC).then((() => (LC.link(KC), LC)))
      }
    }
    var cD, hD = lC(39352),
      kD = lC(39136),
      QD = lC(39998),
      rD = lC(39260),
      yD = lC(39332),
      iD = lC(2551),
      XD = lC(39303);

    function RD(CC, DC) {
      CC.metadata = CC.metadata || {};
      const lC = CC._internalMetadata = CC._internalMetadata || {},
        oC = lC.KV = lC.KV || {};
      (oC.pointers = oC.pointers || []).push(DC)
    }

    function ED(CC, DC) {
      if (DC && Object.keys(DC).length > 0) {
        const lC = CC.metadata = CC.metadata || {};
        (lC.KV = lC.KV || {}).extras = DC
      }
    }

    function xD(CC, DC) {
      DC.position = CC.translation ? kD.tQ.FromArray(CC.translation) : kD.tQ.Zero(), DC.rotationQuaternion = CC.rotation ? kD.Quaternion.FromArray(CC.rotation) : kD.Quaternion.Identity(), DC.xc = CC.scale ? kD.tQ.FromArray(CC.scale) : kD.tQ.One()
    }
    class nD {
      constructor(CC, DC) {
        if (this.mr = CC, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, DC) {
          const DC = CC.eQ(),
            lC = CC.DH.add((() => {
              this.dispose()
            })),
            oC = DC.IQ.add((() => {
              for (const CC of [...this.geometries, ...this.meshes, ...this.textures]) CC._rebuild()
            }));
          this.release = () => {
            CC.DH.remove(lC), DC.IQ.remove(oC)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const CC of this.meshes) this.mr.taC(CC);
          for (const CC of this.materials) this.mr.addMaterial(CC);
          for (const CC of this.geometries) this.mr.addGeometry(CC);
          for (const CC of this.transformNodes) this.mr.addTransformNode(CC);
          for (const CC of this.textures) this.mr.addTexture(CC)
        }
      }
      dispose() {
        var CC;
        for (const DC of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const CC of DC.slice()) CC.dispose();
          DC.length = 0
        }
        null === (CC = this.release) || void 0 === CC || CC.call(this), this.release = null
      }
    }
    class wD {
      constructor(CC, DC, lC, oC, aC, PC, AC) {
        this.asset = CC, this.mr = DC, this.tree = lC, this.geometryData = aC, this.materials = PC, this.lite = AC, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = oC ? lC : null
      }
      create(CC) {
        if (this.lite) return CC();
        const DC = this.mr;
        DC._blockEntityCollection = !!this.container;
        try {
          const DC = CC();
          return this.container && (DC._parentContainer = this.container), DC
        } finally {
          DC._blockEntityCollection = !1
        }
      }
      node(CC, DC) {
        return this.create((() => this.lite ? DC ? (0, QD.e)(this.lite, CC) : (0, QD.o)(this.lite, CC) : DC ? new((0, PD.d)().Mesh)(CC, this.mr) : new((0, PD.d)().TransformNode)(CC, this.mr)))
      }
      async load() {
        var CC;
        this.asset.model.json.nodes && this.createRoot();
        const DC = this.lite ? null : this.mr,
          lC = null !== (CC = null === DC || void 0 === DC ? void 0 : DC.blockMaterialDirtyMechanism) && void 0 !== CC && CC;
        let oC;
        DC && (DC.blockMaterialDirtyMechanism = !0);
        try {
          oC = this.loadScene()
        } finally {
          null === DC || void 0 === DC || DC._forceBlockMaterialDirtyMechanism(lC)
        }
        await oC;
        const {
          root: aC,
          tree: PC
        } = this;
        aC && (aC.fn(!0), PC.meshes.push(aC), PC.rootNodes.push(aC));
        for (const KC of this.asset.model.nodes) {
          const CC = this.nodeObjects.get(KC.index);
          CC && ["TransformNode", "LiteNode"].includes(CC.getClassName()) && PC.transformNodes.push(CC);
          for (const DC of null !== (AC = this.nodePrimitives.get(KC.index)) && void 0 !== AC ? AC : []) {
            var AC;
            PC.meshes.push(DC);
            const CC = DC.geometry;
            CC && !PC.geometries.includes(CC) && PC.geometries.push(CC)
          }
        }
      }
      createRoot() {
        const CC = this.node("__root__", !0);
        this.root = CC, CC.fn(!1), this.mr.useRightHandedSystem || xD(GC, CC)
      }
      loadScene() {
        const CC = [];
        for (const DC of this.asset.model.rootNodes) CC.push(this.loadNode(this.asset.model.nodes[DC], (CC => {
          CC.parent = this.root
        })));
        return CC.push(Promise.resolve()), Promise.all(CC).then((() => {}))
      }
      loadNode(CC, DC) {
        const lC = `/nodes/${CC.index}`,
          oC = [],
          aC = aC => {
            if (RD(aC, lC), xD(CC, aC), CC.hasCamera && !this.mr.useRightHandedSystem) {
              const {
                xc: CC
              } = aC;
              CC.set(-1, CC.y, CC.z)
            }
            for (const DC of CC.children) oC.push(this.loadNode(this.asset.model.nodes[DC], (CC => {
              CC.parent = aC
            })));
            (lC => {
              ED(lC, CC.extras), DC(lC)
            })(aC)
          };
        if (null === CC.mesh) {
          const DC = this.node(fC(CC), !1);
          this.nodeObjects.set(CC.index, DC), aC(DC)
        } else {
          const DC = this.asset.model.meshes[CC.mesh];
          oC.push(this.loadMesh(`/meshes/${DC.index}`, CC, DC, aC))
        }
        return Promise.all(oC).then((() => {
          for (const lC of null !== (DC = this.nodePrimitives.get(CC.index)) && void 0 !== DC ? DC : []) {
            var DC;
            vD(lC)
          }
          return this.nodeObjects.get(CC.index)
        }))
      }
      loadMesh(CC, DC, lC, oC) {
        const aC = [],
          PC = fC(DC);
        if (1 === lC.primitives.length) {
          const oC = lC.primitives[0];
          aC.push(this.loadPrimitive(`${CC}/primitives/${oC.index}`, PC, oC, (CC => {
            this.nodeObjects.set(DC.index, CC), this.nodePrimitives.set(DC.index, [CC])
          })))
        } else {
          const oC = this.node(PC, !1);
          this.nodeObjects.set(DC.index, oC);
          const AC = [];
          this.nodePrimitives.set(DC.index, AC);
          for (const DC of lC.primitives) aC.push(this.loadPrimitive(`${CC}/primitives/${DC.index}`, `${PC}_primitive${DC.index}`, DC, (CC => {
            CC.parent = oC, AC.push(CC)
          })))
        }
        const AC = this.nodeObjects.get(DC.index);
        return oC(AC), Promise.all(aC).then((() => AC))
      }
      loadPrimitive(CC, DC, lC, oC) {
        const aC = [],
          PC = this.node(DC, !0);
        if (PC.sideOrientation = this.mr.useRightHandedSystem ? rD.c.CounterClockWiseSideOrientation : rD.c.ClockWiseSideOrientation, aC.push(this.geometryData.load(CC, lC, PC).then((CC => {
            if ((0, AD.g)(PC)) {
              var DC, lC;
              const oC = CC;
              PC.replaceModel(oC, Int32Array.of(0, null !== (DC = null === (lC = oC.indexData) || void 0 === lC ? void 0 : lC.length) && void 0 !== DC ? DC : oC.vertexCount, 0, oC.vertexCount))
            } else this.create((() => (CC.applyToMesh(PC), CC)))
          }))), this.materials) {
          const CC = 0 === lC.mode ? rD.c.PointListDrawMode : rD.c.TriangleFillMode,
            DC = null === lC.material ? null : this.asset.model.materials[lC.material];
          aC.push(this.loadMaterial(DC, CC, (CC => {
            PC.material = CC
          })))
        }
        return RD(PC, CC), oC(PC), Promise.all(aC).then((() => PC))
      }
      loadMaterial(CC, DC, lC) {
        var oC;
        const aC = `${null!==(oC=null===CC||void 0===CC?void 0:CC.index)&&void 0!==oC?oC:"default"}:${DC}`;
        let PC = this.materialData.get(aC);
        return PC || (PC = this.createMaterial(CC, DC), this.materialData.set(aC, PC)), lC(PC.material), PC.promise
      }
      createMaterial(CC, DC) {
        const lC = CC ? CC.name || `material${CC.index}` : "__GLTFLoader._default",
          {
            style: oC,
            unlit: aC
          } = this.materials;
        let PC;
        const AC = this.create((() => {
          const AC = (0, XD.e)({
            name: lC,
            mr: this.mr,
            sets: {
              ...(0, KD.d)(this.asset, CC, oC, aC),
              fillMode: DC
            },
            unrendered: !0
          });
          return PC = AC.model, AC.mirror
        }));
        let KC = Promise.resolve();
        if (CC) {
          const DC = `/materials/${CC.index}`,
            oC = PC.diffuseTexture;
          if (oC && !oC.mirror) KC = new Promise((CC => setTimeout(CC)));
          else if (oC) {
            const aC = oC.mirror;
            aC._parentContainer = this.container, aC.name = `${lC} (Base Color)`, RD(aC, `${DC}${CC.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(aC), KC = (0, yD.s)(oC)
          }
          ED(AC, CC.extras), RD(AC, DC)
        }
        return this.tree.materials.push(AC), {
          material: AC,
          promise: KC
        }
      }
    }

    function uD() {
      hD.i.dracoDecodes = nC.decodes, hD.i.dracoWorkersStarted = nC.workersStarted, hD.i.dracoMostWorkers = nC.mostWorkers
    }
    async function jD(CC, DC, lC, aC, PC) {
      try {
        return await async function(CC, DC, lC, aC, PC, AC) {
          var KC;
          let LC;
          const vC = null === (KC = (0, iD.e)()) || void 0 === KC ? void 0 : KC.wc,
            bC = null !== vC && void 0 !== vC && vC.ar && DC === vC.YV() ? vC : null,
            cC = PC && !bC;
          return await aD(CC, DC, lC, aC, oC.e, (CC => (LC = new nD(DC, cC), new wD(CC, DC, LC, cC, new bD(DC, aC), AC, bC).load())), !PC), LC
        }(CC, DC, lC, sC, aC, PC)
      } finally {
        uD()
      }
    }
    async function SD(CC, DC, lC, aC) {
      try {
        return await aD(CC, DC, lC, sC, oC.e, (CC => aC(CC, new bD(DC, sC))))
      } finally {
        uD()
      }
    }
    cD = KC, iC || (iC = {
      scriptUrl: new URL(cD.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(cD.wasmBinaryUrl, location.href).href
    })
  },
  37970: CC => {
    CC.exports = function(CC, DC, lC, oC) {
      var aC = self || window;
      try {
        try {
          var PC;
          try {
            PC = new aC.Blob([CC])
          } catch (vC) {
            (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
          }
          var AC = aC.URL || aC.webkitURL,
            KC = AC.createObjectURL(PC),
            LC = new aC[DC](KC, lC);
          return AC.revokeObjectURL(KC), LC
        } catch (vC) {
          return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
        }
      } catch (vC) {
        if (!oC) throw Error("Inline worker is not supported");
        return new aC[DC](oC, lC)
      }
    }
  },
  54375: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  54369: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);