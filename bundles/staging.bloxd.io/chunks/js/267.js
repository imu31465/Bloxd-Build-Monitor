export const id = 267;
export const ids = [267];
export const modules = {
  57341: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      loadGlbAsset: () => gQ,
      loadGlbTree: () => FQ
    });
    var le = je(41789),
      Me = je(799),
      ae = je(1432);

    function Re(ee) {
      return (0, Me.isThroughDiscordProxy)() ? `https://${ae.c.discordDomain}/${ee.href}` : ee.href
    }
    const ne = {
      scriptUrl: Re(new je.U(je(57348))),
      wasmBinaryUrl: Re(new je.U(je(57354)))
    };
    var Ye = je(3003),
      re = je(39308),
      oe = je.n(re);

    function Ke() {
      return oe()('(()=>{class ee extends Error{}function Qe(Qe,je){const le=Qe._malloc(je);if(0===le)throw new ee(`Draco: the decoder\'s heap refused ${je} bytes`);return le}function je(je,le,Me,ae){let Re=null,ne=null,Ye=null;try{Re=new je.Decoder,ne=new je.DecoderBuffer,ne.Init(le,le.byteLength);let re=0;const oe=Re.GetEncodedGeometryType(ne);if(oe===je.TRIANGULAR_MESH){const Qe=new je.Mesh;Ye=Qe;const le=Re.DecodeBufferToMesh(ne,Qe);if(!le.ok()||0===Qe.ptr)throw new ee(le.error_msg());re=3*Qe.num_faces()}else{if(oe!==je.POINT_CLOUD)throw new ee(`Draco: Cannot decode invalid geometry type ${oe}`);{const Qe=new je.PointCloud;Ye=Qe;const le=Re.DecodeBufferToPointCloud(ne,Qe);if(!le.ok()||!Qe.ptr)throw new ee(le.error_msg())}}const Ke=Ye.num_points();if(Ke!==ae.vertices||re!==ae.indices)throw new ee(`Draco: decoded ${Ke} vertices and ${re} indices, the accessors declare ${ae.vertices} and ${ae.indices}`);const ie=function(ee){return{[ee.DT_FLOAT32]:Float32Array,[ee.DT_INT8]:Int8Array,[ee.DT_INT16]:Int16Array,[ee.DT_INT32]:Int32Array,[ee.DT_UINT8]:Uint8Array,[ee.DT_UINT16]:Uint16Array,[ee.DT_UINT32]:Uint32Array}}(je),Ae=[];for(const Qe of Object.keys(Me)){const je=Me[Qe],le=ae.components[Qe],ne=Re.GetAttributeByUniqueId(Ye,je);if(!ne||0===ne.ptr)throw new ee(`Draco: no attribute with id ${je} (${Qe})`);const re=ne.data_type();if(!ie[re])throw new ee(`Draco: Cannot decode invalid data type ${re}`);if(ne.num_components()!==le)throw new ee(`Draco: ${Qe} decodes to ${ne.num_components()} components, its accessor declares ${le}`);Ae.push([Qe,ne,ie[re]])}let we=null;if(oe===je.TRIANGULAR_MESH){const ee=4*re,le=Qe(je,ee);try{Re.GetTrianglesUInt32Array(Ye,ee,le),we=new Uint32Array(re),we.set(new Uint32Array(je.HEAPF32.buffer,le,re))}finally{je._free(le)}}const fe=[];for(const[ee,le,Me]of Ae){const ae=le.num_components(),ne=Ke*ae,re=ne*Me.BYTES_PER_ELEMENT,oe=Qe(je,re);try{Re.GetAttributeDataArrayForAllPoints(Ye,le,le.data_type(),re,oe),fe.push({kind:ee,data:new Me(je.HEAPF32.buffer,oe,ne).slice(),size:ae,byteOffset:le.byte_offset(),byteStride:le.byte_stride(),normalized:le.normalized()})}finally{je._free(oe)}}return{indices:we,attributes:fe,totalVertices:Ke}}finally{Ye&&je.destroy(Ye),ne&&je.destroy(ne),Re&&je.destroy(Re)}}const le=self;let Me=null;self.onmessage=ee=>{let{data:Qe}=ee;if("init"===Qe.id){try{importScripts(Qe.url),Me=DracoDecoderModule({wasmBinary:Qe.wasmBinary}),le.postMessage({id:"initDone"})}catch(re){le.postMessage({id:"initError",message:re instanceof Error?re.message:String(re)})}return}const{seq:ae,data:Re,attributeIds:ne,expected:Ye}=Qe;Me?Me.then((ee=>{try{const Qe=je(ee,Re,ne,Ye),Me=Qe.attributes.map((ee=>ee.data.buffer));Qe.indices&&Me.push(Qe.indices.buffer),le.postMessage({id:"decoded",seq:ae,...Qe},Me)}catch(re){le.postMessage({id:"decodeError",seq:ae,message:re instanceof Error?re.message:String(re)})}}),(ee=>{le.postMessage({id:"decodeError",seq:ae,message:ee instanceof Error?ee.message:String(ee)})})):le.postMessage({id:"decodeError",seq:ae,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, je.p + "dracoDecode.worker.349db283.worker.js")
    }
    var ie = je(117),
      Ae = je(5958),
      we = je(976);
    const fe = 2;
    const Ne = 1e3;
    let Pe = null,
      me = null;
    const pe = [],
      ce = [];
    let ve = 0;
    const Se = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let he = null;

    function Ge() {
      if (!Pe) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: ee,
        wasmBinaryUrl: Qe
      } = Pe;
      return me ??= (0, Ye.H)(Qe), me.catch((() => {
        me = null
      })), Se.workersStarted++, Promise.all([me, (0, we.o)()]).then((Qe => {
        let [je] = Qe;
        return new Promise(((Qe, le) => {
          const Me = new Ke;
          Me.onerror = ee => {
            Me.onmessage = null, Me.onerror = null, Me.terminate(), le(new Error("Draco: the decode worker failed to start" + (ee.message ? `: ${ee.message}` : " (its script did not load)")))
          }, Me.onmessage = ee => {
            let {
              data: je
            } = ee;
            Me.onmessage = null, Me.onerror = null, "initDone" === je.id ? Qe(Me) : (Me.terminate(), le(new Error(`Draco: ${"initError"===je.id?je.message:"the worker did not start"}`)))
          };
          const ae = je.slice().buffer,
            Re = {
              id: "init",
              url: ee,
              wasmBinary: ae
            };
          Me.postMessage(Re, [ae])
        }))
      }))
    }

    function Fe(ee) {
      const Qe = pe.indexOf(ee); - 1 !== Qe && pe.splice(Qe, 1);
      const je = ce.shift();
      je && te(je)
    }

    function ge(ee, Qe) {
      ee.busy = !0, ee.releaseTimer && (clearTimeout(ee.releaseTimer), ee.releaseTimer = null);
      ee.worker.then((je => {
        const le = ve++;
        je.onmessage = Me => {
          let {
            data: ae
          } = Me;
          if (("decoded" === ae.id || "decodeError" === ae.id) && ae.seq === le) {
            if (je.onmessage = null, je.onerror = null, "decoded" === ae.id) return Se.decodes++, Qe.resolve({
              indices: ae.indices,
              attributes: ae.attributes,
              totalVertices: ae.totalVertices
            }), void(() => {
              const Qe = ce.shift();
              Qe ? ge(ee, Qe) : (ee.busy = !1, ee.releaseTimer = setTimeout((() => {
                const Qe = pe.indexOf(ee); - 1 !== Qe && pe.splice(Qe, 1), ee.worker.then((ee => {
                  ee.terminate()
                }))
              }), Ne))
            })();
            je.terminate(), Qe.reject(new Error(ae.message)), Fe(ee)
          }
        }, je.onerror = le => {
          je.onmessage = null, je.onerror = null, je.terminate(), Qe.reject(new Error(`Draco: the decode worker failed: ${le.message}`)), Fe(ee)
        };
        const Me = {
          id: "decode",
          seq: le,
          data: Qe.data,
          attributeIds: Qe.attributeIds,
          expected: Qe.expected
        };
        je.postMessage(Me, [Qe.data.buffer])
      }), (je => {
        Qe.reject(je instanceof Error ? je : new Error(String(je))), Fe(ee)
      }))
    }

    function te(ee) {
      const Qe = pe.find((ee => !ee.busy));
      if (Qe) ge(Qe, ee);
      else {
        if (he ??= (0, Ae.e)() ? 1 : function(ee, Qe) {
            const je = ee ? Math.max(1, Math.min(Math.floor(.5 * ee), 4)) : 1;
            return Qe ? Math.min(je, fe) : je
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, ie.isMobile)()), pe.length < he) {
          const Qe = {
            worker: Ge(),
            busy: !0,
            releaseTimer: null
          };
          return pe.push(Qe), Se.mostWorkers = Math.max(Se.mostWorkers, pe.length), void ge(Qe, ee)
        }
        ce.push(ee)
      }
    }

    function Be(ee, Qe, je) {
      return new Promise(((le, Me) => {
        te({
          data: new Int8Array(ee.buffer, ee.byteOffset, ee.byteLength).slice(),
          attributeIds: Qe,
          expected: je,
          resolve: le,
          reject: Me
        })
      }))
    }
    var ze = je(41231),
      Le = je(41238),
      Te = je(37339),
      Ue = je(37330);
    const qe = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Je(ee) {
      const Qe = (0, Ue.g)(ee.byteLength);
      if (Qe) throw new Te.r(Qe);
      const {
        json: je,
        bin: le
      } = (0, Te.D)(ee), Me = (0, Ue.f)(je, le);
      if (Me) throw new Te.r(Me);
      try {
        return function(ee, Qe) {
          var je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne;
          const Pe = new Map,
            me = je => {
              let le = Pe.get(je);
              if (!le) {
                var Me;
                const ae = ee.bufferViews[je],
                  Re = null !== (Me = ae.byteOffset) && void 0 !== Me ? Me : 0;
                le = {
                  index: je,
                  bytes: Qe.subarray(Re, Re + ae.byteLength),
                  byteStride: ae.byteStride
                }, Pe.set(je, le)
              }
              return le
            },
            pe = new Map,
            ce = Qe => {
              let je = pe.get(Qe);
              if (!je) {
                var le;
                const Me = ee.accessors[Qe];
                je = {
                  index: Qe,
                  count: Me.count,
                  type: Me.type,
                  numComponents: Te.s[Me.type],
                  componentType: Me.componentType,
                  normalized: null !== (le = Me.normalized) && void 0 !== le && le,
                  byteOffset: Me.byteOffset,
                  bufferView: void 0 === Me.bufferView ? null : me(Me.bufferView),
                  min: Me.min,
                  max: Me.max
                }, pe.set(Qe, je)
              }
              return je
            },
            ve = null !== (je = null === (le = ee.extensionsUsed) || void 0 === le ? void 0 : le.includes("KHR_draco_mesh_compression")) && void 0 !== je && je,
            Se = (null !== (Me = ee.meshes) && void 0 !== Me ? Me : []).map(((Qe, je) => {
              const le = Qe.primitives.map(((Qe, je) => {
                var le, Me, ae;
                const Re = ve ? null === (le = Qe.extensions) || void 0 === le ? void 0 : le.KHR_draco_mesh_compression : void 0;
                let ne = null;
                const Ye = [];
                if (Re) {
                  const je = {
                    vertices: ee.accessors[Qe.attributes.POSITION].count,
                    indices: void 0 === Qe.indices ? 0 : ee.accessors[Qe.indices].count,
                    components: {}
                  };
                  ne = {
                    bufferView: me(Re.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: je
                  };
                  for (const [le, Me] of Te.h) {
                    const ae = Re.attributes[le];
                    if (void 0 === ae) continue;
                    ne.attributeIds[Me] = ae;
                    const Ye = Qe.attributes[le];
                    var re;
                    if (void 0 !== Ye) ne.normalized[Me] = null !== (re = ee.accessors[Ye].normalized) && void 0 !== re && re, je.components[Me] = Te.s[ee.accessors[Ye].type]
                  }
                } else
                  for (const [ee, oe] of Te.h) {
                    const je = Qe.attributes[ee];
                    void 0 !== je && Ye.push({
                      semantic: ee,
                      kind: oe,
                      accessor: ce(je)
                    })
                  }
                return {
                  index: je,
                  mode: null !== (Me = Qe.mode) && void 0 !== Me ? Me : 4,
                  attributes: Ye,
                  indices: Re || void 0 === Qe.indices ? null : ce(Qe.indices),
                  position: void 0 === Qe.attributes.POSITION ? null : ce(Qe.attributes.POSITION),
                  material: null !== (ae = Qe.material) && void 0 !== ae ? ae : null,
                  draco: ne
                }
              }));
              return {
                index: je,
                name: Qe.name,
                primitives: le,
                extras: Qe.extras
              }
            })),
            he = (null !== (ae = ee.nodes) && void 0 !== ae ? ae : []).map(((ee, Qe) => {
              var je, le;
              return {
                index: Qe,
                name: ee.name,
                children: null !== (je = ee.children) && void 0 !== je ? je : [],
                mesh: null !== (le = ee.mesh) && void 0 !== le ? le : null,
                translation: ee.translation,
                rotation: ee.rotation,
                scale: ee.scale,
                hasCamera: void 0 !== ee.camera,
                extras: ee.extras
              }
            })),
            Ge = null !== (Re = null === (ne = ee.extensionsUsed) || void 0 === ne ? void 0 : ne.includes("KHR_materials_unlit")) && void 0 !== Re && Re,
            Fe = null !== (Ye = null === (re = ee.extensionsUsed) || void 0 === re ? void 0 : re.includes("KHR_texture_transform")) && void 0 !== Ye && Ye,
            ge = (null !== (oe = ee.materials) && void 0 !== oe ? oe : []).map(((ee, Qe) => {
              var je, le, Me, ae;
              const Re = ee.pbrMetallicRoughness,
                ne = null === Re || void 0 === Re ? void 0 : Re.baseColorTexture;
              return {
                index: Qe,
                name: ee.name,
                extras: ee.extras,
                unlit: Ge && void 0 !== (null === (je = ee.extensions) || void 0 === je ? void 0 : je.KHR_materials_unlit),
                pbr: Re ? {
                  baseColorFactor: Re.baseColorFactor,
                  metallicFactor: Re.metallicFactor,
                  roughnessFactor: Re.roughnessFactor
                } : null,
                baseColorTexture: ne ? {
                  texture: ne.index,
                  transform: Fe && (null === (le = ne.extensions) || void 0 === le ? void 0 : le.KHR_texture_transform) || null
                } : null,
                emissiveFactor: ee.emissiveFactor,
                alphaMode: null !== (Me = ee.alphaMode) && void 0 !== Me ? Me : "OPAQUE",
                alphaCutoff: ee.alphaCutoff,
                doubleSided: null !== (ae = ee.doubleSided) && void 0 !== ae && ae
              }
            })),
            te = (null !== (Ke = ee.textures) && void 0 !== Ke ? Ke : []).map(((Qe, je) => {
              var le, Me;
              const ae = void 0 === Qe.sampler ? qe : {
                index: Qe.sampler,
                ...null === (le = ee.samplers) || void 0 === le ? void 0 : le[Qe.sampler]
              };
              return {
                index: je,
                sampler: {
                  index: ae.index,
                  magFilter: ae.magFilter,
                  minFilter: ae.minFilter,
                  wrapS: ae.wrapS,
                  wrapT: ae.wrapT
                },
                image: null !== (Me = Qe.source) && void 0 !== Me ? Me : -1
              }
            })),
            Be = (null !== (ie = ee.images) && void 0 !== ie ? ie : []).map(((ee, Qe) => ({
              index: Qe,
              name: ee.name,
              mimeType: ee.mimeType,
              bufferView: me(ee.bufferView)
            }))),
            ze = null !== (Ae = (0, Te.z)(ee)) && void 0 !== Ae ? Ae : 0;
          return {
            json: ee,
            rootNodes: null !== (we = null === (fe = ee.scenes) || void 0 === fe || null === (Ne = fe[ze]) || void 0 === Ne ? void 0 : Ne.nodes) && void 0 !== we ? we : [],
            nodes: he,
            meshes: Se,
            materials: ge,
            textures: te,
            images: Be
          }
        }(je, le)
      } catch (ae) {
        throw ae instanceof Te.k ? ae : new Te.k(`reading the GLB failed: ${ae instanceof Error?ae.message:String(ae)}`)
      }
    }
    async function We(ee, Qe) {
      var je, le;
      const Me = ee.draco;
      if (!Me) throw new Te.k("not a Draco primitive");
      let ae;
      try {
        ae = await Qe(Me.bufferView.bytes, Me.attributeIds, Me.expected)
      } catch (re) {
        throw new Te.k(`Draco decoding failed: ${re instanceof Error?re.message:String(re)}`)
      }
      const {
        vertices: Re,
        indices: ne,
        components: Ye
      } = Me.expected;
      if (ae.totalVertices !== Re || (null !== (je = null === (le = ae.indices) || void 0 === le ? void 0 : le.length) && void 0 !== je ? je : 0) !== ne || ae.attributes.some((ee => ee.size !== Ye[ee.kind] || ee.data.length !== Re * ee.size))) throw new Te.k("Draco decoding gave other counts than the accessors declare");
      for (const oe of ae.attributes) {
        const ee = Me.normalized[oe.kind];
        void 0 !== ee && (oe.normalized = ee)
      }
      return ae
    }
    const Ce = new WeakMap;

    function ye(ee, Qe) {
      var je;
      const le = null !== (je = Ce.get(ee)) && void 0 !== je ? je : Qe(ee);
      return Ce.set(ee, le), le
    }

    function Ie(ee) {
      const Qe = ee.bufferView,
        je = 5125 === ee.componentType ? Uint32Array : Uint16Array,
        le = Qe.bytes.buffer,
        Me = Qe.bytes.byteOffset + (ee.byteOffset || 0);
      return Me % je.BYTES_PER_ELEMENT !== 0 ? new je(le.slice(Me, Me + ee.count * je.BYTES_PER_ELEMENT), 0) : new je(le, Me, ee.count)
    }

    function He(ee, Qe) {
      if (ee.min && ee.max) return [new Float64Array(ee.min), new Float64Array(ee.max)];
      const je = Qe.find((ee => {
          let {
            kind: Qe
          } = ee;
          return "position" === Qe
        })),
        le = je ? (0, Le.f)(je, ee.count) : new Float32Array(0);
      return (0, Le.o)(le.length / 3, ((ee, Qe) => le[3 * ee + Qe]))
    }

    function se(ee) {
      const Qe = ee.attributes.map((ee => {
          var Qe, je;
          let {
            kind: le,
            accessor: Me
          } = ee;
          const {
            bufferView: ae,
            numComponents: Re
          } = Me;
          if (!ae) {
            return {
              kind: le,
              data: ye(Me, (() => new Float32Array(Re * Me.count))),
              offset: 0,
              stride: 4 * Re,
              components: Re,
              glType: 5126,
              isNormalized: !1
            }
          }
          const ne = null !== (Qe = ae.byteStride) && void 0 !== Qe ? Qe : Re * Te.c[Me.componentType];
          return {
            kind: le,
            data: ae.bytes,
            offset: null !== (je = Me.byteOffset) && void 0 !== je ? je : 0,
            stride: ne,
            components: Re,
            glType: Me.componentType,
            isNormalized: Me.normalized
          }
        })),
        je = ee.indices,
        le = je && ye(je, Ie),
        Me = ee.position;
      return new Le.d(Qe, le, Me.count, ...He(Me, Qe))
    }
    const be = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function de(ee, Qe) {
      const je = Qe.attributes.map((ee => {
        let {
          kind: Qe,
          data: je,
          size: le,
          byteOffset: Me,
          byteStride: ae,
          normalized: Re
        } = ee;
        return {
          kind: Qe,
          data: je,
          offset: Me,
          stride: ae,
          components: le,
          glType: 5120 + be.indexOf(je.constructor),
          isNormalized: Re
        }
      }));
      return new Le.d(je, Qe.indices, Qe.totalVertices, ...He(ee.position, je))
    }

    function ke(ee) {
      const Qe = ee.lastIndexOf("/");
      return Qe < 0 ? ee : ee.substring(Qe + 1)
    }

    function Oe(ee) {
      const Qe = ee.lastIndexOf("/");
      return Qe < 0 ? "" : ee.substring(0, Qe + 1)
    }

    function Xe(ee) {
      return ee.name || `node${ee.index}`
    }
    const xe = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      Ee = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      Ve = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function ue(ee) {
      var Qe, je, le, Me;
      const ae = null !== (Qe = ee.minFilter) && void 0 !== Qe ? Qe : 9987;
      return 9729 === (null !== (je = ee.magFilter) && void 0 !== je ? je : 9729) ? null !== (le = Ee[ae]) && void 0 !== le ? le : 3 : null !== (Me = Ve[ae]) && void 0 !== Me ? Me : 4
    }
    const Ze = {
      33071: 0,
      33648: 2
    };

    function De(ee) {
      var Qe;
      return null !== (Qe = Ze[null !== ee && void 0 !== ee ? ee : 10497]) && void 0 !== Qe ? Qe : 1
    }

    function eQ(ee) {
      return 9728 === ee.minFilter || 9729 === ee.minFilter
    }

    function QQ(ee) {
      var Qe, je, le;
      const Me = Float64Array.from(null !== (Qe = ee.scale) && void 0 !== Qe ? Qe : [1, 1, 1]);
      return ee.hasCamera && (Me[0] = -1), {
        translation: Float64Array.from(null !== (je = ee.translation) && void 0 !== je ? je : [0, 0, 0]),
        rotation: Float64Array.from(null !== (le = ee.rotation) && void 0 !== le ? le : [0, 0, 0, 1]),
        scale: Me
      }
    }

    function jQ(ee, Qe) {
      let {
        translation: je,
        rotation: le,
        scale: Me
      } = ee;
      const ae = new Float32Array(16);
      return (0, ze.e)(Me, 0, le, 0, je, 0, ae), Qe && (0, ze.n)(ae, Qe, 0, ae), ae
    }
    class lQ {
      constructor(ee, Qe, je, le) {
        this.model = ee, this.decode = Qe, this.fileInfo = je, this.uniqueRootUrl = le, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const Me = new Set,
          ae = (Qe, je) => {
            const le = ee.nodes[Qe];
            if (this.parents.has(le)) throw new Te.k(`/nodes/${Qe}: Invalid recursive node hierarchy`);
            this.parents.set(le, je);
            const Re = null === le.mesh ? [] : ee.meshes[le.mesh].primitives,
              ne = Re.map((ee => {
                const Qe = Re.length > 1;
                return {
                  name: Qe ? `${Xe(le)}_primitive${ee.index}` : Xe(le),
                  node: le,
                  primitive: ee,
                  part: Qe,
                  geometry: null
                }
              }));
            this.uses.set(le, ne);
            const Ye = null !== le.mesh && Me.has(le.mesh);
            Me.add(le.mesh), this.own.set(le, Ye ? [] : ne);
            for (const ee of le.children) ae(ee, le)
          };
        for (const Re of ee.rootNodes) ae(Re, null);
        this.primitives = ee.nodes.flatMap((ee => {
          var Qe;
          return null !== (Qe = this.own.get(ee)) && void 0 !== Qe ? Qe : []
        }))
      }
      decodeGeometries() {
        const ee = new Map;
        return Promise.all(this.primitives.map((async Qe => {
          const {
            primitive: je
          } = Qe, le = je.draco;
          let Me = le ? ee.get(le.bufferView.index) : Promise.resolve(se(je));
          Me || (Me = We(je, this.decode).then((ee => de(je, ee))), ee.set(le.bufferView.index, Me)), Qe.geometry = await Me
        })))
      }
      parentOf(ee) {
        var Qe;
        return null !== (Qe = this.parents.get(ee)) && void 0 !== Qe ? Qe : null
      }
      meshesUnder(ee) {
        const Qe = this.model.nodes.filter((ee => this.uses.has(ee)));
        for (const le of Qe) {
          const Qe = this.uses.get(le),
            je = Qe.find((Qe => Qe.name === ee));
          if (je) return 1 === Qe.length ? this.subtree(le) : this.own.get(le).includes(je) ? [je] : []
        }
        const je = Qe.find((Qe => 1 !== this.uses.get(Qe).length && Xe(Qe) === ee));
        return je ? this.subtree(je) : null
      }
      subtree(ee) {
        return [...this.own.get(ee), ...ee.children.flatMap((ee => this.subtree(this.model.nodes[ee])))]
      }
      worldMatrix(ee, Qe, je) {
        let le = jQ(QQ(Qe ? xe : {}), null);
        const Me = [];
        for (let Re = ee.part ? ee.node : this.parentOf(ee.node); Re; Re = this.parentOf(Re)) Me.unshift(Re);
        for (const Re of Me) le = jQ(QQ(Re), le);
        const ae = QQ(ee.part ? {} : ee.node);
        return void 0 !== je && ae.scale.fill(je), jQ(ae, le)
      }
      floats(ee) {
        const {
          vertexAttributes: Qe,
          vertexCount: je
        } = ee.geometry;
        return new Map(Qe.map((ee => [ee.kind, (0, Le.f)(ee, je)])))
      }
      imageUrl(ee) {
        return function(ee, Qe, je) {
          let {
            name: le
          } = Qe;
          return `data:${ee}${le}#image${je}`
        }(this.uniqueRootUrl, this.fileInfo, ee)
      }
      textureDesc(ee, Qe) {
        var je;
        let {
          texture: le,
          transform: Me
        } = ee;
        const {
          sampler: ae,
          image: Re
        } = this.model.textures[le], {
          bufferView: ne,
          mimeType: Ye,
          name: re
        } = this.model.images[Re], oe = Me && {
          ...Me.offset ? {
            uOffset: Me.offset[0],
            vOffset: Me.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...Me.rotation ? {
            wAng: -Me.rotation
          } : {},
          ...Me.scale ? {
            uScale: Me.scale[0],
            vScale: Me.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Re),
          noMipmap: eQ(ae),
          invertY: !1,
          samplingMode: ue(ae),
          data: {
            bytes: ne.bytes,
            mimeType: Ye,
            label: re,
            context: `/textures/${le}`
          },
          sets: {
            wrapU: De(ae.wrapS),
            wrapV: De(ae.wrapT),
            ...oe,
            coordinatesIndex: null !== (je = null === Me || void 0 === Me ? void 0 : Me.texCoord) && void 0 !== je ? je : 0,
            hasAlpha: Qe
          }
        }
      }
    }
    async function MQ(ee, Qe, je, le, Me, ae) {
      let Re = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const ne = function(ee, Qe, je) {
          return "string" !== typeof Qe ? {
            url: "",
            rootUrl: ee,
            name: je()
          } : Qe ? Qe.startsWith("data:") ? {
            url: Qe,
            rootUrl: ee,
            name: ""
          } : ee ? {
            url: ee + Qe,
            rootUrl: ee,
            name: Qe
          } : {
            url: Qe,
            rootUrl: Oe(Qe),
            name: ke(Qe)
          } : {
            url: ee,
            rootUrl: Oe(ee),
            name: ke(ee)
          }
        }(je, ee, Me),
        Ye = {};
      Qe.addPendingData(Ye);
      try {
        const je = Je(await async function(ee, Qe) {
            return "string" !== typeof Qe ? Qe : ee.url.startsWith("data:") ? (0, Te.u)(ee.url) : await (0, Te.x)(ee.url)
          }(ne, ee)),
          Ye = new lQ(je, le, ne, function(ee, Qe) {
            let {
              rootUrl: je,
              name: le
            } = ee;
            return !je.startsWith("file:") && le ? je : `${je}${Qe()}/`
          }(ne, Me));
        return await ae(Ye), Qe.importedMeshesFiles && (Qe.loadingPluginName = "Rk", Re && Qe.importedMeshesFiles.push(ne.url)), Ye
      } finally {
        Qe.removePendingData(Ye)
      }
    }
    var aQ = je(41346),
      RQ = je(41208),
      nQ = je(41772);

    function YQ(ee) {
      if (null === ee || void 0 === ee || !ee.min || !ee.max) return null;
      const [Qe, je, le] = ee.min, [Me, ae, Re] = ee.max, {
        BoundingInfo: ne,
        Qf: Ye
      } = (0, aQ.e)();
      return new ne(new Ye(Qe, je, le), new Ye(Me, ae, Re))
    }

    function rQ(ee) {
      (0, RQ.h)(ee) || (ee.geometry && ee.geometry.useBoundingInfoFromGeometry ? ee._updateBoundingInfo() : ee.refreshBoundingInfo(!0, !0))
    }
    class oQ {
      constructor(ee, Qe) {
        this.KN = ee, this.decode = Qe, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(ee) {
        let Qe = this.viewData.get(ee.index);
        return Qe || (Qe = this.bufferData.then((() => ee.bytes)), this.viewData.set(ee.index, Qe)), Qe
      }
      viewBuffer(ee) {
        let Qe = this.viewBuffers.get(ee.index);
        return Qe || (Qe = this.viewBytes(ee).then((ee => new((0, aQ.e)().AK)(this.KN.Dw(), ee, !1))), this.viewBuffers.set(ee.index, Qe)), Qe
      }
      vertexBuffer(ee, Qe) {
        const {
          kind: je,
          data: le
        } = Qe, Me = `${ee.index}:${je}`;
        let ae = this.vertexBuffers.get(Me);
        if (!ae) {
          const Re = ee.bufferView;
          ae = Re ? this.viewBuffer(Re).then((ee => this.layoutVertexBuffer(ee, Qe))) : Promise.resolve(le).then((ee => new((0, aQ.e)().VertexBuffer)(this.KN.Dw(), ee, je, !1))), this.vertexBuffers.set(Me, ae)
        }
        return ae
      }
      layoutVertexBuffer(ee, Qe) {
        let {
          kind: je,
          offset: le,
          stride: Me,
          components: ae,
          glType: Re,
          isNormalized: ne
        } = Qe;
        const Ye = this.KN.Dw();
        return new((0, aQ.e)().VertexBuffer)(Ye, ee, je, !1, void 0, Me, void 0, le, ae, Re, ne, !0, void 0, !0)
      }
      load(ee, Qe, je) {
        const le = (0, RQ.h)(je),
          Me = ee => {
            le || (je._delayInfo = je._delayInfo || [], -1 === je._delayInfo.indexOf(ee) && je._delayInfo.push(ee))
          },
          ae = Qe.draco;
        if (ae) {
          for (const ee in ae.attributeIds) Me(ee);
          let Re = this.dracoGeometry.get(ae.bufferView.index);
          return Re || (Re = this.viewBytes(ae.bufferView).then((async () => {
            let Me;
            try {
              Me = await We(Qe, this.decode)
            } catch (Ye) {
              throw new Te.k(`${ee}: ${Ye instanceof Error?Ye.message:String(Ye)}`)
            }
            const ae = de(Qe, Me);
            if (le) return ae;
            const Re = YQ(Qe.position),
              ne = new((0, aQ.e)().MirroredGeometry)(je.name, this.KN);
            Re && (ne._boundingInfo = Re, ne.useBoundingInfoFromGeometry = !0), ae.indexData && ne.setIndices(ae.indexData);
            for (const ee of ae.vertexAttributes) ne.setVerticesBuffer(this.layoutVertexBuffer(ee.data, ee), ae.vertexCount);
            return ne.link(ae), ne
          })), this.dracoGeometry.set(ae.bufferView.index, Re)), Re
        }
        const Re = [],
          ne = se(Qe);
        if (le) return je.isUnIndexed = !ne.indexData, je.hasVertexAlpha = (0, nQ.h)(Qe), Promise.resolve(ne);
        const Ye = new((0, aQ.e)().MirroredGeometry)(je.name, this.KN),
          {
            indexData: re
          } = ne;
        re ? Re.push(this.viewBytes(Qe.indices.bufferView).then((() => {
          Ye.setIndices(re)
        }))) : je.isUnIndexed = !0;
        for (const [oe, {
            kind: Ke,
            accessor: ie
          }] of Qe.attributes.entries()) Me(Ke), Re.push(this.vertexBuffer(ie, ne.vertexAttributes[oe]).then((ee => {
          if ("position" === ee.getKind()) {
            const ee = YQ(ie);
            ee && (Ye._boundingInfo = ee, Ye.useBoundingInfoFromGeometry = !0)
          }
          Ye.setVerticesBuffer(ee, ne.vertexCount)
        })));
        return (0, nQ.h)(Qe) && (je.hasVertexAlpha = !0), Promise.all(Re).then((() => (Ye.link(ne), Ye)))
      }
    }
    var KQ, iQ = je(41143),
      AQ = je(40907),
      wQ = je(41784),
      fQ = je(41032),
      NQ = je(41113),
      PQ = je(2981),
      mQ = je(41080);

    function pQ(ee, Qe) {
      ee.metadata = ee.metadata || {};
      const je = ee._internalMetadata = ee._internalMetadata || {},
        le = je.Rk = je.Rk || {};
      (le.pointers = le.pointers || []).push(Qe)
    }

    function cQ(ee, Qe) {
      if (Qe && Object.keys(Qe).length > 0) {
        const je = ee.metadata = ee.metadata || {};
        (je.Rk = je.Rk || {}).extras = Qe
      }
    }

    function vQ(ee, Qe) {
      Qe.position = ee.translation ? AQ.Qf.FromArray(ee.translation) : AQ.Qf.Zero(), Qe.rotationQuaternion = ee.rotation ? AQ.Quaternion.FromArray(ee.rotation) : AQ.Quaternion.Identity(), Qe.JK = ee.scale ? AQ.Qf.FromArray(ee.scale) : AQ.Qf.One()
    }
    class SQ {
      constructor(ee, Qe) {
        if (this.KN = ee, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Qe) {
          const Qe = ee.Dw(),
            je = ee.sE.add((() => {
              this.dispose()
            })),
            le = Qe.Zw.add((() => {
              for (const ee of [...this.geometries, ...this.meshes, ...this.textures]) ee._rebuild()
            }));
          this.release = () => {
            ee.sE.remove(je), Qe.Zw.remove(le)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const ee of this.meshes) this.KN.dRe(ee);
          for (const ee of this.materials) this.KN.addMaterial(ee);
          for (const ee of this.geometries) this.KN.addGeometry(ee);
          for (const ee of this.transformNodes) this.KN.addTransformNode(ee);
          for (const ee of this.textures) this.KN.addTexture(ee)
        }
      }
      dispose() {
        var ee;
        for (const Qe of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const ee of Qe.slice()) ee.dispose();
          Qe.length = 0
        }
        null === (ee = this.release) || void 0 === ee || ee.call(this), this.release = null
      }
    }
    class hQ {
      constructor(ee, Qe, je, le, Me, ae, Re) {
        this.asset = ee, this.KN = Qe, this.tree = je, this.geometryData = Me, this.materials = ae, this.lite = Re, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = le ? je : null
      }
      create(ee) {
        if (this.lite) return ee();
        const Qe = this.KN;
        Qe._blockEntityCollection = !!this.container;
        try {
          const Qe = ee();
          return this.container && (Qe._parentContainer = this.container), Qe
        } finally {
          Qe._blockEntityCollection = !1
        }
      }
      node(ee, Qe) {
        return this.create((() => this.lite ? Qe ? (0, wQ.e)(this.lite, ee) : (0, wQ.s)(this.lite, ee) : Qe ? new((0, aQ.e)().Mesh)(ee, this.KN) : new((0, aQ.e)().TransformNode)(ee, this.KN)))
      }
      async load() {
        var ee;
        this.asset.model.json.nodes && this.createRoot();
        const Qe = this.lite ? null : this.KN,
          je = null !== (ee = null === Qe || void 0 === Qe ? void 0 : Qe.blockMaterialDirtyMechanism) && void 0 !== ee && ee;
        let le;
        Qe && (Qe.blockMaterialDirtyMechanism = !0);
        try {
          le = this.loadScene()
        } finally {
          null === Qe || void 0 === Qe || Qe._forceBlockMaterialDirtyMechanism(je)
        }
        await le;
        const {
          root: Me,
          tree: ae
        } = this;
        Me && (Me.sG(!0), ae.meshes.push(Me), ae.rootNodes.push(Me));
        for (const ne of this.asset.model.nodes) {
          const ee = this.nodeObjects.get(ne.index);
          ee && ["TransformNode", "LiteNode"].includes(ee.getClassName()) && ae.transformNodes.push(ee);
          for (const Qe of null !== (Re = this.nodePrimitives.get(ne.index)) && void 0 !== Re ? Re : []) {
            var Re;
            ae.meshes.push(Qe);
            const ee = Qe.geometry;
            ee && !ae.geometries.includes(ee) && ae.geometries.push(ee)
          }
        }
      }
      createRoot() {
        const ee = this.node("__root__", !0);
        this.root = ee, ee.sG(!1), this.KN.useRightHandedSystem || vQ(xe, ee)
      }
      loadScene() {
        const ee = [];
        for (const Qe of this.asset.model.rootNodes) ee.push(this.loadNode(this.asset.model.nodes[Qe], (ee => {
          ee.parent = this.root
        })));
        return ee.push(Promise.resolve()), Promise.all(ee).then((() => {}))
      }
      loadNode(ee, Qe) {
        const je = `/nodes/${ee.index}`,
          le = [],
          Me = Me => {
            if (pQ(Me, je), vQ(ee, Me), ee.hasCamera && !this.KN.useRightHandedSystem) {
              const {
                JK: ee
              } = Me;
              ee.set(-1, ee.y, ee.z)
            }
            for (const Qe of ee.children) le.push(this.loadNode(this.asset.model.nodes[Qe], (ee => {
              ee.parent = Me
            })));
            (je => {
              cQ(je, ee.extras), Qe(je)
            })(Me)
          };
        if (null === ee.mesh) {
          const Qe = this.node(Xe(ee), !1);
          this.nodeObjects.set(ee.index, Qe), Me(Qe)
        } else {
          const Qe = this.asset.model.meshes[ee.mesh];
          le.push(this.loadMesh(`/meshes/${Qe.index}`, ee, Qe, Me))
        }
        return Promise.all(le).then((() => {
          for (const je of null !== (Qe = this.nodePrimitives.get(ee.index)) && void 0 !== Qe ? Qe : []) {
            var Qe;
            rQ(je)
          }
          return this.nodeObjects.get(ee.index)
        }))
      }
      loadMesh(ee, Qe, je, le) {
        const Me = [],
          ae = Xe(Qe);
        if (1 === je.primitives.length) {
          const le = je.primitives[0];
          Me.push(this.loadPrimitive(`${ee}/primitives/${le.index}`, ae, le, (ee => {
            this.nodeObjects.set(Qe.index, ee), this.nodePrimitives.set(Qe.index, [ee])
          })))
        } else {
          const le = this.node(ae, !1);
          this.nodeObjects.set(Qe.index, le);
          const Re = [];
          this.nodePrimitives.set(Qe.index, Re);
          for (const Qe of je.primitives) Me.push(this.loadPrimitive(`${ee}/primitives/${Qe.index}`, `${ae}_primitive${Qe.index}`, Qe, (ee => {
            ee.parent = le, Re.push(ee)
          })))
        }
        const Re = this.nodeObjects.get(Qe.index);
        return le(Re), Promise.all(Me).then((() => Re))
      }
      loadPrimitive(ee, Qe, je, le) {
        const Me = [],
          ae = this.node(Qe, !0);
        if (ae.sideOrientation = this.KN.useRightHandedSystem ? fQ.e.CounterClockWiseSideOrientation : fQ.e.ClockWiseSideOrientation, Me.push(this.geometryData.load(ee, je, ae).then((ee => {
            if ((0, RQ.h)(ae)) {
              var Qe, je;
              const le = ee;
              ae.replaceModel(le, Int32Array.of(0, null !== (Qe = null === (je = le.indexData) || void 0 === je ? void 0 : je.length) && void 0 !== Qe ? Qe : le.vertexCount, 0, le.vertexCount))
            } else this.create((() => (ee.applyToMesh(ae), ee)))
          }))), this.materials) {
          const ee = 0 === je.mode ? fQ.e.PointListDrawMode : fQ.e.TriangleFillMode,
            Qe = null === je.material ? null : this.asset.model.materials[je.material];
          Me.push(this.loadMaterial(Qe, ee, (ee => {
            ae.material = ee
          })))
        }
        return pQ(ae, ee), le(ae), Promise.all(Me).then((() => ae))
      }
      loadMaterial(ee, Qe, je) {
        var le;
        const Me = `${null!==(le=null===ee||void 0===ee?void 0:ee.index)&&void 0!==le?le:"default"}:${Qe}`;
        let ae = this.materialData.get(Me);
        return ae || (ae = this.createMaterial(ee, Qe), this.materialData.set(Me, ae)), je(ae.material), ae.promise
      }
      createMaterial(ee, Qe) {
        const je = ee ? ee.name || `material${ee.index}` : "__GLTFLoader._default",
          {
            style: le,
            unlit: Me
          } = this.materials;
        let ae;
        const Re = this.create((() => {
          const Re = (0, mQ.c)({
            name: je,
            KN: this.KN,
            sets: {
              ...(0, nQ.d)(this.asset, ee, le, Me),
              fillMode: Qe
            },
            unrendered: !0
          });
          return ae = Re.model, Re.mirror
        }));
        let ne = Promise.resolve();
        if (ee) {
          const Qe = `/materials/${ee.index}`,
            le = ae.diffuseTexture;
          if (le && !le.mirror) ne = new Promise((ee => setTimeout(ee)));
          else if (le) {
            const Me = le.mirror;
            Me._parentContainer = this.container, Me.name = `${je} (Base Color)`, pQ(Me, `${Qe}${ee.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(Me), ne = (0, NQ.t)(le)
          }
          cQ(Re, ee.extras), pQ(Re, Qe)
        }
        return this.tree.materials.push(Re), {
          material: Re,
          promise: ne
        }
      }
    }

    function GQ() {
      iQ.d.dracoDecodes = Se.decodes, iQ.d.dracoWorkersStarted = Se.workersStarted, iQ.d.dracoMostWorkers = Se.mostWorkers
    }
    async function FQ(ee, Qe, je, Me, ae) {
      try {
        return await async function(ee, Qe, je, Me, ae, Re) {
          var ne;
          let Ye;
          const re = null === (ne = (0, PQ.i)()) || void 0 === ne ? void 0 : ne.CK,
            oe = null !== re && void 0 !== re && re.hf && Qe === re.yE() ? re : null,
            Ke = ae && !oe;
          return await MQ(ee, Qe, je, Me, le.d, (ee => (Ye = new SQ(Qe, Ke), new hQ(ee, Qe, Ye, Ke, new oQ(Qe, Me), Re, oe).load())), !ae), Ye
        }(ee, Qe, je, Be, Me, ae)
      } finally {
        GQ()
      }
    }
    async function gQ(ee, Qe, je, Me) {
      try {
        return await MQ(ee, Qe, je, Be, le.d, (ee => Me(ee, new oQ(Qe, Be))))
      } finally {
        GQ()
      }
    }
    KQ = ne, Pe || (Pe = {
      scriptUrl: new URL(KQ.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(KQ.wasmBinaryUrl, location.href).href
    })
  },
  39308: ee => {
    ee.exports = function(ee, Qe, je, le) {
      var Me = self || window;
      try {
        try {
          var ae;
          try {
            ae = new Me.Blob([ee])
          } catch (re) {
            (ae = new(Me.BlobBuilder || Me.WebKitBlobBuilder || Me.MozBlobBuilder || Me.MSBlobBuilder)).append(ee), ae = ae.getBlob()
          }
          var Re = Me.URL || Me.webkitURL,
            ne = Re.createObjectURL(ae),
            Ye = new Me[Qe](ne, je);
          return Re.revokeObjectURL(ne), Ye
        } catch (re) {
          return new Me[Qe]("data:application/javascript,".concat(encodeURIComponent(ee)), je)
        }
      } catch (re) {
        if (!le) throw Error("Inline worker is not supported");
        return new Me[Qe](le, je)
      }
    }
  },
  57348: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  57354: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);