export const id = 270;
export const ids = [270];
export const modules = {
  63967: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      loadGlbAsset: () => Yt,
      loadGlbTree: () => Qt
    });
    var bf = If(41371),
      ef = If(799),
      Lf = If(1395);

    function nf(ff) {
      return (0, ef.isThroughDiscordProxy)() ? `https://${Lf.e.discordDomain}/${ff.href}` : ff.href
    }
    const Ef = {
      scriptUrl: nf(new If.U(If(63970))),
      wasmBinaryUrl: nf(new If.U(If(63979)))
    };
    var af = If(3091),
      df = If(39537),
      sf = If.n(df);

    function Df() {
      return sf()('(()=>{class ff extends Error{}function tf(tf,If){const bf=tf._malloc(If);if(0===bf)throw new ff(`Draco: the decoder\'s heap refused ${If} bytes`);return bf}function If(If,bf,ef,Lf){let nf=null,Ef=null,af=null;try{nf=new If.Decoder,Ef=new If.DecoderBuffer,Ef.Init(bf,bf.byteLength);let df=0;const sf=nf.GetEncodedGeometryType(Ef);if(sf===If.TRIANGULAR_MESH){const tf=new If.Mesh;af=tf;const bf=nf.DecodeBufferToMesh(Ef,tf);if(!bf.ok()||0===tf.ptr)throw new ff(bf.error_msg());df=3*tf.num_faces()}else{if(sf!==If.POINT_CLOUD)throw new ff(`Draco: Cannot decode invalid geometry type ${sf}`);{const tf=new If.PointCloud;af=tf;const bf=nf.DecodeBufferToPointCloud(Ef,tf);if(!bf.ok()||!tf.ptr)throw new ff(bf.error_msg())}}const Df=af.num_points();if(Df!==Lf.vertices||df!==Lf.indices)throw new ff(`Draco: decoded ${Df} vertices and ${df} indices, the accessors declare ${Lf.vertices} and ${Lf.indices}`);const zf=function(ff){return{[ff.DT_FLOAT32]:Float32Array,[ff.DT_INT8]:Int8Array,[ff.DT_INT16]:Int16Array,[ff.DT_INT32]:Int32Array,[ff.DT_UINT8]:Uint8Array,[ff.DT_UINT16]:Uint16Array,[ff.DT_UINT32]:Uint32Array}}(If),uf=[];for(const tf of Object.keys(ef)){const If=ef[tf],bf=Lf.components[tf],Ef=nf.GetAttributeByUniqueId(af,If);if(!Ef||0===Ef.ptr)throw new ff(`Draco: no attribute with id ${If} (${tf})`);const df=Ef.data_type();if(!zf[df])throw new ff(`Draco: Cannot decode invalid data type ${df}`);if(Ef.num_components()!==bf)throw new ff(`Draco: ${tf} decodes to ${Ef.num_components()} components, its accessor declares ${bf}`);uf.push([tf,Ef,zf[df]])}let Xf=null;if(sf===If.TRIANGULAR_MESH){const ff=4*df,bf=tf(If,ff);try{nf.GetTrianglesUInt32Array(af,ff,bf),Xf=new Uint32Array(df),Xf.set(new Uint32Array(If.HEAPF32.buffer,bf,df))}finally{If._free(bf)}}const of=[];for(const[ff,bf,ef]of uf){const Lf=bf.num_components(),Ef=Df*Lf,df=Ef*ef.BYTES_PER_ELEMENT,sf=tf(If,df);try{nf.GetAttributeDataArrayForAllPoints(af,bf,bf.data_type(),df,sf),of.push({kind:ff,data:new ef(If.HEAPF32.buffer,sf,Ef).slice(),size:Lf,byteOffset:bf.byte_offset(),byteStride:bf.byte_stride(),normalized:bf.normalized()})}finally{If._free(sf)}}return{indices:Xf,attributes:of,totalVertices:Df}}finally{af&&If.destroy(af),Ef&&If.destroy(Ef),nf&&If.destroy(nf)}}const bf=self;let ef=null;self.onmessage=ff=>{let{data:tf}=ff;if("init"===tf.id){try{importScripts(tf.url),ef=DracoDecoderModule({wasmBinary:tf.wasmBinary}),bf.postMessage({id:"initDone"})}catch(df){bf.postMessage({id:"initError",message:df instanceof Error?df.message:String(df)})}return}const{seq:Lf,data:nf,attributeIds:Ef,expected:af}=tf;ef?ef.then((ff=>{try{const tf=If(ff,nf,Ef,af),ef=tf.attributes.map((ff=>ff.data.buffer));tf.indices&&ef.push(tf.indices.buffer),bf.postMessage({id:"decoded",seq:Lf,...tf},ef)}catch(df){bf.postMessage({id:"decodeError",seq:Lf,message:df instanceof Error?df.message:String(df)})}}),(ff=>{bf.postMessage({id:"decodeError",seq:Lf,message:ff instanceof Error?ff.message:String(ff)})})):bf.postMessage({id:"decodeError",seq:Lf,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, If.p + "dracoDecode.worker.2d30a181.worker.js")
    }
    var zf = If(99),
      uf = If(6172),
      Xf = If(987);
    const of = 2;
    const Cf = 1e3;
    let wf = null,
      Uf = null;
    const Jf = [],
      rf = [];
    let Tf = 0;
    const Of = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let kf = null;

    function Kf() {
      if (!wf) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: ff,
        wasmBinaryUrl: tf
      } = wf;
      return Uf ??= (0, af.D)(tf), Uf.catch((() => {
        Uf = null
      })), Of.workersStarted++, Promise.all([Uf, (0, Xf.l)()]).then((tf => {
        let [If] = tf;
        return new Promise(((tf, bf) => {
          const ef = new Df;
          ef.onerror = ff => {
            ef.onmessage = null, ef.onerror = null, ef.terminate(), bf(new Error("Draco: the decode worker failed to start" + (ff.message ? `: ${ff.message}` : " (its script did not load)")))
          }, ef.onmessage = ff => {
            let {
              data: If
            } = ff;
            ef.onmessage = null, ef.onerror = null, "initDone" === If.id ? tf(ef) : (ef.terminate(), bf(new Error(`Draco: ${"initError"===If.id?If.message:"the worker did not start"}`)))
          };
          const Lf = If.slice().buffer,
            nf = {
              id: "init",
              url: ff,
              wasmBinary: Lf
            };
          ef.postMessage(nf, [Lf])
        }))
      }))
    }

    function lf(ff) {
      const tf = Jf.indexOf(ff); - 1 !== tf && Jf.splice(tf, 1);
      const If = rf.shift();
      If && Qf(If)
    }

    function Bf(ff, tf) {
      ff.busy = !0, ff.releaseTimer && (clearTimeout(ff.releaseTimer), ff.releaseTimer = null);
      ff.worker.then((If => {
        const bf = Tf++;
        If.onmessage = ef => {
          let {
            data: Lf
          } = ef;
          if (("decoded" === Lf.id || "decodeError" === Lf.id) && Lf.seq === bf) {
            if (If.onmessage = null, If.onerror = null, "decoded" === Lf.id) return Of.decodes++, tf.resolve({
              indices: Lf.indices,
              attributes: Lf.attributes,
              totalVertices: Lf.totalVertices
            }), void(() => {
              const tf = rf.shift();
              tf ? Bf(ff, tf) : (ff.busy = !1, ff.releaseTimer = setTimeout((() => {
                const tf = Jf.indexOf(ff); - 1 !== tf && Jf.splice(tf, 1), ff.worker.then((ff => {
                  ff.terminate()
                }))
              }), Cf))
            })();
            If.terminate(), tf.reject(new Error(Lf.message)), lf(ff)
          }
        }, If.onerror = bf => {
          If.onmessage = null, If.onerror = null, If.terminate(), tf.reject(new Error(`Draco: the decode worker failed: ${bf.message}`)), lf(ff)
        };
        const ef = {
          id: "decode",
          seq: bf,
          data: tf.data,
          attributeIds: tf.attributeIds,
          expected: tf.expected
        };
        If.postMessage(ef, [tf.data.buffer])
      }), (If => {
        tf.reject(If instanceof Error ? If : new Error(String(If))), lf(ff)
      }))
    }

    function Qf(ff) {
      const tf = Jf.find((ff => !ff.busy));
      if (tf) Bf(tf, ff);
      else {
        if (kf ??= (0, uf.d)() ? 1 : function(ff, tf) {
            const If = ff ? Math.max(1, Math.min(Math.floor(.5 * ff), 4)) : 1;
            return tf ? Math.min(If, of) : If
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, zf.isMobile)()), Jf.length < kf) {
          const tf = {
            worker: Kf(),
            busy: !0,
            releaseTimer: null
          };
          return Jf.push(tf), Of.mostWorkers = Math.max(Of.mostWorkers, Jf.length), void Bf(tf, ff)
        }
        rf.push(ff)
      }
    }

    function Yf(ff, tf, If) {
      return new Promise(((bf, ef) => {
        Qf({
          data: new Int8Array(ff.buffer, ff.byteOffset, ff.byteLength).slice(),
          attributeIds: tf,
          expected: If,
          resolve: bf,
          reject: ef
        })
      }))
    }
    var Af = If(42689),
      Sf = If(42704),
      Vf = If(37614),
      jf = If(37608);
    const Rf = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Pf(ff) {
      const tf = (0, jf.g)(ff.byteLength);
      if (tf) throw new Vf.x(tf);
      const {
        json: If,
        bin: bf
      } = (0, Vf.L)(ff), ef = (0, jf.f)(If, bf);
      if (ef) throw new Vf.x(ef);
      try {
        return function(ff, tf) {
          var If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf;
          const wf = new Map,
            Uf = If => {
              let bf = wf.get(If);
              if (!bf) {
                var ef;
                const Lf = ff.bufferViews[If],
                  nf = null !== (ef = Lf.byteOffset) && void 0 !== ef ? ef : 0;
                bf = {
                  index: If,
                  bytes: tf.subarray(nf, nf + Lf.byteLength),
                  byteStride: Lf.byteStride
                }, wf.set(If, bf)
              }
              return bf
            },
            Jf = new Map,
            rf = tf => {
              let If = Jf.get(tf);
              if (!If) {
                var bf;
                const ef = ff.accessors[tf];
                If = {
                  index: tf,
                  count: ef.count,
                  type: ef.type,
                  numComponents: Vf.y[ef.type],
                  componentType: ef.componentType,
                  normalized: null !== (bf = ef.normalized) && void 0 !== bf && bf,
                  byteOffset: ef.byteOffset,
                  bufferView: void 0 === ef.bufferView ? null : Uf(ef.bufferView),
                  min: ef.min,
                  max: ef.max
                }, Jf.set(tf, If)
              }
              return If
            },
            Tf = null !== (If = null === (bf = ff.extensionsUsed) || void 0 === bf ? void 0 : bf.includes("KHR_draco_mesh_compression")) && void 0 !== If && If,
            Of = (null !== (ef = ff.meshes) && void 0 !== ef ? ef : []).map(((tf, If) => {
              const bf = tf.primitives.map(((tf, If) => {
                var bf, ef, Lf;
                const nf = Tf ? null === (bf = tf.extensions) || void 0 === bf ? void 0 : bf.KHR_draco_mesh_compression : void 0;
                let Ef = null;
                const af = [];
                if (nf) {
                  const If = {
                    vertices: ff.accessors[tf.attributes.POSITION].count,
                    indices: void 0 === tf.indices ? 0 : ff.accessors[tf.indices].count,
                    components: {}
                  };
                  Ef = {
                    bufferView: Uf(nf.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: If
                  };
                  for (const [bf, ef] of Vf.l) {
                    const Lf = nf.attributes[bf];
                    if (void 0 === Lf) continue;
                    Ef.attributeIds[ef] = Lf;
                    const af = tf.attributes[bf];
                    var df;
                    if (void 0 !== af) Ef.normalized[ef] = null !== (df = ff.accessors[af].normalized) && void 0 !== df && df, If.components[ef] = Vf.y[ff.accessors[af].type]
                  }
                } else
                  for (const [ff, sf] of Vf.l) {
                    const If = tf.attributes[ff];
                    void 0 !== If && af.push({
                      semantic: ff,
                      kind: sf,
                      accessor: rf(If)
                    })
                  }
                return {
                  index: If,
                  mode: null !== (ef = tf.mode) && void 0 !== ef ? ef : 4,
                  attributes: af,
                  indices: nf || void 0 === tf.indices ? null : rf(tf.indices),
                  position: void 0 === tf.attributes.POSITION ? null : rf(tf.attributes.POSITION),
                  material: null !== (Lf = tf.material) && void 0 !== Lf ? Lf : null,
                  draco: Ef
                }
              }));
              return {
                index: If,
                name: tf.name,
                primitives: bf,
                extras: tf.extras
              }
            })),
            kf = (null !== (Lf = ff.nodes) && void 0 !== Lf ? Lf : []).map(((ff, tf) => {
              var If, bf;
              return {
                index: tf,
                name: ff.name,
                children: null !== (If = ff.children) && void 0 !== If ? If : [],
                mesh: null !== (bf = ff.mesh) && void 0 !== bf ? bf : null,
                translation: ff.translation,
                rotation: ff.rotation,
                scale: ff.scale,
                hasCamera: void 0 !== ff.camera,
                extras: ff.extras
              }
            })),
            Kf = null !== (nf = null === (Ef = ff.extensionsUsed) || void 0 === Ef ? void 0 : Ef.includes("KHR_materials_unlit")) && void 0 !== nf && nf,
            lf = null !== (af = null === (df = ff.extensionsUsed) || void 0 === df ? void 0 : df.includes("KHR_texture_transform")) && void 0 !== af && af,
            Bf = (null !== (sf = ff.materials) && void 0 !== sf ? sf : []).map(((ff, tf) => {
              var If, bf, ef, Lf;
              const nf = ff.pbrMetallicRoughness,
                Ef = null === nf || void 0 === nf ? void 0 : nf.baseColorTexture;
              return {
                index: tf,
                name: ff.name,
                extras: ff.extras,
                unlit: Kf && void 0 !== (null === (If = ff.extensions) || void 0 === If ? void 0 : If.KHR_materials_unlit),
                pbr: nf ? {
                  baseColorFactor: nf.baseColorFactor,
                  metallicFactor: nf.metallicFactor,
                  roughnessFactor: nf.roughnessFactor
                } : null,
                baseColorTexture: Ef ? {
                  texture: Ef.index,
                  transform: lf && (null === (bf = Ef.extensions) || void 0 === bf ? void 0 : bf.KHR_texture_transform) || null
                } : null,
                emissiveFactor: ff.emissiveFactor,
                alphaMode: null !== (ef = ff.alphaMode) && void 0 !== ef ? ef : "OPAQUE",
                alphaCutoff: ff.alphaCutoff,
                doubleSided: null !== (Lf = ff.doubleSided) && void 0 !== Lf && Lf
              }
            })),
            Qf = (null !== (Df = ff.textures) && void 0 !== Df ? Df : []).map(((tf, If) => {
              var bf, ef;
              const Lf = void 0 === tf.sampler ? Rf : {
                index: tf.sampler,
                ...null === (bf = ff.samplers) || void 0 === bf ? void 0 : bf[tf.sampler]
              };
              return {
                index: If,
                sampler: {
                  index: Lf.index,
                  magFilter: Lf.magFilter,
                  minFilter: Lf.minFilter,
                  wrapS: Lf.wrapS,
                  wrapT: Lf.wrapT
                },
                image: null !== (ef = tf.source) && void 0 !== ef ? ef : -1
              }
            })),
            Yf = (null !== (zf = ff.images) && void 0 !== zf ? zf : []).map(((ff, tf) => ({
              index: tf,
              name: ff.name,
              mimeType: ff.mimeType,
              bufferView: Uf(ff.bufferView)
            }))),
            Af = null !== (uf = (0, Vf.H)(ff)) && void 0 !== uf ? uf : 0;
          return {
            json: ff,
            rootNodes: null !== (Xf = null === (of = ff.scenes) || void 0 === of || null === (Cf = of [Af]) || void 0 === Cf ? void 0 : Cf.nodes) && void 0 !== Xf ? Xf : [],
            nodes: kf,
            meshes: Of,
            materials: Bf,
            textures: Qf,
            images: Yf
          }
        }(If, bf)
      } catch (Lf) {
        throw Lf instanceof Vf.p ? Lf : new Vf.p(`reading the GLB failed: ${Lf instanceof Error?Lf.message:String(Lf)}`)
      }
    }
    async function yf(ff, tf) {
      var If, bf;
      const ef = ff.draco;
      if (!ef) throw new Vf.p("not a Draco primitive");
      let Lf;
      try {
        Lf = await tf(ef.bufferView.bytes, ef.attributeIds, ef.expected)
      } catch (df) {
        throw new Vf.p(`Draco decoding failed: ${df instanceof Error?df.message:String(df)}`)
      }
      const {
        vertices: nf,
        indices: Ef,
        components: af
      } = ef.expected;
      if (Lf.totalVertices !== nf || (null !== (If = null === (bf = Lf.indices) || void 0 === bf ? void 0 : bf.length) && void 0 !== If ? If : 0) !== Ef || Lf.attributes.some((ff => ff.size !== af[ff.kind] || ff.data.length !== nf * ff.size))) throw new Vf.p("Draco decoding gave other counts than the accessors declare");
      for (const sf of Lf.attributes) {
        const ff = ef.normalized[sf.kind];
        void 0 !== ff && (sf.normalized = ff)
      }
      return Lf
    }
    const mf = new WeakMap;

    function hf(ff, tf) {
      var If;
      const bf = null !== (If = mf.get(ff)) && void 0 !== If ? If : tf(ff);
      return mf.set(ff, bf), bf
    }

    function vf(ff) {
      const tf = ff.bufferView,
        If = 5125 === ff.componentType ? Uint32Array : Uint16Array,
        bf = tf.bytes.buffer,
        ef = tf.bytes.byteOffset + (ff.byteOffset || 0);
      return ef % If.BYTES_PER_ELEMENT !== 0 ? new If(bf.slice(ef, ef + ff.count * If.BYTES_PER_ELEMENT), 0) : new If(bf, ef, ff.count)
    }

    function Nf(ff, tf) {
      if (ff.min && ff.max) return [new Float64Array(ff.min), new Float64Array(ff.max)];
      const If = tf.find((ff => {
          let {
            kind: tf
          } = ff;
          return "position" === tf
        })),
        bf = If ? (0, Sf.g)(If, ff.count) : new Float32Array(0);
      return (0, Sf.n)(bf.length / 3, ((ff, tf) => bf[3 * ff + tf]))
    }

    function Gf(ff) {
      const tf = ff.attributes.map((ff => {
          var tf, If;
          let {
            kind: bf,
            accessor: ef
          } = ff;
          const {
            bufferView: Lf,
            numComponents: nf
          } = ef;
          if (!Lf) {
            return {
              kind: bf,
              data: hf(ef, (() => new Float32Array(nf * ef.count))),
              offset: 0,
              stride: 4 * nf,
              components: nf,
              glType: 5126,
              isNormalized: !1
            }
          }
          const Ef = null !== (tf = Lf.byteStride) && void 0 !== tf ? tf : nf * Vf.e[ef.componentType];
          return {
            kind: bf,
            data: Lf.bytes,
            offset: null !== (If = ef.byteOffset) && void 0 !== If ? If : 0,
            stride: Ef,
            components: nf,
            glType: ef.componentType,
            isNormalized: ef.normalized
          }
        })),
        If = ff.indices,
        bf = If && hf(If, vf),
        ef = ff.position;
      return new Sf.e(tf, bf, ef.count, ...Nf(ef, tf))
    }
    const Zf = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function xf(ff, tf) {
      const If = tf.attributes.map((ff => {
        let {
          kind: tf,
          data: If,
          size: bf,
          byteOffset: ef,
          byteStride: Lf,
          normalized: nf
        } = ff;
        return {
          kind: tf,
          data: If,
          offset: ef,
          stride: Lf,
          components: bf,
          glType: 5120 + Zf.indexOf(If.constructor),
          isNormalized: nf
        }
      }));
      return new Sf.e(If, tf.indices, tf.totalVertices, ...Nf(ff.position, If))
    }

    function Mf(ff) {
      const tf = ff.lastIndexOf("/");
      return tf < 0 ? ff : ff.substring(tf + 1)
    }

    function Wf(ff) {
      const tf = ff.lastIndexOf("/");
      return tf < 0 ? "" : ff.substring(0, tf + 1)
    }

    function qf(ff) {
      return ff.name || `node${ff.index}`
    }
    const gf = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      pf = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      Ff = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function Hf(ff) {
      var tf, If, bf, ef;
      const Lf = null !== (tf = ff.minFilter) && void 0 !== tf ? tf : 9987;
      return 9729 === (null !== (If = ff.magFilter) && void 0 !== If ? If : 9729) ? null !== (bf = pf[Lf]) && void 0 !== bf ? bf : 3 : null !== (ef = Ff[Lf]) && void 0 !== ef ? ef : 4
    }
    const ft = {
      33071: 0,
      33648: 2
    };

    function tt(ff) {
      var tf;
      return null !== (tf = ft[null !== ff && void 0 !== ff ? ff : 10497]) && void 0 !== tf ? tf : 1
    }

    function It(ff) {
      return 9728 === ff.minFilter || 9729 === ff.minFilter
    }

    function bt(ff) {
      var tf, If, bf;
      const ef = Float64Array.from(null !== (tf = ff.scale) && void 0 !== tf ? tf : [1, 1, 1]);
      return ff.hasCamera && (ef[0] = -1), {
        translation: Float64Array.from(null !== (If = ff.translation) && void 0 !== If ? If : [0, 0, 0]),
        rotation: Float64Array.from(null !== (bf = ff.rotation) && void 0 !== bf ? bf : [0, 0, 0, 1]),
        scale: ef
      }
    }

    function et(ff, tf) {
      let {
        translation: If,
        rotation: bf,
        scale: ef
      } = ff;
      const Lf = new Float32Array(16);
      return (0, Af.b)(ef, 0, bf, 0, If, 0, Lf), tf && (0, Af.k)(Lf, tf, 0, Lf), Lf
    }
    class Lt {
      constructor(ff, tf, If, bf) {
        this.model = ff, this.decode = tf, this.fileInfo = If, this.uniqueRootUrl = bf, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const ef = new Set,
          Lf = (tf, If) => {
            const bf = ff.nodes[tf];
            if (this.parents.has(bf)) throw new Vf.p(`/nodes/${tf}: Invalid recursive node hierarchy`);
            this.parents.set(bf, If);
            const nf = null === bf.mesh ? [] : ff.meshes[bf.mesh].primitives,
              Ef = nf.map((ff => {
                const tf = nf.length > 1;
                return {
                  name: tf ? `${qf(bf)}_primitive${ff.index}` : qf(bf),
                  node: bf,
                  primitive: ff,
                  part: tf,
                  geometry: null
                }
              }));
            this.uses.set(bf, Ef);
            const af = null !== bf.mesh && ef.has(bf.mesh);
            ef.add(bf.mesh), this.own.set(bf, af ? [] : Ef);
            for (const ff of bf.children) Lf(ff, bf)
          };
        for (const nf of ff.rootNodes) Lf(nf, null);
        this.primitives = ff.nodes.flatMap((ff => {
          var tf;
          return null !== (tf = this.own.get(ff)) && void 0 !== tf ? tf : []
        }))
      }
      decodeGeometries() {
        const ff = new Map;
        return Promise.all(this.primitives.map((async tf => {
          const {
            primitive: If
          } = tf, bf = If.draco;
          let ef = bf ? ff.get(bf.bufferView.index) : Promise.resolve(Gf(If));
          ef || (ef = yf(If, this.decode).then((ff => xf(If, ff))), ff.set(bf.bufferView.index, ef)), tf.geometry = await ef
        })))
      }
      parentOf(ff) {
        var tf;
        return null !== (tf = this.parents.get(ff)) && void 0 !== tf ? tf : null
      }
      meshesUnder(ff) {
        const tf = this.model.nodes.filter((ff => this.uses.has(ff)));
        for (const bf of tf) {
          const tf = this.uses.get(bf),
            If = tf.find((tf => tf.name === ff));
          if (If) return 1 === tf.length ? this.subtree(bf) : this.own.get(bf).includes(If) ? [If] : []
        }
        const If = tf.find((tf => 1 !== this.uses.get(tf).length && qf(tf) === ff));
        return If ? this.subtree(If) : null
      }
      subtree(ff) {
        return [...this.own.get(ff), ...ff.children.flatMap((ff => this.subtree(this.model.nodes[ff])))]
      }
      worldMatrix(ff, tf, If) {
        let bf = et(bt(tf ? gf : {}), null);
        const ef = [];
        for (let nf = ff.part ? ff.node : this.parentOf(ff.node); nf; nf = this.parentOf(nf)) ef.unshift(nf);
        for (const nf of ef) bf = et(bt(nf), bf);
        const Lf = bt(ff.part ? {} : ff.node);
        return void 0 !== If && Lf.scale.fill(If), et(Lf, bf)
      }
      floats(ff) {
        const {
          vertexAttributes: tf,
          vertexCount: If
        } = ff.geometry;
        return new Map(tf.map((ff => [ff.kind, (0, Sf.g)(ff, If)])))
      }
      imageUrl(ff) {
        return function(ff, tf, If) {
          let {
            name: bf
          } = tf;
          return `data:${ff}${bf}#image${If}`
        }(this.uniqueRootUrl, this.fileInfo, ff)
      }
      textureDesc(ff, tf) {
        var If;
        let {
          texture: bf,
          transform: ef
        } = ff;
        const {
          sampler: Lf,
          image: nf
        } = this.model.textures[bf], {
          bufferView: Ef,
          mimeType: af,
          name: df
        } = this.model.images[nf], sf = ef && {
          ...ef.offset ? {
            uOffset: ef.offset[0],
            vOffset: ef.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...ef.rotation ? {
            wAng: -ef.rotation
          } : {},
          ...ef.scale ? {
            uScale: ef.scale[0],
            vScale: ef.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(nf),
          noMipmap: It(Lf),
          invertY: !1,
          samplingMode: Hf(Lf),
          data: {
            bytes: Ef.bytes,
            mimeType: af,
            label: df,
            context: `/textures/${bf}`
          },
          sets: {
            wrapU: tt(Lf.wrapS),
            wrapV: tt(Lf.wrapT),
            ...sf,
            coordinatesIndex: null !== (If = null === ef || void 0 === ef ? void 0 : ef.texCoord) && void 0 !== If ? If : 0,
            hasAlpha: tf
          }
        }
      }
    }
    async function nt(ff, tf, If, bf, ef, Lf) {
      let nf = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const Ef = function(ff, tf, If) {
          return "string" !== typeof tf ? {
            url: "",
            rootUrl: ff,
            name: If()
          } : tf ? tf.startsWith("data:") ? {
            url: tf,
            rootUrl: ff,
            name: ""
          } : ff ? {
            url: ff + tf,
            rootUrl: ff,
            name: tf
          } : {
            url: tf,
            rootUrl: Wf(tf),
            name: Mf(tf)
          } : {
            url: ff,
            rootUrl: Wf(ff),
            name: Mf(ff)
          }
        }(If, ff, ef),
        af = {};
      tf.addPendingData(af);
      try {
        const If = Pf(await async function(ff, tf) {
            return "string" !== typeof tf ? tf : ff.url.startsWith("data:") ? (0, Vf.A)(ff.url) : await (0, Vf.D)(ff.url)
          }(Ef, ff)),
          af = new Lt(If, bf, Ef, function(ff, tf) {
            let {
              rootUrl: If,
              name: bf
            } = ff;
            return !If.startsWith("file:") && bf ? If : `${If}${tf()}/`
          }(Ef, ef));
        return await Lf(af), tf.importedMeshesFiles && (tf.loadingPluginName = "bR", nf && tf.importedMeshesFiles.push(Ef.url)), af
      } finally {
        tf.removePendingData(af)
      }
    }
    var Et = If(42761),
      dt = If(42654),
      ct = If(43040);

    function st(ff) {
      if (null === ff || void 0 === ff || !ff.min || !ff.max) return null;
      const [tf, If, bf] = ff.min, [ef, Lf, nf] = ff.max, {
        BoundingInfo: Ef,
        Wk: af
      } = (0, Et.b)();
      return new Ef(new af(tf, If, bf), new af(ef, Lf, nf))
    }

    function Dt(ff) {
      (0, dt.g)(ff) || (ff.geometry && ff.geometry.useBoundingInfoFromGeometry ? ff._updateBoundingInfo() : ff.refreshBoundingInfo(!0, !0))
    }
    class zt {
      constructor(ff, tf) {
        this.ED = ff, this.decode = tf, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(ff) {
        let tf = this.viewData.get(ff.index);
        return tf || (tf = this.bufferData.then((() => ff.bytes)), this.viewData.set(ff.index, tf)), tf
      }
      viewBuffer(ff) {
        let tf = this.viewBuffers.get(ff.index);
        return tf || (tf = this.viewBytes(ff).then((ff => new((0, Et.b)().ks)(this.ED.mC(), ff, !1))), this.viewBuffers.set(ff.index, tf)), tf
      }
      vertexBuffer(ff, tf) {
        const {
          kind: If,
          data: bf
        } = tf, ef = `${ff.index}:${If}`;
        let Lf = this.vertexBuffers.get(ef);
        if (!Lf) {
          const nf = ff.bufferView;
          Lf = nf ? this.viewBuffer(nf).then((ff => this.layoutVertexBuffer(ff, tf))) : Promise.resolve(bf).then((ff => new((0, Et.b)().VertexBuffer)(this.ED.mC(), ff, If, !1))), this.vertexBuffers.set(ef, Lf)
        }
        return Lf
      }
      layoutVertexBuffer(ff, tf) {
        let {
          kind: If,
          offset: bf,
          stride: ef,
          components: Lf,
          glType: nf,
          isNormalized: Ef
        } = tf;
        const af = this.ED.mC();
        return new((0, Et.b)().VertexBuffer)(af, ff, If, !1, void 0, ef, void 0, bf, Lf, nf, Ef, !0, void 0, !0)
      }
      load(ff, tf, If) {
        const bf = (0, dt.g)(If),
          ef = ff => {
            bf || (If._delayInfo = If._delayInfo || [], -1 === If._delayInfo.indexOf(ff) && If._delayInfo.push(ff))
          },
          Lf = tf.draco;
        if (Lf) {
          for (const ff in Lf.attributeIds) ef(ff);
          let nf = this.dracoGeometry.get(Lf.bufferView.index);
          return nf || (nf = this.viewBytes(Lf.bufferView).then((async () => {
            let ef;
            try {
              ef = await yf(tf, this.decode)
            } catch (af) {
              throw new Vf.p(`${ff}: ${af instanceof Error?af.message:String(af)}`)
            }
            const Lf = xf(tf, ef);
            if (bf) return Lf;
            const nf = st(tf.position),
              Ef = new((0, Et.b)().MirroredGeometry)(If.name, this.ED);
            nf && (Ef._boundingInfo = nf, Ef.useBoundingInfoFromGeometry = !0), Lf.indexData && Ef.setIndices(Lf.indexData);
            for (const ff of Lf.vertexAttributes) Ef.setVerticesBuffer(this.layoutVertexBuffer(ff.data, ff), Lf.vertexCount);
            return Ef.link(Lf), Ef
          })), this.dracoGeometry.set(Lf.bufferView.index, nf)), nf
        }
        const nf = [],
          Ef = Gf(tf);
        if (bf) return If.isUnIndexed = !Ef.indexData, If.hasVertexAlpha = (0, ct.i)(tf), Promise.resolve(Ef);
        const af = new((0, Et.b)().MirroredGeometry)(If.name, this.ED),
          {
            indexData: df
          } = Ef;
        df ? nf.push(this.viewBytes(tf.indices.bufferView).then((() => {
          af.setIndices(df)
        }))) : If.isUnIndexed = !0;
        for (const [sf, {
            kind: Df,
            accessor: zf
          }] of tf.attributes.entries()) ef(Df), nf.push(this.vertexBuffer(zf, Ef.vertexAttributes[sf]).then((ff => {
          if ("position" === ff.getKind()) {
            const ff = st(zf);
            ff && (af._boundingInfo = ff, af.useBoundingInfoFromGeometry = !0)
          }
          af.setVerticesBuffer(ff, Ef.vertexCount)
        })));
        return (0, ct.i)(tf) && (If.hasVertexAlpha = !0), Promise.all(nf).then((() => (af.link(Ef), af)))
      }
    }
    var ut, Xt = If(42601),
      ot = If(41730),
      Ct = If(42950),
      wt = If(42541),
      Ut = If(42590),
      Jt = If(3082),
      rt = If(42569);

    function Tt(ff, tf) {
      ff.metadata = ff.metadata || {};
      const If = ff._internalMetadata = ff._internalMetadata || {},
        bf = If.bR = If.bR || {};
      (bf.pointers = bf.pointers || []).push(tf)
    }

    function Ot(ff, tf) {
      if (tf && Object.keys(tf).length > 0) {
        const If = ff.metadata = ff.metadata || {};
        (If.bR = If.bR || {}).extras = tf
      }
    }

    function kt(ff, tf) {
      tf.position = ff.translation ? ot.n.FromArray(ff.translation) : ot.n.Zero(), tf.rotationQuaternion = ff.rotation ? ot.i.FromArray(ff.rotation) : ot.i.Identity(), tf.ps = ff.scale ? ot.n.FromArray(ff.scale) : ot.n.One()
    }
    class Kt {
      constructor(ff, tf) {
        if (this.ED = ff, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, tf) {
          const tf = ff.mC(),
            If = ff.mq.add((() => {
              this.dispose()
            })),
            bf = tf.Gtf.add((() => {
              for (const ff of [...this.geometries, ...this.meshes, ...this.textures]) ff._rebuild()
            }));
          this.release = () => {
            ff.mq.remove(If), tf.Gtf.remove(bf)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const ff of this.meshes) this.ED.Wtf(ff);
          for (const ff of this.materials) this.ED.addMaterial(ff);
          for (const ff of this.geometries) this.ED.addGeometry(ff);
          for (const ff of this.transformNodes) this.ED.addTransformNode(ff);
          for (const ff of this.textures) this.ED.addTexture(ff)
        }
      }
      dispose() {
        var ff;
        for (const tf of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const ff of tf.slice()) ff.dispose();
          tf.length = 0
        }
        null === (ff = this.release) || void 0 === ff || ff.call(this), this.release = null
      }
    }
    class lt {
      constructor(ff, tf, If, bf, ef, Lf, nf) {
        this.asset = ff, this.ED = tf, this.tree = If, this.geometryData = ef, this.materials = Lf, this.lite = nf, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = bf ? If : null
      }
      create(ff) {
        if (this.lite) return ff();
        const tf = this.ED;
        tf._blockEntityCollection = !!this.container;
        try {
          const tf = ff();
          return this.container && (tf._parentContainer = this.container), tf
        } finally {
          tf._blockEntityCollection = !1
        }
      }
      node(ff, tf) {
        return this.create((() => this.lite ? tf ? (0, Ct.b)(this.lite, ff) : (0, Ct.g)(this.lite, ff) : tf ? new((0, Et.b)().Mesh)(ff, this.ED) : new((0, Et.b)().TransformNode)(ff, this.ED)))
      }
      async load() {
        var ff;
        this.asset.model.json.nodes && this.createRoot();
        const tf = this.lite ? null : this.ED,
          If = null !== (ff = null === tf || void 0 === tf ? void 0 : tf.blockMaterialDirtyMechanism) && void 0 !== ff && ff;
        let bf;
        tf && (tf.blockMaterialDirtyMechanism = !0);
        try {
          bf = this.loadScene()
        } finally {
          null === tf || void 0 === tf || tf._forceBlockMaterialDirtyMechanism(If)
        }
        await bf;
        const {
          root: ef,
          tree: Lf
        } = this;
        ef && (ef.XT(!0), Lf.meshes.push(ef), Lf.rootNodes.push(ef));
        for (const Ef of this.asset.model.nodes) {
          const ff = this.nodeObjects.get(Ef.index);
          ff && ["TransformNode", "LiteNode"].includes(ff.getClassName()) && Lf.transformNodes.push(ff);
          for (const tf of null !== (nf = this.nodePrimitives.get(Ef.index)) && void 0 !== nf ? nf : []) {
            var nf;
            Lf.meshes.push(tf);
            const ff = tf.geometry;
            ff && !Lf.geometries.includes(ff) && Lf.geometries.push(ff)
          }
        }
      }
      createRoot() {
        const ff = this.node("__root__", !0);
        this.root = ff, ff.XT(!1), this.ED.useRightHandedSystem || kt(gf, ff)
      }
      loadScene() {
        const ff = [];
        for (const tf of this.asset.model.rootNodes) ff.push(this.loadNode(this.asset.model.nodes[tf], (ff => {
          ff.parent = this.root
        })));
        return ff.push(Promise.resolve()), Promise.all(ff).then((() => {}))
      }
      loadNode(ff, tf) {
        const If = `/nodes/${ff.index}`,
          bf = [],
          ef = ef => {
            if (Tt(ef, If), kt(ff, ef), ff.hasCamera && !this.ED.useRightHandedSystem) {
              const {
                ps: ff
              } = ef;
              ff.set(-1, ff.y, ff.z)
            }
            for (const tf of ff.children) bf.push(this.loadNode(this.asset.model.nodes[tf], (ff => {
              ff.parent = ef
            })));
            (If => {
              Ot(If, ff.extras), tf(If)
            })(ef)
          };
        if (null === ff.mesh) {
          const tf = this.node(qf(ff), !1);
          this.nodeObjects.set(ff.index, tf), ef(tf)
        } else {
          const tf = this.asset.model.meshes[ff.mesh];
          bf.push(this.loadMesh(`/meshes/${tf.index}`, ff, tf, ef))
        }
        return Promise.all(bf).then((() => {
          for (const If of null !== (tf = this.nodePrimitives.get(ff.index)) && void 0 !== tf ? tf : []) {
            var tf;
            Dt(If)
          }
          return this.nodeObjects.get(ff.index)
        }))
      }
      loadMesh(ff, tf, If, bf) {
        const ef = [],
          Lf = qf(tf);
        if (1 === If.primitives.length) {
          const bf = If.primitives[0];
          ef.push(this.loadPrimitive(`${ff}/primitives/${bf.index}`, Lf, bf, (ff => {
            this.nodeObjects.set(tf.index, ff), this.nodePrimitives.set(tf.index, [ff])
          })))
        } else {
          const bf = this.node(Lf, !1);
          this.nodeObjects.set(tf.index, bf);
          const nf = [];
          this.nodePrimitives.set(tf.index, nf);
          for (const tf of If.primitives) ef.push(this.loadPrimitive(`${ff}/primitives/${tf.index}`, `${Lf}_primitive${tf.index}`, tf, (ff => {
            ff.parent = bf, nf.push(ff)
          })))
        }
        const nf = this.nodeObjects.get(tf.index);
        return bf(nf), Promise.all(ef).then((() => nf))
      }
      loadPrimitive(ff, tf, If, bf) {
        const ef = [],
          Lf = this.node(tf, !0);
        if (Lf.sideOrientation = this.ED.useRightHandedSystem ? wt.e.CounterClockWiseSideOrientation : wt.e.ClockWiseSideOrientation, ef.push(this.geometryData.load(ff, If, Lf).then((ff => {
            if ((0, dt.g)(Lf)) {
              var tf, If;
              const bf = ff;
              Lf.replaceModel(bf, Int32Array.of(0, null !== (tf = null === (If = bf.indexData) || void 0 === If ? void 0 : If.length) && void 0 !== tf ? tf : bf.vertexCount, 0, bf.vertexCount))
            } else this.create((() => (ff.applyToMesh(Lf), ff)))
          }))), this.materials) {
          const ff = 0 === If.mode ? wt.e.PointListDrawMode : wt.e.TriangleFillMode,
            tf = null === If.material ? null : this.asset.model.materials[If.material];
          ef.push(this.loadMaterial(tf, ff, (ff => {
            Lf.material = ff
          })))
        }
        return Tt(Lf, ff), bf(Lf), Promise.all(ef).then((() => Lf))
      }
      loadMaterial(ff, tf, If) {
        var bf;
        const ef = `${null!==(bf=null===ff||void 0===ff?void 0:ff.index)&&void 0!==bf?bf:"default"}:${tf}`;
        let Lf = this.materialData.get(ef);
        return Lf || (Lf = this.createMaterial(ff, tf), this.materialData.set(ef, Lf)), If(Lf.material), Lf.promise
      }
      createMaterial(ff, tf) {
        const If = ff ? ff.name || `material${ff.index}` : "__GLTFLoader._default",
          {
            style: bf,
            unlit: ef
          } = this.materials;
        let Lf;
        const nf = this.create((() => {
          const nf = (0, rt.c)({
            name: If,
            ED: this.ED,
            sets: {
              ...(0, ct.e)(this.asset, ff, bf, ef),
              fillMode: tf
            },
            unrendered: !0
          });
          return Lf = nf.model, nf.mirror
        }));
        let Ef = Promise.resolve();
        if (ff) {
          const tf = `/materials/${ff.index}`,
            bf = Lf.diffuseTexture;
          if (bf && !bf.mirror) Ef = new Promise((ff => setTimeout(ff)));
          else if (bf) {
            const ef = bf.mirror;
            ef._parentContainer = this.container, ef.name = `${If} (Base Color)`, Tt(ef, `${tf}${ff.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(ef), Ef = (0, Ut.h)(bf)
          }
          Ot(nf, ff.extras), Tt(nf, tf)
        }
        return this.tree.materials.push(nf), {
          material: nf,
          promise: Ef
        }
      }
    }

    function Bt() {
      Xt.c.dracoDecodes = Of.decodes, Xt.c.dracoWorkersStarted = Of.workersStarted, Xt.c.dracoMostWorkers = Of.mostWorkers
    }
    async function Qt(ff, tf, If, ef, Lf) {
      try {
        return await async function(ff, tf, If, ef, Lf, nf) {
          var Ef;
          let af;
          const df = null === (Ef = (0, Jt.i)()) || void 0 === Ef ? void 0 : Ef.Hs,
            sf = null !== df && void 0 !== df && df.qB && tf === df.pW() ? df : null,
            Df = Lf && !sf;
          return await nt(ff, tf, If, ef, bf.b, (ff => (af = new Kt(tf, Df), new lt(ff, tf, af, Df, new zt(tf, ef), nf, sf).load())), !Lf), af
        }(ff, tf, If, Yf, ef, Lf)
      } finally {
        Bt()
      }
    }
    async function Yt(ff, tf, If, ef) {
      try {
        return await nt(ff, tf, If, Yf, bf.b, (ff => ef(ff, new zt(tf, Yf))))
      } finally {
        Bt()
      }
    }
    ut = Ef, wf || (wf = {
      scriptUrl: new URL(ut.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(ut.wasmBinaryUrl, location.href).href
    })
  },
  39537: ff => {
    ff.exports = function(ff, tf, If, bf) {
      var ef = self || window;
      try {
        try {
          var Lf;
          try {
            Lf = new ef.Blob([ff])
          } catch (df) {
            (Lf = new(ef.BlobBuilder || ef.WebKitBlobBuilder || ef.MozBlobBuilder || ef.MSBlobBuilder)).append(ff), Lf = Lf.getBlob()
          }
          var nf = ef.URL || ef.webkitURL,
            Ef = nf.createObjectURL(Lf),
            af = new ef[tf](Ef, If);
          return nf.revokeObjectURL(Ef), af
        } catch (df) {
          return new ef[tf]("data:application/javascript,".concat(encodeURIComponent(ff)), If)
        }
      } catch (df) {
        if (!bf) throw Error("Inline worker is not supported");
        return new ef[tf](bf, If)
      }
    }
  },
  63970: (ff, tf, If) => {
    ff.exports = If.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  63979: (ff, tf, If) => {
    ff.exports = If.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);