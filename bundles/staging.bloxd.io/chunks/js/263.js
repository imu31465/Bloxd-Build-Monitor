export const id = 263;
export const ids = [263];
export const modules = {
  56425: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      loadGlbAsset: () => Wj,
      loadGlbTree: () => bj
    });
    var fs = xs(41150),
      Bs = xs(803),
      Gs = xs(1437);

    function Ys(ss) {
      return (0, Bs.isDiscordClient)() ? `https://${Gs.b.discordDomain}/${ss.href}` : ss.href
    }
    const Xs = {
      scriptUrl: Ys(new xs.U(xs(56433))),
      wasmBinaryUrl: Ys(new xs.U(xs(56435)))
    };
    var rs = xs(2827),
      Es = xs(38859),
      qs = xs.n(Es);

    function Ns() {
      return qs()('(()=>{class ss extends Error{}function ds(ds,xs){const fs=ds._malloc(xs);if(0===fs)throw new ss(`Draco: the decoder\'s heap refused ${xs} bytes`);return fs}function xs(xs,fs,Bs,Gs){let Ys=null,Xs=null,rs=null;try{Ys=new xs.Decoder,Xs=new xs.DecoderBuffer,Xs.Init(fs,fs.byteLength);let Es=0;const qs=Ys.GetEncodedGeometryType(Xs);if(qs===xs.TRIANGULAR_MESH){const ds=new xs.Mesh;rs=ds;const fs=Ys.DecodeBufferToMesh(Xs,ds);if(!fs.ok()||0===ds.ptr)throw new ss(fs.error_msg());Es=3*ds.num_faces()}else{if(qs!==xs.POINT_CLOUD)throw new ss(`Draco: Cannot decode invalid geometry type ${qs}`);{const ds=new xs.PointCloud;rs=ds;const fs=Ys.DecodeBufferToPointCloud(Xs,ds);if(!fs.ok()||!ds.ptr)throw new ss(fs.error_msg())}}const Ns=rs.num_points();if(Ns!==Gs.vertices||Es!==Gs.indices)throw new ss(`Draco: decoded ${Ns} vertices and ${Es} indices, the accessors declare ${Gs.vertices} and ${Gs.indices}`);const Ks=function(ss){return{[ss.DT_FLOAT32]:Float32Array,[ss.DT_INT8]:Int8Array,[ss.DT_INT16]:Int16Array,[ss.DT_INT32]:Int32Array,[ss.DT_UINT8]:Uint8Array,[ss.DT_UINT16]:Uint16Array,[ss.DT_UINT32]:Uint32Array}}(xs),ws=[];for(const ds of Object.keys(Bs)){const xs=Bs[ds],fs=Gs.components[ds],Xs=Ys.GetAttributeByUniqueId(rs,xs);if(!Xs||0===Xs.ptr)throw new ss(`Draco: no attribute with id ${xs} (${ds})`);const Es=Xs.data_type();if(!Ks[Es])throw new ss(`Draco: Cannot decode invalid data type ${Es}`);if(Xs.num_components()!==fs)throw new ss(`Draco: ${ds} decodes to ${Xs.num_components()} components, its accessor declares ${fs}`);ws.push([ds,Xs,Ks[Es]])}let Ls=null;if(qs===xs.TRIANGULAR_MESH){const ss=4*Es,fs=ds(xs,ss);try{Ys.GetTrianglesUInt32Array(rs,ss,fs),Ls=new Uint32Array(Es),Ls.set(new Uint32Array(xs.HEAPF32.buffer,fs,Es))}finally{xs._free(fs)}}const Vs=[];for(const[ss,fs,Bs]of ws){const Gs=fs.num_components(),Xs=Ns*Gs,Es=Xs*Bs.BYTES_PER_ELEMENT,qs=ds(xs,Es);try{Ys.GetAttributeDataArrayForAllPoints(rs,fs,fs.data_type(),Es,qs),Vs.push({kind:ss,data:new Bs(xs.HEAPF32.buffer,qs,Xs).slice(),size:Gs,byteOffset:fs.byte_offset(),byteStride:fs.byte_stride(),normalized:fs.normalized()})}finally{xs._free(qs)}}return{indices:Ls,attributes:Vs,totalVertices:Ns}}finally{rs&&xs.destroy(rs),Xs&&xs.destroy(Xs),Ys&&xs.destroy(Ys)}}const fs=self;let Bs=null;self.onmessage=ss=>{let{data:ds}=ss;if("init"===ds.id){try{importScripts(ds.url),Bs=DracoDecoderModule({wasmBinary:ds.wasmBinary}),fs.postMessage({id:"initDone"})}catch(Es){fs.postMessage({id:"initError",message:Es instanceof Error?Es.message:String(Es)})}return}const{seq:Gs,data:Ys,attributeIds:Xs,expected:rs}=ds;Bs?Bs.then((ss=>{try{const ds=xs(ss,Ys,Xs,rs),Bs=ds.attributes.map((ss=>ss.data.buffer));ds.indices&&Bs.push(ds.indices.buffer),fs.postMessage({id:"decoded",seq:Gs,...ds},Bs)}catch(Es){fs.postMessage({id:"decodeError",seq:Gs,message:Es instanceof Error?Es.message:String(Es)})}}),(ss=>{fs.postMessage({id:"decodeError",seq:Gs,message:ss instanceof Error?ss.message:String(ss)})})):fs.postMessage({id:"decodeError",seq:Gs,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, xs.p + "dracoDecode.worker.e1c4f26a.worker.js")
    }
    var Ks = xs(117),
      ws = xs(5758),
      Ls = xs(970);
    const Vs = 2;
    const Fs = 1e3;
    let is = null,
      Os = null;
    const ps = [],
      us = [];
    let gs = 0;
    const es = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let Rs = null;

    function Ss() {
      if (!is) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: ss,
        wasmBinaryUrl: ds
      } = is;
      return Os ??= (0, rs.M)(ds), Os.catch((() => {
        Os = null
      })), es.workersStarted++, Promise.all([Os, (0, Ls.i)()]).then((ds => {
        let [xs] = ds;
        return new Promise(((ds, fs) => {
          const Bs = new Ns;
          Bs.onerror = ss => {
            Bs.onmessage = null, Bs.onerror = null, Bs.terminate(), fs(new Error("Draco: the decode worker failed to start" + (ss.message ? `: ${ss.message}` : " (its script did not load)")))
          }, Bs.onmessage = ss => {
            let {
              data: xs
            } = ss;
            Bs.onmessage = null, Bs.onerror = null, "initDone" === xs.id ? ds(Bs) : (Bs.terminate(), fs(new Error(`Draco: ${"initError"===xs.id?xs.message:"the worker did not start"}`)))
          };
          const Gs = xs.slice().buffer,
            Ys = {
              id: "init",
              url: ss,
              wasmBinary: Gs
            };
          Bs.postMessage(Ys, [Gs])
        }))
      }))
    }

    function bs(ss) {
      const ds = ps.indexOf(ss); - 1 !== ds && ps.splice(ds, 1);
      const xs = us.shift();
      xs && cs(xs)
    }

    function Ws(ss, ds) {
      ss.busy = !0, ss.releaseTimer && (clearTimeout(ss.releaseTimer), ss.releaseTimer = null);
      ss.worker.then((xs => {
        const fs = gs++;
        xs.onmessage = Bs => {
          let {
            data: Gs
          } = Bs;
          if (("decoded" === Gs.id || "decodeError" === Gs.id) && Gs.seq === fs) {
            if (xs.onmessage = null, xs.onerror = null, "decoded" === Gs.id) return es.decodes++, ds.resolve({
              indices: Gs.indices,
              attributes: Gs.attributes,
              totalVertices: Gs.totalVertices
            }), void(() => {
              const ds = us.shift();
              ds ? Ws(ss, ds) : (ss.busy = !1, ss.releaseTimer = setTimeout((() => {
                const ds = ps.indexOf(ss); - 1 !== ds && ps.splice(ds, 1), ss.worker.then((ss => {
                  ss.terminate()
                }))
              }), Fs))
            })();
            xs.terminate(), ds.reject(new Error(Gs.message)), bs(ss)
          }
        }, xs.onerror = fs => {
          xs.onmessage = null, xs.onerror = null, xs.terminate(), ds.reject(new Error(`Draco: the decode worker failed: ${fs.message}`)), bs(ss)
        };
        const Bs = {
          id: "decode",
          seq: fs,
          data: ds.data,
          attributeIds: ds.attributeIds,
          expected: ds.expected
        };
        xs.postMessage(Bs, [ds.data.buffer])
      }), (xs => {
        ds.reject(xs instanceof Error ? xs : new Error(String(xs))), bs(ss)
      }))
    }

    function cs(ss) {
      const ds = ps.find((ss => !ss.busy));
      if (ds) Ws(ds, ss);
      else {
        if (Rs ??= (0, ws.h)() ? 1 : function(ss, ds) {
            const xs = ss ? Math.max(1, Math.min(Math.floor(.5 * ss), 4)) : 1;
            return ds ? Math.min(xs, Vs) : xs
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, Ks.isMobile)()), ps.length < Rs) {
          const ds = {
            worker: Ss(),
            busy: !0,
            releaseTimer: null
          };
          return ps.push(ds), es.mostWorkers = Math.max(es.mostWorkers, ps.length), void Ws(ds, ss)
        }
        us.push(ss)
      }
    }

    function Hs(ss, ds, xs) {
      return new Promise(((fs, Bs) => {
        cs({
          data: new Int8Array(ss.buffer, ss.byteOffset, ss.byteLength).slice(),
          attributeIds: ds,
          expected: xs,
          resolve: fs,
          reject: Bs
        })
      }))
    }
    var vs = xs(40565),
      Us = xs(40569),
      Ts = xs(36908),
      ys = xs(36905);
    const Zs = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Cs(ss) {
      const ds = (0, ys.i)(ss.byteLength);
      if (ds) throw new Ts.l(ds);
      const {
        json: xs,
        bin: fs
      } = (0, Ts.z)(ss), Bs = (0, ys.f)(xs, fs);
      if (Bs) throw new Ts.l(Bs);
      try {
        return function(ss, ds) {
          var xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs;
          const is = new Map,
            Os = xs => {
              let fs = is.get(xs);
              if (!fs) {
                var Bs;
                const Gs = ss.bufferViews[xs],
                  Ys = null !== (Bs = Gs.byteOffset) && void 0 !== Bs ? Bs : 0;
                fs = {
                  index: xs,
                  bytes: ds.subarray(Ys, Ys + Gs.byteLength),
                  byteStride: Gs.byteStride
                }, is.set(xs, fs)
              }
              return fs
            },
            ps = new Map,
            us = ds => {
              let xs = ps.get(ds);
              if (!xs) {
                var fs;
                const Bs = ss.accessors[ds];
                xs = {
                  index: ds,
                  count: Bs.count,
                  type: Bs.type,
                  numComponents: Ts.n[Bs.type],
                  componentType: Bs.componentType,
                  normalized: null !== (fs = Bs.normalized) && void 0 !== fs && fs,
                  byteOffset: Bs.byteOffset,
                  bufferView: void 0 === Bs.bufferView ? null : Os(Bs.bufferView),
                  min: Bs.min,
                  max: Bs.max
                }, ps.set(ds, xs)
              }
              return xs
            },
            gs = null !== (xs = null === (fs = ss.extensionsUsed) || void 0 === fs ? void 0 : fs.includes("KHR_draco_mesh_compression")) && void 0 !== xs && xs,
            es = (null !== (Bs = ss.meshes) && void 0 !== Bs ? Bs : []).map(((ds, xs) => {
              const fs = ds.primitives.map(((ds, xs) => {
                var fs, Bs, Gs;
                const Ys = gs ? null === (fs = ds.extensions) || void 0 === fs ? void 0 : fs.KHR_draco_mesh_compression : void 0;
                let Xs = null;
                const rs = [];
                if (Ys) {
                  const xs = {
                    vertices: ss.accessors[ds.attributes.POSITION].count,
                    indices: void 0 === ds.indices ? 0 : ss.accessors[ds.indices].count,
                    components: {}
                  };
                  Xs = {
                    bufferView: Os(Ys.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: xs
                  };
                  for (const [fs, Bs] of Ts.f) {
                    const Gs = Ys.attributes[fs];
                    if (void 0 === Gs) continue;
                    Xs.attributeIds[Bs] = Gs;
                    const rs = ds.attributes[fs];
                    var Es;
                    if (void 0 !== rs) Xs.normalized[Bs] = null !== (Es = ss.accessors[rs].normalized) && void 0 !== Es && Es, xs.components[Bs] = Ts.n[ss.accessors[rs].type]
                  }
                } else
                  for (const [ss, qs] of Ts.f) {
                    const xs = ds.attributes[ss];
                    void 0 !== xs && rs.push({
                      semantic: ss,
                      kind: qs,
                      accessor: us(xs)
                    })
                  }
                return {
                  index: xs,
                  mode: null !== (Bs = ds.mode) && void 0 !== Bs ? Bs : 4,
                  attributes: rs,
                  indices: Ys || void 0 === ds.indices ? null : us(ds.indices),
                  position: void 0 === ds.attributes.POSITION ? null : us(ds.attributes.POSITION),
                  material: null !== (Gs = ds.material) && void 0 !== Gs ? Gs : null,
                  draco: Xs
                }
              }));
              return {
                index: xs,
                name: ds.name,
                primitives: fs,
                extras: ds.extras
              }
            })),
            Rs = (null !== (Gs = ss.nodes) && void 0 !== Gs ? Gs : []).map(((ss, ds) => {
              var xs, fs;
              return {
                index: ds,
                name: ss.name,
                children: null !== (xs = ss.children) && void 0 !== xs ? xs : [],
                mesh: null !== (fs = ss.mesh) && void 0 !== fs ? fs : null,
                translation: ss.translation,
                rotation: ss.rotation,
                scale: ss.scale,
                hasCamera: void 0 !== ss.camera,
                extras: ss.extras
              }
            })),
            Ss = null !== (Ys = null === (Xs = ss.extensionsUsed) || void 0 === Xs ? void 0 : Xs.includes("KHR_materials_unlit")) && void 0 !== Ys && Ys,
            bs = null !== (rs = null === (Es = ss.extensionsUsed) || void 0 === Es ? void 0 : Es.includes("KHR_texture_transform")) && void 0 !== rs && rs,
            Ws = (null !== (qs = ss.materials) && void 0 !== qs ? qs : []).map(((ss, ds) => {
              var xs, fs, Bs, Gs;
              const Ys = ss.pbrMetallicRoughness,
                Xs = null === Ys || void 0 === Ys ? void 0 : Ys.baseColorTexture;
              return {
                index: ds,
                name: ss.name,
                extras: ss.extras,
                unlit: Ss && void 0 !== (null === (xs = ss.extensions) || void 0 === xs ? void 0 : xs.KHR_materials_unlit),
                pbr: Ys ? {
                  baseColorFactor: Ys.baseColorFactor,
                  metallicFactor: Ys.metallicFactor,
                  roughnessFactor: Ys.roughnessFactor
                } : null,
                baseColorTexture: Xs ? {
                  texture: Xs.index,
                  transform: bs && (null === (fs = Xs.extensions) || void 0 === fs ? void 0 : fs.KHR_texture_transform) || null
                } : null,
                emissiveFactor: ss.emissiveFactor,
                alphaMode: null !== (Bs = ss.alphaMode) && void 0 !== Bs ? Bs : "OPAQUE",
                alphaCutoff: ss.alphaCutoff,
                doubleSided: null !== (Gs = ss.doubleSided) && void 0 !== Gs && Gs
              }
            })),
            cs = (null !== (Ns = ss.textures) && void 0 !== Ns ? Ns : []).map(((ds, xs) => {
              var fs, Bs;
              const Gs = void 0 === ds.sampler ? Zs : {
                index: ds.sampler,
                ...null === (fs = ss.samplers) || void 0 === fs ? void 0 : fs[ds.sampler]
              };
              return {
                index: xs,
                sampler: {
                  index: Gs.index,
                  magFilter: Gs.magFilter,
                  minFilter: Gs.minFilter,
                  wrapS: Gs.wrapS,
                  wrapT: Gs.wrapT
                },
                image: null !== (Bs = ds.source) && void 0 !== Bs ? Bs : -1
              }
            })),
            Hs = (null !== (Ks = ss.images) && void 0 !== Ks ? Ks : []).map(((ss, ds) => ({
              index: ds,
              name: ss.name,
              mimeType: ss.mimeType,
              bufferView: Os(ss.bufferView)
            }))),
            vs = null !== (ws = (0, Ts.y)(ss)) && void 0 !== ws ? ws : 0;
          return {
            json: ss,
            rootNodes: null !== (Ls = null === (Vs = ss.scenes) || void 0 === Vs || null === (Fs = Vs[vs]) || void 0 === Fs ? void 0 : Fs.nodes) && void 0 !== Ls ? Ls : [],
            nodes: Rs,
            meshes: es,
            materials: Ws,
            textures: cs,
            images: Hs
          }
        }(xs, fs)
      } catch (Gs) {
        throw Gs instanceof Ts.h ? Gs : new Ts.h(`reading the GLB failed: ${Gs instanceof Error?Gs.message:String(Gs)}`)
      }
    }
    async function As(ss, ds) {
      var xs, fs;
      const Bs = ss.draco;
      if (!Bs) throw new Ts.h("not a Draco primitive");
      let Gs;
      try {
        Gs = await ds(Bs.bufferView.bytes, Bs.attributeIds, Bs.expected)
      } catch (Es) {
        throw new Ts.h(`Draco decoding failed: ${Es instanceof Error?Es.message:String(Es)}`)
      }
      const {
        vertices: Ys,
        indices: Xs,
        components: rs
      } = Bs.expected;
      if (Gs.totalVertices !== Ys || (null !== (xs = null === (fs = Gs.indices) || void 0 === fs ? void 0 : fs.length) && void 0 !== xs ? xs : 0) !== Xs || Gs.attributes.some((ss => ss.size !== rs[ss.kind] || ss.data.length !== Ys * ss.size))) throw new Ts.h("Draco decoding gave other counts than the accessors declare");
      for (const qs of Gs.attributes) {
        const ss = Bs.normalized[qs.kind];
        void 0 !== ss && (qs.normalized = ss)
      }
      return Gs
    }
    const zs = new WeakMap;

    function as(ss, ds) {
      var xs;
      const fs = null !== (xs = zs.get(ss)) && void 0 !== xs ? xs : ds(ss);
      return zs.set(ss, fs), fs
    }

    function ls(ss) {
      const ds = ss.bufferView,
        xs = 5125 === ss.componentType ? Uint32Array : Uint16Array,
        fs = ds.bytes.buffer,
        Bs = ds.bytes.byteOffset + (ss.byteOffset || 0);
      return Bs % xs.BYTES_PER_ELEMENT !== 0 ? new xs(fs.slice(Bs, Bs + ss.count * xs.BYTES_PER_ELEMENT), 0) : new xs(fs, Bs, ss.count)
    }

    function os(ss, ds) {
      if (ss.min && ss.max) return [new Float64Array(ss.min), new Float64Array(ss.max)];
      const xs = ds.find((ss => {
          let {
            kind: ds
          } = ss;
          return "position" === ds
        })),
        fs = xs ? (0, Us.i)(xs, ss.count) : new Float32Array(0);
      return (0, Us.r)(fs.length / 3, ((ss, ds) => fs[3 * ss + ds]))
    }

    function ms(ss) {
      const ds = ss.attributes.map((ss => {
          var ds, xs;
          let {
            kind: fs,
            accessor: Bs
          } = ss;
          const {
            bufferView: Gs,
            numComponents: Ys
          } = Bs;
          if (!Gs) {
            return {
              kind: fs,
              data: as(Bs, (() => new Float32Array(Ys * Bs.count))),
              offset: 0,
              stride: 4 * Ys,
              components: Ys,
              glType: 5126,
              isNormalized: !1
            }
          }
          const Xs = null !== (ds = Gs.byteStride) && void 0 !== ds ? ds : Ys * Ts.c[Bs.componentType];
          return {
            kind: fs,
            data: Gs.bytes,
            offset: null !== (xs = Bs.byteOffset) && void 0 !== xs ? xs : 0,
            stride: Xs,
            components: Ys,
            glType: Bs.componentType,
            isNormalized: Bs.normalized
          }
        })),
        xs = ss.indices,
        fs = xs && as(xs, ls),
        Bs = ss.position;
      return new Us.f(ds, fs, Bs.count, ...os(Bs, ds))
    }
    const Is = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function Qs(ss, ds) {
      const xs = ds.attributes.map((ss => {
        let {
          kind: ds,
          data: xs,
          size: fs,
          byteOffset: Bs,
          byteStride: Gs,
          normalized: Ys
        } = ss;
        return {
          kind: ds,
          data: xs,
          offset: Bs,
          stride: Gs,
          components: fs,
          glType: 5120 + Is.indexOf(xs.constructor),
          isNormalized: Ys
        }
      }));
      return new Us.f(xs, ds.indices, ds.totalVertices, ...os(ss.position, xs))
    }

    function ks(ss) {
      const ds = ss.lastIndexOf("/");
      return ds < 0 ? ss : ss.substring(ds + 1)
    }

    function Ps(ss) {
      const ds = ss.lastIndexOf("/");
      return ds < 0 ? "" : ss.substring(0, ds + 1)
    }

    function ns(ss) {
      return ss.name || `node${ss.index}`
    }
    const Ms = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      ts = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      hs = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function Ds(ss) {
      var ds, xs, fs, Bs;
      const Gs = null !== (ds = ss.minFilter) && void 0 !== ds ? ds : 9987;
      return 9729 === (null !== (xs = ss.magFilter) && void 0 !== xs ? xs : 9729) ? null !== (fs = ts[Gs]) && void 0 !== fs ? fs : 3 : null !== (Bs = hs[Gs]) && void 0 !== Bs ? Bs : 4
    }
    const sj = {
      33071: 0,
      33648: 2
    };

    function jj(ss) {
      var ds;
      return null !== (ds = sj[null !== ss && void 0 !== ss ? ss : 10497]) && void 0 !== ds ? ds : 1
    }

    function dj(ss) {
      return 9728 === ss.minFilter || 9729 === ss.minFilter
    }

    function xj(ss) {
      var ds, xs, fs;
      const Bs = Float64Array.from(null !== (ds = ss.scale) && void 0 !== ds ? ds : [1, 1, 1]);
      return ss.hasCamera && (Bs[0] = -1), {
        translation: Float64Array.from(null !== (xs = ss.translation) && void 0 !== xs ? xs : [0, 0, 0]),
        rotation: Float64Array.from(null !== (fs = ss.rotation) && void 0 !== fs ? fs : [0, 0, 0, 1]),
        scale: Bs
      }
    }

    function fj(ss, ds) {
      let {
        translation: xs,
        rotation: fs,
        scale: Bs
      } = ss;
      const Gs = new Float32Array(16);
      return (0, vs.c)(Bs, 0, fs, 0, xs, 0, Gs), ds && (0, vs.r)(Gs, ds, 0, Gs), Gs
    }
    class Jj {
      constructor(ss, ds, xs, fs) {
        this.model = ss, this.decode = ds, this.fileInfo = xs, this.uniqueRootUrl = fs, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const Bs = new Set,
          Gs = (ds, xs) => {
            const fs = ss.nodes[ds];
            if (this.parents.has(fs)) throw new Ts.h(`/nodes/${ds}: Invalid recursive node hierarchy`);
            this.parents.set(fs, xs);
            const Ys = null === fs.mesh ? [] : ss.meshes[fs.mesh].primitives,
              Xs = Ys.map((ss => {
                const ds = Ys.length > 1;
                return {
                  name: ds ? `${ns(fs)}_primitive${ss.index}` : ns(fs),
                  node: fs,
                  primitive: ss,
                  part: ds,
                  geometry: null
                }
              }));
            this.uses.set(fs, Xs);
            const rs = null !== fs.mesh && Bs.has(fs.mesh);
            Bs.add(fs.mesh), this.own.set(fs, rs ? [] : Xs);
            for (const ss of fs.children) Gs(ss, fs)
          };
        for (const Ys of ss.rootNodes) Gs(Ys, null);
        this.primitives = ss.nodes.flatMap((ss => {
          var ds;
          return null !== (ds = this.own.get(ss)) && void 0 !== ds ? ds : []
        }))
      }
      decodeGeometries() {
        const ss = new Map;
        return Promise.all(this.primitives.map((async ds => {
          const {
            primitive: xs
          } = ds, fs = xs.draco;
          let Bs = fs ? ss.get(fs.bufferView.index) : Promise.resolve(ms(xs));
          Bs || (Bs = As(xs, this.decode).then((ss => Qs(xs, ss))), ss.set(fs.bufferView.index, Bs)), ds.geometry = await Bs
        })))
      }
      parentOf(ss) {
        var ds;
        return null !== (ds = this.parents.get(ss)) && void 0 !== ds ? ds : null
      }
      meshesUnder(ss) {
        const ds = this.model.nodes.filter((ss => this.uses.has(ss)));
        for (const fs of ds) {
          const ds = this.uses.get(fs),
            xs = ds.find((ds => ds.name === ss));
          if (xs) return 1 === ds.length ? this.subtree(fs) : this.own.get(fs).includes(xs) ? [xs] : []
        }
        const xs = ds.find((ds => 1 !== this.uses.get(ds).length && ns(ds) === ss));
        return xs ? this.subtree(xs) : null
      }
      subtree(ss) {
        return [...this.own.get(ss), ...ss.children.flatMap((ss => this.subtree(this.model.nodes[ss])))]
      }
      worldMatrix(ss, ds, xs) {
        let fs = fj(xj(ds ? Ms : {}), null);
        const Bs = [];
        for (let Ys = ss.part ? ss.node : this.parentOf(ss.node); Ys; Ys = this.parentOf(Ys)) Bs.unshift(Ys);
        for (const Ys of Bs) fs = fj(xj(Ys), fs);
        const Gs = xj(ss.part ? {} : ss.node);
        return void 0 !== xs && Gs.scale.fill(xs), fj(Gs, fs)
      }
      floats(ss) {
        const {
          vertexAttributes: ds,
          vertexCount: xs
        } = ss.geometry;
        return new Map(ds.map((ss => [ss.kind, (0, Us.i)(ss, xs)])))
      }
      imageUrl(ss) {
        return function(ss, ds, xs) {
          let {
            name: fs
          } = ds;
          return `data:${ss}${fs}#image${xs}`
        }(this.uniqueRootUrl, this.fileInfo, ss)
      }
      textureDesc(ss, ds) {
        var xs;
        let {
          texture: fs,
          transform: Bs
        } = ss;
        const {
          sampler: Gs,
          image: Ys
        } = this.model.textures[fs], {
          bufferView: Xs,
          mimeType: rs,
          name: Es
        } = this.model.images[Ys], qs = Bs && {
          ...Bs.offset ? {
            uOffset: Bs.offset[0],
            vOffset: Bs.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...Bs.rotation ? {
            wAng: -Bs.rotation
          } : {},
          ...Bs.scale ? {
            uScale: Bs.scale[0],
            vScale: Bs.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Ys),
          noMipmap: dj(Gs),
          invertY: !1,
          samplingMode: Ds(Gs),
          data: {
            bytes: Xs.bytes,
            mimeType: rs,
            label: Es,
            context: `/textures/${fs}`
          },
          sets: {
            wrapU: jj(Gs.wrapS),
            wrapV: jj(Gs.wrapT),
            ...qs,
            coordinatesIndex: null !== (xs = null === Bs || void 0 === Bs ? void 0 : Bs.texCoord) && void 0 !== xs ? xs : 0,
            hasAlpha: ds
          }
        }
      }
    }
    async function Bj(ss, ds, xs, fs, Bs, Gs) {
      let Ys = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const Xs = function(ss, ds, xs) {
          return "string" !== typeof ds ? {
            url: "",
            rootUrl: ss,
            name: xs()
          } : ds ? ds.startsWith("data:") ? {
            url: ds,
            rootUrl: ss,
            name: ""
          } : ss ? {
            url: ss + ds,
            rootUrl: ss,
            name: ds
          } : {
            url: ds,
            rootUrl: Ps(ds),
            name: ks(ds)
          } : {
            url: ss,
            rootUrl: Ps(ss),
            name: ks(ss)
          }
        }(xs, ss, Bs),
        rs = {};
      ds.addPendingData(rs);
      try {
        const xs = Cs(await async function(ss, ds) {
            return "string" !== typeof ds ? ds : ss.url.startsWith("data:") ? (0, Ts.r)(ss.url) : await (0, Ts.v)(ss.url)
          }(Xs, ss)),
          rs = new Jj(xs, fs, Xs, function(ss, ds) {
            let {
              rootUrl: xs,
              name: fs
            } = ss;
            return !xs.startsWith("file:") && fs ? xs : `${xs}${ds()}/`
          }(Xs, Bs));
        return await Gs(rs), ds.importedMeshesFiles && (ds.loadingPluginName = "Z2", Ys && ds.importedMeshesFiles.push(Xs.url)), rs
      } finally {
        ds.removePendingData(rs)
      }
    }
    var Gj = xs(40704),
      Yj = xs(40542),
      Xj = xs(41131);

    function rj(ss) {
      if (null === ss || void 0 === ss || !ss.min || !ss.max) return null;
      const [ds, xs, fs] = ss.min, [Bs, Gs, Ys] = ss.max, {
        BoundingInfo: Xs,
        kK: rs
      } = (0, Gj.e)();
      return new Xs(new rs(ds, xs, fs), new rs(Bs, Gs, Ys))
    }

    function Ej(ss) {
      (0, Yj.h)(ss) || (ss.geometry && ss.geometry.useBoundingInfoFromGeometry ? ss._updateBoundingInfo() : ss.refreshBoundingInfo(!0, !0))
    }
    class qj {
      constructor(ss, ds) {
        this.Dw = ss, this.decode = ds, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(ss) {
        let ds = this.viewData.get(ss.index);
        return ds || (ds = this.bufferData.then((() => ss.bytes)), this.viewData.set(ss.index, ds)), ds
      }
      viewBuffer(ss) {
        let ds = this.viewBuffers.get(ss.index);
        return ds || (ds = this.viewBytes(ss).then((ss => new((0, Gj.e)().qE)(this.Dw.IK(), ss, !1))), this.viewBuffers.set(ss.index, ds)), ds
      }
      vertexBuffer(ss, ds) {
        const {
          kind: xs,
          data: fs
        } = ds, Bs = `${ss.index}:${xs}`;
        let Gs = this.vertexBuffers.get(Bs);
        if (!Gs) {
          const Ys = ss.bufferView;
          Gs = Ys ? this.viewBuffer(Ys).then((ss => this.layoutVertexBuffer(ss, ds))) : Promise.resolve(fs).then((ss => new((0, Gj.e)().VertexBuffer)(this.Dw.IK(), ss, xs, !1))), this.vertexBuffers.set(Bs, Gs)
        }
        return Gs
      }
      layoutVertexBuffer(ss, ds) {
        let {
          kind: xs,
          offset: fs,
          stride: Bs,
          components: Gs,
          glType: Ys,
          isNormalized: Xs
        } = ds;
        const rs = this.Dw.IK();
        return new((0, Gj.e)().VertexBuffer)(rs, ss, xs, !1, void 0, Bs, void 0, fs, Gs, Ys, Xs, !0, void 0, !0)
      }
      load(ss, ds, xs) {
        const fs = (0, Yj.h)(xs),
          Bs = ss => {
            fs || (xs._delayInfo = xs._delayInfo || [], -1 === xs._delayInfo.indexOf(ss) && xs._delayInfo.push(ss))
          },
          Gs = ds.draco;
        if (Gs) {
          for (const ss in Gs.attributeIds) Bs(ss);
          let Ys = this.dracoGeometry.get(Gs.bufferView.index);
          return Ys || (Ys = this.viewBytes(Gs.bufferView).then((async () => {
            let Bs;
            try {
              Bs = await As(ds, this.decode)
            } catch (rs) {
              throw new Ts.h(`${ss}: ${rs instanceof Error?rs.message:String(rs)}`)
            }
            const Gs = Qs(ds, Bs);
            if (fs) return Gs;
            const Ys = rj(ds.position),
              Xs = new((0, Gj.e)().MirroredGeometry)(xs.name, this.Dw);
            Ys && (Xs._boundingInfo = Ys, Xs.useBoundingInfoFromGeometry = !0), Gs.indexData && Xs.setIndices(Gs.indexData);
            for (const ss of Gs.vertexAttributes) Xs.setVerticesBuffer(this.layoutVertexBuffer(ss.data, ss), Gs.vertexCount);
            return Xs.link(Gs), Xs
          })), this.dracoGeometry.set(Gs.bufferView.index, Ys)), Ys
        }
        const Ys = [],
          Xs = ms(ds);
        if (fs) return xs.isUnIndexed = !Xs.indexData, xs.hasVertexAlpha = (0, Xj.g)(ds), Promise.resolve(Xs);
        const rs = new((0, Gj.e)().MirroredGeometry)(xs.name, this.Dw),
          {
            indexData: Es
          } = Xs;
        Es ? Ys.push(this.viewBytes(ds.indices.bufferView).then((() => {
          rs.setIndices(Es)
        }))) : xs.isUnIndexed = !0;
        for (const [qs, {
            kind: Ns,
            accessor: Ks
          }] of ds.attributes.entries()) Bs(Ns), Ys.push(this.vertexBuffer(Ks, Xs.vertexAttributes[qs]).then((ss => {
          if ("position" === ss.getKind()) {
            const ss = rj(Ks);
            ss && (rs._boundingInfo = ss, rs.useBoundingInfoFromGeometry = !0)
          }
          rs.setVerticesBuffer(ss, Xs.vertexCount)
        })));
        return (0, Xj.g)(ds) && (xs.hasVertexAlpha = !0), Promise.all(Ys).then((() => (rs.link(Xs), rs)))
      }
    }
    var Nj, Kj = xs(40472),
      wj = xs(40271),
      Lj = xs(41142),
      Vj = xs(40380),
      Fj = xs(40455),
      ij = xs(2807),
      Oj = xs(40422);

    function pj(ss, ds) {
      ss.metadata = ss.metadata || {};
      const xs = ss._internalMetadata = ss._internalMetadata || {},
        fs = xs.Z2 = xs.Z2 || {};
      (fs.pointers = fs.pointers || []).push(ds)
    }

    function uj(ss, ds) {
      if (ds && Object.keys(ds).length > 0) {
        const xs = ss.metadata = ss.metadata || {};
        (xs.Z2 = xs.Z2 || {}).extras = ds
      }
    }

    function gj(ss, ds) {
      ds.position = ss.translation ? wj.kK.FromArray(ss.translation) : wj.kK.Zero(), ds.rotationQuaternion = ss.rotation ? wj.Quaternion.FromArray(ss.rotation) : wj.Quaternion.Identity(), ds.yE = ss.scale ? wj.kK.FromArray(ss.scale) : wj.kK.One()
    }
    class ej {
      constructor(ss, ds) {
        if (this.Dw = ss, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, ds) {
          const ds = ss.IK(),
            xs = ss.f_.add((() => {
              this.dispose()
            })),
            fs = ds.mK.add((() => {
              for (const ss of [...this.geometries, ...this.meshes, ...this.textures]) ss._rebuild()
            }));
          this.release = () => {
            ss.f_.remove(xs), ds.mK.remove(fs)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const ss of this.meshes) this.Dw.SGs(ss);
          for (const ss of this.materials) this.Dw.addMaterial(ss);
          for (const ss of this.geometries) this.Dw.addGeometry(ss);
          for (const ss of this.transformNodes) this.Dw.addTransformNode(ss);
          for (const ss of this.textures) this.Dw.addTexture(ss)
        }
      }
      dispose() {
        var ss;
        for (const ds of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const ss of ds.slice()) ss.dispose();
          ds.length = 0
        }
        null === (ss = this.release) || void 0 === ss || ss.call(this), this.release = null
      }
    }
    class Rj {
      constructor(ss, ds, xs, fs, Bs, Gs, Ys) {
        this.asset = ss, this.Dw = ds, this.tree = xs, this.geometryData = Bs, this.materials = Gs, this.lite = Ys, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = fs ? xs : null
      }
      create(ss) {
        if (this.lite) return ss();
        const ds = this.Dw;
        ds._blockEntityCollection = !!this.container;
        try {
          const ds = ss();
          return this.container && (ds._parentContainer = this.container), ds
        } finally {
          ds._blockEntityCollection = !1
        }
      }
      node(ss, ds) {
        return this.create((() => this.lite ? ds ? (0, Lj.f)(this.lite, ss) : (0, Lj.u)(this.lite, ss) : ds ? new((0, Gj.e)().Mesh)(ss, this.Dw) : new((0, Gj.e)().TransformNode)(ss, this.Dw)))
      }
      async load() {
        var ss;
        this.asset.model.json.nodes && this.createRoot();
        const ds = this.lite ? null : this.Dw,
          xs = null !== (ss = null === ds || void 0 === ds ? void 0 : ds.blockMaterialDirtyMechanism) && void 0 !== ss && ss;
        let fs;
        ds && (ds.blockMaterialDirtyMechanism = !0);
        try {
          fs = this.loadScene()
        } finally {
          null === ds || void 0 === ds || ds._forceBlockMaterialDirtyMechanism(xs)
        }
        await fs;
        const {
          root: Bs,
          tree: Gs
        } = this;
        Bs && (Bs.dW(!0), Gs.meshes.push(Bs), Gs.rootNodes.push(Bs));
        for (const Xs of this.asset.model.nodes) {
          const ss = this.nodeObjects.get(Xs.index);
          ss && ["TransformNode", "LiteNode"].includes(ss.getClassName()) && Gs.transformNodes.push(ss);
          for (const ds of null !== (Ys = this.nodePrimitives.get(Xs.index)) && void 0 !== Ys ? Ys : []) {
            var Ys;
            Gs.meshes.push(ds);
            const ss = ds.geometry;
            ss && !Gs.geometries.includes(ss) && Gs.geometries.push(ss)
          }
        }
      }
      createRoot() {
        const ss = this.node("__root__", !0);
        this.root = ss, ss.dW(!1), this.Dw.useRightHandedSystem || gj(Ms, ss)
      }
      loadScene() {
        const ss = [];
        for (const ds of this.asset.model.rootNodes) ss.push(this.loadNode(this.asset.model.nodes[ds], (ss => {
          ss.parent = this.root
        })));
        return ss.push(Promise.resolve()), Promise.all(ss).then((() => {}))
      }
      loadNode(ss, ds) {
        const xs = `/nodes/${ss.index}`,
          fs = [],
          Bs = Bs => {
            if (pj(Bs, xs), gj(ss, Bs), ss.hasCamera && !this.Dw.useRightHandedSystem) {
              const {
                yE: ss
              } = Bs;
              ss.set(-1, ss.y, ss.z)
            }
            for (const ds of ss.children) fs.push(this.loadNode(this.asset.model.nodes[ds], (ss => {
              ss.parent = Bs
            })));
            (xs => {
              uj(xs, ss.extras), ds(xs)
            })(Bs)
          };
        if (null === ss.mesh) {
          const ds = this.node(ns(ss), !1);
          this.nodeObjects.set(ss.index, ds), Bs(ds)
        } else {
          const ds = this.asset.model.meshes[ss.mesh];
          fs.push(this.loadMesh(`/meshes/${ds.index}`, ss, ds, Bs))
        }
        return Promise.all(fs).then((() => {
          for (const xs of null !== (ds = this.nodePrimitives.get(ss.index)) && void 0 !== ds ? ds : []) {
            var ds;
            Ej(xs)
          }
          return this.nodeObjects.get(ss.index)
        }))
      }
      loadMesh(ss, ds, xs, fs) {
        const Bs = [],
          Gs = ns(ds);
        if (1 === xs.primitives.length) {
          const fs = xs.primitives[0];
          Bs.push(this.loadPrimitive(`${ss}/primitives/${fs.index}`, Gs, fs, (ss => {
            this.nodeObjects.set(ds.index, ss), this.nodePrimitives.set(ds.index, [ss])
          })))
        } else {
          const fs = this.node(Gs, !1);
          this.nodeObjects.set(ds.index, fs);
          const Ys = [];
          this.nodePrimitives.set(ds.index, Ys);
          for (const ds of xs.primitives) Bs.push(this.loadPrimitive(`${ss}/primitives/${ds.index}`, `${Gs}_primitive${ds.index}`, ds, (ss => {
            ss.parent = fs, Ys.push(ss)
          })))
        }
        const Ys = this.nodeObjects.get(ds.index);
        return fs(Ys), Promise.all(Bs).then((() => Ys))
      }
      loadPrimitive(ss, ds, xs, fs) {
        const Bs = [],
          Gs = this.node(ds, !0);
        if (Gs.sideOrientation = this.Dw.useRightHandedSystem ? Vj.b.CounterClockWiseSideOrientation : Vj.b.ClockWiseSideOrientation, Bs.push(this.geometryData.load(ss, xs, Gs).then((ss => {
            if ((0, Yj.h)(Gs)) {
              var ds, xs;
              const fs = ss;
              Gs.replaceModel(fs, Int32Array.of(0, null !== (ds = null === (xs = fs.indexData) || void 0 === xs ? void 0 : xs.length) && void 0 !== ds ? ds : fs.vertexCount, 0, fs.vertexCount))
            } else this.create((() => (ss.applyToMesh(Gs), ss)))
          }))), this.materials) {
          const ss = 0 === xs.mode ? Vj.b.PointListDrawMode : Vj.b.TriangleFillMode,
            ds = null === xs.material ? null : this.asset.model.materials[xs.material];
          Bs.push(this.loadMaterial(ds, ss, (ss => {
            Gs.material = ss
          })))
        }
        return pj(Gs, ss), fs(Gs), Promise.all(Bs).then((() => Gs))
      }
      loadMaterial(ss, ds, xs) {
        var fs;
        const Bs = `${null!==(fs=null===ss||void 0===ss?void 0:ss.index)&&void 0!==fs?fs:"default"}:${ds}`;
        let Gs = this.materialData.get(Bs);
        return Gs || (Gs = this.createMaterial(ss, ds), this.materialData.set(Bs, Gs)), xs(Gs.material), Gs.promise
      }
      createMaterial(ss, ds) {
        const xs = ss ? ss.name || `material${ss.index}` : "__GLTFLoader._default",
          {
            style: fs,
            unlit: Bs
          } = this.materials;
        let Gs;
        const Ys = this.create((() => {
          const Ys = (0, Oj.e)({
            name: xs,
            Dw: this.Dw,
            sets: {
              ...(0, Xj.d)(this.asset, ss, fs, Bs),
              fillMode: ds
            },
            unrendered: !0
          });
          return Gs = Ys.model, Ys.mirror
        }));
        let Xs = Promise.resolve();
        if (ss) {
          const ds = `/materials/${ss.index}`,
            fs = Gs.diffuseTexture;
          if (fs && !fs.mirror) Xs = new Promise((ss => setTimeout(ss)));
          else if (fs) {
            const Bs = fs.mirror;
            Bs._parentContainer = this.container, Bs.name = `${xs} (Base Color)`, pj(Bs, `${ds}${ss.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(Bs), Xs = (0, Fj.n)(fs)
          }
          uj(Ys, ss.extras), pj(Ys, ds)
        }
        return this.tree.materials.push(Ys), {
          material: Ys,
          promise: Xs
        }
      }
    }

    function Sj() {
      Kj.d.dracoDecodes = es.decodes, Kj.d.dracoWorkersStarted = es.workersStarted, Kj.d.dracoMostWorkers = es.mostWorkers
    }
    async function bj(ss, ds, xs, Bs, Gs) {
      try {
        return await async function(ss, ds, xs, Bs, Gs, Ys) {
          var Xs;
          let rs;
          const Es = null === (Xs = (0, ij.e)()) || void 0 === Xs ? void 0 : Xs.CE,
            qs = null !== Es && void 0 !== Es && Es.Ew && ds === Es.x_() ? Es : null,
            Ns = Gs && !qs;
          return await Bj(ss, ds, xs, Bs, fs.d, (ss => (rs = new ej(ds, Ns), new Rj(ss, ds, rs, Ns, new qj(ds, Bs), Ys, qs).load())), !Gs), rs
        }(ss, ds, xs, Hs, Bs, Gs)
      } finally {
        Sj()
      }
    }
    async function Wj(ss, ds, xs, Bs) {
      try {
        return await Bj(ss, ds, xs, Hs, fs.d, (ss => Bs(ss, new qj(ds, Hs))))
      } finally {
        Sj()
      }
    }
    Nj = Xs, is || (is = {
      scriptUrl: new URL(Nj.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(Nj.wasmBinaryUrl, location.href).href
    })
  },
  38859: ss => {
    ss.exports = function(ss, ds, xs, fs) {
      var Bs = self || window;
      try {
        try {
          var Gs;
          try {
            Gs = new Bs.Blob([ss])
          } catch (Es) {
            (Gs = new(Bs.BlobBuilder || Bs.WebKitBlobBuilder || Bs.MozBlobBuilder || Bs.MSBlobBuilder)).append(ss), Gs = Gs.getBlob()
          }
          var Ys = Bs.URL || Bs.webkitURL,
            Xs = Ys.createObjectURL(Gs),
            rs = new Bs[ds](Xs, xs);
          return Ys.revokeObjectURL(Xs), rs
        } catch (Es) {
          return new Bs[ds]("data:application/javascript,".concat(encodeURIComponent(ss)), xs)
        }
      } catch (Es) {
        if (!fs) throw Error("Inline worker is not supported");
        return new Bs[ds](fs, xs)
      }
    }
  },
  56435: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  },
  56433: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);