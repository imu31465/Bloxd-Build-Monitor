export const id = 272;
export const ids = [272];
export const modules = {
  57686: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      loadGlbAsset: () => jp,
      loadGlbTree: () => Cp
    });
    var Lt = ht(42119),
      Rt = ht(781),
      At = ht(1432);

    function bt(tt) {
      return (0, Rt.isThroughDiscordProxy)() ? `https://${At.d.discordDomain}/${tt.href}` : tt.href
    }
    const Ut = {
      scriptUrl: bt(new ht.U(ht(57688))),
      wasmBinaryUrl: bt(new ht.U(ht(57694)))
    };
    var Gt = ht(3050),
      et = ht(39649),
      kt = ht.n(et);

    function mt() {
      return kt()('(()=>{class tt extends Error{}function pt(pt,ht){const Lt=pt._malloc(ht);if(0===Lt)throw new tt(`Draco: the decoder\'s heap refused ${ht} bytes`);return Lt}function ht(ht,Lt,Rt,At){let bt=null,Ut=null,Gt=null;try{bt=new ht.Decoder,Ut=new ht.DecoderBuffer,Ut.Init(Lt,Lt.byteLength);let et=0;const kt=bt.GetEncodedGeometryType(Ut);if(kt===ht.TRIANGULAR_MESH){const pt=new ht.Mesh;Gt=pt;const Lt=bt.DecodeBufferToMesh(Ut,pt);if(!Lt.ok()||0===pt.ptr)throw new tt(Lt.error_msg());et=3*pt.num_faces()}else{if(kt!==ht.POINT_CLOUD)throw new tt(`Draco: Cannot decode invalid geometry type ${kt}`);{const pt=new ht.PointCloud;Gt=pt;const Lt=bt.DecodeBufferToPointCloud(Ut,pt);if(!Lt.ok()||!pt.ptr)throw new tt(Lt.error_msg())}}const mt=Gt.num_points();if(mt!==At.vertices||et!==At.indices)throw new tt(`Draco: decoded ${mt} vertices and ${et} indices, the accessors declare ${At.vertices} and ${At.indices}`);const Tt=function(tt){return{[tt.DT_FLOAT32]:Float32Array,[tt.DT_INT8]:Int8Array,[tt.DT_INT16]:Int16Array,[tt.DT_INT32]:Int32Array,[tt.DT_UINT8]:Uint8Array,[tt.DT_UINT16]:Uint16Array,[tt.DT_UINT32]:Uint32Array}}(ht),Ot=[];for(const pt of Object.keys(Rt)){const ht=Rt[pt],Lt=At.components[pt],Ut=bt.GetAttributeByUniqueId(Gt,ht);if(!Ut||0===Ut.ptr)throw new tt(`Draco: no attribute with id ${ht} (${pt})`);const et=Ut.data_type();if(!Tt[et])throw new tt(`Draco: Cannot decode invalid data type ${et}`);if(Ut.num_components()!==Lt)throw new tt(`Draco: ${pt} decodes to ${Ut.num_components()} components, its accessor declares ${Lt}`);Ot.push([pt,Ut,Tt[et]])}let rt=null;if(kt===ht.TRIANGULAR_MESH){const tt=4*et,Lt=pt(ht,tt);try{bt.GetTrianglesUInt32Array(Gt,tt,Lt),rt=new Uint32Array(et),rt.set(new Uint32Array(ht.HEAPF32.buffer,Lt,et))}finally{ht._free(Lt)}}const ft=[];for(const[tt,Lt,Rt]of Ot){const At=Lt.num_components(),Ut=mt*At,et=Ut*Rt.BYTES_PER_ELEMENT,kt=pt(ht,et);try{bt.GetAttributeDataArrayForAllPoints(Gt,Lt,Lt.data_type(),et,kt),ft.push({kind:tt,data:new Rt(ht.HEAPF32.buffer,kt,Ut).slice(),size:At,byteOffset:Lt.byte_offset(),byteStride:Lt.byte_stride(),normalized:Lt.normalized()})}finally{ht._free(kt)}}return{indices:rt,attributes:ft,totalVertices:mt}}finally{Gt&&ht.destroy(Gt),Ut&&ht.destroy(Ut),bt&&ht.destroy(bt)}}const Lt=self;let Rt=null;self.onmessage=tt=>{let{data:pt}=tt;if("init"===pt.id){try{importScripts(pt.url),Rt=DracoDecoderModule({wasmBinary:pt.wasmBinary}),Lt.postMessage({id:"initDone"})}catch(et){Lt.postMessage({id:"initError",message:et instanceof Error?et.message:String(et)})}return}const{seq:At,data:bt,attributeIds:Ut,expected:Gt}=pt;Rt?Rt.then((tt=>{try{const pt=ht(tt,bt,Ut,Gt),Rt=pt.attributes.map((tt=>tt.data.buffer));pt.indices&&Rt.push(pt.indices.buffer),Lt.postMessage({id:"decoded",seq:At,...pt},Rt)}catch(et){Lt.postMessage({id:"decodeError",seq:At,message:et instanceof Error?et.message:String(et)})}}),(tt=>{Lt.postMessage({id:"decodeError",seq:At,message:tt instanceof Error?tt.message:String(tt)})})):Lt.postMessage({id:"decodeError",seq:At,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, ht.p + "dracoDecode.worker.3342f0b6.worker.js")
    }
    var Tt = ht(97),
      Ot = ht(6240),
      rt = ht(969);
    const ft = 2;
    const Kt = 1e3;
    let it = null,
      qt = null;
    const ot = [],
      It = [];
    let Qt = 0;
    const Yt = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let Bt = null;

    function Dt() {
      if (!it) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: tt,
        wasmBinaryUrl: pt
      } = it;
      return qt ??= (0, Gt.J)(pt), qt.catch((() => {
        qt = null
      })), Yt.workersStarted++, Promise.all([qt, (0, rt.j)()]).then((pt => {
        let [ht] = pt;
        return new Promise(((pt, Lt) => {
          const Rt = new mt;
          Rt.onerror = tt => {
            Rt.onmessage = null, Rt.onerror = null, Rt.terminate(), Lt(new Error("Draco: the decode worker failed to start" + (tt.message ? `: ${tt.message}` : " (its script did not load)")))
          }, Rt.onmessage = tt => {
            let {
              data: ht
            } = tt;
            Rt.onmessage = null, Rt.onerror = null, "initDone" === ht.id ? pt(Rt) : (Rt.terminate(), Lt(new Error(`Draco: ${"initError"===ht.id?ht.message:"the worker did not start"}`)))
          };
          const At = ht.slice().buffer,
            bt = {
              id: "init",
              url: tt,
              wasmBinary: At
            };
          Rt.postMessage(bt, [At])
        }))
      }))
    }

    function Mt(tt) {
      const pt = ot.indexOf(tt); - 1 !== pt && ot.splice(pt, 1);
      const ht = It.shift();
      ht && jt(ht)
    }

    function Ct(tt, pt) {
      tt.busy = !0, tt.releaseTimer && (clearTimeout(tt.releaseTimer), tt.releaseTimer = null);
      tt.worker.then((ht => {
        const Lt = Qt++;
        ht.onmessage = Rt => {
          let {
            data: At
          } = Rt;
          if (("decoded" === At.id || "decodeError" === At.id) && At.seq === Lt) {
            if (ht.onmessage = null, ht.onerror = null, "decoded" === At.id) return Yt.decodes++, pt.resolve({
              indices: At.indices,
              attributes: At.attributes,
              totalVertices: At.totalVertices
            }), void(() => {
              const pt = It.shift();
              pt ? Ct(tt, pt) : (tt.busy = !1, tt.releaseTimer = setTimeout((() => {
                const pt = ot.indexOf(tt); - 1 !== pt && ot.splice(pt, 1), tt.worker.then((tt => {
                  tt.terminate()
                }))
              }), Kt))
            })();
            ht.terminate(), pt.reject(new Error(At.message)), Mt(tt)
          }
        }, ht.onerror = Lt => {
          ht.onmessage = null, ht.onerror = null, ht.terminate(), pt.reject(new Error(`Draco: the decode worker failed: ${Lt.message}`)), Mt(tt)
        };
        const Rt = {
          id: "decode",
          seq: Lt,
          data: pt.data,
          attributeIds: pt.attributeIds,
          expected: pt.expected
        };
        ht.postMessage(Rt, [pt.data.buffer])
      }), (ht => {
        pt.reject(ht instanceof Error ? ht : new Error(String(ht))), Mt(tt)
      }))
    }

    function jt(tt) {
      const pt = ot.find((tt => !tt.busy));
      if (pt) Ct(pt, tt);
      else {
        if (Bt ??= (0, Ot.f)() ? 1 : function(tt, pt) {
            const ht = tt ? Math.max(1, Math.min(Math.floor(.5 * tt), 4)) : 1;
            return pt ? Math.min(ht, ft) : ht
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, Tt.isMobile)()), ot.length < Bt) {
          const pt = {
            worker: Dt(),
            busy: !0,
            releaseTimer: null
          };
          return ot.push(pt), Yt.mostWorkers = Math.max(Yt.mostWorkers, ot.length), void Ct(pt, tt)
        }
        It.push(tt)
      }
    }

    function lt(tt, pt, ht) {
      return new Promise(((Lt, Rt) => {
        jt({
          data: new Int8Array(tt.buffer, tt.byteOffset, tt.byteLength).slice(),
          attributeIds: pt,
          expected: ht,
          resolve: Lt,
          reject: Rt
        })
      }))
    }
    var Xt = ht(41523),
      st = ht(41533),
      dt = ht(37652),
      Wt = ht(37643);
    const ut = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Pt(tt) {
      const pt = (0, Wt.h)(tt.byteLength);
      if (pt) throw new dt.s(pt);
      const {
        json: ht,
        bin: Lt
      } = (0, dt.I)(tt), Rt = (0, Wt.f)(ht, Lt);
      if (Rt) throw new dt.s(Rt);
      try {
        return function(tt, pt) {
          var ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt;
          const it = new Map,
            qt = ht => {
              let Lt = it.get(ht);
              if (!Lt) {
                var Rt;
                const At = tt.bufferViews[ht],
                  bt = null !== (Rt = At.byteOffset) && void 0 !== Rt ? Rt : 0;
                Lt = {
                  index: ht,
                  bytes: pt.subarray(bt, bt + At.byteLength),
                  byteStride: At.byteStride
                }, it.set(ht, Lt)
              }
              return Lt
            },
            ot = new Map,
            It = pt => {
              let ht = ot.get(pt);
              if (!ht) {
                var Lt;
                const Rt = tt.accessors[pt];
                ht = {
                  index: pt,
                  count: Rt.count,
                  type: Rt.type,
                  numComponents: dt.w[Rt.type],
                  componentType: Rt.componentType,
                  normalized: null !== (Lt = Rt.normalized) && void 0 !== Lt && Lt,
                  byteOffset: Rt.byteOffset,
                  bufferView: void 0 === Rt.bufferView ? null : qt(Rt.bufferView),
                  min: Rt.min,
                  max: Rt.max
                }, ot.set(pt, ht)
              }
              return ht
            },
            Qt = null !== (ht = null === (Lt = tt.extensionsUsed) || void 0 === Lt ? void 0 : Lt.includes("KHR_draco_mesh_compression")) && void 0 !== ht && ht,
            Yt = (null !== (Rt = tt.meshes) && void 0 !== Rt ? Rt : []).map(((pt, ht) => {
              const Lt = pt.primitives.map(((pt, ht) => {
                var Lt, Rt, At;
                const bt = Qt ? null === (Lt = pt.extensions) || void 0 === Lt ? void 0 : Lt.KHR_draco_mesh_compression : void 0;
                let Ut = null;
                const Gt = [];
                if (bt) {
                  const ht = {
                    vertices: tt.accessors[pt.attributes.POSITION].count,
                    indices: void 0 === pt.indices ? 0 : tt.accessors[pt.indices].count,
                    components: {}
                  };
                  Ut = {
                    bufferView: qt(bt.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: ht
                  };
                  for (const [Lt, Rt] of dt.k) {
                    const At = bt.attributes[Lt];
                    if (void 0 === At) continue;
                    Ut.attributeIds[Rt] = At;
                    const Gt = pt.attributes[Lt];
                    var et;
                    if (void 0 !== Gt) Ut.normalized[Rt] = null !== (et = tt.accessors[Gt].normalized) && void 0 !== et && et, ht.components[Rt] = dt.w[tt.accessors[Gt].type]
                  }
                } else
                  for (const [tt, kt] of dt.k) {
                    const ht = pt.attributes[tt];
                    void 0 !== ht && Gt.push({
                      semantic: tt,
                      kind: kt,
                      accessor: It(ht)
                    })
                  }
                return {
                  index: ht,
                  mode: null !== (Rt = pt.mode) && void 0 !== Rt ? Rt : 4,
                  attributes: Gt,
                  indices: bt || void 0 === pt.indices ? null : It(pt.indices),
                  position: void 0 === pt.attributes.POSITION ? null : It(pt.attributes.POSITION),
                  material: null !== (At = pt.material) && void 0 !== At ? At : null,
                  draco: Ut
                }
              }));
              return {
                index: ht,
                name: pt.name,
                primitives: Lt,
                extras: pt.extras
              }
            })),
            Bt = (null !== (At = tt.nodes) && void 0 !== At ? At : []).map(((tt, pt) => {
              var ht, Lt;
              return {
                index: pt,
                name: tt.name,
                children: null !== (ht = tt.children) && void 0 !== ht ? ht : [],
                mesh: null !== (Lt = tt.mesh) && void 0 !== Lt ? Lt : null,
                translation: tt.translation,
                rotation: tt.rotation,
                scale: tt.scale,
                hasCamera: void 0 !== tt.camera,
                extras: tt.extras
              }
            })),
            Dt = null !== (bt = null === (Ut = tt.extensionsUsed) || void 0 === Ut ? void 0 : Ut.includes("KHR_materials_unlit")) && void 0 !== bt && bt,
            Mt = null !== (Gt = null === (et = tt.extensionsUsed) || void 0 === et ? void 0 : et.includes("KHR_texture_transform")) && void 0 !== Gt && Gt,
            Ct = (null !== (kt = tt.materials) && void 0 !== kt ? kt : []).map(((tt, pt) => {
              var ht, Lt, Rt, At;
              const bt = tt.pbrMetallicRoughness,
                Ut = null === bt || void 0 === bt ? void 0 : bt.baseColorTexture;
              return {
                index: pt,
                name: tt.name,
                extras: tt.extras,
                unlit: Dt && void 0 !== (null === (ht = tt.extensions) || void 0 === ht ? void 0 : ht.KHR_materials_unlit),
                pbr: bt ? {
                  baseColorFactor: bt.baseColorFactor,
                  metallicFactor: bt.metallicFactor,
                  roughnessFactor: bt.roughnessFactor
                } : null,
                baseColorTexture: Ut ? {
                  texture: Ut.index,
                  transform: Mt && (null === (Lt = Ut.extensions) || void 0 === Lt ? void 0 : Lt.KHR_texture_transform) || null
                } : null,
                emissiveFactor: tt.emissiveFactor,
                alphaMode: null !== (Rt = tt.alphaMode) && void 0 !== Rt ? Rt : "OPAQUE",
                alphaCutoff: tt.alphaCutoff,
                doubleSided: null !== (At = tt.doubleSided) && void 0 !== At && At
              }
            })),
            jt = (null !== (mt = tt.textures) && void 0 !== mt ? mt : []).map(((pt, ht) => {
              var Lt, Rt;
              const At = void 0 === pt.sampler ? ut : {
                index: pt.sampler,
                ...null === (Lt = tt.samplers) || void 0 === Lt ? void 0 : Lt[pt.sampler]
              };
              return {
                index: ht,
                sampler: {
                  index: At.index,
                  magFilter: At.magFilter,
                  minFilter: At.minFilter,
                  wrapS: At.wrapS,
                  wrapT: At.wrapT
                },
                image: null !== (Rt = pt.source) && void 0 !== Rt ? Rt : -1
              }
            })),
            lt = (null !== (Tt = tt.images) && void 0 !== Tt ? Tt : []).map(((tt, pt) => ({
              index: pt,
              name: tt.name,
              mimeType: tt.mimeType,
              bufferView: qt(tt.bufferView)
            }))),
            Xt = null !== (Ot = (0, dt.F)(tt)) && void 0 !== Ot ? Ot : 0;
          return {
            json: tt,
            rootNodes: null !== (rt = null === (ft = tt.scenes) || void 0 === ft || null === (Kt = ft[Xt]) || void 0 === Kt ? void 0 : Kt.nodes) && void 0 !== rt ? rt : [],
            nodes: Bt,
            meshes: Yt,
            materials: Ct,
            textures: jt,
            images: lt
          }
        }(ht, Lt)
      } catch (At) {
        throw At instanceof dt.o ? At : new dt.o(`reading the GLB failed: ${At instanceof Error?At.message:String(At)}`)
      }
    }
    async function gt(tt, pt) {
      var ht, Lt;
      const Rt = tt.draco;
      if (!Rt) throw new dt.o("not a Draco primitive");
      let At;
      try {
        At = await pt(Rt.bufferView.bytes, Rt.attributeIds, Rt.expected)
      } catch (et) {
        throw new dt.o(`Draco decoding failed: ${et instanceof Error?et.message:String(et)}`)
      }
      const {
        vertices: bt,
        indices: Ut,
        components: Gt
      } = Rt.expected;
      if (At.totalVertices !== bt || (null !== (ht = null === (Lt = At.indices) || void 0 === Lt ? void 0 : Lt.length) && void 0 !== ht ? ht : 0) !== Ut || At.attributes.some((tt => tt.size !== Gt[tt.kind] || tt.data.length !== bt * tt.size))) throw new dt.o("Draco decoding gave other counts than the accessors declare");
      for (const kt of At.attributes) {
        const tt = Rt.normalized[kt.kind];
        void 0 !== tt && (kt.normalized = tt)
      }
      return At
    }
    const Ft = new WeakMap;

    function nt(tt, pt) {
      var ht;
      const Lt = null !== (ht = Ft.get(tt)) && void 0 !== ht ? ht : pt(tt);
      return Ft.set(tt, Lt), Lt
    }

    function vt(tt) {
      const pt = tt.bufferView,
        ht = 5125 === tt.componentType ? Uint32Array : Uint16Array,
        Lt = pt.bytes.buffer,
        Rt = pt.bytes.byteOffset + (tt.byteOffset || 0);
      return Rt % ht.BYTES_PER_ELEMENT !== 0 ? new ht(Lt.slice(Rt, Rt + tt.count * ht.BYTES_PER_ELEMENT), 0) : new ht(Lt, Rt, tt.count)
    }

    function Zt(tt, pt) {
      if (tt.min && tt.max) return [new Float64Array(tt.min), new Float64Array(tt.max)];
      const ht = pt.find((tt => {
          let {
            kind: pt
          } = tt;
          return "position" === pt
        })),
        Lt = ht ? (0, st.j)(ht, tt.count) : new Float32Array(0);
      return (0, st.p)(Lt.length / 3, ((tt, pt) => Lt[3 * tt + pt]))
    }

    function yt(tt) {
      const pt = tt.attributes.map((tt => {
          var pt, ht;
          let {
            kind: Lt,
            accessor: Rt
          } = tt;
          const {
            bufferView: At,
            numComponents: bt
          } = Rt;
          if (!At) {
            return {
              kind: Lt,
              data: nt(Rt, (() => new Float32Array(bt * Rt.count))),
              offset: 0,
              stride: 4 * bt,
              components: bt,
              glType: 5126,
              isNormalized: !1
            }
          }
          const Ut = null !== (pt = At.byteStride) && void 0 !== pt ? pt : bt * dt.d[Rt.componentType];
          return {
            kind: Lt,
            data: At.bytes,
            offset: null !== (ht = Rt.byteOffset) && void 0 !== ht ? ht : 0,
            stride: Ut,
            components: bt,
            glType: Rt.componentType,
            isNormalized: Rt.normalized
          }
        })),
        ht = tt.indices,
        Lt = ht && nt(ht, vt),
        Rt = tt.position;
      return new st.g(pt, Lt, Rt.count, ...Zt(Rt, pt))
    }
    const Nt = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function wt(tt, pt) {
      const ht = pt.attributes.map((tt => {
        let {
          kind: pt,
          data: ht,
          size: Lt,
          byteOffset: Rt,
          byteStride: At,
          normalized: bt
        } = tt;
        return {
          kind: pt,
          data: ht,
          offset: Rt,
          stride: At,
          components: Lt,
          glType: 5120 + Nt.indexOf(ht.constructor),
          isNormalized: bt
        }
      }));
      return new st.g(ht, pt.indices, pt.totalVertices, ...Zt(tt.position, ht))
    }

    function xt(tt) {
      const pt = tt.lastIndexOf("/");
      return pt < 0 ? tt : tt.substring(pt + 1)
    }

    function Ht(tt) {
      const pt = tt.lastIndexOf("/");
      return pt < 0 ? "" : tt.substring(0, pt + 1)
    }

    function Vt(tt) {
      return tt.name || `node${tt.index}`
    }
    const ct = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      zt = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      Et = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function St(tt) {
      var pt, ht, Lt, Rt;
      const At = null !== (pt = tt.minFilter) && void 0 !== pt ? pt : 9987;
      return 9729 === (null !== (ht = tt.magFilter) && void 0 !== ht ? ht : 9729) ? null !== (Lt = zt[At]) && void 0 !== Lt ? Lt : 3 : null !== (Rt = Et[At]) && void 0 !== Rt ? Rt : 4
    }
    const Jt = {
      33071: 0,
      33648: 2
    };

    function tp(tt) {
      var pt;
      return null !== (pt = Jt[null !== tt && void 0 !== tt ? tt : 10497]) && void 0 !== pt ? pt : 1
    }

    function pp(tt) {
      return 9728 === tt.minFilter || 9729 === tt.minFilter
    }

    function hp(tt) {
      var pt, ht, Lt;
      const Rt = Float64Array.from(null !== (pt = tt.scale) && void 0 !== pt ? pt : [1, 1, 1]);
      return tt.hasCamera && (Rt[0] = -1), {
        translation: Float64Array.from(null !== (ht = tt.translation) && void 0 !== ht ? ht : [0, 0, 0]),
        rotation: Float64Array.from(null !== (Lt = tt.rotation) && void 0 !== Lt ? Lt : [0, 0, 0, 1]),
        scale: Rt
      }
    }

    function Lp(tt, pt) {
      let {
        translation: ht,
        rotation: Lt,
        scale: Rt
      } = tt;
      const At = new Float32Array(16);
      return (0, Xt.e)(Rt, 0, Lt, 0, ht, 0, At), pt && (0, Xt.p)(At, pt, 0, At), At
    }
    class Rp {
      constructor(tt, pt, ht, Lt) {
        this.model = tt, this.decode = pt, this.fileInfo = ht, this.uniqueRootUrl = Lt, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const Rt = new Set,
          At = (pt, ht) => {
            const Lt = tt.nodes[pt];
            if (this.parents.has(Lt)) throw new dt.o(`/nodes/${pt}: Invalid recursive node hierarchy`);
            this.parents.set(Lt, ht);
            const bt = null === Lt.mesh ? [] : tt.meshes[Lt.mesh].primitives,
              Ut = bt.map((tt => {
                const pt = bt.length > 1;
                return {
                  name: pt ? `${Vt(Lt)}_primitive${tt.index}` : Vt(Lt),
                  node: Lt,
                  primitive: tt,
                  part: pt,
                  geometry: null
                }
              }));
            this.uses.set(Lt, Ut);
            const Gt = null !== Lt.mesh && Rt.has(Lt.mesh);
            Rt.add(Lt.mesh), this.own.set(Lt, Gt ? [] : Ut);
            for (const tt of Lt.children) At(tt, Lt)
          };
        for (const bt of tt.rootNodes) At(bt, null);
        this.primitives = tt.nodes.flatMap((tt => {
          var pt;
          return null !== (pt = this.own.get(tt)) && void 0 !== pt ? pt : []
        }))
      }
      decodeGeometries() {
        const tt = new Map;
        return Promise.all(this.primitives.map((async pt => {
          const {
            primitive: ht
          } = pt, Lt = ht.draco;
          let Rt = Lt ? tt.get(Lt.bufferView.index) : Promise.resolve(yt(ht));
          Rt || (Rt = gt(ht, this.decode).then((tt => wt(ht, tt))), tt.set(Lt.bufferView.index, Rt)), pt.geometry = await Rt
        })))
      }
      parentOf(tt) {
        var pt;
        return null !== (pt = this.parents.get(tt)) && void 0 !== pt ? pt : null
      }
      meshesUnder(tt) {
        const pt = this.model.nodes.filter((tt => this.uses.has(tt)));
        for (const Lt of pt) {
          const pt = this.uses.get(Lt),
            ht = pt.find((pt => pt.name === tt));
          if (ht) return 1 === pt.length ? this.subtree(Lt) : this.own.get(Lt).includes(ht) ? [ht] : []
        }
        const ht = pt.find((pt => 1 !== this.uses.get(pt).length && Vt(pt) === tt));
        return ht ? this.subtree(ht) : null
      }
      subtree(tt) {
        return [...this.own.get(tt), ...tt.children.flatMap((tt => this.subtree(this.model.nodes[tt])))]
      }
      worldMatrix(tt, pt, ht) {
        let Lt = Lp(hp(pt ? ct : {}), null);
        const Rt = [];
        for (let bt = tt.part ? tt.node : this.parentOf(tt.node); bt; bt = this.parentOf(bt)) Rt.unshift(bt);
        for (const bt of Rt) Lt = Lp(hp(bt), Lt);
        const At = hp(tt.part ? {} : tt.node);
        return void 0 !== ht && At.scale.fill(ht), Lp(At, Lt)
      }
      floats(tt) {
        const {
          vertexAttributes: pt,
          vertexCount: ht
        } = tt.geometry;
        return new Map(pt.map((tt => [tt.kind, (0, st.j)(tt, ht)])))
      }
      imageUrl(tt) {
        return function(tt, pt, ht) {
          let {
            name: Lt
          } = pt;
          return `data:${tt}${Lt}#image${ht}`
        }(this.uniqueRootUrl, this.fileInfo, tt)
      }
      textureDesc(tt, pt) {
        var ht;
        let {
          texture: Lt,
          transform: Rt
        } = tt;
        const {
          sampler: At,
          image: bt
        } = this.model.textures[Lt], {
          bufferView: Ut,
          mimeType: Gt,
          name: et
        } = this.model.images[bt], kt = Rt && {
          ...Rt.offset ? {
            uOffset: Rt.offset[0],
            vOffset: Rt.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...Rt.rotation ? {
            wAng: -Rt.rotation
          } : {},
          ...Rt.scale ? {
            uScale: Rt.scale[0],
            vScale: Rt.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(bt),
          noMipmap: pp(At),
          invertY: !1,
          samplingMode: St(At),
          data: {
            bytes: Ut.bytes,
            mimeType: Gt,
            label: et,
            context: `/textures/${Lt}`
          },
          sets: {
            wrapU: tp(At.wrapS),
            wrapV: tp(At.wrapT),
            ...kt,
            coordinatesIndex: null !== (ht = null === Rt || void 0 === Rt ? void 0 : Rt.texCoord) && void 0 !== ht ? ht : 0,
            hasAlpha: pt
          }
        }
      }
    }
    async function Ap(tt, pt, ht, Lt, Rt, At) {
      let bt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const Ut = function(tt, pt, ht) {
          return "string" !== typeof pt ? {
            url: "",
            rootUrl: tt,
            name: ht()
          } : pt ? pt.startsWith("data:") ? {
            url: pt,
            rootUrl: tt,
            name: ""
          } : tt ? {
            url: tt + pt,
            rootUrl: tt,
            name: pt
          } : {
            url: pt,
            rootUrl: Ht(pt),
            name: xt(pt)
          } : {
            url: tt,
            rootUrl: Ht(tt),
            name: xt(tt)
          }
        }(ht, tt, Rt),
        Gt = {};
      pt.addPendingData(Gt);
      try {
        const ht = Pt(await async function(tt, pt) {
            return "string" !== typeof pt ? pt : tt.url.startsWith("data:") ? (0, dt.A)(tt.url) : await (0, dt.D)(tt.url)
          }(Ut, tt)),
          Gt = new Rp(ht, Lt, Ut, function(tt, pt) {
            let {
              rootUrl: ht,
              name: Lt
            } = tt;
            return !ht.startsWith("file:") && Lt ? ht : `${ht}${pt()}/`
          }(Ut, Rt));
        return await At(Gt), pt.importedMeshesFiles && (pt.loadingPluginName = "yV", bt && pt.importedMeshesFiles.push(Ut.url)), Gt
      } finally {
        pt.removePendingData(Gt)
      }
    }
    var bp = ht(41665),
      Up = ht(41501),
      Gp = ht(42099);

    function ep(tt) {
      if (null === tt || void 0 === tt || !tt.min || !tt.max) return null;
      const [pt, ht, Lt] = tt.min, [Rt, At, bt] = tt.max, {
        BoundingInfo: Ut,
        ar: Gt
      } = (0, bp.e)();
      return new Ut(new Gt(pt, ht, Lt), new Gt(Rt, At, bt))
    }

    function kp(tt) {
      (0, Up.h)(tt) || (tt.geometry && tt.geometry.useBoundingInfoFromGeometry ? tt._updateBoundingInfo() : tt.refreshBoundingInfo(!0, !0))
    }
    class mp {
      constructor(tt, pt) {
        this.bK = tt, this.decode = pt, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(tt) {
        let pt = this.viewData.get(tt.index);
        return pt || (pt = this.bufferData.then((() => tt.bytes)), this.viewData.set(tt.index, pt)), pt
      }
      viewBuffer(tt) {
        let pt = this.viewBuffers.get(tt.index);
        return pt || (pt = this.viewBytes(tt).then((tt => new((0, bp.e)().Um)(this.bK.Vr(), tt, !1))), this.viewBuffers.set(tt.index, pt)), pt
      }
      vertexBuffer(tt, pt) {
        const {
          kind: ht,
          data: Lt
        } = pt, Rt = `${tt.index}:${ht}`;
        let At = this.vertexBuffers.get(Rt);
        if (!At) {
          const bt = tt.bufferView;
          At = bt ? this.viewBuffer(bt).then((tt => this.layoutVertexBuffer(tt, pt))) : Promise.resolve(Lt).then((tt => new((0, bp.e)().VertexBuffer)(this.bK.Vr(), tt, ht, !1))), this.vertexBuffers.set(Rt, At)
        }
        return At
      }
      layoutVertexBuffer(tt, pt) {
        let {
          kind: ht,
          offset: Lt,
          stride: Rt,
          components: At,
          glType: bt,
          isNormalized: Ut
        } = pt;
        const Gt = this.bK.Vr();
        return new((0, bp.e)().VertexBuffer)(Gt, tt, ht, !1, void 0, Rt, void 0, Lt, At, bt, Ut, !0, void 0, !0)
      }
      load(tt, pt, ht) {
        const Lt = (0, Up.h)(ht),
          Rt = tt => {
            Lt || (ht._delayInfo = ht._delayInfo || [], -1 === ht._delayInfo.indexOf(tt) && ht._delayInfo.push(tt))
          },
          At = pt.draco;
        if (At) {
          for (const tt in At.attributeIds) Rt(tt);
          let bt = this.dracoGeometry.get(At.bufferView.index);
          return bt || (bt = this.viewBytes(At.bufferView).then((async () => {
            let Rt;
            try {
              Rt = await gt(pt, this.decode)
            } catch (Gt) {
              throw new dt.o(`${tt}: ${Gt instanceof Error?Gt.message:String(Gt)}`)
            }
            const At = wt(pt, Rt);
            if (Lt) return At;
            const bt = ep(pt.position),
              Ut = new((0, bp.e)().MirroredGeometry)(ht.name, this.bK);
            bt && (Ut._boundingInfo = bt, Ut.useBoundingInfoFromGeometry = !0), At.indexData && Ut.setIndices(At.indexData);
            for (const tt of At.vertexAttributes) Ut.setVerticesBuffer(this.layoutVertexBuffer(tt.data, tt), At.vertexCount);
            return Ut.link(At), Ut
          })), this.dracoGeometry.set(At.bufferView.index, bt)), bt
        }
        const bt = [],
          Ut = yt(pt);
        if (Lt) return ht.isUnIndexed = !Ut.indexData, ht.hasVertexAlpha = (0, Gp.d)(pt), Promise.resolve(Ut);
        const Gt = new((0, bp.e)().MirroredGeometry)(ht.name, this.bK),
          {
            indexData: et
          } = Ut;
        et ? bt.push(this.viewBytes(pt.indices.bufferView).then((() => {
          Gt.setIndices(et)
        }))) : ht.isUnIndexed = !0;
        for (const [kt, {
            kind: mt,
            accessor: Tt
          }] of pt.attributes.entries()) Rt(mt), bt.push(this.vertexBuffer(Tt, Ut.vertexAttributes[kt]).then((tt => {
          if ("position" === tt.getKind()) {
            const tt = ep(Tt);
            tt && (Gt._boundingInfo = tt, Gt.useBoundingInfoFromGeometry = !0)
          }
          Gt.setVerticesBuffer(tt, Ut.vertexCount)
        })));
        return (0, Gp.d)(pt) && (ht.hasVertexAlpha = !0), Promise.all(bt).then((() => (Gt.link(Ut), Gt)))
      }
    }
    var Tp, Op = ht(41427),
      rp = ht(41223),
      fp = ht(42113),
      Kp = ht(41323),
      ip = ht(41398),
      qp = ht(3028),
      op = ht(41362);

    function Ip(tt, pt) {
      tt.metadata = tt.metadata || {};
      const ht = tt._internalMetadata = tt._internalMetadata || {},
        Lt = ht.yV = ht.yV || {};
      (Lt.pointers = Lt.pointers || []).push(pt)
    }

    function Qp(tt, pt) {
      if (pt && Object.keys(pt).length > 0) {
        const ht = tt.metadata = tt.metadata || {};
        (ht.yV = ht.yV || {}).extras = pt
      }
    }

    function Yp(tt, pt) {
      pt.position = tt.translation ? rp.ar.FromArray(tt.translation) : rp.ar.Zero(), pt.rotationQuaternion = tt.rotation ? rp.Quaternion.FromArray(tt.rotation) : rp.Quaternion.Identity(), pt.sm = tt.scale ? rp.ar.FromArray(tt.scale) : rp.ar.One()
    }
    class Bp {
      constructor(tt, pt) {
        if (this.bK = tt, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, pt) {
          const pt = tt.Vr(),
            ht = tt.iJ.add((() => {
              this.dispose()
            })),
            Lt = pt.Hr.add((() => {
              for (const tt of [...this.geometries, ...this.meshes, ...this.textures]) tt._rebuild()
            }));
          this.release = () => {
            tt.iJ.remove(ht), pt.Hr.remove(Lt)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const tt of this.meshes) this.bK.LUt(tt);
          for (const tt of this.materials) this.bK.addMaterial(tt);
          for (const tt of this.geometries) this.bK.addGeometry(tt);
          for (const tt of this.transformNodes) this.bK.addTransformNode(tt);
          for (const tt of this.textures) this.bK.addTexture(tt)
        }
      }
      dispose() {
        var tt;
        for (const pt of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const tt of pt.slice()) tt.dispose();
          pt.length = 0
        }
        null === (tt = this.release) || void 0 === tt || tt.call(this), this.release = null
      }
    }
    class Dp {
      constructor(tt, pt, ht, Lt, Rt, At, bt) {
        this.asset = tt, this.bK = pt, this.tree = ht, this.geometryData = Rt, this.materials = At, this.lite = bt, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Lt ? ht : null
      }
      create(tt) {
        if (this.lite) return tt();
        const pt = this.bK;
        pt._blockEntityCollection = !!this.container;
        try {
          const pt = tt();
          return this.container && (pt._parentContainer = this.container), pt
        } finally {
          pt._blockEntityCollection = !1
        }
      }
      node(tt, pt) {
        return this.create((() => this.lite ? pt ? (0, fp.f)(this.lite, tt) : (0, fp.q)(this.lite, tt) : pt ? new((0, bp.e)().Mesh)(tt, this.bK) : new((0, bp.e)().TransformNode)(tt, this.bK)))
      }
      async load() {
        var tt;
        this.asset.model.json.nodes && this.createRoot();
        const pt = this.lite ? null : this.bK,
          ht = null !== (tt = null === pt || void 0 === pt ? void 0 : pt.blockMaterialDirtyMechanism) && void 0 !== tt && tt;
        let Lt;
        pt && (pt.blockMaterialDirtyMechanism = !0);
        try {
          Lt = this.loadScene()
        } finally {
          null === pt || void 0 === pt || pt._forceBlockMaterialDirtyMechanism(ht)
        }
        await Lt;
        const {
          root: Rt,
          tree: At
        } = this;
        Rt && (Rt.RD(!0), At.meshes.push(Rt), At.rootNodes.push(Rt));
        for (const Ut of this.asset.model.nodes) {
          const tt = this.nodeObjects.get(Ut.index);
          tt && ["TransformNode", "LiteNode"].includes(tt.getClassName()) && At.transformNodes.push(tt);
          for (const pt of null !== (bt = this.nodePrimitives.get(Ut.index)) && void 0 !== bt ? bt : []) {
            var bt;
            At.meshes.push(pt);
            const tt = pt.geometry;
            tt && !At.geometries.includes(tt) && At.geometries.push(tt)
          }
        }
      }
      createRoot() {
        const tt = this.node("__root__", !0);
        this.root = tt, tt.RD(!1), this.bK.useRightHandedSystem || Yp(ct, tt)
      }
      loadScene() {
        const tt = [];
        for (const pt of this.asset.model.rootNodes) tt.push(this.loadNode(this.asset.model.nodes[pt], (tt => {
          tt.parent = this.root
        })));
        return tt.push(Promise.resolve()), Promise.all(tt).then((() => {}))
      }
      loadNode(tt, pt) {
        const ht = `/nodes/${tt.index}`,
          Lt = [],
          Rt = Rt => {
            if (Ip(Rt, ht), Yp(tt, Rt), tt.hasCamera && !this.bK.useRightHandedSystem) {
              const {
                sm: tt
              } = Rt;
              tt.set(-1, tt.y, tt.z)
            }
            for (const pt of tt.children) Lt.push(this.loadNode(this.asset.model.nodes[pt], (tt => {
              tt.parent = Rt
            })));
            (ht => {
              Qp(ht, tt.extras), pt(ht)
            })(Rt)
          };
        if (null === tt.mesh) {
          const pt = this.node(Vt(tt), !1);
          this.nodeObjects.set(tt.index, pt), Rt(pt)
        } else {
          const pt = this.asset.model.meshes[tt.mesh];
          Lt.push(this.loadMesh(`/meshes/${pt.index}`, tt, pt, Rt))
        }
        return Promise.all(Lt).then((() => {
          for (const ht of null !== (pt = this.nodePrimitives.get(tt.index)) && void 0 !== pt ? pt : []) {
            var pt;
            kp(ht)
          }
          return this.nodeObjects.get(tt.index)
        }))
      }
      loadMesh(tt, pt, ht, Lt) {
        const Rt = [],
          At = Vt(pt);
        if (1 === ht.primitives.length) {
          const Lt = ht.primitives[0];
          Rt.push(this.loadPrimitive(`${tt}/primitives/${Lt.index}`, At, Lt, (tt => {
            this.nodeObjects.set(pt.index, tt), this.nodePrimitives.set(pt.index, [tt])
          })))
        } else {
          const Lt = this.node(At, !1);
          this.nodeObjects.set(pt.index, Lt);
          const bt = [];
          this.nodePrimitives.set(pt.index, bt);
          for (const pt of ht.primitives) Rt.push(this.loadPrimitive(`${tt}/primitives/${pt.index}`, `${At}_primitive${pt.index}`, pt, (tt => {
            tt.parent = Lt, bt.push(tt)
          })))
        }
        const bt = this.nodeObjects.get(pt.index);
        return Lt(bt), Promise.all(Rt).then((() => bt))
      }
      loadPrimitive(tt, pt, ht, Lt) {
        const Rt = [],
          At = this.node(pt, !0);
        if (At.sideOrientation = this.bK.useRightHandedSystem ? Kp.b.CounterClockWiseSideOrientation : Kp.b.ClockWiseSideOrientation, Rt.push(this.geometryData.load(tt, ht, At).then((tt => {
            if ((0, Up.h)(At)) {
              var pt, ht;
              const Lt = tt;
              At.replaceModel(Lt, Int32Array.of(0, null !== (pt = null === (ht = Lt.indexData) || void 0 === ht ? void 0 : ht.length) && void 0 !== pt ? pt : Lt.vertexCount, 0, Lt.vertexCount))
            } else this.create((() => (tt.applyToMesh(At), tt)))
          }))), this.materials) {
          const tt = 0 === ht.mode ? Kp.b.PointListDrawMode : Kp.b.TriangleFillMode,
            pt = null === ht.material ? null : this.asset.model.materials[ht.material];
          Rt.push(this.loadMaterial(pt, tt, (tt => {
            At.material = tt
          })))
        }
        return Ip(At, tt), Lt(At), Promise.all(Rt).then((() => At))
      }
      loadMaterial(tt, pt, ht) {
        var Lt;
        const Rt = `${null!==(Lt=null===tt||void 0===tt?void 0:tt.index)&&void 0!==Lt?Lt:"default"}:${pt}`;
        let At = this.materialData.get(Rt);
        return At || (At = this.createMaterial(tt, pt), this.materialData.set(Rt, At)), ht(At.material), At.promise
      }
      createMaterial(tt, pt) {
        const ht = tt ? tt.name || `material${tt.index}` : "__GLTFLoader._default",
          {
            style: Lt,
            unlit: Rt
          } = this.materials;
        let At;
        const bt = this.create((() => {
          const bt = (0, op.e)({
            name: ht,
            bK: this.bK,
            sets: {
              ...(0, Gp.b)(this.asset, tt, Lt, Rt),
              fillMode: pt
            },
            unrendered: !0
          });
          return At = bt.model, bt.mirror
        }));
        let Ut = Promise.resolve();
        if (tt) {
          const pt = `/materials/${tt.index}`,
            Lt = At.diffuseTexture;
          if (Lt && !Lt.mirror) Ut = new Promise((tt => setTimeout(tt)));
          else if (Lt) {
            const Rt = Lt.mirror;
            Rt._parentContainer = this.container, Rt.name = `${ht} (Base Color)`, Ip(Rt, `${pt}${tt.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(Rt), Ut = (0, ip.s)(Lt)
          }
          Qp(bt, tt.extras), Ip(bt, pt)
        }
        return this.tree.materials.push(bt), {
          material: bt,
          promise: Ut
        }
      }
    }

    function Mp() {
      Op.d.dracoDecodes = Yt.decodes, Op.d.dracoWorkersStarted = Yt.workersStarted, Op.d.dracoMostWorkers = Yt.mostWorkers
    }
    async function Cp(tt, pt, ht, Rt, At) {
      try {
        return await async function(tt, pt, ht, Rt, At, bt) {
          var Ut;
          let Gt;
          const et = null === (Ut = (0, qp.d)()) || void 0 === Ut ? void 0 : Ut.Wm,
            kt = null !== et && void 0 !== et && et.ff && pt === et.bJ() ? et : null,
            mt = At && !kt;
          return await Ap(tt, pt, ht, Rt, Lt.e, (tt => (Gt = new Bp(pt, mt), new Dp(tt, pt, Gt, mt, new mp(pt, Rt), bt, kt).load())), !At), Gt
        }(tt, pt, ht, lt, Rt, At)
      } finally {
        Mp()
      }
    }
    async function jp(tt, pt, ht, Rt) {
      try {
        return await Ap(tt, pt, ht, lt, Lt.e, (tt => Rt(tt, new mp(pt, lt))))
      } finally {
        Mp()
      }
    }
    Tp = Ut, it || (it = {
      scriptUrl: new URL(Tp.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(Tp.wasmBinaryUrl, location.href).href
    })
  },
  39649: tt => {
    tt.exports = function(tt, pt, ht, Lt) {
      var Rt = self || window;
      try {
        try {
          var At;
          try {
            At = new Rt.Blob([tt])
          } catch (et) {
            (At = new(Rt.BlobBuilder || Rt.WebKitBlobBuilder || Rt.MozBlobBuilder || Rt.MSBlobBuilder)).append(tt), At = At.getBlob()
          }
          var bt = Rt.URL || Rt.webkitURL,
            Ut = bt.createObjectURL(At),
            Gt = new Rt[pt](Ut, ht);
          return bt.revokeObjectURL(Ut), Gt
        } catch (et) {
          return new Rt[pt]("data:application/javascript,".concat(encodeURIComponent(tt)), ht)
        }
      } catch (et) {
        if (!Lt) throw Error("Inline worker is not supported");
        return new Rt[pt](Lt, ht)
      }
    }
  },
  57694: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  57688: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);