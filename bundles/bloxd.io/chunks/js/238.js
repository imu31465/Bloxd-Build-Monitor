export const id = 238;
export const ids = [238];
export const modules = {
  53874: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      loadGlbAsset: () => Oj,
      loadGlbTree: () => vj
    });
    var dt = bt(39409),
      qt = bt(111),
      Kt = bt(1218);

    function Wt(tt) {
      return (0, qt.isDiscordClient)() ? `https://${Kt.d.discordDomain}/${tt.href}` : tt.href
    }
    const Dt = {
      scriptUrl: Wt(new bt.U(bt(53878))),
      wasmBinaryUrl: Wt(new bt.U(bt(53880)))
    };
    var Qt = bt(2404),
      Ct = bt(37523),
      Jt = bt.n(Ct);

    function Vt() {
      return Jt()('(()=>{class tt extends Error{}function jt(jt,bt){const dt=jt._malloc(bt);if(0===dt)throw new tt(`Draco: the decoder\'s heap refused ${bt} bytes`);return dt}function bt(bt,dt,qt,Kt){let Wt=null,Dt=null,Qt=null;try{Wt=new bt.Decoder,Dt=new bt.DecoderBuffer,Dt.Init(dt,dt.byteLength);let Ct=0;const Jt=Wt.GetEncodedGeometryType(Dt);if(Jt===bt.TRIANGULAR_MESH){const jt=new bt.Mesh;Qt=jt;const dt=Wt.DecodeBufferToMesh(Dt,jt);if(!dt.ok()||0===jt.ptr)throw new tt(dt.error_msg());Ct=3*jt.num_faces()}else{if(Jt!==bt.POINT_CLOUD)throw new tt(`Draco: Cannot decode invalid geometry type ${Jt}`);{const jt=new bt.PointCloud;Qt=jt;const dt=Wt.DecodeBufferToPointCloud(Dt,jt);if(!dt.ok()||!jt.ptr)throw new tt(dt.error_msg())}}const Vt=Qt.num_points();if(Vt!==Kt.vertices||Ct!==Kt.indices)throw new tt(`Draco: decoded ${Vt} vertices and ${Ct} indices, the accessors declare ${Kt.vertices} and ${Kt.indices}`);const pt=function(tt){return{[tt.DT_FLOAT32]:Float32Array,[tt.DT_INT8]:Int8Array,[tt.DT_INT16]:Int16Array,[tt.DT_INT32]:Int32Array,[tt.DT_UINT8]:Uint8Array,[tt.DT_UINT16]:Uint16Array,[tt.DT_UINT32]:Uint32Array}}(bt),It=[];for(const jt of Object.keys(qt)){const bt=qt[jt],dt=Kt.components[jt],Dt=Wt.GetAttributeByUniqueId(Qt,bt);if(!Dt||0===Dt.ptr)throw new tt(`Draco: no attribute with id ${bt} (${jt})`);const Ct=Dt.data_type();if(!pt[Ct])throw new tt(`Draco: Cannot decode invalid data type ${Ct}`);if(Dt.num_components()!==dt)throw new tt(`Draco: ${jt} decodes to ${Dt.num_components()} components, its accessor declares ${dt}`);It.push([jt,Dt,pt[Ct]])}let Tt=null;if(Jt===bt.TRIANGULAR_MESH){const tt=4*Ct,dt=jt(bt,tt);try{Wt.GetTrianglesUInt32Array(Qt,tt,dt),Tt=new Uint32Array(Ct),Tt.set(new Uint32Array(bt.HEAPF32.buffer,dt,Ct))}finally{bt._free(dt)}}const nt=[];for(const[tt,dt,qt]of It){const Kt=dt.num_components(),Dt=Vt*Kt,Ct=Dt*qt.BYTES_PER_ELEMENT,Jt=jt(bt,Ct);try{Wt.GetAttributeDataArrayForAllPoints(Qt,dt,dt.data_type(),Ct,Jt),nt.push({kind:tt,data:new qt(bt.HEAPF32.buffer,Jt,Dt).slice(),size:Kt,byteOffset:dt.byte_offset(),byteStride:dt.byte_stride(),normalized:dt.normalized()})}finally{bt._free(Jt)}}return{indices:Tt,attributes:nt,totalVertices:Vt}}finally{Qt&&bt.destroy(Qt),Dt&&bt.destroy(Dt),Wt&&bt.destroy(Wt)}}const dt=self;let qt=null;self.onmessage=tt=>{let{data:jt}=tt;if("init"===jt.id){try{importScripts(jt.url),qt=DracoDecoderModule({wasmBinary:jt.wasmBinary}),dt.postMessage({id:"initDone"})}catch(Ct){dt.postMessage({id:"initError",message:Ct instanceof Error?Ct.message:String(Ct)})}return}const{seq:Kt,data:Wt,attributeIds:Dt,expected:Qt}=jt;qt?qt.then((tt=>{try{const jt=bt(tt,Wt,Dt,Qt),qt=jt.attributes.map((tt=>tt.data.buffer));jt.indices&&qt.push(jt.indices.buffer),dt.postMessage({id:"decoded",seq:Kt,...jt},qt)}catch(Ct){dt.postMessage({id:"decodeError",seq:Kt,message:Ct instanceof Error?Ct.message:String(Ct)})}}),(tt=>{dt.postMessage({id:"decodeError",seq:Kt,message:tt instanceof Error?tt.message:String(tt)})})):dt.postMessage({id:"decodeError",seq:Kt,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, bt.p + "dracoDecode.worker.a40faf7c.worker.js")
    }
    var pt = bt(75),
      It = bt(5130),
      Tt = bt(307);
    const nt = 2;
    const ot = 1e3;
    let rt = null,
      it = null;
    const Rt = [],
      zt = [];
    let lt = 0;
    const Bt = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let Yt = null;

    function Nt() {
      if (!rt) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: tt,
        wasmBinaryUrl: jt
      } = rt;
      return it ??= (0, Qt.G)(jt), it.catch((() => {
        it = null
      })), Bt.workersStarted++, Promise.all([it, (0, Tt.n)()]).then((jt => {
        let [bt] = jt;
        return new Promise(((jt, dt) => {
          const qt = new Vt;
          qt.onerror = tt => {
            qt.onmessage = null, qt.onerror = null, qt.terminate(), dt(new Error("Draco: the decode worker failed to start" + (tt.message ? `: ${tt.message}` : " (its script did not load)")))
          }, qt.onmessage = tt => {
            let {
              data: bt
            } = tt;
            qt.onmessage = null, qt.onerror = null, "initDone" === bt.id ? jt(qt) : (qt.terminate(), dt(new Error(`Draco: ${"initError"===bt.id?bt.message:"the worker did not start"}`)))
          };
          const Kt = bt.slice().buffer,
            Wt = {
              id: "init",
              url: tt,
              wasmBinary: Kt
            };
          qt.postMessage(Wt, [Kt])
        }))
      }))
    }

    function vt(tt) {
      const jt = Rt.indexOf(tt); - 1 !== jt && Rt.splice(jt, 1);
      const bt = zt.shift();
      bt && St(bt)
    }

    function Ot(tt, jt) {
      tt.busy = !0, tt.releaseTimer && (clearTimeout(tt.releaseTimer), tt.releaseTimer = null);
      tt.worker.then((bt => {
        const dt = lt++;
        bt.onmessage = qt => {
          let {
            data: Kt
          } = qt;
          if (("decoded" === Kt.id || "decodeError" === Kt.id) && Kt.seq === dt) {
            if (bt.onmessage = null, bt.onerror = null, "decoded" === Kt.id) return Bt.decodes++, jt.resolve({
              indices: Kt.indices,
              attributes: Kt.attributes,
              totalVertices: Kt.totalVertices
            }), void(() => {
              const jt = zt.shift();
              jt ? Ot(tt, jt) : (tt.busy = !1, tt.releaseTimer = setTimeout((() => {
                const jt = Rt.indexOf(tt); - 1 !== jt && Rt.splice(jt, 1), tt.worker.then((tt => {
                  tt.terminate()
                }))
              }), ot))
            })();
            bt.terminate(), jt.reject(new Error(Kt.message)), vt(tt)
          }
        }, bt.onerror = dt => {
          bt.onmessage = null, bt.onerror = null, bt.terminate(), jt.reject(new Error(`Draco: the decode worker failed: ${dt.message}`)), vt(tt)
        };
        const qt = {
          id: "decode",
          seq: dt,
          data: jt.data,
          attributeIds: jt.attributeIds,
          expected: jt.expected
        };
        bt.postMessage(qt, [jt.data.buffer])
      }), (bt => {
        jt.reject(bt instanceof Error ? bt : new Error(String(bt))), vt(tt)
      }))
    }

    function St(tt) {
      const jt = Rt.find((tt => !tt.busy));
      if (jt) Ot(jt, tt);
      else {
        if (Yt ??= (0, It.h)() ? 1 : function(tt, jt) {
            const bt = tt ? Math.max(1, Math.min(Math.floor(.5 * tt), 4)) : 1;
            return jt ? Math.min(bt, nt) : bt
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, pt.isMobile)()), Rt.length < Yt) {
          const jt = {
            worker: Nt(),
            busy: !0,
            releaseTimer: null
          };
          return Rt.push(jt), Bt.mostWorkers = Math.max(Bt.mostWorkers, Rt.length), void Ot(jt, tt)
        }
        zt.push(tt)
      }
    }

    function Mt(tt, jt, bt) {
      return new Promise(((dt, qt) => {
        St({
          data: new Int8Array(tt.buffer, tt.byteOffset, tt.byteLength).slice(),
          attributeIds: jt,
          expected: bt,
          resolve: dt,
          reject: qt
        })
      }))
    }
    var Ht = bt(38844),
      ct = bt(38853),
      st = bt(35573),
      mt = bt(35564);
    const et = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Ut(tt) {
      const jt = (0, mt.j)(tt.byteLength);
      if (jt) throw new st.o(jt);
      const {
        json: bt,
        bin: dt
      } = (0, st.A)(tt), qt = (0, mt.i)(bt, dt);
      if (qt) throw new st.o(qt);
      try {
        return function(tt, jt) {
          var bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot;
          const rt = new Map,
            it = bt => {
              let dt = rt.get(bt);
              if (!dt) {
                var qt;
                const Kt = tt.bufferViews[bt],
                  Wt = null !== (qt = Kt.byteOffset) && void 0 !== qt ? qt : 0;
                dt = {
                  index: bt,
                  bytes: jt.subarray(Wt, Wt + Kt.byteLength),
                  byteStride: Kt.byteStride
                }, rt.set(bt, dt)
              }
              return dt
            },
            Rt = new Map,
            zt = jt => {
              let bt = Rt.get(jt);
              if (!bt) {
                var dt;
                const qt = tt.accessors[jt];
                bt = {
                  index: jt,
                  count: qt.count,
                  type: qt.type,
                  numComponents: st.s[qt.type],
                  componentType: qt.componentType,
                  normalized: null !== (dt = qt.normalized) && void 0 !== dt && dt,
                  byteOffset: qt.byteOffset,
                  bufferView: void 0 === qt.bufferView ? null : it(qt.bufferView),
                  min: qt.min,
                  max: qt.max
                }, Rt.set(jt, bt)
              }
              return bt
            },
            lt = null !== (bt = null === (dt = tt.extensionsUsed) || void 0 === dt ? void 0 : dt.includes("KHR_draco_mesh_compression")) && void 0 !== bt && bt,
            Bt = (null !== (qt = tt.meshes) && void 0 !== qt ? qt : []).map(((jt, bt) => {
              const dt = jt.primitives.map(((jt, bt) => {
                var dt, qt, Kt;
                const Wt = lt ? null === (dt = jt.extensions) || void 0 === dt ? void 0 : dt.KHR_draco_mesh_compression : void 0;
                let Dt = null;
                const Qt = [];
                if (Wt) {
                  const bt = {
                    vertices: tt.accessors[jt.attributes.POSITION].count,
                    indices: void 0 === jt.indices ? 0 : tt.accessors[jt.indices].count,
                    components: {}
                  };
                  Dt = {
                    bufferView: it(Wt.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: bt
                  };
                  for (const [dt, qt] of st.h) {
                    const Kt = Wt.attributes[dt];
                    if (void 0 === Kt) continue;
                    Dt.attributeIds[qt] = Kt;
                    const Qt = jt.attributes[dt];
                    var Ct;
                    if (void 0 !== Qt) Dt.normalized[qt] = null !== (Ct = tt.accessors[Qt].normalized) && void 0 !== Ct && Ct, bt.components[qt] = st.s[tt.accessors[Qt].type]
                  }
                } else
                  for (const [tt, Jt] of st.h) {
                    const bt = jt.attributes[tt];
                    void 0 !== bt && Qt.push({
                      semantic: tt,
                      kind: Jt,
                      accessor: zt(bt)
                    })
                  }
                return {
                  index: bt,
                  mode: null !== (qt = jt.mode) && void 0 !== qt ? qt : 4,
                  attributes: Qt,
                  indices: Wt || void 0 === jt.indices ? null : zt(jt.indices),
                  position: void 0 === jt.attributes.POSITION ? null : zt(jt.attributes.POSITION),
                  material: null !== (Kt = jt.material) && void 0 !== Kt ? Kt : null,
                  draco: Dt
                }
              }));
              return {
                index: bt,
                name: jt.name,
                primitives: dt,
                extras: jt.extras
              }
            })),
            Yt = (null !== (Kt = tt.nodes) && void 0 !== Kt ? Kt : []).map(((tt, jt) => {
              var bt, dt;
              return {
                index: jt,
                name: tt.name,
                children: null !== (bt = tt.children) && void 0 !== bt ? bt : [],
                mesh: null !== (dt = tt.mesh) && void 0 !== dt ? dt : null,
                translation: tt.translation,
                rotation: tt.rotation,
                scale: tt.scale,
                hasCamera: void 0 !== tt.camera,
                extras: tt.extras
              }
            })),
            Nt = null !== (Wt = null === (Dt = tt.extensionsUsed) || void 0 === Dt ? void 0 : Dt.includes("KHR_materials_unlit")) && void 0 !== Wt && Wt,
            vt = null !== (Qt = null === (Ct = tt.extensionsUsed) || void 0 === Ct ? void 0 : Ct.includes("KHR_texture_transform")) && void 0 !== Qt && Qt,
            Ot = (null !== (Jt = tt.materials) && void 0 !== Jt ? Jt : []).map(((tt, jt) => {
              var bt, dt, qt, Kt;
              const Wt = tt.pbrMetallicRoughness,
                Dt = null === Wt || void 0 === Wt ? void 0 : Wt.baseColorTexture;
              return {
                index: jt,
                name: tt.name,
                extras: tt.extras,
                unlit: Nt && void 0 !== (null === (bt = tt.extensions) || void 0 === bt ? void 0 : bt.KHR_materials_unlit),
                pbr: Wt ? {
                  baseColorFactor: Wt.baseColorFactor,
                  metallicFactor: Wt.metallicFactor,
                  roughnessFactor: Wt.roughnessFactor
                } : null,
                baseColorTexture: Dt ? {
                  texture: Dt.index,
                  transform: vt && (null === (dt = Dt.extensions) || void 0 === dt ? void 0 : dt.KHR_texture_transform) || null
                } : null,
                emissiveFactor: tt.emissiveFactor,
                alphaMode: null !== (qt = tt.alphaMode) && void 0 !== qt ? qt : "OPAQUE",
                alphaCutoff: tt.alphaCutoff,
                doubleSided: null !== (Kt = tt.doubleSided) && void 0 !== Kt && Kt
              }
            })),
            St = (null !== (Vt = tt.textures) && void 0 !== Vt ? Vt : []).map(((jt, bt) => {
              var dt, qt;
              const Kt = void 0 === jt.sampler ? et : {
                index: jt.sampler,
                ...null === (dt = tt.samplers) || void 0 === dt ? void 0 : dt[jt.sampler]
              };
              return {
                index: bt,
                sampler: {
                  index: Kt.index,
                  magFilter: Kt.magFilter,
                  minFilter: Kt.minFilter,
                  wrapS: Kt.wrapS,
                  wrapT: Kt.wrapT
                },
                image: null !== (qt = jt.source) && void 0 !== qt ? qt : -1
              }
            })),
            Mt = (null !== (pt = tt.images) && void 0 !== pt ? pt : []).map(((tt, jt) => ({
              index: jt,
              name: tt.name,
              mimeType: tt.mimeType,
              bufferView: it(tt.bufferView)
            }))),
            Ht = null !== (It = (0, st.x)(tt)) && void 0 !== It ? It : 0;
          return {
            json: tt,
            rootNodes: null !== (Tt = null === (nt = tt.scenes) || void 0 === nt || null === (ot = nt[Ht]) || void 0 === ot ? void 0 : ot.nodes) && void 0 !== Tt ? Tt : [],
            nodes: Yt,
            meshes: Bt,
            materials: Ot,
            textures: St,
            images: Mt
          }
        }(bt, dt)
      } catch (Kt) {
        throw Kt instanceof st.l ? Kt : new st.l(`reading the GLB failed: ${Kt instanceof Error?Kt.message:String(Kt)}`)
      }
    }
    async function Gt(tt, jt) {
      var bt, dt;
      const qt = tt.draco;
      if (!qt) throw new st.l("not a Draco primitive");
      let Kt;
      try {
        Kt = await jt(qt.bufferView.bytes, qt.attributeIds, qt.expected)
      } catch (Ct) {
        throw new st.l(`Draco decoding failed: ${Ct instanceof Error?Ct.message:String(Ct)}`)
      }
      const {
        vertices: Wt,
        indices: Dt,
        components: Qt
      } = qt.expected;
      if (Kt.totalVertices !== Wt || (null !== (bt = null === (dt = Kt.indices) || void 0 === dt ? void 0 : dt.length) && void 0 !== bt ? bt : 0) !== Dt || Kt.attributes.some((tt => tt.size !== Qt[tt.kind] || tt.data.length !== Wt * tt.size))) throw new st.l("Draco decoding gave other counts than the accessors declare");
      for (const Jt of Kt.attributes) {
        const tt = qt.normalized[Jt.kind];
        void 0 !== tt && (Jt.normalized = tt)
      }
      return Kt
    }
    const xt = new WeakMap;

    function ht(tt, jt) {
      var bt;
      const dt = null !== (bt = xt.get(tt)) && void 0 !== bt ? bt : jt(tt);
      return xt.set(tt, dt), dt
    }

    function Zt(tt) {
      const jt = tt.bufferView,
        bt = 5125 === tt.componentType ? Uint32Array : Uint16Array,
        dt = jt.bytes.buffer,
        qt = jt.bytes.byteOffset + (tt.byteOffset || 0);
      return qt % bt.BYTES_PER_ELEMENT !== 0 ? new bt(dt.slice(qt, qt + tt.count * bt.BYTES_PER_ELEMENT), 0) : new bt(dt, qt, tt.count)
    }

    function Pt(tt, jt) {
      if (tt.min && tt.max) return [new Float64Array(tt.min), new Float64Array(tt.max)];
      const bt = jt.find((tt => {
          let {
            kind: jt
          } = tt;
          return "position" === jt
        })),
        dt = bt ? (0, ct.k)(bt, tt.count) : new Float32Array(0);
      return (0, ct.v)(dt.length / 3, ((tt, jt) => dt[3 * tt + jt]))
    }

    function ut(tt) {
      const jt = tt.attributes.map((tt => {
          var jt, bt;
          let {
            kind: dt,
            accessor: qt
          } = tt;
          const {
            bufferView: Kt,
            numComponents: Wt
          } = qt;
          if (!Kt) {
            return {
              kind: dt,
              data: ht(qt, (() => new Float32Array(Wt * qt.count))),
              offset: 0,
              stride: 4 * Wt,
              components: Wt,
              glType: 5126,
              isNormalized: !1
            }
          }
          const Dt = null !== (jt = Kt.byteStride) && void 0 !== jt ? jt : Wt * st.c[qt.componentType];
          return {
            kind: dt,
            data: Kt.bytes,
            offset: null !== (bt = qt.byteOffset) && void 0 !== bt ? bt : 0,
            stride: Dt,
            components: Wt,
            glType: qt.componentType,
            isNormalized: qt.normalized
          }
        })),
        bt = tt.indices,
        dt = bt && ht(bt, Zt),
        qt = tt.position;
      return new ct.g(jt, dt, qt.count, ...Pt(qt, jt))
    }
    const gt = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function Xt(tt, jt) {
      const bt = jt.attributes.map((tt => {
        let {
          kind: jt,
          data: bt,
          size: dt,
          byteOffset: qt,
          byteStride: Kt,
          normalized: Wt
        } = tt;
        return {
          kind: jt,
          data: bt,
          offset: qt,
          stride: Kt,
          components: dt,
          glType: 5120 + gt.indexOf(bt.constructor),
          isNormalized: Wt
        }
      }));
      return new ct.g(bt, jt.indices, jt.totalVertices, ...Pt(tt.position, bt))
    }

    function Et(tt) {
      const jt = tt.lastIndexOf("/");
      return jt < 0 ? tt : tt.substring(jt + 1)
    }

    function Ft(tt) {
      const jt = tt.lastIndexOf("/");
      return jt < 0 ? "" : tt.substring(0, jt + 1)
    }

    function yt(tt) {
      return tt.name || `node${tt.index}`
    }
    const Lt = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      kt = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      ft = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function wt(tt) {
      var jt, bt, dt, qt;
      const Kt = null !== (jt = tt.minFilter) && void 0 !== jt ? jt : 9987;
      return 9729 === (null !== (bt = tt.magFilter) && void 0 !== bt ? bt : 9729) ? null !== (dt = kt[Kt]) && void 0 !== dt ? dt : 3 : null !== (qt = ft[Kt]) && void 0 !== qt ? qt : 4
    }
    const At = {
      33071: 0,
      33648: 2
    };

    function tj(tt) {
      var jt;
      return null !== (jt = At[null !== tt && void 0 !== tt ? tt : 10497]) && void 0 !== jt ? jt : 1
    }

    function jj(tt) {
      return 9728 === tt.minFilter || 9729 === tt.minFilter
    }

    function bj(tt) {
      var jt, bt, dt;
      const qt = Float64Array.from(null !== (jt = tt.scale) && void 0 !== jt ? jt : [1, 1, 1]);
      return tt.hasCamera && (qt[0] = -1), {
        translation: Float64Array.from(null !== (bt = tt.translation) && void 0 !== bt ? bt : [0, 0, 0]),
        rotation: Float64Array.from(null !== (dt = tt.rotation) && void 0 !== dt ? dt : [0, 0, 0, 1]),
        scale: qt
      }
    }

    function dj(tt, jt) {
      let {
        translation: bt,
        rotation: dt,
        scale: qt
      } = tt;
      const Kt = new Float32Array(16);
      return (0, Ht.d)(qt, 0, dt, 0, bt, 0, Kt), jt && (0, Ht.n)(Kt, jt, 0, Kt), Kt
    }
    class qj {
      constructor(tt, jt, bt, dt) {
        this.model = tt, this.decode = jt, this.fileInfo = bt, this.uniqueRootUrl = dt, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const qt = new Set,
          Kt = (jt, bt) => {
            const dt = tt.nodes[jt];
            if (this.parents.has(dt)) throw new st.l(`/nodes/${jt}: Invalid recursive node hierarchy`);
            this.parents.set(dt, bt);
            const Wt = null === dt.mesh ? [] : tt.meshes[dt.mesh].primitives,
              Dt = Wt.map((tt => {
                const jt = Wt.length > 1;
                return {
                  name: jt ? `${yt(dt)}_primitive${tt.index}` : yt(dt),
                  node: dt,
                  primitive: tt,
                  part: jt,
                  geometry: null
                }
              }));
            this.uses.set(dt, Dt);
            const Qt = null !== dt.mesh && qt.has(dt.mesh);
            qt.add(dt.mesh), this.own.set(dt, Qt ? [] : Dt);
            for (const tt of dt.children) Kt(tt, dt)
          };
        for (const Wt of tt.rootNodes) Kt(Wt, null);
        this.primitives = tt.nodes.flatMap((tt => {
          var jt;
          return null !== (jt = this.own.get(tt)) && void 0 !== jt ? jt : []
        }))
      }
      decodeGeometries() {
        const tt = new Map;
        return Promise.all(this.primitives.map((async jt => {
          const {
            primitive: bt
          } = jt, dt = bt.draco;
          let qt = dt ? tt.get(dt.bufferView.index) : Promise.resolve(ut(bt));
          qt || (qt = Gt(bt, this.decode).then((tt => Xt(bt, tt))), tt.set(dt.bufferView.index, qt)), jt.geometry = await qt
        })))
      }
      parentOf(tt) {
        var jt;
        return null !== (jt = this.parents.get(tt)) && void 0 !== jt ? jt : null
      }
      meshesUnder(tt) {
        const jt = this.model.nodes.filter((tt => this.uses.has(tt)));
        for (const dt of jt) {
          const jt = this.uses.get(dt),
            bt = jt.find((jt => jt.name === tt));
          if (bt) return 1 === jt.length ? this.subtree(dt) : this.own.get(dt).includes(bt) ? [bt] : []
        }
        const bt = jt.find((jt => 1 !== this.uses.get(jt).length && yt(jt) === tt));
        return bt ? this.subtree(bt) : null
      }
      subtree(tt) {
        return [...this.own.get(tt), ...tt.children.flatMap((tt => this.subtree(this.model.nodes[tt])))]
      }
      worldMatrix(tt, jt, bt) {
        let dt = dj(bj(jt ? Lt : {}), null);
        const qt = [];
        for (let Wt = tt.part ? tt.node : this.parentOf(tt.node); Wt; Wt = this.parentOf(Wt)) qt.unshift(Wt);
        for (const Wt of qt) dt = dj(bj(Wt), dt);
        const Kt = bj(tt.part ? {} : tt.node);
        return void 0 !== bt && Kt.scale.fill(bt), dj(Kt, dt)
      }
      floats(tt) {
        const {
          vertexAttributes: jt,
          vertexCount: bt
        } = tt.geometry;
        return new Map(jt.map((tt => [tt.kind, (0, ct.k)(tt, bt)])))
      }
      imageUrl(tt) {
        return function(tt, jt, bt) {
          let {
            name: dt
          } = jt;
          return `data:${tt}${dt}#image${bt}`
        }(this.uniqueRootUrl, this.fileInfo, tt)
      }
      textureDesc(tt, jt) {
        var bt;
        let {
          texture: dt,
          transform: qt
        } = tt;
        const {
          sampler: Kt,
          image: Wt
        } = this.model.textures[dt], {
          bufferView: Dt,
          mimeType: Qt,
          name: Ct
        } = this.model.images[Wt], Jt = qt && {
          ...qt.offset ? {
            uOffset: qt.offset[0],
            vOffset: qt.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...qt.rotation ? {
            wAng: -qt.rotation
          } : {},
          ...qt.scale ? {
            uScale: qt.scale[0],
            vScale: qt.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Wt),
          noMipmap: jj(Kt),
          invertY: !1,
          samplingMode: wt(Kt),
          data: {
            bytes: Dt.bytes,
            mimeType: Qt,
            label: Ct,
            context: `/textures/${dt}`
          },
          sets: {
            wrapU: tj(Kt.wrapS),
            wrapV: tj(Kt.wrapT),
            ...Jt,
            coordinatesIndex: null !== (bt = null === qt || void 0 === qt ? void 0 : qt.texCoord) && void 0 !== bt ? bt : 0,
            hasAlpha: jt
          }
        }
      }
    }
    async function Kj(tt, jt, bt, dt, qt, Kt) {
      let Wt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const Dt = function(tt, jt, bt) {
          return "string" !== typeof jt ? {
            url: "",
            rootUrl: tt,
            name: bt()
          } : jt ? jt.startsWith("data:") ? {
            url: jt,
            rootUrl: tt,
            name: ""
          } : tt ? {
            url: tt + jt,
            rootUrl: tt,
            name: jt
          } : {
            url: jt,
            rootUrl: Ft(jt),
            name: Et(jt)
          } : {
            url: tt,
            rootUrl: Ft(tt),
            name: Et(tt)
          }
        }(bt, tt, qt),
        Qt = {};
      jt.addPendingData(Qt);
      try {
        const bt = Ut(await async function(tt, jt) {
            return "string" !== typeof jt ? jt : tt.url.startsWith("data:") ? (0, st.t)(tt.url) : await (0, st.w)(tt.url)
          }(Dt, tt)),
          Qt = new qj(bt, dt, Dt, function(tt, jt) {
            let {
              rootUrl: bt,
              name: dt
            } = tt;
            return !bt.startsWith("file:") && dt ? bt : `${bt}${jt()}/`
          }(Dt, qt));
        return await Kt(Qt), jt.importedMeshesFiles && (jt.loadingPluginName = "iG", Wt && jt.importedMeshesFiles.push(Dt.url)), Qt
      } finally {
        jt.removePendingData(Qt)
      }
    }
    var Wj = bt(38965),
      Dj = bt(38822),
      aj = bt(39396);

    function Qj(tt) {
      if (null === tt || void 0 === tt || !tt.min || !tt.max) return null;
      const [jt, bt, dt] = tt.min, [qt, Kt, Wt] = tt.max, {
        BoundingInfo: Dt,
        sI: Qt
      } = (0, Wj.e)();
      return new Dt(new Qt(jt, bt, dt), new Qt(qt, Kt, Wt))
    }

    function Cj(tt) {
      (0, Dj.g)(tt) || (tt.geometry && tt.geometry.useBoundingInfoFromGeometry ? tt._updateBoundingInfo() : tt.refreshBoundingInfo(!0, !0))
    }
    class Jj {
      constructor(tt, jt) {
        this.xT = tt, this.decode = jt, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(tt) {
        let jt = this.viewData.get(tt.index);
        return jt || (jt = this.bufferData.then((() => tt.bytes)), this.viewData.set(tt.index, jt)), jt
      }
      viewBuffer(tt) {
        let jt = this.viewBuffers.get(tt.index);
        return jt || (jt = this.viewBytes(tt).then((tt => new((0, Wj.e)().fC)(this.xT.HI(), tt, !1))), this.viewBuffers.set(tt.index, jt)), jt
      }
      vertexBuffer(tt, jt) {
        const {
          kind: bt,
          data: dt
        } = jt, qt = `${tt.index}:${bt}`;
        let Kt = this.vertexBuffers.get(qt);
        if (!Kt) {
          const Wt = tt.bufferView;
          Kt = Wt ? this.viewBuffer(Wt).then((tt => this.layoutVertexBuffer(tt, jt))) : Promise.resolve(dt).then((tt => new((0, Wj.e)().VertexBuffer)(this.xT.HI(), tt, bt, !1))), this.vertexBuffers.set(qt, Kt)
        }
        return Kt
      }
      layoutVertexBuffer(tt, jt) {
        let {
          kind: bt,
          offset: dt,
          stride: qt,
          components: Kt,
          glType: Wt,
          isNormalized: Dt
        } = jt;
        const Qt = this.xT.HI();
        return new((0, Wj.e)().VertexBuffer)(Qt, tt, bt, !1, void 0, qt, void 0, dt, Kt, Wt, Dt, !0, void 0, !0)
      }
      load(tt, jt, bt) {
        const dt = (0, Dj.g)(bt),
          qt = tt => {
            dt || (bt._delayInfo = bt._delayInfo || [], -1 === bt._delayInfo.indexOf(tt) && bt._delayInfo.push(tt))
          },
          Kt = jt.draco;
        if (Kt) {
          for (const tt in Kt.attributeIds) qt(tt);
          let Wt = this.dracoGeometry.get(Kt.bufferView.index);
          return Wt || (Wt = this.viewBytes(Kt.bufferView).then((async () => {
            let qt;
            try {
              qt = await Gt(jt, this.decode)
            } catch (Qt) {
              throw new st.l(`${tt}: ${Qt instanceof Error?Qt.message:String(Qt)}`)
            }
            const Kt = Xt(jt, qt);
            if (dt) return Kt;
            const Wt = Qj(jt.position),
              Dt = new((0, Wj.e)().MirroredGeometry)(bt.name, this.xT);
            Wt && (Dt._boundingInfo = Wt, Dt.useBoundingInfoFromGeometry = !0), Kt.indexData && Dt.setIndices(Kt.indexData);
            for (const tt of Kt.vertexAttributes) Dt.setVerticesBuffer(this.layoutVertexBuffer(tt.data, tt), Kt.vertexCount);
            return Dt.link(Kt), Dt
          })), this.dracoGeometry.set(Kt.bufferView.index, Wt)), Wt
        }
        const Wt = [],
          Dt = ut(jt);
        if (dt) return bt.isUnIndexed = !Dt.indexData, bt.hasVertexAlpha = (0, aj.e)(jt), Promise.resolve(Dt);
        const Qt = new((0, Wj.e)().MirroredGeometry)(bt.name, this.xT),
          {
            indexData: Ct
          } = Dt;
        Ct ? Wt.push(this.viewBytes(jt.indices.bufferView).then((() => {
          Qt.setIndices(Ct)
        }))) : bt.isUnIndexed = !0;
        for (const [Jt, {
            kind: Vt,
            accessor: pt
          }] of jt.attributes.entries()) qt(Vt), Wt.push(this.vertexBuffer(pt, Dt.vertexAttributes[Jt]).then((tt => {
          if ("position" === tt.getKind()) {
            const tt = Qj(pt);
            tt && (Qt._boundingInfo = tt, Qt.useBoundingInfoFromGeometry = !0)
          }
          Qt.setVerticesBuffer(tt, Dt.vertexCount)
        })));
        return (0, aj.e)(jt) && (bt.hasVertexAlpha = !0), Promise.all(Wt).then((() => (Qt.link(Dt), Qt)))
      }
    }
    var Vj, pj = bt(38760),
      Ij = bt(38543),
      Tj = bt(39401),
      nj = bt(38654),
      oj = bt(38739),
      rj = bt(2381),
      ij = bt(38703);

    function Rj(tt, jt) {
      tt.metadata = tt.metadata || {};
      const bt = tt._internalMetadata = tt._internalMetadata || {},
        dt = bt.iG = bt.iG || {};
      (dt.pointers = dt.pointers || []).push(jt)
    }

    function zj(tt, jt) {
      if (jt && Object.keys(jt).length > 0) {
        const bt = tt.metadata = tt.metadata || {};
        (bt.iG = bt.iG || {}).extras = jt
      }
    }

    function lj(tt, jt) {
      jt.position = tt.translation ? Ij.sI.FromArray(tt.translation) : Ij.sI.Zero(), jt.rotationQuaternion = tt.rotation ? Ij.Quaternion.FromArray(tt.rotation) : Ij.Quaternion.Identity(), jt.iJ = tt.scale ? Ij.sI.FromArray(tt.scale) : Ij.sI.One()
    }
    class Bj {
      constructor(tt, jt) {
        if (this.xT = tt, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, jt) {
          const jt = tt.HI(),
            bt = tt.Zx.add((() => {
              this.dispose()
            })),
            dt = jt.MI.add((() => {
              for (const tt of [...this.geometries, ...this.meshes, ...this.textures]) tt._rebuild()
            }));
          this.release = () => {
            tt.Zx.remove(bt), jt.MI.remove(dt)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const tt of this.meshes) this.xT.YKt(tt);
          for (const tt of this.materials) this.xT.addMaterial(tt);
          for (const tt of this.geometries) this.xT.addGeometry(tt);
          for (const tt of this.transformNodes) this.xT.addTransformNode(tt);
          for (const tt of this.textures) this.xT.addTexture(tt)
        }
      }
      dispose() {
        var tt;
        for (const jt of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const tt of jt.slice()) tt.dispose();
          jt.length = 0
        }
        null === (tt = this.release) || void 0 === tt || tt.call(this), this.release = null
      }
    }
    class Yj {
      constructor(tt, jt, bt, dt, qt, Kt, Wt) {
        this.asset = tt, this.xT = jt, this.tree = bt, this.geometryData = qt, this.materials = Kt, this.lite = Wt, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = dt ? bt : null
      }
      create(tt) {
        if (this.lite) return tt();
        const jt = this.xT;
        jt._blockEntityCollection = !!this.container;
        try {
          const jt = tt();
          return this.container && (jt._parentContainer = this.container), jt
        } finally {
          jt._blockEntityCollection = !1
        }
      }
      node(tt, jt) {
        return this.create((() => this.lite ? jt ? (0, Tj.d)(this.lite, tt) : (0, Tj.m)(this.lite, tt) : jt ? new((0, Wj.e)().Mesh)(tt, this.xT) : new((0, Wj.e)().TransformNode)(tt, this.xT)))
      }
      async load() {
        var tt;
        this.asset.model.json.nodes && this.createRoot();
        const jt = this.lite ? null : this.xT,
          bt = null !== (tt = null === jt || void 0 === jt ? void 0 : jt.blockMaterialDirtyMechanism) && void 0 !== tt && tt;
        let dt;
        jt && (jt.blockMaterialDirtyMechanism = !0);
        try {
          dt = this.loadScene()
        } finally {
          null === jt || void 0 === jt || jt._forceBlockMaterialDirtyMechanism(bt)
        }
        await dt;
        const {
          root: qt,
          tree: Kt
        } = this;
        qt && (qt.TY(!0), Kt.meshes.push(qt), Kt.rootNodes.push(qt));
        for (const Dt of this.asset.model.nodes) {
          const tt = this.nodeObjects.get(Dt.index);
          tt && ["TransformNode", "LiteNode"].includes(tt.getClassName()) && Kt.transformNodes.push(tt);
          for (const jt of null !== (Wt = this.nodePrimitives.get(Dt.index)) && void 0 !== Wt ? Wt : []) {
            var Wt;
            Kt.meshes.push(jt);
            const tt = jt.geometry;
            tt && !Kt.geometries.includes(tt) && Kt.geometries.push(tt)
          }
        }
      }
      createRoot() {
        const tt = this.node("__root__", !0);
        this.root = tt, tt.TY(!1), this.xT.useRightHandedSystem || lj(Lt, tt)
      }
      loadScene() {
        const tt = [];
        for (const jt of this.asset.model.rootNodes) tt.push(this.loadNode(this.asset.model.nodes[jt], (tt => {
          tt.parent = this.root
        })));
        return tt.push(Promise.resolve()), Promise.all(tt).then((() => {}))
      }
      loadNode(tt, jt) {
        const bt = `/nodes/${tt.index}`,
          dt = [],
          qt = qt => {
            if (Rj(qt, bt), lj(tt, qt), tt.hasCamera && !this.xT.useRightHandedSystem) {
              const {
                iJ: tt
              } = qt;
              tt.set(-1, tt.y, tt.z)
            }
            for (const jt of tt.children) dt.push(this.loadNode(this.asset.model.nodes[jt], (tt => {
              tt.parent = qt
            })));
            (bt => {
              zj(bt, tt.extras), jt(bt)
            })(qt)
          };
        if (null === tt.mesh) {
          const jt = this.node(yt(tt), !1);
          this.nodeObjects.set(tt.index, jt), qt(jt)
        } else {
          const jt = this.asset.model.meshes[tt.mesh];
          dt.push(this.loadMesh(`/meshes/${jt.index}`, tt, jt, qt))
        }
        return Promise.all(dt).then((() => {
          for (const bt of null !== (jt = this.nodePrimitives.get(tt.index)) && void 0 !== jt ? jt : []) {
            var jt;
            Cj(bt)
          }
          return this.nodeObjects.get(tt.index)
        }))
      }
      loadMesh(tt, jt, bt, dt) {
        const qt = [],
          Kt = yt(jt);
        if (1 === bt.primitives.length) {
          const dt = bt.primitives[0];
          qt.push(this.loadPrimitive(`${tt}/primitives/${dt.index}`, Kt, dt, (tt => {
            this.nodeObjects.set(jt.index, tt), this.nodePrimitives.set(jt.index, [tt])
          })))
        } else {
          const dt = this.node(Kt, !1);
          this.nodeObjects.set(jt.index, dt);
          const Wt = [];
          this.nodePrimitives.set(jt.index, Wt);
          for (const jt of bt.primitives) qt.push(this.loadPrimitive(`${tt}/primitives/${jt.index}`, `${Kt}_primitive${jt.index}`, jt, (tt => {
            tt.parent = dt, Wt.push(tt)
          })))
        }
        const Wt = this.nodeObjects.get(jt.index);
        return dt(Wt), Promise.all(qt).then((() => Wt))
      }
      loadPrimitive(tt, jt, bt, dt) {
        const qt = [],
          Kt = this.node(jt, !0);
        if (Kt.sideOrientation = this.xT.useRightHandedSystem ? nj.b.CounterClockWiseSideOrientation : nj.b.ClockWiseSideOrientation, qt.push(this.geometryData.load(tt, bt, Kt).then((tt => {
            if ((0, Dj.g)(Kt)) {
              var jt, bt;
              const dt = tt;
              Kt.replaceModel(dt, Int32Array.of(0, null !== (jt = null === (bt = dt.indexData) || void 0 === bt ? void 0 : bt.length) && void 0 !== jt ? jt : dt.vertexCount, 0, dt.vertexCount))
            } else this.create((() => (tt.applyToMesh(Kt), tt)))
          }))), this.materials) {
          const tt = 0 === bt.mode ? nj.b.PointListDrawMode : nj.b.TriangleFillMode,
            jt = null === bt.material ? null : this.asset.model.materials[bt.material];
          qt.push(this.loadMaterial(jt, tt, (tt => {
            Kt.material = tt
          })))
        }
        return Rj(Kt, tt), dt(Kt), Promise.all(qt).then((() => Kt))
      }
      loadMaterial(tt, jt, bt) {
        var dt;
        const qt = `${null!==(dt=null===tt||void 0===tt?void 0:tt.index)&&void 0!==dt?dt:"default"}:${jt}`;
        let Kt = this.materialData.get(qt);
        return Kt || (Kt = this.createMaterial(tt, jt), this.materialData.set(qt, Kt)), bt(Kt.material), Kt.promise
      }
      createMaterial(tt, jt) {
        const bt = tt ? tt.name || `material${tt.index}` : "__GLTFLoader._default",
          {
            style: dt,
            unlit: qt
          } = this.materials;
        let Kt;
        const Wt = this.create((() => {
          const Wt = (0, ij.d)({
            name: bt,
            xT: this.xT,
            sets: {
              ...(0, aj.c)(this.asset, tt, dt, qt),
              fillMode: jt
            },
            unrendered: !0
          });
          return Kt = Wt.model, Wt.mirror
        }));
        let Dt = Promise.resolve();
        if (tt) {
          const jt = `/materials/${tt.index}`,
            dt = Kt.diffuseTexture;
          if (dt && !dt.mirror) Dt = new Promise((tt => setTimeout(tt)));
          else if (dt) {
            const qt = dt.mirror;
            qt._parentContainer = this.container, qt.name = `${bt} (Base Color)`, Rj(qt, `${jt}${tt.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(qt), Dt = (0, oj.s)(dt)
          }
          zj(Wt, tt.extras), Rj(Wt, jt)
        }
        return this.tree.materials.push(Wt), {
          material: Wt,
          promise: Dt
        }
      }
    }

    function Nj() {
      pj.f.dracoDecodes = Bt.decodes, pj.f.dracoWorkersStarted = Bt.workersStarted, pj.f.dracoMostWorkers = Bt.mostWorkers
    }
    async function vj(tt, jt, bt, qt, Kt) {
      try {
        return await async function(tt, jt, bt, qt, Kt, Wt) {
          var Dt;
          let Qt;
          const Ct = null === (Dt = (0, rj.g)()) || void 0 === Dt ? void 0 : Dt.zJ,
            Jt = null !== Ct && void 0 !== Ct && Ct.AI && jt === Ct.Hx() ? Ct : null,
            Vt = Kt && !Jt;
          return await Kj(tt, jt, bt, qt, dt.d, (tt => (Qt = new Bj(jt, Vt), new Yj(tt, jt, Qt, Vt, new Jj(jt, qt), Wt, Jt).load())), !Kt), Qt
        }(tt, jt, bt, Mt, qt, Kt)
      } finally {
        Nj()
      }
    }
    async function Oj(tt, jt, bt, qt) {
      try {
        return await Kj(tt, jt, bt, Mt, dt.d, (tt => qt(tt, new Jj(jt, Mt))))
      } finally {
        Nj()
      }
    }
    Vj = Dt, rt || (rt = {
      scriptUrl: new URL(Vj.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(Vj.wasmBinaryUrl, location.href).href
    })
  },
  37523: tt => {
    tt.exports = function(tt, jt, bt, dt) {
      var qt = self || window;
      try {
        try {
          var Kt;
          try {
            Kt = new qt.Blob([tt])
          } catch (Ct) {
            (Kt = new(qt.BlobBuilder || qt.WebKitBlobBuilder || qt.MozBlobBuilder || qt.MSBlobBuilder)).append(tt), Kt = Kt.getBlob()
          }
          var Wt = qt.URL || qt.webkitURL,
            Dt = Wt.createObjectURL(Kt),
            Qt = new qt[jt](Dt, bt);
          return Wt.revokeObjectURL(Dt), Qt
        } catch (Ct) {
          return new qt[jt]("data:application/javascript,".concat(encodeURIComponent(tt)), bt)
        }
      } catch (Ct) {
        if (!dt) throw Error("Inline worker is not supported");
        return new qt[jt](dt, bt)
      }
    }
  },
  53878: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  53880: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);