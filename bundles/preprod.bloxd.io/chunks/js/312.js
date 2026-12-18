export const id = 312;
export const ids = [312];
export const modules = {
  65741: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      loadGlbAsset: () => zP,
      loadGlbTree: () => KP
    });
    var Me = Ne(43163),
      qe = Ne(846),
      ye = Ne(1550);

    function Ye(ee) {
      return (0, qe.isThroughDiscordProxy)() ? `https://${ye.d.discordDomain}/${ee.href}` : ee.href
    }
    const te = {
      scriptUrl: Ye(new Ne.U(Ne(65744))),
      wasmBinaryUrl: Ye(new Ne.U(Ne(65749)))
    };
    var le = Ne(3402),
      se = Ne(41092),
      Qe = Ne.n(se);

    function xe() {
      return Qe()('(()=>{class ee extends Error{}function Pe(Pe,Ne){const Me=Pe._malloc(Ne);if(0===Me)throw new ee(`Draco: the decoder\'s heap refused ${Ne} bytes`);return Me}function Ne(Ne,Me,qe,ye){let Ye=null,te=null,le=null;try{Ye=new Ne.Decoder,te=new Ne.DecoderBuffer,te.Init(Me,Me.byteLength);let se=0;const Qe=Ye.GetEncodedGeometryType(te);if(Qe===Ne.TRIANGULAR_MESH){const Pe=new Ne.Mesh;le=Pe;const Me=Ye.DecodeBufferToMesh(te,Pe);if(!Me.ok()||0===Pe.ptr)throw new ee(Me.error_msg());se=3*Pe.num_faces()}else{if(Qe!==Ne.POINT_CLOUD)throw new ee(`Draco: Cannot decode invalid geometry type ${Qe}`);{const Pe=new Ne.PointCloud;le=Pe;const Me=Ye.DecodeBufferToPointCloud(te,Pe);if(!Me.ok()||!Pe.ptr)throw new ee(Me.error_msg())}}const xe=le.num_points();if(xe!==ye.vertices||se!==ye.indices)throw new ee(`Draco: decoded ${xe} vertices and ${se} indices, the accessors declare ${ye.vertices} and ${ye.indices}`);const Re=function(ee){return{[ee.DT_FLOAT32]:Float32Array,[ee.DT_INT8]:Int8Array,[ee.DT_INT16]:Int16Array,[ee.DT_INT32]:Int32Array,[ee.DT_UINT8]:Uint8Array,[ee.DT_UINT16]:Uint16Array,[ee.DT_UINT32]:Uint32Array}}(Ne),Le=[];for(const Pe of Object.keys(qe)){const Ne=qe[Pe],Me=ye.components[Pe],te=Ye.GetAttributeByUniqueId(le,Ne);if(!te||0===te.ptr)throw new ee(`Draco: no attribute with id ${Ne} (${Pe})`);const se=te.data_type();if(!Re[se])throw new ee(`Draco: Cannot decode invalid data type ${se}`);if(te.num_components()!==Me)throw new ee(`Draco: ${Pe} decodes to ${te.num_components()} components, its accessor declares ${Me}`);Le.push([Pe,te,Re[se]])}let me=null;if(Qe===Ne.TRIANGULAR_MESH){const ee=4*se,Me=Pe(Ne,ee);try{Ye.GetTrianglesUInt32Array(le,ee,Me),me=new Uint32Array(se),me.set(new Uint32Array(Ne.HEAPF32.buffer,Me,se))}finally{Ne._free(Me)}}const he=[];for(const[ee,Me,qe]of Le){const ye=Me.num_components(),te=xe*ye,se=te*qe.BYTES_PER_ELEMENT,Qe=Pe(Ne,se);try{Ye.GetAttributeDataArrayForAllPoints(le,Me,Me.data_type(),se,Qe),he.push({kind:ee,data:new qe(Ne.HEAPF32.buffer,Qe,te).slice(),size:ye,byteOffset:Me.byte_offset(),byteStride:Me.byte_stride(),normalized:Me.normalized()})}finally{Ne._free(Qe)}}return{indices:me,attributes:he,totalVertices:xe}}finally{le&&Ne.destroy(le),te&&Ne.destroy(te),Ye&&Ne.destroy(Ye)}}const Me=self;let qe=null;self.onmessage=ee=>{let{data:Pe}=ee;if("init"===Pe.id){try{importScripts(Pe.url),qe=DracoDecoderModule({wasmBinary:Pe.wasmBinary}),Me.postMessage({id:"initDone"})}catch(se){Me.postMessage({id:"initError",message:se instanceof Error?se.message:String(se)})}return}const{seq:ye,data:Ye,attributeIds:te,expected:le}=Pe;qe?qe.then((ee=>{try{const Pe=Ne(ee,Ye,te,le),qe=Pe.attributes.map((ee=>ee.data.buffer));Pe.indices&&qe.push(Pe.indices.buffer),Me.postMessage({id:"decoded",seq:ye,...Pe},qe)}catch(se){Me.postMessage({id:"decodeError",seq:ye,message:se instanceof Error?se.message:String(se)})}}),(ee=>{Me.postMessage({id:"decodeError",seq:ye,message:ee instanceof Error?ee.message:String(ee)})})):Me.postMessage({id:"decodeError",seq:ye,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, Ne.p + "dracoDecode.worker.eeafa8de.worker.js")
    }
    var Re = Ne(99),
      Le = Ne(6891),
      me = Ne(1014);
    const he = 2;
    const ue = 1e3;
    let He = null,
      Xe = null;
    const de = [],
      Ve = [];
    let Fe = 0;
    const Se = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let Ze = null;

    function je() {
      if (!He) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: ee,
        wasmBinaryUrl: Pe
      } = He;
      return Xe ??= (0, le.y)(Pe), Xe.catch((() => {
        Xe = null
      })), Se.workersStarted++, Promise.all([Xe, (0, me.n)()]).then((Pe => {
        let [Ne] = Pe;
        return new Promise(((Pe, Me) => {
          const qe = new xe;
          qe.onerror = ee => {
            qe.onmessage = null, qe.onerror = null, qe.terminate(), Me(new Error("Draco: the decode worker failed to start" + (ee.message ? `: ${ee.message}` : " (its script did not load)")))
          }, qe.onmessage = ee => {
            let {
              data: Ne
            } = ee;
            qe.onmessage = null, qe.onerror = null, "initDone" === Ne.id ? Pe(qe) : (qe.terminate(), Me(new Error(`Draco: ${"initError"===Ne.id?Ne.message:"the worker did not start"}`)))
          };
          const ye = Ne.slice().buffer,
            Ye = {
              id: "init",
              url: ee,
              wasmBinary: ye
            };
          qe.postMessage(Ye, [ye])
        }))
      }))
    }

    function Ke(ee) {
      const Pe = de.indexOf(ee); - 1 !== Pe && de.splice(Pe, 1);
      const Ne = Ve.shift();
      Ne && We(Ne)
    }

    function ze(ee, Pe) {
      ee.busy = !0, ee.releaseTimer && (clearTimeout(ee.releaseTimer), ee.releaseTimer = null);
      ee.worker.then((Ne => {
        const Me = Fe++;
        Ne.onmessage = qe => {
          let {
            data: ye
          } = qe;
          if (("decoded" === ye.id || "decodeError" === ye.id) && ye.seq === Me) {
            if (Ne.onmessage = null, Ne.onerror = null, "decoded" === ye.id) return Se.decodes++, Pe.resolve({
              indices: ye.indices,
              attributes: ye.attributes,
              totalVertices: ye.totalVertices
            }), void(() => {
              const Pe = Ve.shift();
              Pe ? ze(ee, Pe) : (ee.busy = !1, ee.releaseTimer = setTimeout((() => {
                const Pe = de.indexOf(ee); - 1 !== Pe && de.splice(Pe, 1), ee.worker.then((ee => {
                  ee.terminate()
                }))
              }), ue))
            })();
            Ne.terminate(), Pe.reject(new Error(ye.message)), Ke(ee)
          }
        }, Ne.onerror = Me => {
          Ne.onmessage = null, Ne.onerror = null, Ne.terminate(), Pe.reject(new Error(`Draco: the decode worker failed: ${Me.message}`)), Ke(ee)
        };
        const qe = {
          id: "decode",
          seq: Me,
          data: Pe.data,
          attributeIds: Pe.attributeIds,
          expected: Pe.expected
        };
        Ne.postMessage(qe, [Pe.data.buffer])
      }), (Ne => {
        Pe.reject(Ne instanceof Error ? Ne : new Error(String(Ne))), Ke(ee)
      }))
    }

    function We(ee) {
      const Pe = de.find((ee => !ee.busy));
      if (Pe) ze(Pe, ee);
      else {
        if (Ze ??= (0, Le.d)() ? 1 : function(ee, Pe) {
            const Ne = ee ? Math.max(1, Math.min(Math.floor(.5 * ee), 4)) : 1;
            return Pe ? Math.min(Ne, he) : Ne
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, Re.isMobile)()), de.length < Ze) {
          const Pe = {
            worker: je(),
            busy: !0,
            releaseTimer: null
          };
          return de.push(Pe), Se.mostWorkers = Math.max(Se.mostWorkers, de.length), void ze(Pe, ee)
        }
        Ve.push(ee)
      }
    }

    function ke(ee, Pe, Ne) {
      return new Promise(((Me, qe) => {
        We({
          data: new Int8Array(ee.buffer, ee.byteOffset, ee.byteLength).slice(),
          attributeIds: Pe,
          expected: Ne,
          resolve: Me,
          reject: qe
        })
      }))
    }
    var De = Ne(44856),
      Je = Ne(44867),
      ve = Ne(6251),
      pe = Ne(6244);
    const Ae = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function ne(ee) {
      const Pe = (0, pe.g)(ee.byteLength);
      if (Pe) throw new ve.p(Pe);
      const {
        json: Ne,
        bin: Me
      } = (0, ve.B)(ee), qe = (0, pe.f)(Ne, Me);
      if (qe) throw new ve.p(qe);
      try {
        return function(ee, Pe) {
          var Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re, Le, me, he, ue;
          const He = new Map,
            Xe = Ne => {
              let Me = He.get(Ne);
              if (!Me) {
                var qe;
                const ye = ee.bufferViews[Ne],
                  Ye = null !== (qe = ye.byteOffset) && void 0 !== qe ? qe : 0;
                Me = {
                  index: Ne,
                  bytes: Pe.subarray(Ye, Ye + ye.byteLength),
                  byteStride: ye.byteStride
                }, He.set(Ne, Me)
              }
              return Me
            },
            de = new Map,
            Ve = Pe => {
              let Ne = de.get(Pe);
              if (!Ne) {
                var Me;
                const qe = ee.accessors[Pe];
                Ne = {
                  index: Pe,
                  count: qe.count,
                  type: qe.type,
                  numComponents: ve.t[qe.type],
                  componentType: qe.componentType,
                  normalized: null !== (Me = qe.normalized) && void 0 !== Me && Me,
                  byteOffset: qe.byteOffset,
                  bufferView: void 0 === qe.bufferView ? null : Xe(qe.bufferView),
                  min: qe.min,
                  max: qe.max
                }, de.set(Pe, Ne)
              }
              return Ne
            },
            Fe = null !== (Ne = null === (Me = ee.extensionsUsed) || void 0 === Me ? void 0 : Me.includes("KHR_draco_mesh_compression")) && void 0 !== Ne && Ne,
            Se = (null !== (qe = ee.meshes) && void 0 !== qe ? qe : []).map(((Pe, Ne) => {
              const Me = Pe.primitives.map(((Pe, Ne) => {
                var Me, qe, ye;
                const Ye = Fe ? null === (Me = Pe.extensions) || void 0 === Me ? void 0 : Me.KHR_draco_mesh_compression : void 0;
                let te = null;
                const le = [];
                if (Ye) {
                  const Ne = {
                    vertices: ee.accessors[Pe.attributes.POSITION].count,
                    indices: void 0 === Pe.indices ? 0 : ee.accessors[Pe.indices].count,
                    components: {}
                  };
                  te = {
                    bufferView: Xe(Ye.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: Ne
                  };
                  for (const [Me, qe] of ve.k) {
                    const ye = Ye.attributes[Me];
                    if (void 0 === ye) continue;
                    te.attributeIds[qe] = ye;
                    const le = Pe.attributes[Me];
                    var se;
                    if (void 0 !== le) te.normalized[qe] = null !== (se = ee.accessors[le].normalized) && void 0 !== se && se, Ne.components[qe] = ve.t[ee.accessors[le].type]
                  }
                } else
                  for (const [ee, Qe] of ve.k) {
                    const Ne = Pe.attributes[ee];
                    void 0 !== Ne && le.push({
                      semantic: ee,
                      kind: Qe,
                      accessor: Ve(Ne)
                    })
                  }
                return {
                  index: Ne,
                  mode: null !== (qe = Pe.mode) && void 0 !== qe ? qe : 4,
                  attributes: le,
                  indices: Ye || void 0 === Pe.indices ? null : Ve(Pe.indices),
                  position: void 0 === Pe.attributes.POSITION ? null : Ve(Pe.attributes.POSITION),
                  material: null !== (ye = Pe.material) && void 0 !== ye ? ye : null,
                  draco: te
                }
              }));
              return {
                index: Ne,
                name: Pe.name,
                primitives: Me,
                extras: Pe.extras
              }
            })),
            Ze = (null !== (ye = ee.nodes) && void 0 !== ye ? ye : []).map(((ee, Pe) => {
              var Ne, Me;
              return {
                index: Pe,
                name: ee.name,
                children: null !== (Ne = ee.children) && void 0 !== Ne ? Ne : [],
                mesh: null !== (Me = ee.mesh) && void 0 !== Me ? Me : null,
                translation: ee.translation,
                rotation: ee.rotation,
                scale: ee.scale,
                hasCamera: void 0 !== ee.camera,
                extras: ee.extras
              }
            })),
            je = null !== (Ye = null === (te = ee.extensionsUsed) || void 0 === te ? void 0 : te.includes("KHR_materials_unlit")) && void 0 !== Ye && Ye,
            Ke = null !== (le = null === (se = ee.extensionsUsed) || void 0 === se ? void 0 : se.includes("KHR_texture_transform")) && void 0 !== le && le,
            ze = (null !== (Qe = ee.materials) && void 0 !== Qe ? Qe : []).map(((ee, Pe) => {
              var Ne, Me, qe, ye;
              const Ye = ee.pbrMetallicRoughness,
                te = null === Ye || void 0 === Ye ? void 0 : Ye.baseColorTexture;
              return {
                index: Pe,
                name: ee.name,
                extras: ee.extras,
                unlit: je && void 0 !== (null === (Ne = ee.extensions) || void 0 === Ne ? void 0 : Ne.KHR_materials_unlit),
                pbr: Ye ? {
                  baseColorFactor: Ye.baseColorFactor,
                  metallicFactor: Ye.metallicFactor,
                  roughnessFactor: Ye.roughnessFactor
                } : null,
                baseColorTexture: te ? {
                  texture: te.index,
                  transform: Ke && (null === (Me = te.extensions) || void 0 === Me ? void 0 : Me.KHR_texture_transform) || null
                } : null,
                emissiveFactor: ee.emissiveFactor,
                alphaMode: null !== (qe = ee.alphaMode) && void 0 !== qe ? qe : "OPAQUE",
                alphaCutoff: ee.alphaCutoff,
                doubleSided: null !== (ye = ee.doubleSided) && void 0 !== ye && ye
              }
            })),
            We = (null !== (xe = ee.textures) && void 0 !== xe ? xe : []).map(((Pe, Ne) => {
              var Me, qe;
              const ye = void 0 === Pe.sampler ? Ae : {
                index: Pe.sampler,
                ...null === (Me = ee.samplers) || void 0 === Me ? void 0 : Me[Pe.sampler]
              };
              return {
                index: Ne,
                sampler: {
                  index: ye.index,
                  magFilter: ye.magFilter,
                  minFilter: ye.minFilter,
                  wrapS: ye.wrapS,
                  wrapT: ye.wrapT
                },
                image: null !== (qe = Pe.source) && void 0 !== qe ? qe : -1
              }
            })),
            ke = (null !== (Re = ee.images) && void 0 !== Re ? Re : []).map(((ee, Pe) => ({
              index: Pe,
              name: ee.name,
              mimeType: ee.mimeType,
              bufferView: Xe(ee.bufferView)
            }))),
            De = null !== (Le = (0, ve.A)(ee)) && void 0 !== Le ? Le : 0;
          return {
            json: ee,
            rootNodes: null !== (me = null === (he = ee.scenes) || void 0 === he || null === (ue = he[De]) || void 0 === ue ? void 0 : ue.nodes) && void 0 !== me ? me : [],
            nodes: Ze,
            meshes: Se,
            materials: ze,
            textures: We,
            images: ke
          }
        }(Ne, Me)
      } catch (ye) {
        throw ye instanceof ve.m ? ye : new ve.m(`reading the GLB failed: ${ye instanceof Error?ye.message:String(ye)}`)
      }
    }
    async function Ue(ee, Pe) {
      var Ne, Me;
      const qe = ee.draco;
      if (!qe) throw new ve.m("not a Draco primitive");
      let ye;
      try {
        ye = await Pe(qe.bufferView.bytes, qe.attributeIds, qe.expected)
      } catch (se) {
        throw new ve.m(`Draco decoding failed: ${se instanceof Error?se.message:String(se)}`)
      }
      const {
        vertices: Ye,
        indices: te,
        components: le
      } = qe.expected;
      if (ye.totalVertices !== Ye || (null !== (Ne = null === (Me = ye.indices) || void 0 === Me ? void 0 : Me.length) && void 0 !== Ne ? Ne : 0) !== te || ye.attributes.some((ee => ee.size !== le[ee.kind] || ee.data.length !== Ye * ee.size))) throw new ve.m("Draco decoding gave other counts than the accessors declare");
      for (const Qe of ye.attributes) {
        const ee = qe.normalized[Qe.kind];
        void 0 !== ee && (Qe.normalized = ee)
      }
      return ye
    }
    const we = new WeakMap;

    function Ee(ee, Pe) {
      var Ne;
      const Me = null !== (Ne = we.get(ee)) && void 0 !== Ne ? Ne : Pe(ee);
      return we.set(ee, Me), Me
    }

    function Te(ee) {
      const Pe = ee.bufferView,
        Ne = 5125 === ee.componentType ? Uint32Array : Uint16Array,
        Me = Pe.bytes.buffer,
        qe = Pe.bytes.byteOffset + (ee.byteOffset || 0);
      return qe % Ne.BYTES_PER_ELEMENT !== 0 ? new Ne(Me.slice(qe, qe + ee.count * Ne.BYTES_PER_ELEMENT), 0) : new Ne(Me, qe, ee.count)
    }

    function oe(ee, Pe) {
      if (ee.min && ee.max) return [new Float64Array(ee.min), new Float64Array(ee.max)];
      const Ne = Pe.find((ee => {
          let {
            kind: Pe
          } = ee;
          return "position" === Pe
        })),
        Me = Ne ? (0, Je.f)(Ne, ee.count) : new Float32Array(0);
      return (0, Je.q)(Me.length / 3, ((ee, Pe) => Me[3 * ee + Pe]))
    }

    function ge(ee) {
      const Pe = ee.attributes.map((ee => {
          var Pe, Ne;
          let {
            kind: Me,
            accessor: qe
          } = ee;
          const {
            bufferView: ye,
            numComponents: Ye
          } = qe;
          if (!ye) {
            return {
              kind: Me,
              data: Ee(qe, (() => new Float32Array(Ye * qe.count))),
              offset: 0,
              stride: 4 * Ye,
              components: Ye,
              glType: 5126,
              isNormalized: !1
            }
          }
          const te = null !== (Pe = ye.byteStride) && void 0 !== Pe ? Pe : Ye * ve.c[qe.componentType];
          return {
            kind: Me,
            data: ye.bytes,
            offset: null !== (Ne = qe.byteOffset) && void 0 !== Ne ? Ne : 0,
            stride: te,
            components: Ye,
            glType: qe.componentType,
            isNormalized: qe.normalized
          }
        })),
        Ne = ee.indices,
        Me = Ne && Ee(Ne, Te),
        qe = ee.position;
      return new Je.e(Pe, Me, qe.count, ...oe(qe, Pe))
    }
    const Ge = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function re(ee, Pe) {
      const Ne = Pe.attributes.map((ee => {
        let {
          kind: Pe,
          data: Ne,
          size: Me,
          byteOffset: qe,
          byteStride: ye,
          normalized: Ye
        } = ee;
        return {
          kind: Pe,
          data: Ne,
          offset: qe,
          stride: ye,
          components: Me,
          glType: 5120 + Ge.indexOf(Ne.constructor),
          isNormalized: Ye
        }
      }));
      return new Je.e(Ne, Pe.indices, Pe.totalVertices, ...oe(ee.position, Ne))
    }

    function Be(ee) {
      const Pe = ee.lastIndexOf("/");
      return Pe < 0 ? ee : ee.substring(Pe + 1)
    }

    function Ce(ee) {
      const Pe = ee.lastIndexOf("/");
      return Pe < 0 ? "" : ee.substring(0, Pe + 1)
    }

    function fe(ee) {
      return ee.name || `node${ee.index}`
    }
    const Ie = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      ie = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      Oe = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function ce(ee) {
      var Pe, Ne, Me, qe;
      const ye = null !== (Pe = ee.minFilter) && void 0 !== Pe ? Pe : 9987;
      return 9729 === (null !== (Ne = ee.magFilter) && void 0 !== Ne ? Ne : 9729) ? null !== (Me = ie[ye]) && void 0 !== Me ? Me : 3 : null !== (qe = Oe[ye]) && void 0 !== qe ? qe : 4
    }
    const ae = {
      33071: 0,
      33648: 2
    };

    function be(ee) {
      var Pe;
      return null !== (Pe = ae[null !== ee && void 0 !== ee ? ee : 10497]) && void 0 !== Pe ? Pe : 1
    }

    function eP(ee) {
      return 9728 === ee.minFilter || 9729 === ee.minFilter
    }

    function PP(ee) {
      var Pe, Ne, Me;
      const qe = Float64Array.from(null !== (Pe = ee.scale) && void 0 !== Pe ? Pe : [1, 1, 1]);
      return ee.hasCamera && (qe[0] = -1), {
        translation: Float64Array.from(null !== (Ne = ee.translation) && void 0 !== Ne ? Ne : [0, 0, 0]),
        rotation: Float64Array.from(null !== (Me = ee.rotation) && void 0 !== Me ? Me : [0, 0, 0, 1]),
        scale: qe
      }
    }

    function NP(ee, Pe) {
      let {
        translation: Ne,
        rotation: Me,
        scale: qe
      } = ee;
      const ye = new Float32Array(16);
      return (0, De.b)(qe, 0, Me, 0, Ne, 0, ye), Pe && (0, De.l)(ye, Pe, 0, ye), ye
    }
    class MP {
      constructor(ee, Pe, Ne, Me) {
        this.model = ee, this.decode = Pe, this.fileInfo = Ne, this.uniqueRootUrl = Me, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const qe = new Set,
          ye = (Pe, Ne) => {
            const Me = ee.nodes[Pe];
            if (this.parents.has(Me)) throw new ve.m(`/nodes/${Pe}: Invalid recursive node hierarchy`);
            this.parents.set(Me, Ne);
            const Ye = null === Me.mesh ? [] : ee.meshes[Me.mesh].primitives,
              te = Ye.map((ee => {
                const Pe = Ye.length > 1;
                return {
                  name: Pe ? `${fe(Me)}_primitive${ee.index}` : fe(Me),
                  node: Me,
                  primitive: ee,
                  part: Pe,
                  geometry: null
                }
              }));
            this.uses.set(Me, te);
            const le = null !== Me.mesh && qe.has(Me.mesh);
            qe.add(Me.mesh), this.own.set(Me, le ? [] : te);
            for (const ee of Me.children) ye(ee, Me)
          };
        for (const Ye of ee.rootNodes) ye(Ye, null);
        this.primitives = ee.nodes.flatMap((ee => {
          var Pe;
          return null !== (Pe = this.own.get(ee)) && void 0 !== Pe ? Pe : []
        }))
      }
      decodeGeometries() {
        const ee = new Map;
        return Promise.all(this.primitives.map((async Pe => {
          const {
            primitive: Ne
          } = Pe, Me = Ne.draco;
          let qe = Me ? ee.get(Me.bufferView.index) : Promise.resolve(ge(Ne));
          qe || (qe = Ue(Ne, this.decode).then((ee => re(Ne, ee))), ee.set(Me.bufferView.index, qe)), Pe.geometry = await qe
        })))
      }
      parentOf(ee) {
        var Pe;
        return null !== (Pe = this.parents.get(ee)) && void 0 !== Pe ? Pe : null
      }
      meshesUnder(ee) {
        const Pe = this.model.nodes.filter((ee => this.uses.has(ee)));
        for (const Me of Pe) {
          const Pe = this.uses.get(Me),
            Ne = Pe.find((Pe => Pe.name === ee));
          if (Ne) return 1 === Pe.length ? this.subtree(Me) : this.own.get(Me).includes(Ne) ? [Ne] : []
        }
        const Ne = Pe.find((Pe => 1 !== this.uses.get(Pe).length && fe(Pe) === ee));
        return Ne ? this.subtree(Ne) : null
      }
      subtree(ee) {
        return [...this.own.get(ee), ...ee.children.flatMap((ee => this.subtree(this.model.nodes[ee])))]
      }
      worldMatrix(ee, Pe, Ne) {
        let Me = NP(PP(Pe ? Ie : {}), null);
        const qe = [];
        for (let Ye = ee.part ? ee.node : this.parentOf(ee.node); Ye; Ye = this.parentOf(Ye)) qe.unshift(Ye);
        for (const Ye of qe) Me = NP(PP(Ye), Me);
        const ye = PP(ee.part ? {} : ee.node);
        return void 0 !== Ne && ye.scale.fill(Ne), NP(ye, Me)
      }
      floats(ee) {
        const {
          vertexAttributes: Pe,
          vertexCount: Ne
        } = ee.geometry;
        return new Map(Pe.map((ee => [ee.kind, (0, Je.f)(ee, Ne)])))
      }
      imageUrl(ee) {
        return function(ee, Pe, Ne) {
          let {
            name: Me
          } = Pe;
          return `data:${ee}${Me}#image${Ne}`
        }(this.uniqueRootUrl, this.fileInfo, ee)
      }
      textureDesc(ee, Pe) {
        var Ne;
        let {
          texture: Me,
          transform: qe
        } = ee;
        const {
          sampler: ye,
          image: Ye
        } = this.model.textures[Me], {
          bufferView: te,
          mimeType: le,
          name: se
        } = this.model.images[Ye], Qe = qe && {
          ...qe.offset ? {
            uOffset: qe.offset[0],
            vOffset: qe.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...qe.rotation ? {
            wAng: -qe.rotation
          } : {},
          ...qe.scale ? {
            uScale: qe.scale[0],
            vScale: qe.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Ye),
          noMipmap: eP(ye),
          invertY: !1,
          samplingMode: ce(ye),
          data: {
            bytes: te.bytes,
            mimeType: le,
            label: se,
            context: `/textures/${Me}`
          },
          sets: {
            wrapU: be(ye.wrapS),
            wrapV: be(ye.wrapT),
            ...Qe,
            coordinatesIndex: null !== (Ne = null === qe || void 0 === qe ? void 0 : qe.texCoord) && void 0 !== Ne ? Ne : 0,
            hasAlpha: Pe
          }
        }
      }
    }
    async function qP(ee, Pe, Ne, Me, qe, ye) {
      let Ye = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const te = function(ee, Pe, Ne) {
          return "string" !== typeof Pe ? {
            url: "",
            rootUrl: ee,
            name: Ne()
          } : Pe ? Pe.startsWith("data:") ? {
            url: Pe,
            rootUrl: ee,
            name: ""
          } : ee ? {
            url: ee + Pe,
            rootUrl: ee,
            name: Pe
          } : {
            url: Pe,
            rootUrl: Ce(Pe),
            name: Be(Pe)
          } : {
            url: ee,
            rootUrl: Ce(ee),
            name: Be(ee)
          }
        }(Ne, ee, qe),
        le = {};
      Pe.addPendingData(le);
      try {
        const Ne = ne(await async function(ee, Pe) {
            return "string" !== typeof Pe ? Pe : ee.url.startsWith("data:") ? (0, ve.w)(ee.url) : await (0, ve.y)(ee.url)
          }(te, ee)),
          le = new MP(Ne, Me, te, function(ee, Pe) {
            let {
              rootUrl: Ne,
              name: Me
            } = ee;
            return !Ne.startsWith("file:") && Me ? Ne : `${Ne}${Pe()}/`
          }(te, qe));
        return await ye(le), Pe.importedMeshesFiles && (Pe.loadingPluginName = "pD", Ye && Pe.importedMeshesFiles.push(te.url)), le
      } finally {
        Pe.removePendingData(le)
      }
    }
    var yP = Ne(44902),
      YP = Ne(44830),
      tP = Ne(45148);

    function lP(ee) {
      if (null === ee || void 0 === ee || !ee.min || !ee.max) return null;
      const [Pe, Ne, Me] = ee.min, [qe, ye, Ye] = ee.max, {
        BoundingInfo: te,
        Cz: le
      } = (0, yP.d)();
      return new te(new le(Pe, Ne, Me), new le(qe, ye, Ye))
    }

    function sP(ee) {
      (0, YP.f)(ee) || (ee.geometry && ee.geometry.useBoundingInfoFromGeometry ? ee._updateBoundingInfo() : ee.refreshBoundingInfo(!0, !0))
    }
    class QP {
      constructor(ee, Pe) {
        this.AN = ee, this.decode = Pe, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(ee) {
        let Pe = this.viewData.get(ee.index);
        return Pe || (Pe = this.bufferData.then((() => ee.bytes)), this.viewData.set(ee.index, Pe)), Pe
      }
      viewBuffer(ee) {
        let Pe = this.viewBuffers.get(ee.index);
        return Pe || (Pe = this.viewBytes(ee).then((ee => new((0, yP.d)().Jx)(this.AN.IH(), ee, !1))), this.viewBuffers.set(ee.index, Pe)), Pe
      }
      vertexBuffer(ee, Pe) {
        const {
          kind: Ne,
          data: Me
        } = Pe, qe = `${ee.index}:${Ne}`;
        let ye = this.vertexBuffers.get(qe);
        if (!ye) {
          const Ye = ee.bufferView;
          ye = Ye ? this.viewBuffer(Ye).then((ee => this.layoutVertexBuffer(ee, Pe))) : Promise.resolve(Me).then((ee => new((0, yP.d)().VertexBuffer)(this.AN.IH(), ee, Ne, !1))), this.vertexBuffers.set(qe, ye)
        }
        return ye
      }
      layoutVertexBuffer(ee, Pe) {
        let {
          kind: Ne,
          offset: Me,
          stride: qe,
          components: ye,
          glType: Ye,
          isNormalized: te
        } = Pe;
        const le = this.AN.IH();
        return new((0, yP.d)().VertexBuffer)(le, ee, Ne, !1, void 0, qe, void 0, Me, ye, Ye, te, !0, void 0, !0)
      }
      load(ee, Pe, Ne) {
        const Me = (0, YP.f)(Ne),
          qe = ee => {
            Me || (Ne._delayInfo = Ne._delayInfo || [], -1 === Ne._delayInfo.indexOf(ee) && Ne._delayInfo.push(ee))
          },
          ye = Pe.draco;
        if (ye) {
          for (const ee in ye.attributeIds) qe(ee);
          let Ye = this.dracoGeometry.get(ye.bufferView.index);
          return Ye || (Ye = this.viewBytes(ye.bufferView).then((async () => {
            let qe;
            try {
              qe = await Ue(Pe, this.decode)
            } catch (le) {
              throw new ve.m(`${ee}: ${le instanceof Error?le.message:String(le)}`)
            }
            const ye = re(Pe, qe);
            if (Me) return ye;
            const Ye = lP(Pe.position),
              te = new((0, yP.d)().MirroredGeometry)(Ne.name, this.AN);
            Ye && (te._boundingInfo = Ye, te.useBoundingInfoFromGeometry = !0), ye.indexData && te.setIndices(ye.indexData);
            for (const ee of ye.vertexAttributes) te.setVerticesBuffer(this.layoutVertexBuffer(ee.data, ee), ye.vertexCount);
            return te.link(ye), te
          })), this.dracoGeometry.set(ye.bufferView.index, Ye)), Ye
        }
        const Ye = [],
          te = ge(Pe);
        if (Me) return Ne.isUnIndexed = !te.indexData, Ne.hasVertexAlpha = (0, tP.h)(Pe), Promise.resolve(te);
        const le = new((0, yP.d)().MirroredGeometry)(Ne.name, this.AN),
          {
            indexData: se
          } = te;
        se ? Ye.push(this.viewBytes(Pe.indices.bufferView).then((() => {
          le.setIndices(se)
        }))) : Ne.isUnIndexed = !0;
        for (const [Qe, {
            kind: xe,
            accessor: Re
          }] of Pe.attributes.entries()) qe(xe), Ye.push(this.vertexBuffer(Re, te.vertexAttributes[Qe]).then((ee => {
          if ("position" === ee.getKind()) {
            const ee = lP(Re);
            ee && (le._boundingInfo = ee, le.useBoundingInfoFromGeometry = !0)
          }
          le.setVerticesBuffer(ee, te.vertexCount)
        })));
        return (0, tP.h)(Pe) && (Ne.hasVertexAlpha = !0), Promise.all(Ye).then((() => (le.link(te), le)))
      }
    }
    var xP, RP = Ne(44785),
      LP = Ne(43529),
      mP = Ne(45069),
      hP = Ne(44689),
      uP = Ne(44778),
      HP = Ne(3377),
      XP = Ne(44748);

    function dP(ee, Pe) {
      ee.metadata = ee.metadata || {};
      const Ne = ee._internalMetadata = ee._internalMetadata || {},
        Me = Ne.pD = Ne.pD || {};
      (Me.pointers = Me.pointers || []).push(Pe)
    }

    function VP(ee, Pe) {
      if (Pe && Object.keys(Pe).length > 0) {
        const Ne = ee.metadata = ee.metadata || {};
        (Ne.pD = Ne.pD || {}).extras = Pe
      }
    }

    function FP(ee, Pe) {
      Pe.position = ee.translation ? LP.k.FromArray(ee.translation) : LP.k.Zero(), Pe.rotationQuaternion = ee.rotation ? LP.g.FromArray(ee.rotation) : LP.g.Identity(), Pe.MR = ee.scale ? LP.k.FromArray(ee.scale) : LP.k.One()
    }
    class SP {
      constructor(ee, Pe) {
        if (this.AN = ee, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Pe) {
          const Pe = ee.IH(),
            Ne = ee.K8.add((() => {
              this.dispose()
            })),
            Me = Pe.fNe.add((() => {
              for (const ee of [...this.geometries, ...this.meshes, ...this.textures]) ee._rebuild()
            }));
          this.release = () => {
            ee.K8.remove(Ne), Pe.fNe.remove(Me)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const ee of this.meshes) this.AN.ONe(ee);
          for (const ee of this.materials) this.AN.addMaterial(ee);
          for (const ee of this.geometries) this.AN.addGeometry(ee);
          for (const ee of this.transformNodes) this.AN.addTransformNode(ee);
          for (const ee of this.textures) this.AN.addTexture(ee)
        }
      }
      dispose() {
        var ee;
        for (const Pe of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const ee of Pe.slice()) ee.dispose();
          Pe.length = 0
        }
        null === (ee = this.release) || void 0 === ee || ee.call(this), this.release = null
      }
    }
    class ZP {
      constructor(ee, Pe, Ne, Me, qe, ye, Ye) {
        this.asset = ee, this.AN = Pe, this.tree = Ne, this.geometryData = qe, this.materials = ye, this.lite = Ye, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Me ? Ne : null
      }
      create(ee) {
        if (this.lite) return ee();
        const Pe = this.AN;
        Pe._blockEntityCollection = !!this.container;
        try {
          const Pe = ee();
          return this.container && (Pe._parentContainer = this.container), Pe
        } finally {
          Pe._blockEntityCollection = !1
        }
      }
      node(ee, Pe) {
        return this.create((() => this.lite ? Pe ? (0, mP.c)(this.lite, ee) : (0, mP.k)(this.lite, ee) : Pe ? new((0, yP.d)().Mesh)(ee, this.AN) : new((0, yP.d)().TransformNode)(ee, this.AN)))
      }
      async load() {
        var ee;
        this.asset.model.json.nodes && this.createRoot();
        const Pe = this.lite ? null : this.AN,
          Ne = null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.blockMaterialDirtyMechanism) && void 0 !== ee && ee;
        let Me;
        Pe && (Pe.blockMaterialDirtyMechanism = !0);
        try {
          Me = this.loadScene()
        } finally {
          null === Pe || void 0 === Pe || Pe._forceBlockMaterialDirtyMechanism(Ne)
        }
        await Me;
        const {
          root: qe,
          tree: ye
        } = this;
        qe && (qe.bZ(!0), ye.meshes.push(qe), ye.rootNodes.push(qe));
        for (const te of this.asset.model.nodes) {
          const ee = this.nodeObjects.get(te.index);
          ee && ["TransformNode", "LiteNode"].includes(ee.getClassName()) && ye.transformNodes.push(ee);
          for (const Pe of null !== (Ye = this.nodePrimitives.get(te.index)) && void 0 !== Ye ? Ye : []) {
            var Ye;
            ye.meshes.push(Pe);
            const ee = Pe.geometry;
            ee && !ye.geometries.includes(ee) && ye.geometries.push(ee)
          }
        }
      }
      createRoot() {
        const ee = this.node("__root__", !0);
        this.root = ee, ee.bZ(!1), this.AN.useRightHandedSystem || FP(Ie, ee)
      }
      loadScene() {
        const ee = [];
        for (const Pe of this.asset.model.rootNodes) ee.push(this.loadNode(this.asset.model.nodes[Pe], (ee => {
          ee.parent = this.root
        })));
        return ee.push(Promise.resolve()), Promise.all(ee).then((() => {}))
      }
      loadNode(ee, Pe) {
        const Ne = `/nodes/${ee.index}`,
          Me = [],
          qe = qe => {
            if (dP(qe, Ne), FP(ee, qe), ee.hasCamera && !this.AN.useRightHandedSystem) {
              const {
                MR: ee
              } = qe;
              ee.set(-1, ee.y, ee.z)
            }
            for (const Pe of ee.children) Me.push(this.loadNode(this.asset.model.nodes[Pe], (ee => {
              ee.parent = qe
            })));
            (Ne => {
              VP(Ne, ee.extras), Pe(Ne)
            })(qe)
          };
        if (null === ee.mesh) {
          const Pe = this.node(fe(ee), !1);
          this.nodeObjects.set(ee.index, Pe), qe(Pe)
        } else {
          const Pe = this.asset.model.meshes[ee.mesh];
          Me.push(this.loadMesh(`/meshes/${Pe.index}`, ee, Pe, qe))
        }
        return Promise.all(Me).then((() => {
          for (const Ne of null !== (Pe = this.nodePrimitives.get(ee.index)) && void 0 !== Pe ? Pe : []) {
            var Pe;
            sP(Ne)
          }
          return this.nodeObjects.get(ee.index)
        }))
      }
      loadMesh(ee, Pe, Ne, Me) {
        const qe = [],
          ye = fe(Pe);
        if (1 === Ne.primitives.length) {
          const Me = Ne.primitives[0];
          qe.push(this.loadPrimitive(`${ee}/primitives/${Me.index}`, ye, Me, (ee => {
            this.nodeObjects.set(Pe.index, ee), this.nodePrimitives.set(Pe.index, [ee])
          })))
        } else {
          const Me = this.node(ye, !1);
          this.nodeObjects.set(Pe.index, Me);
          const Ye = [];
          this.nodePrimitives.set(Pe.index, Ye);
          for (const Pe of Ne.primitives) qe.push(this.loadPrimitive(`${ee}/primitives/${Pe.index}`, `${ye}_primitive${Pe.index}`, Pe, (ee => {
            ee.parent = Me, Ye.push(ee)
          })))
        }
        const Ye = this.nodeObjects.get(Pe.index);
        return Me(Ye), Promise.all(qe).then((() => Ye))
      }
      loadPrimitive(ee, Pe, Ne, Me) {
        const qe = [],
          ye = this.node(Pe, !0);
        if (ye.sideOrientation = this.AN.useRightHandedSystem ? hP.b.CounterClockWiseSideOrientation : hP.b.ClockWiseSideOrientation, qe.push(this.geometryData.load(ee, Ne, ye).then((ee => {
            if ((0, YP.f)(ye)) {
              var Pe, Ne;
              const Me = ee;
              ye.replaceModel(Me, Int32Array.of(0, null !== (Pe = null === (Ne = Me.indexData) || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Pe ? Pe : Me.vertexCount, 0, Me.vertexCount))
            } else this.create((() => (ee.applyToMesh(ye), ee)))
          }))), this.materials) {
          const ee = 0 === Ne.mode ? hP.b.PointListDrawMode : hP.b.TriangleFillMode,
            Pe = null === Ne.material ? null : this.asset.model.materials[Ne.material];
          qe.push(this.loadMaterial(Pe, ee, (ee => {
            ye.material = ee
          })))
        }
        return dP(ye, ee), Me(ye), Promise.all(qe).then((() => ye))
      }
      loadMaterial(ee, Pe, Ne) {
        var Me;
        const qe = `${null!==(Me=null===ee||void 0===ee?void 0:ee.index)&&void 0!==Me?Me:"default"}:${Pe}`;
        let ye = this.materialData.get(qe);
        return ye || (ye = this.createMaterial(ee, Pe), this.materialData.set(qe, ye)), Ne(ye.material), ye.promise
      }
      createMaterial(ee, Pe) {
        const Ne = ee ? ee.name || `material${ee.index}` : "__GLTFLoader._default",
          {
            style: Me,
            unlit: qe
          } = this.materials;
        let ye;
        const Ye = this.create((() => {
          const Ye = (0, XP.c)({
            name: Ne,
            AN: this.AN,
            sets: {
              ...(0, tP.d)(this.asset, ee, Me, qe),
              fillMode: Pe
            },
            unrendered: !0
          });
          return ye = Ye.model, Ye.mirror
        }));
        let te = Promise.resolve();
        if (ee) {
          const Pe = `/materials/${ee.index}`,
            Me = ye.diffuseTexture;
          if (Me && !Me.mirror) te = new Promise((ee => setTimeout(ee)));
          else if (Me) {
            const qe = Me.mirror;
            qe._parentContainer = this.container, qe.name = `${Ne} (Base Color)`, dP(qe, `${Pe}${ee.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(qe), te = (0, uP.l)(Me)
          }
          VP(Ye, ee.extras), dP(Ye, Pe)
        }
        return this.tree.materials.push(Ye), {
          material: Ye,
          promise: te
        }
      }
    }

    function jP() {
      RP.f.dracoDecodes = Se.decodes, RP.f.dracoWorkersStarted = Se.workersStarted, RP.f.dracoMostWorkers = Se.mostWorkers
    }
    async function KP(ee, Pe, Ne, qe, ye) {
      try {
        return await async function(ee, Pe, Ne, qe, ye, Ye) {
          var te;
          let le;
          const se = null === (te = (0, HP.g)()) || void 0 === te ? void 0 : te.yR,
            Qe = null !== se && void 0 !== se && se.Vk && Pe === se.W4() ? se : null,
            xe = ye && !Qe;
          return await qP(ee, Pe, Ne, qe, Me.b, (ee => (le = new SP(Pe, xe), new ZP(ee, Pe, le, xe, new QP(Pe, qe), Ye, Qe).load())), !ye), le
        }(ee, Pe, Ne, ke, qe, ye)
      } finally {
        jP()
      }
    }
    async function zP(ee, Pe, Ne, qe) {
      try {
        return await qP(ee, Pe, Ne, ke, Me.b, (ee => qe(ee, new QP(Pe, ke))))
      } finally {
        jP()
      }
    }
    xP = te, He || (He = {
      scriptUrl: new URL(xP.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(xP.wasmBinaryUrl, location.href).href
    })
  },
  41092: ee => {
    ee.exports = function(ee, Pe, Ne, Me) {
      var qe = self || window;
      try {
        try {
          var ye;
          try {
            ye = new qe.Blob([ee])
          } catch (se) {
            (ye = new(qe.BlobBuilder || qe.WebKitBlobBuilder || qe.MozBlobBuilder || qe.MSBlobBuilder)).append(ee), ye = ye.getBlob()
          }
          var Ye = qe.URL || qe.webkitURL,
            te = Ye.createObjectURL(ye),
            le = new qe[Pe](te, Ne);
          return Ye.revokeObjectURL(te), le
        } catch (se) {
          return new qe[Pe]("data:application/javascript,".concat(encodeURIComponent(ee)), Ne)
        }
      } catch (se) {
        if (!Me) throw Error("Inline worker is not supported");
        return new qe[Pe](Me, Ne)
      }
    }
  },
  65749: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  65744: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);