export const id = 263;
export const ids = [263];
export const modules = {
  56415: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      loadGlbAsset: () => aC,
      loadGlbTree: () => GC
    });
    var ks = ts(40984),
      os = ts(763),
      Es = ts(1440);

    function Ps(ss) {
      return (0, os.isDiscordClient)() ? `https://${Es.d.discordDomain}/${ss.href}` : ss.href
    }
    const Os = {
      scriptUrl: Ps(new ts.U(ts(56421))),
      wasmBinaryUrl: Ps(new ts.U(ts(56430)))
    };
    var zs = ts(2829),
      hs = ts(38790),
      ps = ts.n(hs);

    function xs() {
      return ps()('(()=>{class ss extends Error{}function Cs(Cs,ts){const ks=Cs._malloc(ts);if(0===ks)throw new ss(`Draco: the decoder\'s heap refused ${ts} bytes`);return ks}function ts(ts,ks,os,Es){let Ps=null,Os=null,zs=null;try{Ps=new ts.Decoder,Os=new ts.DecoderBuffer,Os.Init(ks,ks.byteLength);let hs=0;const ps=Ps.GetEncodedGeometryType(Os);if(ps===ts.TRIANGULAR_MESH){const Cs=new ts.Mesh;zs=Cs;const ks=Ps.DecodeBufferToMesh(Os,Cs);if(!ks.ok()||0===Cs.ptr)throw new ss(ks.error_msg());hs=3*Cs.num_faces()}else{if(ps!==ts.POINT_CLOUD)throw new ss(`Draco: Cannot decode invalid geometry type ${ps}`);{const Cs=new ts.PointCloud;zs=Cs;const ks=Ps.DecodeBufferToPointCloud(Os,Cs);if(!ks.ok()||!Cs.ptr)throw new ss(ks.error_msg())}}const xs=zs.num_points();if(xs!==Es.vertices||hs!==Es.indices)throw new ss(`Draco: decoded ${xs} vertices and ${hs} indices, the accessors declare ${Es.vertices} and ${Es.indices}`);const Ds=function(ss){return{[ss.DT_FLOAT32]:Float32Array,[ss.DT_INT8]:Int8Array,[ss.DT_INT16]:Int16Array,[ss.DT_INT32]:Int32Array,[ss.DT_UINT8]:Uint8Array,[ss.DT_UINT16]:Uint16Array,[ss.DT_UINT32]:Uint32Array}}(ts),qs=[];for(const Cs of Object.keys(os)){const ts=os[Cs],ks=Es.components[Cs],Os=Ps.GetAttributeByUniqueId(zs,ts);if(!Os||0===Os.ptr)throw new ss(`Draco: no attribute with id ${ts} (${Cs})`);const hs=Os.data_type();if(!Ds[hs])throw new ss(`Draco: Cannot decode invalid data type ${hs}`);if(Os.num_components()!==ks)throw new ss(`Draco: ${Cs} decodes to ${Os.num_components()} components, its accessor declares ${ks}`);qs.push([Cs,Os,Ds[hs]])}let fs=null;if(ps===ts.TRIANGULAR_MESH){const ss=4*hs,ks=Cs(ts,ss);try{Ps.GetTrianglesUInt32Array(zs,ss,ks),fs=new Uint32Array(hs),fs.set(new Uint32Array(ts.HEAPF32.buffer,ks,hs))}finally{ts._free(ks)}}const Hs=[];for(const[ss,ks,os]of qs){const Es=ks.num_components(),Os=xs*Es,hs=Os*os.BYTES_PER_ELEMENT,ps=Cs(ts,hs);try{Ps.GetAttributeDataArrayForAllPoints(zs,ks,ks.data_type(),hs,ps),Hs.push({kind:ss,data:new os(ts.HEAPF32.buffer,ps,Os).slice(),size:Es,byteOffset:ks.byte_offset(),byteStride:ks.byte_stride(),normalized:ks.normalized()})}finally{ts._free(ps)}}return{indices:fs,attributes:Hs,totalVertices:xs}}finally{zs&&ts.destroy(zs),Os&&ts.destroy(Os),Ps&&ts.destroy(Ps)}}const ks=self;let os=null;self.onmessage=ss=>{let{data:Cs}=ss;if("init"===Cs.id){try{importScripts(Cs.url),os=DracoDecoderModule({wasmBinary:Cs.wasmBinary}),ks.postMessage({id:"initDone"})}catch(hs){ks.postMessage({id:"initError",message:hs instanceof Error?hs.message:String(hs)})}return}const{seq:Es,data:Ps,attributeIds:Os,expected:zs}=Cs;os?os.then((ss=>{try{const Cs=ts(ss,Ps,Os,zs),os=Cs.attributes.map((ss=>ss.data.buffer));Cs.indices&&os.push(Cs.indices.buffer),ks.postMessage({id:"decoded",seq:Es,...Cs},os)}catch(hs){ks.postMessage({id:"decodeError",seq:Es,message:hs instanceof Error?hs.message:String(hs)})}}),(ss=>{ks.postMessage({id:"decodeError",seq:Es,message:ss instanceof Error?ss.message:String(ss)})})):ks.postMessage({id:"decodeError",seq:Es,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, ts.p + "dracoDecode.worker.2877b253.worker.js")
    }
    var Ds = ts(91),
      qs = ts(5801),
      fs = ts(943);
    const Hs = 2;
    const Ts = 1e3;
    let Ms = null,
      ws = null;
    const Xs = [],
      As = [];
    let Ss = 0;
    const us = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let ns = null;

    function vs() {
      if (!Ms) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: ss,
        wasmBinaryUrl: Cs
      } = Ms;
      return ws ??= (0, zs.J)(Cs), ws.catch((() => {
        ws = null
      })), us.workersStarted++, Promise.all([ws, (0, fs.l)()]).then((Cs => {
        let [ts] = Cs;
        return new Promise(((Cs, ks) => {
          const os = new xs;
          os.onerror = ss => {
            os.onmessage = null, os.onerror = null, os.terminate(), ks(new Error("Draco: the decode worker failed to start" + (ss.message ? `: ${ss.message}` : " (its script did not load)")))
          }, os.onmessage = ss => {
            let {
              data: ts
            } = ss;
            os.onmessage = null, os.onerror = null, "initDone" === ts.id ? Cs(os) : (os.terminate(), ks(new Error(`Draco: ${"initError"===ts.id?ts.message:"the worker did not start"}`)))
          };
          const Es = ts.slice().buffer,
            Ps = {
              id: "init",
              url: ss,
              wasmBinary: Es
            };
          os.postMessage(Ps, [Es])
        }))
      }))
    }

    function ls(ss) {
      const Cs = Xs.indexOf(ss); - 1 !== Cs && Xs.splice(Cs, 1);
      const ts = As.shift();
      ts && Gs(ts)
    }

    function Vs(ss, Cs) {
      ss.busy = !0, ss.releaseTimer && (clearTimeout(ss.releaseTimer), ss.releaseTimer = null);
      ss.worker.then((ts => {
        const ks = Ss++;
        ts.onmessage = os => {
          let {
            data: Es
          } = os;
          if (("decoded" === Es.id || "decodeError" === Es.id) && Es.seq === ks) {
            if (ts.onmessage = null, ts.onerror = null, "decoded" === Es.id) return us.decodes++, Cs.resolve({
              indices: Es.indices,
              attributes: Es.attributes,
              totalVertices: Es.totalVertices
            }), void(() => {
              const Cs = As.shift();
              Cs ? Vs(ss, Cs) : (ss.busy = !1, ss.releaseTimer = setTimeout((() => {
                const Cs = Xs.indexOf(ss); - 1 !== Cs && Xs.splice(Cs, 1), ss.worker.then((ss => {
                  ss.terminate()
                }))
              }), Ts))
            })();
            ts.terminate(), Cs.reject(new Error(Es.message)), ls(ss)
          }
        }, ts.onerror = ks => {
          ts.onmessage = null, ts.onerror = null, ts.terminate(), Cs.reject(new Error(`Draco: the decode worker failed: ${ks.message}`)), ls(ss)
        };
        const os = {
          id: "decode",
          seq: ks,
          data: Cs.data,
          attributeIds: Cs.attributeIds,
          expected: Cs.expected
        };
        ts.postMessage(os, [Cs.data.buffer])
      }), (ts => {
        Cs.reject(ts instanceof Error ? ts : new Error(String(ts))), ls(ss)
      }))
    }

    function Gs(ss) {
      const Cs = Xs.find((ss => !ss.busy));
      if (Cs) Vs(Cs, ss);
      else {
        if (ns ??= (0, qs.i)() ? 1 : function(ss, Cs) {
            const ts = ss ? Math.max(1, Math.min(Math.floor(.5 * ss), 4)) : 1;
            return Cs ? Math.min(ts, Hs) : ts
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, Ds.isMobile)()), Xs.length < ns) {
          const Cs = {
            worker: vs(),
            busy: !0,
            releaseTimer: null
          };
          return Xs.push(Cs), us.mostWorkers = Math.max(us.mostWorkers, Xs.length), void Vs(Cs, ss)
        }
        As.push(ss)
      }
    }

    function as(ss, Cs, ts) {
      return new Promise(((ks, os) => {
        Gs({
          data: new Int8Array(ss.buffer, ss.byteOffset, ss.byteLength).slice(),
          attributeIds: Cs,
          expected: ts,
          resolve: ks,
          reject: os
        })
      }))
    }
    var Fs = ts(40446),
      Bs = ts(40451),
      bs = ts(36747),
      cs = ts(36742);
    const Ks = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Rs(ss) {
      const Cs = (0, cs.l)(ss.byteLength);
      if (Cs) throw new bs.s(Cs);
      const {
        json: ts,
        bin: ks
      } = (0, bs.C)(ss), os = (0, cs.h)(ts, ks);
      if (os) throw new bs.s(os);
      try {
        return function(ss, Cs) {
          var ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts;
          const Ms = new Map,
            ws = ts => {
              let ks = Ms.get(ts);
              if (!ks) {
                var os;
                const Es = ss.bufferViews[ts],
                  Ps = null !== (os = Es.byteOffset) && void 0 !== os ? os : 0;
                ks = {
                  index: ts,
                  bytes: Cs.subarray(Ps, Ps + Es.byteLength),
                  byteStride: Es.byteStride
                }, Ms.set(ts, ks)
              }
              return ks
            },
            Xs = new Map,
            As = Cs => {
              let ts = Xs.get(Cs);
              if (!ts) {
                var ks;
                const os = ss.accessors[Cs];
                ts = {
                  index: Cs,
                  count: os.count,
                  type: os.type,
                  numComponents: bs.t[os.type],
                  componentType: os.componentType,
                  normalized: null !== (ks = os.normalized) && void 0 !== ks && ks,
                  byteOffset: os.byteOffset,
                  bufferView: void 0 === os.bufferView ? null : ws(os.bufferView),
                  min: os.min,
                  max: os.max
                }, Xs.set(Cs, ts)
              }
              return ts
            },
            Ss = null !== (ts = null === (ks = ss.extensionsUsed) || void 0 === ks ? void 0 : ks.includes("KHR_draco_mesh_compression")) && void 0 !== ts && ts,
            us = (null !== (os = ss.meshes) && void 0 !== os ? os : []).map(((Cs, ts) => {
              const ks = Cs.primitives.map(((Cs, ts) => {
                var ks, os, Es;
                const Ps = Ss ? null === (ks = Cs.extensions) || void 0 === ks ? void 0 : ks.KHR_draco_mesh_compression : void 0;
                let Os = null;
                const zs = [];
                if (Ps) {
                  const ts = {
                    vertices: ss.accessors[Cs.attributes.POSITION].count,
                    indices: void 0 === Cs.indices ? 0 : ss.accessors[Cs.indices].count,
                    components: {}
                  };
                  Os = {
                    bufferView: ws(Ps.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: ts
                  };
                  for (const [ks, os] of bs.m) {
                    const Es = Ps.attributes[ks];
                    if (void 0 === Es) continue;
                    Os.attributeIds[os] = Es;
                    const zs = Cs.attributes[ks];
                    var hs;
                    if (void 0 !== zs) Os.normalized[os] = null !== (hs = ss.accessors[zs].normalized) && void 0 !== hs && hs, ts.components[os] = bs.t[ss.accessors[zs].type]
                  }
                } else
                  for (const [ss, ps] of bs.m) {
                    const ts = Cs.attributes[ss];
                    void 0 !== ts && zs.push({
                      semantic: ss,
                      kind: ps,
                      accessor: As(ts)
                    })
                  }
                return {
                  index: ts,
                  mode: null !== (os = Cs.mode) && void 0 !== os ? os : 4,
                  attributes: zs,
                  indices: Ps || void 0 === Cs.indices ? null : As(Cs.indices),
                  position: void 0 === Cs.attributes.POSITION ? null : As(Cs.attributes.POSITION),
                  material: null !== (Es = Cs.material) && void 0 !== Es ? Es : null,
                  draco: Os
                }
              }));
              return {
                index: ts,
                name: Cs.name,
                primitives: ks,
                extras: Cs.extras
              }
            })),
            ns = (null !== (Es = ss.nodes) && void 0 !== Es ? Es : []).map(((ss, Cs) => {
              var ts, ks;
              return {
                index: Cs,
                name: ss.name,
                children: null !== (ts = ss.children) && void 0 !== ts ? ts : [],
                mesh: null !== (ks = ss.mesh) && void 0 !== ks ? ks : null,
                translation: ss.translation,
                rotation: ss.rotation,
                scale: ss.scale,
                hasCamera: void 0 !== ss.camera,
                extras: ss.extras
              }
            })),
            vs = null !== (Ps = null === (Os = ss.extensionsUsed) || void 0 === Os ? void 0 : Os.includes("KHR_materials_unlit")) && void 0 !== Ps && Ps,
            ls = null !== (zs = null === (hs = ss.extensionsUsed) || void 0 === hs ? void 0 : hs.includes("KHR_texture_transform")) && void 0 !== zs && zs,
            Vs = (null !== (ps = ss.materials) && void 0 !== ps ? ps : []).map(((ss, Cs) => {
              var ts, ks, os, Es;
              const Ps = ss.pbrMetallicRoughness,
                Os = null === Ps || void 0 === Ps ? void 0 : Ps.baseColorTexture;
              return {
                index: Cs,
                name: ss.name,
                extras: ss.extras,
                unlit: vs && void 0 !== (null === (ts = ss.extensions) || void 0 === ts ? void 0 : ts.KHR_materials_unlit),
                pbr: Ps ? {
                  baseColorFactor: Ps.baseColorFactor,
                  metallicFactor: Ps.metallicFactor,
                  roughnessFactor: Ps.roughnessFactor
                } : null,
                baseColorTexture: Os ? {
                  texture: Os.index,
                  transform: ls && (null === (ks = Os.extensions) || void 0 === ks ? void 0 : ks.KHR_texture_transform) || null
                } : null,
                emissiveFactor: ss.emissiveFactor,
                alphaMode: null !== (os = ss.alphaMode) && void 0 !== os ? os : "OPAQUE",
                alphaCutoff: ss.alphaCutoff,
                doubleSided: null !== (Es = ss.doubleSided) && void 0 !== Es && Es
              }
            })),
            Gs = (null !== (xs = ss.textures) && void 0 !== xs ? xs : []).map(((Cs, ts) => {
              var ks, os;
              const Es = void 0 === Cs.sampler ? Ks : {
                index: Cs.sampler,
                ...null === (ks = ss.samplers) || void 0 === ks ? void 0 : ks[Cs.sampler]
              };
              return {
                index: ts,
                sampler: {
                  index: Es.index,
                  magFilter: Es.magFilter,
                  minFilter: Es.minFilter,
                  wrapS: Es.wrapS,
                  wrapT: Es.wrapT
                },
                image: null !== (os = Cs.source) && void 0 !== os ? os : -1
              }
            })),
            as = (null !== (Ds = ss.images) && void 0 !== Ds ? Ds : []).map(((ss, Cs) => ({
              index: Cs,
              name: ss.name,
              mimeType: ss.mimeType,
              bufferView: ws(ss.bufferView)
            }))),
            Fs = null !== (qs = (0, bs.A)(ss)) && void 0 !== qs ? qs : 0;
          return {
            json: ss,
            rootNodes: null !== (fs = null === (Hs = ss.scenes) || void 0 === Hs || null === (Ts = Hs[Fs]) || void 0 === Ts ? void 0 : Ts.nodes) && void 0 !== fs ? fs : [],
            nodes: ns,
            meshes: us,
            materials: Vs,
            textures: Gs,
            images: as
          }
        }(ts, ks)
      } catch (Es) {
        throw Es instanceof bs.q ? Es : new bs.q(`reading the GLB failed: ${Es instanceof Error?Es.message:String(Es)}`)
      }
    }
    async function Ls(ss, Cs) {
      var ts, ks;
      const os = ss.draco;
      if (!os) throw new bs.q("not a Draco primitive");
      let Es;
      try {
        Es = await Cs(os.bufferView.bytes, os.attributeIds, os.expected)
      } catch (hs) {
        throw new bs.q(`Draco decoding failed: ${hs instanceof Error?hs.message:String(hs)}`)
      }
      const {
        vertices: Ps,
        indices: Os,
        components: zs
      } = os.expected;
      if (Es.totalVertices !== Ps || (null !== (ts = null === (ks = Es.indices) || void 0 === ks ? void 0 : ks.length) && void 0 !== ts ? ts : 0) !== Os || Es.attributes.some((ss => ss.size !== zs[ss.kind] || ss.data.length !== Ps * ss.size))) throw new bs.q("Draco decoding gave other counts than the accessors declare");
      for (const ps of Es.attributes) {
        const ss = os.normalized[ps.kind];
        void 0 !== ss && (ps.normalized = ss)
      }
      return Es
    }
    const gs = new WeakMap;

    function Us(ss, Cs) {
      var ts;
      const ks = null !== (ts = gs.get(ss)) && void 0 !== ts ? ts : Cs(ss);
      return gs.set(ss, ks), ks
    }

    function ys(ss) {
      const Cs = ss.bufferView,
        ts = 5125 === ss.componentType ? Uint32Array : Uint16Array,
        ks = Cs.bytes.buffer,
        os = Cs.bytes.byteOffset + (ss.byteOffset || 0);
      return os % ts.BYTES_PER_ELEMENT !== 0 ? new ts(ks.slice(os, os + ss.count * ts.BYTES_PER_ELEMENT), 0) : new ts(ks, os, ss.count)
    }

    function Ws(ss, Cs) {
      if (ss.min && ss.max) return [new Float64Array(ss.min), new Float64Array(ss.max)];
      const ts = Cs.find((ss => {
          let {
            kind: Cs
          } = ss;
          return "position" === Cs
        })),
        ks = ts ? (0, Bs.h)(ts, ss.count) : new Float32Array(0);
      return (0, Bs.u)(ks.length / 3, ((ss, Cs) => ks[3 * ss + Cs]))
    }

    function is(ss) {
      const Cs = ss.attributes.map((ss => {
          var Cs, ts;
          let {
            kind: ks,
            accessor: os
          } = ss;
          const {
            bufferView: Es,
            numComponents: Ps
          } = os;
          if (!Es) {
            return {
              kind: ks,
              data: Us(os, (() => new Float32Array(Ps * os.count))),
              offset: 0,
              stride: 4 * Ps,
              components: Ps,
              glType: 5126,
              isNormalized: !1
            }
          }
          const Os = null !== (Cs = Es.byteStride) && void 0 !== Cs ? Cs : Ps * bs.e[os.componentType];
          return {
            kind: ks,
            data: Es.bytes,
            offset: null !== (ts = os.byteOffset) && void 0 !== ts ? ts : 0,
            stride: Os,
            components: Ps,
            glType: os.componentType,
            isNormalized: os.normalized
          }
        })),
        ts = ss.indices,
        ks = ts && Us(ts, ys),
        os = ss.position;
      return new Bs.e(Cs, ks, os.count, ...Ws(os, Cs))
    }
    const rs = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function Zs(ss, Cs) {
      const ts = Cs.attributes.map((ss => {
        let {
          kind: Cs,
          data: ts,
          size: ks,
          byteOffset: os,
          byteStride: Es,
          normalized: Ps
        } = ss;
        return {
          kind: Cs,
          data: ts,
          offset: os,
          stride: Es,
          components: ks,
          glType: 5120 + rs.indexOf(ts.constructor),
          isNormalized: Ps
        }
      }));
      return new Bs.e(ts, Cs.indices, Cs.totalVertices, ...Ws(ss.position, ts))
    }

    function Qs(ss) {
      const Cs = ss.lastIndexOf("/");
      return Cs < 0 ? ss : ss.substring(Cs + 1)
    }

    function Is(ss) {
      const Cs = ss.lastIndexOf("/");
      return Cs < 0 ? "" : ss.substring(0, Cs + 1)
    }

    function Ys(ss) {
      return ss.name || `node${ss.index}`
    }
    const ds = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      es = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      Ns = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function ms(ss) {
      var Cs, ts, ks, os;
      const Es = null !== (Cs = ss.minFilter) && void 0 !== Cs ? Cs : 9987;
      return 9729 === (null !== (ts = ss.magFilter) && void 0 !== ts ? ts : 9729) ? null !== (ks = es[Es]) && void 0 !== ks ? ks : 3 : null !== (os = Ns[Es]) && void 0 !== os ? os : 4
    }
    const sC = {
      33071: 0,
      33648: 2
    };

    function CC(ss) {
      var Cs;
      return null !== (Cs = sC[null !== ss && void 0 !== ss ? ss : 10497]) && void 0 !== Cs ? Cs : 1
    }

    function tC(ss) {
      return 9728 === ss.minFilter || 9729 === ss.minFilter
    }

    function kC(ss) {
      var Cs, ts, ks;
      const os = Float64Array.from(null !== (Cs = ss.scale) && void 0 !== Cs ? Cs : [1, 1, 1]);
      return ss.hasCamera && (os[0] = -1), {
        translation: Float64Array.from(null !== (ts = ss.translation) && void 0 !== ts ? ts : [0, 0, 0]),
        rotation: Float64Array.from(null !== (ks = ss.rotation) && void 0 !== ks ? ks : [0, 0, 0, 1]),
        scale: os
      }
    }

    function oC(ss, Cs) {
      let {
        translation: ts,
        rotation: ks,
        scale: os
      } = ss;
      const Es = new Float32Array(16);
      return (0, Fs.b)(os, 0, ks, 0, ts, 0, Es), Cs && (0, Fs.i)(Es, Cs, 0, Es), Es
    }
    class EC {
      constructor(ss, Cs, ts, ks) {
        this.model = ss, this.decode = Cs, this.fileInfo = ts, this.uniqueRootUrl = ks, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const os = new Set,
          Es = (Cs, ts) => {
            const ks = ss.nodes[Cs];
            if (this.parents.has(ks)) throw new bs.q(`/nodes/${Cs}: Invalid recursive node hierarchy`);
            this.parents.set(ks, ts);
            const Ps = null === ks.mesh ? [] : ss.meshes[ks.mesh].primitives,
              Os = Ps.map((ss => {
                const Cs = Ps.length > 1;
                return {
                  name: Cs ? `${Ys(ks)}_primitive${ss.index}` : Ys(ks),
                  node: ks,
                  primitive: ss,
                  part: Cs,
                  geometry: null
                }
              }));
            this.uses.set(ks, Os);
            const zs = null !== ks.mesh && os.has(ks.mesh);
            os.add(ks.mesh), this.own.set(ks, zs ? [] : Os);
            for (const ss of ks.children) Es(ss, ks)
          };
        for (const Ps of ss.rootNodes) Es(Ps, null);
        this.primitives = ss.nodes.flatMap((ss => {
          var Cs;
          return null !== (Cs = this.own.get(ss)) && void 0 !== Cs ? Cs : []
        }))
      }
      decodeGeometries() {
        const ss = new Map;
        return Promise.all(this.primitives.map((async Cs => {
          const {
            primitive: ts
          } = Cs, ks = ts.draco;
          let os = ks ? ss.get(ks.bufferView.index) : Promise.resolve(is(ts));
          os || (os = Ls(ts, this.decode).then((ss => Zs(ts, ss))), ss.set(ks.bufferView.index, os)), Cs.geometry = await os
        })))
      }
      parentOf(ss) {
        var Cs;
        return null !== (Cs = this.parents.get(ss)) && void 0 !== Cs ? Cs : null
      }
      meshesUnder(ss) {
        const Cs = this.model.nodes.filter((ss => this.uses.has(ss)));
        for (const ks of Cs) {
          const Cs = this.uses.get(ks),
            ts = Cs.find((Cs => Cs.name === ss));
          if (ts) return 1 === Cs.length ? this.subtree(ks) : this.own.get(ks).includes(ts) ? [ts] : []
        }
        const ts = Cs.find((Cs => 1 !== this.uses.get(Cs).length && Ys(Cs) === ss));
        return ts ? this.subtree(ts) : null
      }
      subtree(ss) {
        return [...this.own.get(ss), ...ss.children.flatMap((ss => this.subtree(this.model.nodes[ss])))]
      }
      worldMatrix(ss, Cs, ts) {
        let ks = oC(kC(Cs ? ds : {}), null);
        const os = [];
        for (let Ps = ss.part ? ss.node : this.parentOf(ss.node); Ps; Ps = this.parentOf(Ps)) os.unshift(Ps);
        for (const Ps of os) ks = oC(kC(Ps), ks);
        const Es = kC(ss.part ? {} : ss.node);
        return void 0 !== ts && Es.scale.fill(ts), oC(Es, ks)
      }
      floats(ss) {
        const {
          vertexAttributes: Cs,
          vertexCount: ts
        } = ss.geometry;
        return new Map(Cs.map((ss => [ss.kind, (0, Bs.h)(ss, ts)])))
      }
      imageUrl(ss) {
        return function(ss, Cs, ts) {
          let {
            name: ks
          } = Cs;
          return `data:${ss}${ks}#image${ts}`
        }(this.uniqueRootUrl, this.fileInfo, ss)
      }
      textureDesc(ss, Cs) {
        var ts;
        let {
          texture: ks,
          transform: os
        } = ss;
        const {
          sampler: Es,
          image: Ps
        } = this.model.textures[ks], {
          bufferView: Os,
          mimeType: zs,
          name: hs
        } = this.model.images[Ps], ps = os && {
          ...os.offset ? {
            uOffset: os.offset[0],
            vOffset: os.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...os.rotation ? {
            wAng: -os.rotation
          } : {},
          ...os.scale ? {
            uScale: os.scale[0],
            vScale: os.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Ps),
          noMipmap: tC(Es),
          invertY: !1,
          samplingMode: ms(Es),
          data: {
            bytes: Os.bytes,
            mimeType: zs,
            label: hs,
            context: `/textures/${ks}`
          },
          sets: {
            wrapU: CC(Es.wrapS),
            wrapV: CC(Es.wrapT),
            ...ps,
            coordinatesIndex: null !== (ts = null === os || void 0 === os ? void 0 : os.texCoord) && void 0 !== ts ? ts : 0,
            hasAlpha: Cs
          }
        }
      }
    }
    async function PC(ss, Cs, ts, ks, os, Es) {
      let Ps = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const Os = function(ss, Cs, ts) {
          return "string" !== typeof Cs ? {
            url: "",
            rootUrl: ss,
            name: ts()
          } : Cs ? Cs.startsWith("data:") ? {
            url: Cs,
            rootUrl: ss,
            name: ""
          } : ss ? {
            url: ss + Cs,
            rootUrl: ss,
            name: Cs
          } : {
            url: Cs,
            rootUrl: Is(Cs),
            name: Qs(Cs)
          } : {
            url: ss,
            rootUrl: Is(ss),
            name: Qs(ss)
          }
        }(ts, ss, os),
        zs = {};
      Cs.addPendingData(zs);
      try {
        const ts = Rs(await async function(ss, Cs) {
            return "string" !== typeof Cs ? Cs : ss.url.startsWith("data:") ? (0, bs.u)(ss.url) : await (0, bs.x)(ss.url)
          }(Os, ss)),
          zs = new EC(ts, ks, Os, function(ss, Cs) {
            let {
              rootUrl: ts,
              name: ks
            } = ss;
            return !ts.startsWith("file:") && ks ? ts : `${ts}${Cs()}/`
          }(Os, os));
        return await Es(zs), Cs.importedMeshesFiles && (Cs.loadingPluginName = "mJ", Ps && Cs.importedMeshesFiles.push(Os.url)), zs
      } finally {
        Cs.removePendingData(zs)
      }
    }
    var OC = ts(40556),
      zC = ts(40413),
      hC = ts(40966);

    function pC(ss) {
      if (null === ss || void 0 === ss || !ss.min || !ss.max) return null;
      const [Cs, ts, ks] = ss.min, [os, Es, Ps] = ss.max, {
        BoundingInfo: Os,
        pH: zs
      } = (0, OC.d)();
      return new Os(new zs(Cs, ts, ks), new zs(os, Es, Ps))
    }

    function xC(ss) {
      (0, zC.e)(ss) || (ss.geometry && ss.geometry.useBoundingInfoFromGeometry ? ss._updateBoundingInfo() : ss.refreshBoundingInfo(!0, !0))
    }
    class DC {
      constructor(ss, Cs) {
        this.fT = ss, this.decode = Cs, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(ss) {
        let Cs = this.viewData.get(ss.index);
        return Cs || (Cs = this.bufferData.then((() => ss.bytes)), this.viewData.set(ss.index, Cs)), Cs
      }
      viewBuffer(ss) {
        let Cs = this.viewBuffers.get(ss.index);
        return Cs || (Cs = this.viewBytes(ss).then((ss => new((0, OC.d)().lx)(this.fT.zH(), ss, !1))), this.viewBuffers.set(ss.index, Cs)), Cs
      }
      vertexBuffer(ss, Cs) {
        const {
          kind: ts,
          data: ks
        } = Cs, os = `${ss.index}:${ts}`;
        let Es = this.vertexBuffers.get(os);
        if (!Es) {
          const Ps = ss.bufferView;
          Es = Ps ? this.viewBuffer(Ps).then((ss => this.layoutVertexBuffer(ss, Cs))) : Promise.resolve(ks).then((ss => new((0, OC.d)().VertexBuffer)(this.fT.zH(), ss, ts, !1))), this.vertexBuffers.set(os, Es)
        }
        return Es
      }
      layoutVertexBuffer(ss, Cs) {
        let {
          kind: ts,
          offset: ks,
          stride: os,
          components: Es,
          glType: Ps,
          isNormalized: Os
        } = Cs;
        const zs = this.fT.zH();
        return new((0, OC.d)().VertexBuffer)(zs, ss, ts, !1, void 0, os, void 0, ks, Es, Ps, Os, !0, void 0, !0)
      }
      load(ss, Cs, ts) {
        const ks = (0, zC.e)(ts),
          os = ss => {
            ks || (ts._delayInfo = ts._delayInfo || [], -1 === ts._delayInfo.indexOf(ss) && ts._delayInfo.push(ss))
          },
          Es = Cs.draco;
        if (Es) {
          for (const ss in Es.attributeIds) os(ss);
          let Ps = this.dracoGeometry.get(Es.bufferView.index);
          return Ps || (Ps = this.viewBytes(Es.bufferView).then((async () => {
            let os;
            try {
              os = await Ls(Cs, this.decode)
            } catch (zs) {
              throw new bs.q(`${ss}: ${zs instanceof Error?zs.message:String(zs)}`)
            }
            const Es = Zs(Cs, os);
            if (ks) return Es;
            const Ps = pC(Cs.position),
              Os = new((0, OC.d)().MirroredGeometry)(ts.name, this.fT);
            Ps && (Os._boundingInfo = Ps, Os.useBoundingInfoFromGeometry = !0), Es.indexData && Os.setIndices(Es.indexData);
            for (const ss of Es.vertexAttributes) Os.setVerticesBuffer(this.layoutVertexBuffer(ss.data, ss), Es.vertexCount);
            return Os.link(Es), Os
          })), this.dracoGeometry.set(Es.bufferView.index, Ps)), Ps
        }
        const Ps = [],
          Os = is(Cs);
        if (ks) return ts.isUnIndexed = !Os.indexData, ts.hasVertexAlpha = (0, hC.h)(Cs), Promise.resolve(Os);
        const zs = new((0, OC.d)().MirroredGeometry)(ts.name, this.fT),
          {
            indexData: hs
          } = Os;
        hs ? Ps.push(this.viewBytes(Cs.indices.bufferView).then((() => {
          zs.setIndices(hs)
        }))) : ts.isUnIndexed = !0;
        for (const [ps, {
            kind: xs,
            accessor: Ds
          }] of Cs.attributes.entries()) os(xs), Ps.push(this.vertexBuffer(Ds, Os.vertexAttributes[ps]).then((ss => {
          if ("position" === ss.getKind()) {
            const ss = pC(Ds);
            ss && (zs._boundingInfo = ss, zs.useBoundingInfoFromGeometry = !0)
          }
          zs.setVerticesBuffer(ss, Os.vertexCount)
        })));
        return (0, hC.h)(Cs) && (ts.hasVertexAlpha = !0), Promise.all(Ps).then((() => (zs.link(Os), zs)))
      }
    }
    var qC, fC = ts(40354),
      HC = ts(40163),
      TC = ts(40977),
      MC = ts(40273),
      wC = ts(40335),
      XC = ts(2808),
      AC = ts(40313);

    function SC(ss, Cs) {
      ss.metadata = ss.metadata || {};
      const ts = ss._internalMetadata = ss._internalMetadata || {},
        ks = ts.mJ = ts.mJ || {};
      (ks.pointers = ks.pointers || []).push(Cs)
    }

    function uC(ss, Cs) {
      if (Cs && Object.keys(Cs).length > 0) {
        const ts = ss.metadata = ss.metadata || {};
        (ts.mJ = ts.mJ || {}).extras = Cs
      }
    }

    function nC(ss, Cs) {
      Cs.position = ss.translation ? HC.pH.FromArray(ss.translation) : HC.pH.Zero(), Cs.rotationQuaternion = ss.rotation ? HC.Quaternion.FromArray(ss.rotation) : HC.Quaternion.Identity(), Cs.jx = ss.scale ? HC.pH.FromArray(ss.scale) : HC.pH.One()
    }
    class vC {
      constructor(ss, Cs) {
        if (this.fT = ss, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Cs) {
          const Cs = ss.zH(),
            ts = ss.mY.add((() => {
              this.dispose()
            })),
            ks = Cs.OH.add((() => {
              for (const ss of [...this.geometries, ...this.meshes, ...this.textures]) ss._rebuild()
            }));
          this.release = () => {
            ss.mY.remove(ts), Cs.OH.remove(ks)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const ss of this.meshes) this.fT.zOs(ss);
          for (const ss of this.materials) this.fT.addMaterial(ss);
          for (const ss of this.geometries) this.fT.addGeometry(ss);
          for (const ss of this.transformNodes) this.fT.addTransformNode(ss);
          for (const ss of this.textures) this.fT.addTexture(ss)
        }
      }
      dispose() {
        var ss;
        for (const Cs of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const ss of Cs.slice()) ss.dispose();
          Cs.length = 0
        }
        null === (ss = this.release) || void 0 === ss || ss.call(this), this.release = null
      }
    }
    class lC {
      constructor(ss, Cs, ts, ks, os, Es, Ps) {
        this.asset = ss, this.fT = Cs, this.tree = ts, this.geometryData = os, this.materials = Es, this.lite = Ps, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = ks ? ts : null
      }
      create(ss) {
        if (this.lite) return ss();
        const Cs = this.fT;
        Cs._blockEntityCollection = !!this.container;
        try {
          const Cs = ss();
          return this.container && (Cs._parentContainer = this.container), Cs
        } finally {
          Cs._blockEntityCollection = !1
        }
      }
      node(ss, Cs) {
        return this.create((() => this.lite ? Cs ? (0, TC.g)(this.lite, ss) : (0, TC.q)(this.lite, ss) : Cs ? new((0, OC.d)().Mesh)(ss, this.fT) : new((0, OC.d)().TransformNode)(ss, this.fT)))
      }
      async load() {
        var ss;
        this.asset.model.json.nodes && this.createRoot();
        const Cs = this.lite ? null : this.fT,
          ts = null !== (ss = null === Cs || void 0 === Cs ? void 0 : Cs.blockMaterialDirtyMechanism) && void 0 !== ss && ss;
        let ks;
        Cs && (Cs.blockMaterialDirtyMechanism = !0);
        try {
          ks = this.loadScene()
        } finally {
          null === Cs || void 0 === Cs || Cs._forceBlockMaterialDirtyMechanism(ts)
        }
        await ks;
        const {
          root: os,
          tree: Es
        } = this;
        os && (os.wG(!0), Es.meshes.push(os), Es.rootNodes.push(os));
        for (const Os of this.asset.model.nodes) {
          const ss = this.nodeObjects.get(Os.index);
          ss && ["TransformNode", "LiteNode"].includes(ss.getClassName()) && Es.transformNodes.push(ss);
          for (const Cs of null !== (Ps = this.nodePrimitives.get(Os.index)) && void 0 !== Ps ? Ps : []) {
            var Ps;
            Es.meshes.push(Cs);
            const ss = Cs.geometry;
            ss && !Es.geometries.includes(ss) && Es.geometries.push(ss)
          }
        }
      }
      createRoot() {
        const ss = this.node("__root__", !0);
        this.root = ss, ss.wG(!1), this.fT.useRightHandedSystem || nC(ds, ss)
      }
      loadScene() {
        const ss = [];
        for (const Cs of this.asset.model.rootNodes) ss.push(this.loadNode(this.asset.model.nodes[Cs], (ss => {
          ss.parent = this.root
        })));
        return ss.push(Promise.resolve()), Promise.all(ss).then((() => {}))
      }
      loadNode(ss, Cs) {
        const ts = `/nodes/${ss.index}`,
          ks = [],
          os = os => {
            if (SC(os, ts), nC(ss, os), ss.hasCamera && !this.fT.useRightHandedSystem) {
              const {
                jx: ss
              } = os;
              ss.set(-1, ss.y, ss.z)
            }
            for (const Cs of ss.children) ks.push(this.loadNode(this.asset.model.nodes[Cs], (ss => {
              ss.parent = os
            })));
            (ts => {
              uC(ts, ss.extras), Cs(ts)
            })(os)
          };
        if (null === ss.mesh) {
          const Cs = this.node(Ys(ss), !1);
          this.nodeObjects.set(ss.index, Cs), os(Cs)
        } else {
          const Cs = this.asset.model.meshes[ss.mesh];
          ks.push(this.loadMesh(`/meshes/${Cs.index}`, ss, Cs, os))
        }
        return Promise.all(ks).then((() => {
          for (const ts of null !== (Cs = this.nodePrimitives.get(ss.index)) && void 0 !== Cs ? Cs : []) {
            var Cs;
            xC(ts)
          }
          return this.nodeObjects.get(ss.index)
        }))
      }
      loadMesh(ss, Cs, ts, ks) {
        const os = [],
          Es = Ys(Cs);
        if (1 === ts.primitives.length) {
          const ks = ts.primitives[0];
          os.push(this.loadPrimitive(`${ss}/primitives/${ks.index}`, Es, ks, (ss => {
            this.nodeObjects.set(Cs.index, ss), this.nodePrimitives.set(Cs.index, [ss])
          })))
        } else {
          const ks = this.node(Es, !1);
          this.nodeObjects.set(Cs.index, ks);
          const Ps = [];
          this.nodePrimitives.set(Cs.index, Ps);
          for (const Cs of ts.primitives) os.push(this.loadPrimitive(`${ss}/primitives/${Cs.index}`, `${Es}_primitive${Cs.index}`, Cs, (ss => {
            ss.parent = ks, Ps.push(ss)
          })))
        }
        const Ps = this.nodeObjects.get(Cs.index);
        return ks(Ps), Promise.all(os).then((() => Ps))
      }
      loadPrimitive(ss, Cs, ts, ks) {
        const os = [],
          Es = this.node(Cs, !0);
        if (Es.sideOrientation = this.fT.useRightHandedSystem ? MC.c.CounterClockWiseSideOrientation : MC.c.ClockWiseSideOrientation, os.push(this.geometryData.load(ss, ts, Es).then((ss => {
            if ((0, zC.e)(Es)) {
              var Cs, ts;
              const ks = ss;
              Es.replaceModel(ks, Int32Array.of(0, null !== (Cs = null === (ts = ks.indexData) || void 0 === ts ? void 0 : ts.length) && void 0 !== Cs ? Cs : ks.vertexCount, 0, ks.vertexCount))
            } else this.create((() => (ss.applyToMesh(Es), ss)))
          }))), this.materials) {
          const ss = 0 === ts.mode ? MC.c.PointListDrawMode : MC.c.TriangleFillMode,
            Cs = null === ts.material ? null : this.asset.model.materials[ts.material];
          os.push(this.loadMaterial(Cs, ss, (ss => {
            Es.material = ss
          })))
        }
        return SC(Es, ss), ks(Es), Promise.all(os).then((() => Es))
      }
      loadMaterial(ss, Cs, ts) {
        var ks;
        const os = `${null!==(ks=null===ss||void 0===ss?void 0:ss.index)&&void 0!==ks?ks:"default"}:${Cs}`;
        let Es = this.materialData.get(os);
        return Es || (Es = this.createMaterial(ss, Cs), this.materialData.set(os, Es)), ts(Es.material), Es.promise
      }
      createMaterial(ss, Cs) {
        const ts = ss ? ss.name || `material${ss.index}` : "__GLTFLoader._default",
          {
            style: ks,
            unlit: os
          } = this.materials;
        let Es;
        const Ps = this.create((() => {
          const Ps = (0, AC.c)({
            name: ts,
            fT: this.fT,
            sets: {
              ...(0, hC.e)(this.asset, ss, ks, os),
              fillMode: Cs
            },
            unrendered: !0
          });
          return Es = Ps.model, Ps.mirror
        }));
        let Os = Promise.resolve();
        if (ss) {
          const Cs = `/materials/${ss.index}`,
            ks = Es.diffuseTexture;
          if (ks && !ks.mirror) Os = new Promise((ss => setTimeout(ss)));
          else if (ks) {
            const os = ks.mirror;
            os._parentContainer = this.container, os.name = `${ts} (Base Color)`, SC(os, `${Cs}${ss.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(os), Os = (0, wC.q)(ks)
          }
          uC(Ps, ss.extras), SC(Ps, Cs)
        }
        return this.tree.materials.push(Ps), {
          material: Ps,
          promise: Os
        }
      }
    }

    function VC() {
      fC.c.dracoDecodes = us.decodes, fC.c.dracoWorkersStarted = us.workersStarted, fC.c.dracoMostWorkers = us.mostWorkers
    }
    async function GC(ss, Cs, ts, os, Es) {
      try {
        return await async function(ss, Cs, ts, os, Es, Ps) {
          var Os;
          let zs;
          const hs = null === (Os = (0, XC.e)()) || void 0 === Os ? void 0 : Os.CD,
            ps = null !== hs && void 0 !== hs && hs.aH && Cs === hs.JY() ? hs : null,
            xs = Es && !ps;
          return await PC(ss, Cs, ts, os, ks.d, (ss => (zs = new vC(Cs, xs), new lC(ss, Cs, zs, xs, new DC(Cs, os), Ps, ps).load())), !Es), zs
        }(ss, Cs, ts, as, os, Es)
      } finally {
        VC()
      }
    }
    async function aC(ss, Cs, ts, os) {
      try {
        return await PC(ss, Cs, ts, as, ks.d, (ss => os(ss, new DC(Cs, as))))
      } finally {
        VC()
      }
    }
    qC = Os, Ms || (Ms = {
      scriptUrl: new URL(qC.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(qC.wasmBinaryUrl, location.href).href
    })
  },
  38790: ss => {
    ss.exports = function(ss, Cs, ts, ks) {
      var os = self || window;
      try {
        try {
          var Es;
          try {
            Es = new os.Blob([ss])
          } catch (hs) {
            (Es = new(os.BlobBuilder || os.WebKitBlobBuilder || os.MozBlobBuilder || os.MSBlobBuilder)).append(ss), Es = Es.getBlob()
          }
          var Ps = os.URL || os.webkitURL,
            Os = Ps.createObjectURL(Es),
            zs = new os[Cs](Os, ts);
          return Ps.revokeObjectURL(Os), zs
        } catch (hs) {
          return new os[Cs]("data:application/javascript,".concat(encodeURIComponent(ss)), ts)
        }
      } catch (hs) {
        if (!ks) throw Error("Inline worker is not supported");
        return new os[Cs](ks, ts)
      }
    }
  },
  56421: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  56430: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);