export const id = 253;
export const ids = [253];
export const modules = {
  55180: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      loadGlbAsset: () => nM,
      loadGlbTree: () => vM
    });
    var Be = Pe(40391),
      fe = Pe(151),
      Ee = Pe(1372);

    function Ne(ee) {
      return (0, fe.isDiscordClient)() ? `https://${Ee.b.discordDomain}/${ee.href}` : ee.href
    }
    const Qe = {
      scriptUrl: Ne(new Pe.U(Pe(55186))),
      wasmBinaryUrl: Ne(new Pe.U(Pe(55191)))
    };
    var Fe = Pe(2614),
      ge = Pe(38338),
      Ue = Pe.n(ge);

    function Ke() {
      return Ue()('(()=>{class ee extends Error{}function Me(Me,Pe){const Be=Me._malloc(Pe);if(0===Be)throw new ee(`Draco: the decoder\'s heap refused ${Pe} bytes`);return Be}function Pe(Pe,Be,fe,Ee){let Ne=null,Qe=null,Fe=null;try{Ne=new Pe.Decoder,Qe=new Pe.DecoderBuffer,Qe.Init(Be,Be.byteLength);let ge=0;const Ue=Ne.GetEncodedGeometryType(Qe);if(Ue===Pe.TRIANGULAR_MESH){const Me=new Pe.Mesh;Fe=Me;const Be=Ne.DecodeBufferToMesh(Qe,Me);if(!Be.ok()||0===Me.ptr)throw new ee(Be.error_msg());ge=3*Me.num_faces()}else{if(Ue!==Pe.POINT_CLOUD)throw new ee(`Draco: Cannot decode invalid geometry type ${Ue}`);{const Me=new Pe.PointCloud;Fe=Me;const Be=Ne.DecodeBufferToPointCloud(Qe,Me);if(!Be.ok()||!Me.ptr)throw new ee(Be.error_msg())}}const Ke=Fe.num_points();if(Ke!==Ee.vertices||ge!==Ee.indices)throw new ee(`Draco: decoded ${Ke} vertices and ${ge} indices, the accessors declare ${Ee.vertices} and ${Ee.indices}`);const ke=function(ee){return{[ee.DT_FLOAT32]:Float32Array,[ee.DT_INT8]:Int8Array,[ee.DT_INT16]:Int16Array,[ee.DT_INT32]:Int32Array,[ee.DT_UINT8]:Uint8Array,[ee.DT_UINT16]:Uint16Array,[ee.DT_UINT32]:Uint32Array}}(Pe),ie=[];for(const Me of Object.keys(fe)){const Pe=fe[Me],Be=Ee.components[Me],Qe=Ne.GetAttributeByUniqueId(Fe,Pe);if(!Qe||0===Qe.ptr)throw new ee(`Draco: no attribute with id ${Pe} (${Me})`);const ge=Qe.data_type();if(!ke[ge])throw new ee(`Draco: Cannot decode invalid data type ${ge}`);if(Qe.num_components()!==Be)throw new ee(`Draco: ${Me} decodes to ${Qe.num_components()} components, its accessor declares ${Be}`);ie.push([Me,Qe,ke[ge]])}let de=null;if(Ue===Pe.TRIANGULAR_MESH){const ee=4*ge,Be=Me(Pe,ee);try{Ne.GetTrianglesUInt32Array(Fe,ee,Be),de=new Uint32Array(ge),de.set(new Uint32Array(Pe.HEAPF32.buffer,Be,ge))}finally{Pe._free(Be)}}const me=[];for(const[ee,Be,fe]of ie){const Ee=Be.num_components(),Qe=Ke*Ee,ge=Qe*fe.BYTES_PER_ELEMENT,Ue=Me(Pe,ge);try{Ne.GetAttributeDataArrayForAllPoints(Fe,Be,Be.data_type(),ge,Ue),me.push({kind:ee,data:new fe(Pe.HEAPF32.buffer,Ue,Qe).slice(),size:Ee,byteOffset:Be.byte_offset(),byteStride:Be.byte_stride(),normalized:Be.normalized()})}finally{Pe._free(Ue)}}return{indices:de,attributes:me,totalVertices:Ke}}finally{Fe&&Pe.destroy(Fe),Qe&&Pe.destroy(Qe),Ne&&Pe.destroy(Ne)}}const Be=self;let fe=null;self.onmessage=ee=>{let{data:Me}=ee;if("init"===Me.id){try{importScripts(Me.url),fe=DracoDecoderModule({wasmBinary:Me.wasmBinary}),Be.postMessage({id:"initDone"})}catch(ge){Be.postMessage({id:"initError",message:ge instanceof Error?ge.message:String(ge)})}return}const{seq:Ee,data:Ne,attributeIds:Qe,expected:Fe}=Me;fe?fe.then((ee=>{try{const Me=Pe(ee,Ne,Qe,Fe),fe=Me.attributes.map((ee=>ee.data.buffer));Me.indices&&fe.push(Me.indices.buffer),Be.postMessage({id:"decoded",seq:Ee,...Me},fe)}catch(ge){Be.postMessage({id:"decodeError",seq:Ee,message:ge instanceof Error?ge.message:String(ge)})}}),(ee=>{Be.postMessage({id:"decodeError",seq:Ee,message:ee instanceof Error?ee.message:String(ee)})})):Be.postMessage({id:"decodeError",seq:Ee,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, Pe.p + "dracoDecode.worker.abbe5250.worker.js")
    }
    var ke = Pe(105),
      ie = Pe(5351),
      de = Pe(322);
    const me = 2;
    const Oe = 1e3;
    let Re = null,
      ue = null;
    const Ze = [],
      Se = [];
    let re = 0;
    const Ie = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let De = null;

    function be() {
      if (!Re) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: ee,
        wasmBinaryUrl: Me
      } = Re;
      return ue ??= (0, Fe.C)(Me), ue.catch((() => {
        ue = null
      })), Ie.workersStarted++, Promise.all([ue, (0, de.l)()]).then((Me => {
        let [Pe] = Me;
        return new Promise(((Me, Be) => {
          const fe = new Ke;
          fe.onerror = ee => {
            fe.onmessage = null, fe.onerror = null, fe.terminate(), Be(new Error("Draco: the decode worker failed to start" + (ee.message ? `: ${ee.message}` : " (its script did not load)")))
          }, fe.onmessage = ee => {
            let {
              data: Pe
            } = ee;
            fe.onmessage = null, fe.onerror = null, "initDone" === Pe.id ? Me(fe) : (fe.terminate(), Be(new Error(`Draco: ${"initError"===Pe.id?Pe.message:"the worker did not start"}`)))
          };
          const Ee = Pe.slice().buffer,
            Ne = {
              id: "init",
              url: ee,
              wasmBinary: Ee
            };
          fe.postMessage(Ne, [Ee])
        }))
      }))
    }

    function ve(ee) {
      const Me = Ze.indexOf(ee); - 1 !== Me && Ze.splice(Me, 1);
      const Pe = Se.shift();
      Pe && Ae(Pe)
    }

    function ne(ee, Me) {
      ee.busy = !0, ee.releaseTimer && (clearTimeout(ee.releaseTimer), ee.releaseTimer = null);
      ee.worker.then((Pe => {
        const Be = re++;
        Pe.onmessage = fe => {
          let {
            data: Ee
          } = fe;
          if (("decoded" === Ee.id || "decodeError" === Ee.id) && Ee.seq === Be) {
            if (Pe.onmessage = null, Pe.onerror = null, "decoded" === Ee.id) return Ie.decodes++, Me.resolve({
              indices: Ee.indices,
              attributes: Ee.attributes,
              totalVertices: Ee.totalVertices
            }), void(() => {
              const Me = Se.shift();
              Me ? ne(ee, Me) : (ee.busy = !1, ee.releaseTimer = setTimeout((() => {
                const Me = Ze.indexOf(ee); - 1 !== Me && Ze.splice(Me, 1), ee.worker.then((ee => {
                  ee.terminate()
                }))
              }), Oe))
            })();
            Pe.terminate(), Me.reject(new Error(Ee.message)), ve(ee)
          }
        }, Pe.onerror = Be => {
          Pe.onmessage = null, Pe.onerror = null, Pe.terminate(), Me.reject(new Error(`Draco: the decode worker failed: ${Be.message}`)), ve(ee)
        };
        const fe = {
          id: "decode",
          seq: Be,
          data: Me.data,
          attributeIds: Me.attributeIds,
          expected: Me.expected
        };
        Pe.postMessage(fe, [Me.data.buffer])
      }), (Pe => {
        Me.reject(Pe instanceof Error ? Pe : new Error(String(Pe))), ve(ee)
      }))
    }

    function Ae(ee) {
      const Me = Ze.find((ee => !ee.busy));
      if (Me) ne(Me, ee);
      else {
        if (De ??= (0, ie.g)() ? 1 : function(ee, Me) {
            const Pe = ee ? Math.max(1, Math.min(Math.floor(.5 * ee), 4)) : 1;
            return Me ? Math.min(Pe, me) : Pe
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, ke.isMobile)()), Ze.length < De) {
          const Me = {
            worker: be(),
            busy: !0,
            releaseTimer: null
          };
          return Ze.push(Me), Ie.mostWorkers = Math.max(Ie.mostWorkers, Ze.length), void ne(Me, ee)
        }
        Se.push(ee)
      }
    }

    function ae(ee, Me, Pe) {
      return new Promise(((Be, fe) => {
        Ae({
          data: new Int8Array(ee.buffer, ee.byteOffset, ee.byteLength).slice(),
          attributeIds: Me,
          expected: Pe,
          resolve: Be,
          reject: fe
        })
      }))
    }
    var oe = Pe(39835),
      we = Pe(39849),
      Je = Pe(36331),
      Xe = Pe(36324);
    const le = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Ge(ee) {
      const Me = (0, Xe.i)(ee.byteLength);
      if (Me) throw new Je.k(Me);
      const {
        json: Pe,
        bin: Be
      } = (0, Je.z)(ee), fe = (0, Xe.e)(Pe, Be);
      if (fe) throw new Je.k(fe);
      try {
        return function(ee, Me) {
          var Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe;
          const Re = new Map,
            ue = Pe => {
              let Be = Re.get(Pe);
              if (!Be) {
                var fe;
                const Ee = ee.bufferViews[Pe],
                  Ne = null !== (fe = Ee.byteOffset) && void 0 !== fe ? fe : 0;
                Be = {
                  index: Pe,
                  bytes: Me.subarray(Ne, Ne + Ee.byteLength),
                  byteStride: Ee.byteStride
                }, Re.set(Pe, Be)
              }
              return Be
            },
            Ze = new Map,
            Se = Me => {
              let Pe = Ze.get(Me);
              if (!Pe) {
                var Be;
                const fe = ee.accessors[Me];
                Pe = {
                  index: Me,
                  count: fe.count,
                  type: fe.type,
                  numComponents: Je.o[fe.type],
                  componentType: fe.componentType,
                  normalized: null !== (Be = fe.normalized) && void 0 !== Be && Be,
                  byteOffset: fe.byteOffset,
                  bufferView: void 0 === fe.bufferView ? null : ue(fe.bufferView),
                  min: fe.min,
                  max: fe.max
                }, Ze.set(Me, Pe)
              }
              return Pe
            },
            re = null !== (Pe = null === (Be = ee.extensionsUsed) || void 0 === Be ? void 0 : Be.includes("KHR_draco_mesh_compression")) && void 0 !== Pe && Pe,
            Ie = (null !== (fe = ee.meshes) && void 0 !== fe ? fe : []).map(((Me, Pe) => {
              const Be = Me.primitives.map(((Me, Pe) => {
                var Be, fe, Ee;
                const Ne = re ? null === (Be = Me.extensions) || void 0 === Be ? void 0 : Be.KHR_draco_mesh_compression : void 0;
                let Qe = null;
                const Fe = [];
                if (Ne) {
                  const Pe = {
                    vertices: ee.accessors[Me.attributes.POSITION].count,
                    indices: void 0 === Me.indices ? 0 : ee.accessors[Me.indices].count,
                    components: {}
                  };
                  Qe = {
                    bufferView: ue(Ne.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: Pe
                  };
                  for (const [Be, fe] of Je.h) {
                    const Ee = Ne.attributes[Be];
                    if (void 0 === Ee) continue;
                    Qe.attributeIds[fe] = Ee;
                    const Fe = Me.attributes[Be];
                    var ge;
                    if (void 0 !== Fe) Qe.normalized[fe] = null !== (ge = ee.accessors[Fe].normalized) && void 0 !== ge && ge, Pe.components[fe] = Je.o[ee.accessors[Fe].type]
                  }
                } else
                  for (const [ee, Ue] of Je.h) {
                    const Pe = Me.attributes[ee];
                    void 0 !== Pe && Fe.push({
                      semantic: ee,
                      kind: Ue,
                      accessor: Se(Pe)
                    })
                  }
                return {
                  index: Pe,
                  mode: null !== (fe = Me.mode) && void 0 !== fe ? fe : 4,
                  attributes: Fe,
                  indices: Ne || void 0 === Me.indices ? null : Se(Me.indices),
                  position: void 0 === Me.attributes.POSITION ? null : Se(Me.attributes.POSITION),
                  material: null !== (Ee = Me.material) && void 0 !== Ee ? Ee : null,
                  draco: Qe
                }
              }));
              return {
                index: Pe,
                name: Me.name,
                primitives: Be,
                extras: Me.extras
              }
            })),
            De = (null !== (Ee = ee.nodes) && void 0 !== Ee ? Ee : []).map(((ee, Me) => {
              var Pe, Be;
              return {
                index: Me,
                name: ee.name,
                children: null !== (Pe = ee.children) && void 0 !== Pe ? Pe : [],
                mesh: null !== (Be = ee.mesh) && void 0 !== Be ? Be : null,
                translation: ee.translation,
                rotation: ee.rotation,
                scale: ee.scale,
                hasCamera: void 0 !== ee.camera,
                extras: ee.extras
              }
            })),
            be = null !== (Ne = null === (Qe = ee.extensionsUsed) || void 0 === Qe ? void 0 : Qe.includes("KHR_materials_unlit")) && void 0 !== Ne && Ne,
            ve = null !== (Fe = null === (ge = ee.extensionsUsed) || void 0 === ge ? void 0 : ge.includes("KHR_texture_transform")) && void 0 !== Fe && Fe,
            ne = (null !== (Ue = ee.materials) && void 0 !== Ue ? Ue : []).map(((ee, Me) => {
              var Pe, Be, fe, Ee;
              const Ne = ee.pbrMetallicRoughness,
                Qe = null === Ne || void 0 === Ne ? void 0 : Ne.baseColorTexture;
              return {
                index: Me,
                name: ee.name,
                extras: ee.extras,
                unlit: be && void 0 !== (null === (Pe = ee.extensions) || void 0 === Pe ? void 0 : Pe.KHR_materials_unlit),
                pbr: Ne ? {
                  baseColorFactor: Ne.baseColorFactor,
                  metallicFactor: Ne.metallicFactor,
                  roughnessFactor: Ne.roughnessFactor
                } : null,
                baseColorTexture: Qe ? {
                  texture: Qe.index,
                  transform: ve && (null === (Be = Qe.extensions) || void 0 === Be ? void 0 : Be.KHR_texture_transform) || null
                } : null,
                emissiveFactor: ee.emissiveFactor,
                alphaMode: null !== (fe = ee.alphaMode) && void 0 !== fe ? fe : "OPAQUE",
                alphaCutoff: ee.alphaCutoff,
                doubleSided: null !== (Ee = ee.doubleSided) && void 0 !== Ee && Ee
              }
            })),
            Ae = (null !== (Ke = ee.textures) && void 0 !== Ke ? Ke : []).map(((Me, Pe) => {
              var Be, fe;
              const Ee = void 0 === Me.sampler ? le : {
                index: Me.sampler,
                ...null === (Be = ee.samplers) || void 0 === Be ? void 0 : Be[Me.sampler]
              };
              return {
                index: Pe,
                sampler: {
                  index: Ee.index,
                  magFilter: Ee.magFilter,
                  minFilter: Ee.minFilter,
                  wrapS: Ee.wrapS,
                  wrapT: Ee.wrapT
                },
                image: null !== (fe = Me.source) && void 0 !== fe ? fe : -1
              }
            })),
            ae = (null !== (ke = ee.images) && void 0 !== ke ? ke : []).map(((ee, Me) => ({
              index: Me,
              name: ee.name,
              mimeType: ee.mimeType,
              bufferView: ue(ee.bufferView)
            }))),
            oe = null !== (ie = (0, Je.w)(ee)) && void 0 !== ie ? ie : 0;
          return {
            json: ee,
            rootNodes: null !== (de = null === (me = ee.scenes) || void 0 === me || null === (Oe = me[oe]) || void 0 === Oe ? void 0 : Oe.nodes) && void 0 !== de ? de : [],
            nodes: De,
            meshes: Ie,
            materials: ne,
            textures: Ae,
            images: ae
          }
        }(Pe, Be)
      } catch (Ee) {
        throw Ee instanceof Je.j ? Ee : new Je.j(`reading the GLB failed: ${Ee instanceof Error?Ee.message:String(Ee)}`)
      }
    }
    async function Ve(ee, Me) {
      var Pe, Be;
      const fe = ee.draco;
      if (!fe) throw new Je.j("not a Draco primitive");
      let Ee;
      try {
        Ee = await Me(fe.bufferView.bytes, fe.attributeIds, fe.expected)
      } catch (ge) {
        throw new Je.j(`Draco decoding failed: ${ge instanceof Error?ge.message:String(ge)}`)
      }
      const {
        vertices: Ne,
        indices: Qe,
        components: Fe
      } = fe.expected;
      if (Ee.totalVertices !== Ne || (null !== (Pe = null === (Be = Ee.indices) || void 0 === Be ? void 0 : Be.length) && void 0 !== Pe ? Pe : 0) !== Qe || Ee.attributes.some((ee => ee.size !== Fe[ee.kind] || ee.data.length !== Ne * ee.size))) throw new Je.j("Draco decoding gave other counts than the accessors declare");
      for (const Ue of Ee.attributes) {
        const ee = fe.normalized[Ue.kind];
        void 0 !== ee && (Ue.normalized = ee)
      }
      return Ee
    }
    const ye = new WeakMap;

    function Le(ee, Me) {
      var Pe;
      const Be = null !== (Pe = ye.get(ee)) && void 0 !== Pe ? Pe : Me(ee);
      return ye.set(ee, Be), Be
    }

    function Ce(ee) {
      const Me = ee.bufferView,
        Pe = 5125 === ee.componentType ? Uint32Array : Uint16Array,
        Be = Me.bytes.buffer,
        fe = Me.bytes.byteOffset + (ee.byteOffset || 0);
      return fe % Pe.BYTES_PER_ELEMENT !== 0 ? new Pe(Be.slice(fe, fe + ee.count * Pe.BYTES_PER_ELEMENT), 0) : new Pe(Be, fe, ee.count)
    }

    function We(ee, Me) {
      if (ee.min && ee.max) return [new Float64Array(ee.min), new Float64Array(ee.max)];
      const Pe = Me.find((ee => {
          let {
            kind: Me
          } = ee;
          return "position" === Me
        })),
        Be = Pe ? (0, we.i)(Pe, ee.count) : new Float32Array(0);
      return (0, we.s)(Be.length / 3, ((ee, Me) => Be[3 * ee + Me]))
    }

    function Ye(ee) {
      const Me = ee.attributes.map((ee => {
          var Me, Pe;
          let {
            kind: Be,
            accessor: fe
          } = ee;
          const {
            bufferView: Ee,
            numComponents: Ne
          } = fe;
          if (!Ee) {
            return {
              kind: Be,
              data: Le(fe, (() => new Float32Array(Ne * fe.count))),
              offset: 0,
              stride: 4 * Ne,
              components: Ne,
              glType: 5126,
              isNormalized: !1
            }
          }
          const Qe = null !== (Me = Ee.byteStride) && void 0 !== Me ? Me : Ne * Je.b[fe.componentType];
          return {
            kind: Be,
            data: Ee.bytes,
            offset: null !== (Pe = fe.byteOffset) && void 0 !== Pe ? Pe : 0,
            stride: Qe,
            components: Ne,
            glType: fe.componentType,
            isNormalized: fe.normalized
          }
        })),
        Pe = ee.indices,
        Be = Pe && Le(Pe, Ce),
        fe = ee.position;
      return new we.f(Me, Be, fe.count, ...We(fe, Me))
    }
    const Te = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function xe(ee, Me) {
      const Pe = Me.attributes.map((ee => {
        let {
          kind: Me,
          data: Pe,
          size: Be,
          byteOffset: fe,
          byteStride: Ee,
          normalized: Ne
        } = ee;
        return {
          kind: Me,
          data: Pe,
          offset: fe,
          stride: Ee,
          components: Be,
          glType: 5120 + Te.indexOf(Pe.constructor),
          isNormalized: Ne
        }
      }));
      return new we.f(Pe, Me.indices, Me.totalVertices, ...We(ee.position, Pe))
    }

    function He(ee) {
      const Me = ee.lastIndexOf("/");
      return Me < 0 ? ee : ee.substring(Me + 1)
    }

    function qe(ee) {
      const Me = ee.lastIndexOf("/");
      return Me < 0 ? "" : ee.substring(0, Me + 1)
    }

    function ze(ee) {
      return ee.name || `node${ee.index}`
    }
    const pe = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      ce = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      je = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function se(ee) {
      var Me, Pe, Be, fe;
      const Ee = null !== (Me = ee.minFilter) && void 0 !== Me ? Me : 9987;
      return 9729 === (null !== (Pe = ee.magFilter) && void 0 !== Pe ? Pe : 9729) ? null !== (Be = ce[Ee]) && void 0 !== Be ? Be : 3 : null !== (fe = je[Ee]) && void 0 !== fe ? fe : 4
    }
    const he = {
      33071: 0,
      33648: 2
    };

    function te(ee) {
      var Me;
      return null !== (Me = he[null !== ee && void 0 !== ee ? ee : 10497]) && void 0 !== Me ? Me : 1
    }

    function eM(ee) {
      return 9728 === ee.minFilter || 9729 === ee.minFilter
    }

    function MM(ee) {
      var Me, Pe, Be;
      const fe = Float64Array.from(null !== (Me = ee.scale) && void 0 !== Me ? Me : [1, 1, 1]);
      return ee.hasCamera && (fe[0] = -1), {
        translation: Float64Array.from(null !== (Pe = ee.translation) && void 0 !== Pe ? Pe : [0, 0, 0]),
        rotation: Float64Array.from(null !== (Be = ee.rotation) && void 0 !== Be ? Be : [0, 0, 0, 1]),
        scale: fe
      }
    }

    function PM(ee, Me) {
      let {
        translation: Pe,
        rotation: Be,
        scale: fe
      } = ee;
      const Ee = new Float32Array(16);
      return (0, oe.d)(fe, 0, Be, 0, Pe, 0, Ee), Me && (0, oe.r)(Ee, Me, 0, Ee), Ee
    }
    class BM {
      constructor(ee, Me, Pe, Be) {
        this.model = ee, this.decode = Me, this.fileInfo = Pe, this.uniqueRootUrl = Be, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const fe = new Set,
          Ee = (Me, Pe) => {
            const Be = ee.nodes[Me];
            if (this.parents.has(Be)) throw new Je.j(`/nodes/${Me}: Invalid recursive node hierarchy`);
            this.parents.set(Be, Pe);
            const Ne = null === Be.mesh ? [] : ee.meshes[Be.mesh].primitives,
              Qe = Ne.map((ee => {
                const Me = Ne.length > 1;
                return {
                  name: Me ? `${ze(Be)}_primitive${ee.index}` : ze(Be),
                  node: Be,
                  primitive: ee,
                  part: Me,
                  geometry: null
                }
              }));
            this.uses.set(Be, Qe);
            const Fe = null !== Be.mesh && fe.has(Be.mesh);
            fe.add(Be.mesh), this.own.set(Be, Fe ? [] : Qe);
            for (const ee of Be.children) Ee(ee, Be)
          };
        for (const Ne of ee.rootNodes) Ee(Ne, null);
        this.primitives = ee.nodes.flatMap((ee => {
          var Me;
          return null !== (Me = this.own.get(ee)) && void 0 !== Me ? Me : []
        }))
      }
      decodeGeometries() {
        const ee = new Map;
        return Promise.all(this.primitives.map((async Me => {
          const {
            primitive: Pe
          } = Me, Be = Pe.draco;
          let fe = Be ? ee.get(Be.bufferView.index) : Promise.resolve(Ye(Pe));
          fe || (fe = Ve(Pe, this.decode).then((ee => xe(Pe, ee))), ee.set(Be.bufferView.index, fe)), Me.geometry = await fe
        })))
      }
      parentOf(ee) {
        var Me;
        return null !== (Me = this.parents.get(ee)) && void 0 !== Me ? Me : null
      }
      meshesUnder(ee) {
        const Me = this.model.nodes.filter((ee => this.uses.has(ee)));
        for (const Be of Me) {
          const Me = this.uses.get(Be),
            Pe = Me.find((Me => Me.name === ee));
          if (Pe) return 1 === Me.length ? this.subtree(Be) : this.own.get(Be).includes(Pe) ? [Pe] : []
        }
        const Pe = Me.find((Me => 1 !== this.uses.get(Me).length && ze(Me) === ee));
        return Pe ? this.subtree(Pe) : null
      }
      subtree(ee) {
        return [...this.own.get(ee), ...ee.children.flatMap((ee => this.subtree(this.model.nodes[ee])))]
      }
      worldMatrix(ee, Me, Pe) {
        let Be = PM(MM(Me ? pe : {}), null);
        const fe = [];
        for (let Ne = ee.part ? ee.node : this.parentOf(ee.node); Ne; Ne = this.parentOf(Ne)) fe.unshift(Ne);
        for (const Ne of fe) Be = PM(MM(Ne), Be);
        const Ee = MM(ee.part ? {} : ee.node);
        return void 0 !== Pe && Ee.scale.fill(Pe), PM(Ee, Be)
      }
      floats(ee) {
        const {
          vertexAttributes: Me,
          vertexCount: Pe
        } = ee.geometry;
        return new Map(Me.map((ee => [ee.kind, (0, we.i)(ee, Pe)])))
      }
      imageUrl(ee) {
        return function(ee, Me, Pe) {
          let {
            name: Be
          } = Me;
          return `data:${ee}${Be}#image${Pe}`
        }(this.uniqueRootUrl, this.fileInfo, ee)
      }
      textureDesc(ee, Me) {
        var Pe;
        let {
          texture: Be,
          transform: fe
        } = ee;
        const {
          sampler: Ee,
          image: Ne
        } = this.model.textures[Be], {
          bufferView: Qe,
          mimeType: Fe,
          name: ge
        } = this.model.images[Ne], Ue = fe && {
          ...fe.offset ? {
            uOffset: fe.offset[0],
            vOffset: fe.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...fe.rotation ? {
            wAng: -fe.rotation
          } : {},
          ...fe.scale ? {
            uScale: fe.scale[0],
            vScale: fe.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Ne),
          noMipmap: eM(Ee),
          invertY: !1,
          samplingMode: se(Ee),
          data: {
            bytes: Qe.bytes,
            mimeType: Fe,
            label: ge,
            context: `/textures/${Be}`
          },
          sets: {
            wrapU: te(Ee.wrapS),
            wrapV: te(Ee.wrapT),
            ...Ue,
            coordinatesIndex: null !== (Pe = null === fe || void 0 === fe ? void 0 : fe.texCoord) && void 0 !== Pe ? Pe : 0,
            hasAlpha: Me
          }
        }
      }
    }
    async function fM(ee, Me, Pe, Be, fe, Ee) {
      let Ne = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const Qe = function(ee, Me, Pe) {
          return "string" !== typeof Me ? {
            url: "",
            rootUrl: ee,
            name: Pe()
          } : Me ? Me.startsWith("data:") ? {
            url: Me,
            rootUrl: ee,
            name: ""
          } : ee ? {
            url: ee + Me,
            rootUrl: ee,
            name: Me
          } : {
            url: Me,
            rootUrl: qe(Me),
            name: He(Me)
          } : {
            url: ee,
            rootUrl: qe(ee),
            name: He(ee)
          }
        }(Pe, ee, fe),
        Fe = {};
      Me.addPendingData(Fe);
      try {
        const Pe = Ge(await async function(ee, Me) {
            return "string" !== typeof Me ? Me : ee.url.startsWith("data:") ? (0, Je.q)(ee.url) : await (0, Je.s)(ee.url)
          }(Qe, ee)),
          Fe = new BM(Pe, Be, Qe, function(ee, Me) {
            let {
              rootUrl: Pe,
              name: Be
            } = ee;
            return !Pe.startsWith("file:") && Be ? Pe : `${Pe}${Me()}/`
          }(Qe, fe));
        return await Ee(Fe), Me.importedMeshesFiles && (Me.loadingPluginName = "bC", Ne && Me.importedMeshesFiles.push(Qe.url)), Fe
      } finally {
        Me.removePendingData(Fe)
      }
    }
    var EM = Pe(39965),
      NM = Pe(39822),
      QM = Pe(40378);

    function FM(ee) {
      if (null === ee || void 0 === ee || !ee.min || !ee.max) return null;
      const [Me, Pe, Be] = ee.min, [fe, Ee, Ne] = ee.max, {
        BoundingInfo: Qe,
        qd: Fe
      } = (0, EM.d)();
      return new Qe(new Fe(Me, Pe, Be), new Fe(fe, Ee, Ne))
    }

    function gM(ee) {
      (0, NM.g)(ee) || (ee.geometry && ee.geometry.useBoundingInfoFromGeometry ? ee._updateBoundingInfo() : ee.refreshBoundingInfo(!0, !0))
    }
    class UM {
      constructor(ee, Me) {
        this.PO = ee, this.decode = Me, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(ee) {
        let Me = this.viewData.get(ee.index);
        return Me || (Me = this.bufferData.then((() => ee.bytes)), this.viewData.set(ee.index, Me)), Me
      }
      viewBuffer(ee) {
        let Me = this.viewBuffers.get(ee.index);
        return Me || (Me = this.viewBytes(ee).then((ee => new((0, EM.d)().jU)(this.PO.xd(), ee, !1))), this.viewBuffers.set(ee.index, Me)), Me
      }
      vertexBuffer(ee, Me) {
        const {
          kind: Pe,
          data: Be
        } = Me, fe = `${ee.index}:${Pe}`;
        let Ee = this.vertexBuffers.get(fe);
        if (!Ee) {
          const Ne = ee.bufferView;
          Ee = Ne ? this.viewBuffer(Ne).then((ee => this.layoutVertexBuffer(ee, Me))) : Promise.resolve(Be).then((ee => new((0, EM.d)().VertexBuffer)(this.PO.xd(), ee, Pe, !1))), this.vertexBuffers.set(fe, Ee)
        }
        return Ee
      }
      layoutVertexBuffer(ee, Me) {
        let {
          kind: Pe,
          offset: Be,
          stride: fe,
          components: Ee,
          glType: Ne,
          isNormalized: Qe
        } = Me;
        const Fe = this.PO.xd();
        return new((0, EM.d)().VertexBuffer)(Fe, ee, Pe, !1, void 0, fe, void 0, Be, Ee, Ne, Qe, !0, void 0, !0)
      }
      load(ee, Me, Pe) {
        const Be = (0, NM.g)(Pe),
          fe = ee => {
            Be || (Pe._delayInfo = Pe._delayInfo || [], -1 === Pe._delayInfo.indexOf(ee) && Pe._delayInfo.push(ee))
          },
          Ee = Me.draco;
        if (Ee) {
          for (const ee in Ee.attributeIds) fe(ee);
          let Ne = this.dracoGeometry.get(Ee.bufferView.index);
          return Ne || (Ne = this.viewBytes(Ee.bufferView).then((async () => {
            let fe;
            try {
              fe = await Ve(Me, this.decode)
            } catch (Fe) {
              throw new Je.j(`${ee}: ${Fe instanceof Error?Fe.message:String(Fe)}`)
            }
            const Ee = xe(Me, fe);
            if (Be) return Ee;
            const Ne = FM(Me.position),
              Qe = new((0, EM.d)().MirroredGeometry)(Pe.name, this.PO);
            Ne && (Qe._boundingInfo = Ne, Qe.useBoundingInfoFromGeometry = !0), Ee.indexData && Qe.setIndices(Ee.indexData);
            for (const ee of Ee.vertexAttributes) Qe.setVerticesBuffer(this.layoutVertexBuffer(ee.data, ee), Ee.vertexCount);
            return Qe.link(Ee), Qe
          })), this.dracoGeometry.set(Ee.bufferView.index, Ne)), Ne
        }
        const Ne = [],
          Qe = Ye(Me);
        if (Be) return Pe.isUnIndexed = !Qe.indexData, Pe.hasVertexAlpha = (0, QM.e)(Me), Promise.resolve(Qe);
        const Fe = new((0, EM.d)().MirroredGeometry)(Pe.name, this.PO),
          {
            indexData: ge
          } = Qe;
        ge ? Ne.push(this.viewBytes(Me.indices.bufferView).then((() => {
          Fe.setIndices(ge)
        }))) : Pe.isUnIndexed = !0;
        for (const [Ue, {
            kind: Ke,
            accessor: ke
          }] of Me.attributes.entries()) fe(Ke), Ne.push(this.vertexBuffer(ke, Qe.vertexAttributes[Ue]).then((ee => {
          if ("position" === ee.getKind()) {
            const ee = FM(ke);
            ee && (Fe._boundingInfo = ee, Fe.useBoundingInfoFromGeometry = !0)
          }
          Fe.setVerticesBuffer(ee, Qe.vertexCount)
        })));
        return (0, QM.e)(Me) && (Pe.hasVertexAlpha = !0), Promise.all(Ne).then((() => (Fe.link(Qe), Fe)))
      }
    }
    var KM, kM = Pe(39765),
      iM = Pe(39545),
      dM = Pe(40388),
      mM = Pe(39659),
      OM = Pe(39738),
      RM = Pe(2595),
      uM = Pe(39702);

    function ZM(ee, Me) {
      ee.metadata = ee.metadata || {};
      const Pe = ee._internalMetadata = ee._internalMetadata || {},
        Be = Pe.bC = Pe.bC || {};
      (Be.pointers = Be.pointers || []).push(Me)
    }

    function SM(ee, Me) {
      if (Me && Object.keys(Me).length > 0) {
        const Pe = ee.metadata = ee.metadata || {};
        (Pe.bC = Pe.bC || {}).extras = Me
      }
    }

    function rM(ee, Me) {
      Me.position = ee.translation ? iM.qd.FromArray(ee.translation) : iM.qd.Zero(), Me.rotationQuaternion = ee.rotation ? iM.Quaternion.FromArray(ee.rotation) : iM.Quaternion.Identity(), Me.uK = ee.scale ? iM.qd.FromArray(ee.scale) : iM.qd.One()
    }
    class IM {
      constructor(ee, Me) {
        if (this.PO = ee, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Me) {
          const Me = ee.xd(),
            Pe = ee.zW.add((() => {
              this.dispose()
            })),
            Be = Me.Td.add((() => {
              for (const ee of [...this.geometries, ...this.meshes, ...this.textures]) ee._rebuild()
            }));
          this.release = () => {
            ee.zW.remove(Pe), Me.Td.remove(Be)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const ee of this.meshes) this.PO.JEe(ee);
          for (const ee of this.materials) this.PO.addMaterial(ee);
          for (const ee of this.geometries) this.PO.addGeometry(ee);
          for (const ee of this.transformNodes) this.PO.addTransformNode(ee);
          for (const ee of this.textures) this.PO.addTexture(ee)
        }
      }
      dispose() {
        var ee;
        for (const Me of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const ee of Me.slice()) ee.dispose();
          Me.length = 0
        }
        null === (ee = this.release) || void 0 === ee || ee.call(this), this.release = null
      }
    }
    class DM {
      constructor(ee, Me, Pe, Be, fe, Ee, Ne) {
        this.asset = ee, this.PO = Me, this.tree = Pe, this.geometryData = fe, this.materials = Ee, this.lite = Ne, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Be ? Pe : null
      }
      create(ee) {
        if (this.lite) return ee();
        const Me = this.PO;
        Me._blockEntityCollection = !!this.container;
        try {
          const Me = ee();
          return this.container && (Me._parentContainer = this.container), Me
        } finally {
          Me._blockEntityCollection = !1
        }
      }
      node(ee, Me) {
        return this.create((() => this.lite ? Me ? (0, dM.i)(this.lite, ee) : (0, dM.q)(this.lite, ee) : Me ? new((0, EM.d)().Mesh)(ee, this.PO) : new((0, EM.d)().TransformNode)(ee, this.PO)))
      }
      async load() {
        var ee;
        this.asset.model.json.nodes && this.createRoot();
        const Me = this.lite ? null : this.PO,
          Pe = null !== (ee = null === Me || void 0 === Me ? void 0 : Me.blockMaterialDirtyMechanism) && void 0 !== ee && ee;
        let Be;
        Me && (Me.blockMaterialDirtyMechanism = !0);
        try {
          Be = this.loadScene()
        } finally {
          null === Me || void 0 === Me || Me._forceBlockMaterialDirtyMechanism(Pe)
        }
        await Be;
        const {
          root: fe,
          tree: Ee
        } = this;
        fe && (fe.qD(!0), Ee.meshes.push(fe), Ee.rootNodes.push(fe));
        for (const Qe of this.asset.model.nodes) {
          const ee = this.nodeObjects.get(Qe.index);
          ee && ["TransformNode", "LiteNode"].includes(ee.getClassName()) && Ee.transformNodes.push(ee);
          for (const Me of null !== (Ne = this.nodePrimitives.get(Qe.index)) && void 0 !== Ne ? Ne : []) {
            var Ne;
            Ee.meshes.push(Me);
            const ee = Me.geometry;
            ee && !Ee.geometries.includes(ee) && Ee.geometries.push(ee)
          }
        }
      }
      createRoot() {
        const ee = this.node("__root__", !0);
        this.root = ee, ee.qD(!1), this.PO.useRightHandedSystem || rM(pe, ee)
      }
      loadScene() {
        const ee = [];
        for (const Me of this.asset.model.rootNodes) ee.push(this.loadNode(this.asset.model.nodes[Me], (ee => {
          ee.parent = this.root
        })));
        return ee.push(Promise.resolve()), Promise.all(ee).then((() => {}))
      }
      loadNode(ee, Me) {
        const Pe = `/nodes/${ee.index}`,
          Be = [],
          fe = fe => {
            if (ZM(fe, Pe), rM(ee, fe), ee.hasCamera && !this.PO.useRightHandedSystem) {
              const {
                uK: ee
              } = fe;
              ee.set(-1, ee.y, ee.z)
            }
            for (const Me of ee.children) Be.push(this.loadNode(this.asset.model.nodes[Me], (ee => {
              ee.parent = fe
            })));
            (Pe => {
              SM(Pe, ee.extras), Me(Pe)
            })(fe)
          };
        if (null === ee.mesh) {
          const Me = this.node(ze(ee), !1);
          this.nodeObjects.set(ee.index, Me), fe(Me)
        } else {
          const Me = this.asset.model.meshes[ee.mesh];
          Be.push(this.loadMesh(`/meshes/${Me.index}`, ee, Me, fe))
        }
        return Promise.all(Be).then((() => {
          for (const Pe of null !== (Me = this.nodePrimitives.get(ee.index)) && void 0 !== Me ? Me : []) {
            var Me;
            gM(Pe)
          }
          return this.nodeObjects.get(ee.index)
        }))
      }
      loadMesh(ee, Me, Pe, Be) {
        const fe = [],
          Ee = ze(Me);
        if (1 === Pe.primitives.length) {
          const Be = Pe.primitives[0];
          fe.push(this.loadPrimitive(`${ee}/primitives/${Be.index}`, Ee, Be, (ee => {
            this.nodeObjects.set(Me.index, ee), this.nodePrimitives.set(Me.index, [ee])
          })))
        } else {
          const Be = this.node(Ee, !1);
          this.nodeObjects.set(Me.index, Be);
          const Ne = [];
          this.nodePrimitives.set(Me.index, Ne);
          for (const Me of Pe.primitives) fe.push(this.loadPrimitive(`${ee}/primitives/${Me.index}`, `${Ee}_primitive${Me.index}`, Me, (ee => {
            ee.parent = Be, Ne.push(ee)
          })))
        }
        const Ne = this.nodeObjects.get(Me.index);
        return Be(Ne), Promise.all(fe).then((() => Ne))
      }
      loadPrimitive(ee, Me, Pe, Be) {
        const fe = [],
          Ee = this.node(Me, !0);
        if (Ee.sideOrientation = this.PO.useRightHandedSystem ? mM.e.CounterClockWiseSideOrientation : mM.e.ClockWiseSideOrientation, fe.push(this.geometryData.load(ee, Pe, Ee).then((ee => {
            if ((0, NM.g)(Ee)) {
              var Me, Pe;
              const Be = ee;
              Ee.replaceModel(Be, Int32Array.of(0, null !== (Me = null === (Pe = Be.indexData) || void 0 === Pe ? void 0 : Pe.length) && void 0 !== Me ? Me : Be.vertexCount, 0, Be.vertexCount))
            } else this.create((() => (ee.applyToMesh(Ee), ee)))
          }))), this.materials) {
          const ee = 0 === Pe.mode ? mM.e.PointListDrawMode : mM.e.TriangleFillMode,
            Me = null === Pe.material ? null : this.asset.model.materials[Pe.material];
          fe.push(this.loadMaterial(Me, ee, (ee => {
            Ee.material = ee
          })))
        }
        return ZM(Ee, ee), Be(Ee), Promise.all(fe).then((() => Ee))
      }
      loadMaterial(ee, Me, Pe) {
        var Be;
        const fe = `${null!==(Be=null===ee||void 0===ee?void 0:ee.index)&&void 0!==Be?Be:"default"}:${Me}`;
        let Ee = this.materialData.get(fe);
        return Ee || (Ee = this.createMaterial(ee, Me), this.materialData.set(fe, Ee)), Pe(Ee.material), Ee.promise
      }
      createMaterial(ee, Me) {
        const Pe = ee ? ee.name || `material${ee.index}` : "__GLTFLoader._default",
          {
            style: Be,
            unlit: fe
          } = this.materials;
        let Ee;
        const Ne = this.create((() => {
          const Ne = (0, uM.c)({
            name: Pe,
            PO: this.PO,
            sets: {
              ...(0, QM.d)(this.asset, ee, Be, fe),
              fillMode: Me
            },
            unrendered: !0
          });
          return Ee = Ne.model, Ne.mirror
        }));
        let Qe = Promise.resolve();
        if (ee) {
          const Me = `/materials/${ee.index}`,
            Be = Ee.diffuseTexture;
          if (Be && !Be.mirror) Qe = new Promise((ee => setTimeout(ee)));
          else if (Be) {
            const fe = Be.mirror;
            fe._parentContainer = this.container, fe.name = `${Pe} (Base Color)`, ZM(fe, `${Me}${ee.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(fe), Qe = (0, OM.p)(Be)
          }
          SM(Ne, ee.extras), ZM(Ne, Me)
        }
        return this.tree.materials.push(Ne), {
          material: Ne,
          promise: Qe
        }
      }
    }

    function bM() {
      kM.e.dracoDecodes = Ie.decodes, kM.e.dracoWorkersStarted = Ie.workersStarted, kM.e.dracoMostWorkers = Ie.mostWorkers
    }
    async function vM(ee, Me, Pe, fe, Ee) {
      try {
        return await async function(ee, Me, Pe, fe, Ee, Ne) {
          var Qe;
          let Fe;
          const ge = null === (Qe = (0, RM.h)()) || void 0 === Qe ? void 0 : Qe.SK,
            Ue = null !== ge && void 0 !== ge && ge.km && Me === ge.oW() ? ge : null,
            Ke = Ee && !Ue;
          return await fM(ee, Me, Pe, fe, Be.e, (ee => (Fe = new IM(Me, Ke), new DM(ee, Me, Fe, Ke, new UM(Me, fe), Ne, Ue).load())), !Ee), Fe
        }(ee, Me, Pe, ae, fe, Ee)
      } finally {
        bM()
      }
    }
    async function nM(ee, Me, Pe, fe) {
      try {
        return await fM(ee, Me, Pe, ae, Be.e, (ee => fe(ee, new UM(Me, ae))))
      } finally {
        bM()
      }
    }
    KM = Qe, Re || (Re = {
      scriptUrl: new URL(KM.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(KM.wasmBinaryUrl, location.href).href
    })
  },
  38338: ee => {
    ee.exports = function(ee, Me, Pe, Be) {
      var fe = self || window;
      try {
        try {
          var Ee;
          try {
            Ee = new fe.Blob([ee])
          } catch (ge) {
            (Ee = new(fe.BlobBuilder || fe.WebKitBlobBuilder || fe.MozBlobBuilder || fe.MSBlobBuilder)).append(ee), Ee = Ee.getBlob()
          }
          var Ne = fe.URL || fe.webkitURL,
            Qe = Ne.createObjectURL(Ee),
            Fe = new fe[Me](Qe, Pe);
          return Ne.revokeObjectURL(Qe), Fe
        } catch (ge) {
          return new fe[Me]("data:application/javascript,".concat(encodeURIComponent(ee)), Pe)
        }
      } catch (ge) {
        if (!Be) throw Error("Inline worker is not supported");
        return new fe[Me](Be, Pe)
      }
    }
  },
  55191: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  55186: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);