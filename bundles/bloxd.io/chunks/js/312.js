export const id = 312;
export const ids = [312];
export const modules = {
  66035: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      loadGlbAsset: () => pR,
      loadGlbTree: () => aR
    });
    var rk = jk(43363),
      Yk = jk(835),
      Qk = jk(1545);

    function wk(kk) {
      return (0, Yk.isThroughDiscordProxy)() ? `https://${Qk.b.discordDomain}/${kk.href}` : kk.href
    }
    const Tk = {
      scriptUrl: wk(new jk.U(jk(66038))),
      wasmBinaryUrl: wk(new jk.U(jk(66045)))
    };
    var ck = jk(3373),
      yk = jk(41346),
      Uk = jk.n(yk);

    function Ak() {
      return Uk()('(()=>{class kk extends Error{}function Rk(Rk,jk){const rk=Rk._malloc(jk);if(0===rk)throw new kk(`Draco: the decoder\'s heap refused ${jk} bytes`);return rk}function jk(jk,rk,Yk,Qk){let wk=null,Tk=null,ck=null;try{wk=new jk.Decoder,Tk=new jk.DecoderBuffer,Tk.Init(rk,rk.byteLength);let yk=0;const Uk=wk.GetEncodedGeometryType(Tk);if(Uk===jk.TRIANGULAR_MESH){const Rk=new jk.Mesh;ck=Rk;const rk=wk.DecodeBufferToMesh(Tk,Rk);if(!rk.ok()||0===Rk.ptr)throw new kk(rk.error_msg());yk=3*Rk.num_faces()}else{if(Uk!==jk.POINT_CLOUD)throw new kk(`Draco: Cannot decode invalid geometry type ${Uk}`);{const Rk=new jk.PointCloud;ck=Rk;const rk=wk.DecodeBufferToPointCloud(Tk,Rk);if(!rk.ok()||!Rk.ptr)throw new kk(rk.error_msg())}}const Ak=ck.num_points();if(Ak!==Qk.vertices||yk!==Qk.indices)throw new kk(`Draco: decoded ${Ak} vertices and ${yk} indices, the accessors declare ${Qk.vertices} and ${Qk.indices}`);const Ck=function(kk){return{[kk.DT_FLOAT32]:Float32Array,[kk.DT_INT8]:Int8Array,[kk.DT_INT16]:Int16Array,[kk.DT_INT32]:Int32Array,[kk.DT_UINT8]:Uint8Array,[kk.DT_UINT16]:Uint16Array,[kk.DT_UINT32]:Uint32Array}}(jk),Ek=[];for(const Rk of Object.keys(Yk)){const jk=Yk[Rk],rk=Qk.components[Rk],Tk=wk.GetAttributeByUniqueId(ck,jk);if(!Tk||0===Tk.ptr)throw new kk(`Draco: no attribute with id ${jk} (${Rk})`);const yk=Tk.data_type();if(!Ck[yk])throw new kk(`Draco: Cannot decode invalid data type ${yk}`);if(Tk.num_components()!==rk)throw new kk(`Draco: ${Rk} decodes to ${Tk.num_components()} components, its accessor declares ${rk}`);Ek.push([Rk,Tk,Ck[yk]])}let Gk=null;if(Uk===jk.TRIANGULAR_MESH){const kk=4*yk,rk=Rk(jk,kk);try{wk.GetTrianglesUInt32Array(ck,kk,rk),Gk=new Uint32Array(yk),Gk.set(new Uint32Array(jk.HEAPF32.buffer,rk,yk))}finally{jk._free(rk)}}const Lk=[];for(const[kk,rk,Yk]of Ek){const Qk=rk.num_components(),Tk=Ak*Qk,yk=Tk*Yk.BYTES_PER_ELEMENT,Uk=Rk(jk,yk);try{wk.GetAttributeDataArrayForAllPoints(ck,rk,rk.data_type(),yk,Uk),Lk.push({kind:kk,data:new Yk(jk.HEAPF32.buffer,Uk,Tk).slice(),size:Qk,byteOffset:rk.byte_offset(),byteStride:rk.byte_stride(),normalized:rk.normalized()})}finally{jk._free(Uk)}}return{indices:Gk,attributes:Lk,totalVertices:Ak}}finally{ck&&jk.destroy(ck),Tk&&jk.destroy(Tk),wk&&jk.destroy(wk)}}const rk=self;let Yk=null;self.onmessage=kk=>{let{data:Rk}=kk;if("init"===Rk.id){try{importScripts(Rk.url),Yk=DracoDecoderModule({wasmBinary:Rk.wasmBinary}),rk.postMessage({id:"initDone"})}catch(yk){rk.postMessage({id:"initError",message:yk instanceof Error?yk.message:String(yk)})}return}const{seq:Qk,data:wk,attributeIds:Tk,expected:ck}=Rk;Yk?Yk.then((kk=>{try{const Rk=jk(kk,wk,Tk,ck),Yk=Rk.attributes.map((kk=>kk.data.buffer));Rk.indices&&Yk.push(Rk.indices.buffer),rk.postMessage({id:"decoded",seq:Qk,...Rk},Yk)}catch(yk){rk.postMessage({id:"decodeError",seq:Qk,message:yk instanceof Error?yk.message:String(yk)})}}),(kk=>{rk.postMessage({id:"decodeError",seq:Qk,message:kk instanceof Error?kk.message:String(kk)})})):rk.postMessage({id:"decodeError",seq:Qk,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, jk.p + "dracoDecode.worker.ea943bcd.worker.js")
    }
    var Ck = jk(117),
      Ek = jk(6883),
      Gk = jk(1026);
    const Lk = 2;
    const Dk = 1e3;
    let bk = null,
      Bk = null;
    const Ik = [],
      dk = [];
    let lk = 0;
    const Sk = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let qk = null;

    function nk() {
      if (!bk) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: kk,
        wasmBinaryUrl: Rk
      } = bk;
      return Bk ??= (0, ck.E)(Rk), Bk.catch((() => {
        Bk = null
      })), Sk.workersStarted++, Promise.all([Bk, (0, Gk.k)()]).then((Rk => {
        let [jk] = Rk;
        return new Promise(((Rk, rk) => {
          const Yk = new Ak;
          Yk.onerror = kk => {
            Yk.onmessage = null, Yk.onerror = null, Yk.terminate(), rk(new Error("Draco: the decode worker failed to start" + (kk.message ? `: ${kk.message}` : " (its script did not load)")))
          }, Yk.onmessage = kk => {
            let {
              data: jk
            } = kk;
            Yk.onmessage = null, Yk.onerror = null, "initDone" === jk.id ? Rk(Yk) : (Yk.terminate(), rk(new Error(`Draco: ${"initError"===jk.id?jk.message:"the worker did not start"}`)))
          };
          const Qk = jk.slice().buffer,
            wk = {
              id: "init",
              url: kk,
              wasmBinary: Qk
            };
          Yk.postMessage(wk, [Qk])
        }))
      }))
    }

    function Kk(kk) {
      const Rk = Ik.indexOf(kk); - 1 !== Rk && Ik.splice(Rk, 1);
      const jk = dk.shift();
      jk && pk(jk)
    }

    function ak(kk, Rk) {
      kk.busy = !0, kk.releaseTimer && (clearTimeout(kk.releaseTimer), kk.releaseTimer = null);
      kk.worker.then((jk => {
        const rk = lk++;
        jk.onmessage = Yk => {
          let {
            data: Qk
          } = Yk;
          if (("decoded" === Qk.id || "decodeError" === Qk.id) && Qk.seq === rk) {
            if (jk.onmessage = null, jk.onerror = null, "decoded" === Qk.id) return Sk.decodes++, Rk.resolve({
              indices: Qk.indices,
              attributes: Qk.attributes,
              totalVertices: Qk.totalVertices
            }), void(() => {
              const Rk = dk.shift();
              Rk ? ak(kk, Rk) : (kk.busy = !1, kk.releaseTimer = setTimeout((() => {
                const Rk = Ik.indexOf(kk); - 1 !== Rk && Ik.splice(Rk, 1), kk.worker.then((kk => {
                  kk.terminate()
                }))
              }), Dk))
            })();
            jk.terminate(), Rk.reject(new Error(Qk.message)), Kk(kk)
          }
        }, jk.onerror = rk => {
          jk.onmessage = null, jk.onerror = null, jk.terminate(), Rk.reject(new Error(`Draco: the decode worker failed: ${rk.message}`)), Kk(kk)
        };
        const Yk = {
          id: "decode",
          seq: rk,
          data: Rk.data,
          attributeIds: Rk.attributeIds,
          expected: Rk.expected
        };
        jk.postMessage(Yk, [Rk.data.buffer])
      }), (jk => {
        Rk.reject(jk instanceof Error ? jk : new Error(String(jk))), Kk(kk)
      }))
    }

    function pk(kk) {
      const Rk = Ik.find((kk => !kk.busy));
      if (Rk) ak(Rk, kk);
      else {
        if (qk ??= (0, Ek.g)() ? 1 : function(kk, Rk) {
            const jk = kk ? Math.max(1, Math.min(Math.floor(.5 * kk), 4)) : 1;
            return Rk ? Math.min(jk, Lk) : jk
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, Ck.isMobile)()), Ik.length < qk) {
          const Rk = {
            worker: nk(),
            busy: !0,
            releaseTimer: null
          };
          return Ik.push(Rk), Sk.mostWorkers = Math.max(Sk.mostWorkers, Ik.length), void ak(Rk, kk)
        }
        dk.push(kk)
      }
    }

    function zk(kk, Rk, jk) {
      return new Promise(((rk, Yk) => {
        pk({
          data: new Int8Array(kk.buffer, kk.byteOffset, kk.byteLength).slice(),
          attributeIds: Rk,
          expected: jk,
          resolve: rk,
          reject: Yk
        })
      }))
    }
    var Fk = jk(45016),
      Hk = jk(45022),
      Zk = jk(6226),
      tk = jk(6221);
    const Xk = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function xk(kk) {
      const Rk = (0, tk.j)(kk.byteLength);
      if (Rk) throw new Zk.q(Rk);
      const {
        json: jk,
        bin: rk
      } = (0, Zk.D)(kk), Yk = (0, tk.f)(jk, rk);
      if (Yk) throw new Zk.q(Yk);
      try {
        return function(kk, Rk) {
          var jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk;
          const bk = new Map,
            Bk = jk => {
              let rk = bk.get(jk);
              if (!rk) {
                var Yk;
                const Qk = kk.bufferViews[jk],
                  wk = null !== (Yk = Qk.byteOffset) && void 0 !== Yk ? Yk : 0;
                rk = {
                  index: jk,
                  bytes: Rk.subarray(wk, wk + Qk.byteLength),
                  byteStride: Qk.byteStride
                }, bk.set(jk, rk)
              }
              return rk
            },
            Ik = new Map,
            dk = Rk => {
              let jk = Ik.get(Rk);
              if (!jk) {
                var rk;
                const Yk = kk.accessors[Rk];
                jk = {
                  index: Rk,
                  count: Yk.count,
                  type: Yk.type,
                  numComponents: Zk.r[Yk.type],
                  componentType: Yk.componentType,
                  normalized: null !== (rk = Yk.normalized) && void 0 !== rk && rk,
                  byteOffset: Yk.byteOffset,
                  bufferView: void 0 === Yk.bufferView ? null : Bk(Yk.bufferView),
                  min: Yk.min,
                  max: Yk.max
                }, Ik.set(Rk, jk)
              }
              return jk
            },
            lk = null !== (jk = null === (rk = kk.extensionsUsed) || void 0 === rk ? void 0 : rk.includes("KHR_draco_mesh_compression")) && void 0 !== jk && jk,
            Sk = (null !== (Yk = kk.meshes) && void 0 !== Yk ? Yk : []).map(((Rk, jk) => {
              const rk = Rk.primitives.map(((Rk, jk) => {
                var rk, Yk, Qk;
                const wk = lk ? null === (rk = Rk.extensions) || void 0 === rk ? void 0 : rk.KHR_draco_mesh_compression : void 0;
                let Tk = null;
                const ck = [];
                if (wk) {
                  const jk = {
                    vertices: kk.accessors[Rk.attributes.POSITION].count,
                    indices: void 0 === Rk.indices ? 0 : kk.accessors[Rk.indices].count,
                    components: {}
                  };
                  Tk = {
                    bufferView: Bk(wk.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: jk
                  };
                  for (const [rk, Yk] of Zk.h) {
                    const Qk = wk.attributes[rk];
                    if (void 0 === Qk) continue;
                    Tk.attributeIds[Yk] = Qk;
                    const ck = Rk.attributes[rk];
                    var yk;
                    if (void 0 !== ck) Tk.normalized[Yk] = null !== (yk = kk.accessors[ck].normalized) && void 0 !== yk && yk, jk.components[Yk] = Zk.r[kk.accessors[ck].type]
                  }
                } else
                  for (const [kk, Uk] of Zk.h) {
                    const jk = Rk.attributes[kk];
                    void 0 !== jk && ck.push({
                      semantic: kk,
                      kind: Uk,
                      accessor: dk(jk)
                    })
                  }
                return {
                  index: jk,
                  mode: null !== (Yk = Rk.mode) && void 0 !== Yk ? Yk : 4,
                  attributes: ck,
                  indices: wk || void 0 === Rk.indices ? null : dk(Rk.indices),
                  position: void 0 === Rk.attributes.POSITION ? null : dk(Rk.attributes.POSITION),
                  material: null !== (Qk = Rk.material) && void 0 !== Qk ? Qk : null,
                  draco: Tk
                }
              }));
              return {
                index: jk,
                name: Rk.name,
                primitives: rk,
                extras: Rk.extras
              }
            })),
            qk = (null !== (Qk = kk.nodes) && void 0 !== Qk ? Qk : []).map(((kk, Rk) => {
              var jk, rk;
              return {
                index: Rk,
                name: kk.name,
                children: null !== (jk = kk.children) && void 0 !== jk ? jk : [],
                mesh: null !== (rk = kk.mesh) && void 0 !== rk ? rk : null,
                translation: kk.translation,
                rotation: kk.rotation,
                scale: kk.scale,
                hasCamera: void 0 !== kk.camera,
                extras: kk.extras
              }
            })),
            nk = null !== (wk = null === (Tk = kk.extensionsUsed) || void 0 === Tk ? void 0 : Tk.includes("KHR_materials_unlit")) && void 0 !== wk && wk,
            Kk = null !== (ck = null === (yk = kk.extensionsUsed) || void 0 === yk ? void 0 : yk.includes("KHR_texture_transform")) && void 0 !== ck && ck,
            ak = (null !== (Uk = kk.materials) && void 0 !== Uk ? Uk : []).map(((kk, Rk) => {
              var jk, rk, Yk, Qk;
              const wk = kk.pbrMetallicRoughness,
                Tk = null === wk || void 0 === wk ? void 0 : wk.baseColorTexture;
              return {
                index: Rk,
                name: kk.name,
                extras: kk.extras,
                unlit: nk && void 0 !== (null === (jk = kk.extensions) || void 0 === jk ? void 0 : jk.KHR_materials_unlit),
                pbr: wk ? {
                  baseColorFactor: wk.baseColorFactor,
                  metallicFactor: wk.metallicFactor,
                  roughnessFactor: wk.roughnessFactor
                } : null,
                baseColorTexture: Tk ? {
                  texture: Tk.index,
                  transform: Kk && (null === (rk = Tk.extensions) || void 0 === rk ? void 0 : rk.KHR_texture_transform) || null
                } : null,
                emissiveFactor: kk.emissiveFactor,
                alphaMode: null !== (Yk = kk.alphaMode) && void 0 !== Yk ? Yk : "OPAQUE",
                alphaCutoff: kk.alphaCutoff,
                doubleSided: null !== (Qk = kk.doubleSided) && void 0 !== Qk && Qk
              }
            })),
            pk = (null !== (Ak = kk.textures) && void 0 !== Ak ? Ak : []).map(((Rk, jk) => {
              var rk, Yk;
              const Qk = void 0 === Rk.sampler ? Xk : {
                index: Rk.sampler,
                ...null === (rk = kk.samplers) || void 0 === rk ? void 0 : rk[Rk.sampler]
              };
              return {
                index: jk,
                sampler: {
                  index: Qk.index,
                  magFilter: Qk.magFilter,
                  minFilter: Qk.minFilter,
                  wrapS: Qk.wrapS,
                  wrapT: Qk.wrapT
                },
                image: null !== (Yk = Rk.source) && void 0 !== Yk ? Yk : -1
              }
            })),
            zk = (null !== (Ck = kk.images) && void 0 !== Ck ? Ck : []).map(((kk, Rk) => ({
              index: Rk,
              name: kk.name,
              mimeType: kk.mimeType,
              bufferView: Bk(kk.bufferView)
            }))),
            Fk = null !== (Ek = (0, Zk.A)(kk)) && void 0 !== Ek ? Ek : 0;
          return {
            json: kk,
            rootNodes: null !== (Gk = null === (Lk = kk.scenes) || void 0 === Lk || null === (Dk = Lk[Fk]) || void 0 === Dk ? void 0 : Dk.nodes) && void 0 !== Gk ? Gk : [],
            nodes: qk,
            meshes: Sk,
            materials: ak,
            textures: pk,
            images: zk
          }
        }(jk, rk)
      } catch (Qk) {
        throw Qk instanceof Zk.k ? Qk : new Zk.k(`reading the GLB failed: ${Qk instanceof Error?Qk.message:String(Qk)}`)
      }
    }
    async function Jk(kk, Rk) {
      var jk, rk;
      const Yk = kk.draco;
      if (!Yk) throw new Zk.k("not a Draco primitive");
      let Qk;
      try {
        Qk = await Rk(Yk.bufferView.bytes, Yk.attributeIds, Yk.expected)
      } catch (yk) {
        throw new Zk.k(`Draco decoding failed: ${yk instanceof Error?yk.message:String(yk)}`)
      }
      const {
        vertices: wk,
        indices: Tk,
        components: ck
      } = Yk.expected;
      if (Qk.totalVertices !== wk || (null !== (jk = null === (rk = Qk.indices) || void 0 === rk ? void 0 : rk.length) && void 0 !== jk ? jk : 0) !== Tk || Qk.attributes.some((kk => kk.size !== ck[kk.kind] || kk.data.length !== wk * kk.size))) throw new Zk.k("Draco decoding gave other counts than the accessors declare");
      for (const Uk of Qk.attributes) {
        const kk = Yk.normalized[Uk.kind];
        void 0 !== kk && (Uk.normalized = kk)
      }
      return Qk
    }
    const Nk = new WeakMap;

    function vk(kk, Rk) {
      var jk;
      const rk = null !== (jk = Nk.get(kk)) && void 0 !== jk ? jk : Rk(kk);
      return Nk.set(kk, rk), rk
    }

    function fk(kk) {
      const Rk = kk.bufferView,
        jk = 5125 === kk.componentType ? Uint32Array : Uint16Array,
        rk = Rk.bytes.buffer,
        Yk = Rk.bytes.byteOffset + (kk.byteOffset || 0);
      return Yk % jk.BYTES_PER_ELEMENT !== 0 ? new jk(rk.slice(Yk, Yk + kk.count * jk.BYTES_PER_ELEMENT), 0) : new jk(rk, Yk, kk.count)
    }

    function ik(kk, Rk) {
      if (kk.min && kk.max) return [new Float64Array(kk.min), new Float64Array(kk.max)];
      const jk = Rk.find((kk => {
          let {
            kind: Rk
          } = kk;
          return "position" === Rk
        })),
        rk = jk ? (0, Hk.i)(jk, kk.count) : new Float32Array(0);
      return (0, Hk.v)(rk.length / 3, ((kk, Rk) => rk[3 * kk + Rk]))
    }

    function Vk(kk) {
      const Rk = kk.attributes.map((kk => {
          var Rk, jk;
          let {
            kind: rk,
            accessor: Yk
          } = kk;
          const {
            bufferView: Qk,
            numComponents: wk
          } = Yk;
          if (!Qk) {
            return {
              kind: rk,
              data: vk(Yk, (() => new Float32Array(wk * Yk.count))),
              offset: 0,
              stride: 4 * wk,
              components: wk,
              glType: 5126,
              isNormalized: !1
            }
          }
          const Tk = null !== (Rk = Qk.byteStride) && void 0 !== Rk ? Rk : wk * Zk.d[Yk.componentType];
          return {
            kind: rk,
            data: Qk.bytes,
            offset: null !== (jk = Yk.byteOffset) && void 0 !== jk ? jk : 0,
            stride: Tk,
            components: wk,
            glType: Yk.componentType,
            isNormalized: Yk.normalized
          }
        })),
        jk = kk.indices,
        rk = jk && vk(jk, fk),
        Yk = kk.position;
      return new Hk.f(Rk, rk, Yk.count, ...ik(Yk, Rk))
    }
    const sk = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function uk(kk, Rk) {
      const jk = Rk.attributes.map((kk => {
        let {
          kind: Rk,
          data: jk,
          size: rk,
          byteOffset: Yk,
          byteStride: Qk,
          normalized: wk
        } = kk;
        return {
          kind: Rk,
          data: jk,
          offset: Yk,
          stride: Qk,
          components: rk,
          glType: 5120 + sk.indexOf(jk.constructor),
          isNormalized: wk
        }
      }));
      return new Hk.f(jk, Rk.indices, Rk.totalVertices, ...ik(kk.position, jk))
    }

    function Pk(kk) {
      const Rk = kk.lastIndexOf("/");
      return Rk < 0 ? kk : kk.substring(Rk + 1)
    }

    function mk(kk) {
      const Rk = kk.lastIndexOf("/");
      return Rk < 0 ? "" : kk.substring(0, Rk + 1)
    }

    function hk(kk) {
      return kk.name || `node${kk.index}`
    }
    const gk = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      ek = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      Wk = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function Ok(kk) {
      var Rk, jk, rk, Yk;
      const Qk = null !== (Rk = kk.minFilter) && void 0 !== Rk ? Rk : 9987;
      return 9729 === (null !== (jk = kk.magFilter) && void 0 !== jk ? jk : 9729) ? null !== (rk = ek[Qk]) && void 0 !== rk ? rk : 3 : null !== (Yk = Wk[Qk]) && void 0 !== Yk ? Yk : 4
    }
    const Mk = {
      33071: 0,
      33648: 2
    };

    function kR(kk) {
      var Rk;
      return null !== (Rk = Mk[null !== kk && void 0 !== kk ? kk : 10497]) && void 0 !== Rk ? Rk : 1
    }

    function RR(kk) {
      return 9728 === kk.minFilter || 9729 === kk.minFilter
    }

    function jR(kk) {
      var Rk, jk, rk;
      const Yk = Float64Array.from(null !== (Rk = kk.scale) && void 0 !== Rk ? Rk : [1, 1, 1]);
      return kk.hasCamera && (Yk[0] = -1), {
        translation: Float64Array.from(null !== (jk = kk.translation) && void 0 !== jk ? jk : [0, 0, 0]),
        rotation: Float64Array.from(null !== (rk = kk.rotation) && void 0 !== rk ? rk : [0, 0, 0, 1]),
        scale: Yk
      }
    }

    function rR(kk, Rk) {
      let {
        translation: jk,
        rotation: rk,
        scale: Yk
      } = kk;
      const Qk = new Float32Array(16);
      return (0, Fk.d)(Yk, 0, rk, 0, jk, 0, Qk), Rk && (0, Fk.l)(Qk, Rk, 0, Qk), Qk
    }
    class YR {
      constructor(kk, Rk, jk, rk) {
        this.model = kk, this.decode = Rk, this.fileInfo = jk, this.uniqueRootUrl = rk, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const Yk = new Set,
          Qk = (Rk, jk) => {
            const rk = kk.nodes[Rk];
            if (this.parents.has(rk)) throw new Zk.k(`/nodes/${Rk}: Invalid recursive node hierarchy`);
            this.parents.set(rk, jk);
            const wk = null === rk.mesh ? [] : kk.meshes[rk.mesh].primitives,
              Tk = wk.map((kk => {
                const Rk = wk.length > 1;
                return {
                  name: Rk ? `${hk(rk)}_primitive${kk.index}` : hk(rk),
                  node: rk,
                  primitive: kk,
                  part: Rk,
                  geometry: null
                }
              }));
            this.uses.set(rk, Tk);
            const ck = null !== rk.mesh && Yk.has(rk.mesh);
            Yk.add(rk.mesh), this.own.set(rk, ck ? [] : Tk);
            for (const kk of rk.children) Qk(kk, rk)
          };
        for (const wk of kk.rootNodes) Qk(wk, null);
        this.primitives = kk.nodes.flatMap((kk => {
          var Rk;
          return null !== (Rk = this.own.get(kk)) && void 0 !== Rk ? Rk : []
        }))
      }
      decodeGeometries() {
        const kk = new Map;
        return Promise.all(this.primitives.map((async Rk => {
          const {
            primitive: jk
          } = Rk, rk = jk.draco;
          let Yk = rk ? kk.get(rk.bufferView.index) : Promise.resolve(Vk(jk));
          Yk || (Yk = Jk(jk, this.decode).then((kk => uk(jk, kk))), kk.set(rk.bufferView.index, Yk)), Rk.geometry = await Yk
        })))
      }
      parentOf(kk) {
        var Rk;
        return null !== (Rk = this.parents.get(kk)) && void 0 !== Rk ? Rk : null
      }
      meshesUnder(kk) {
        const Rk = this.model.nodes.filter((kk => this.uses.has(kk)));
        for (const rk of Rk) {
          const Rk = this.uses.get(rk),
            jk = Rk.find((Rk => Rk.name === kk));
          if (jk) return 1 === Rk.length ? this.subtree(rk) : this.own.get(rk).includes(jk) ? [jk] : []
        }
        const jk = Rk.find((Rk => 1 !== this.uses.get(Rk).length && hk(Rk) === kk));
        return jk ? this.subtree(jk) : null
      }
      subtree(kk) {
        return [...this.own.get(kk), ...kk.children.flatMap((kk => this.subtree(this.model.nodes[kk])))]
      }
      worldMatrix(kk, Rk, jk) {
        let rk = rR(jR(Rk ? gk : {}), null);
        const Yk = [];
        for (let wk = kk.part ? kk.node : this.parentOf(kk.node); wk; wk = this.parentOf(wk)) Yk.unshift(wk);
        for (const wk of Yk) rk = rR(jR(wk), rk);
        const Qk = jR(kk.part ? {} : kk.node);
        return void 0 !== jk && Qk.scale.fill(jk), rR(Qk, rk)
      }
      floats(kk) {
        const {
          vertexAttributes: Rk,
          vertexCount: jk
        } = kk.geometry;
        return new Map(Rk.map((kk => [kk.kind, (0, Hk.i)(kk, jk)])))
      }
      imageUrl(kk) {
        return function(kk, Rk, jk) {
          let {
            name: rk
          } = Rk;
          return `data:${kk}${rk}#image${jk}`
        }(this.uniqueRootUrl, this.fileInfo, kk)
      }
      textureDesc(kk, Rk) {
        var jk;
        let {
          texture: rk,
          transform: Yk
        } = kk;
        const {
          sampler: Qk,
          image: wk
        } = this.model.textures[rk], {
          bufferView: Tk,
          mimeType: ck,
          name: yk
        } = this.model.images[wk], Uk = Yk && {
          ...Yk.offset ? {
            uOffset: Yk.offset[0],
            vOffset: Yk.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...Yk.rotation ? {
            wAng: -Yk.rotation
          } : {},
          ...Yk.scale ? {
            uScale: Yk.scale[0],
            vScale: Yk.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(wk),
          noMipmap: RR(Qk),
          invertY: !1,
          samplingMode: Ok(Qk),
          data: {
            bytes: Tk.bytes,
            mimeType: ck,
            label: yk,
            context: `/textures/${rk}`
          },
          sets: {
            wrapU: kR(Qk.wrapS),
            wrapV: kR(Qk.wrapT),
            ...Uk,
            coordinatesIndex: null !== (jk = null === Yk || void 0 === Yk ? void 0 : Yk.texCoord) && void 0 !== jk ? jk : 0,
            hasAlpha: Rk
          }
        }
      }
    }
    async function QR(kk, Rk, jk, rk, Yk, Qk) {
      let wk = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const Tk = function(kk, Rk, jk) {
          return "string" !== typeof Rk ? {
            url: "",
            rootUrl: kk,
            name: jk()
          } : Rk ? Rk.startsWith("data:") ? {
            url: Rk,
            rootUrl: kk,
            name: ""
          } : kk ? {
            url: kk + Rk,
            rootUrl: kk,
            name: Rk
          } : {
            url: Rk,
            rootUrl: mk(Rk),
            name: Pk(Rk)
          } : {
            url: kk,
            rootUrl: mk(kk),
            name: Pk(kk)
          }
        }(jk, kk, Yk),
        ck = {};
      Rk.addPendingData(ck);
      try {
        const jk = xk(await async function(kk, Rk) {
            return "string" !== typeof Rk ? Rk : kk.url.startsWith("data:") ? (0, Zk.v)(kk.url) : await (0, Zk.y)(kk.url)
          }(Tk, kk)),
          ck = new YR(jk, rk, Tk, function(kk, Rk) {
            let {
              rootUrl: jk,
              name: rk
            } = kk;
            return !jk.startsWith("file:") && rk ? jk : `${jk}${Rk()}/`
          }(Tk, Yk));
        return await Qk(ck), Rk.importedMeshesFiles && (Rk.loadingPluginName = "lX", wk && Rk.importedMeshesFiles.push(Tk.url)), ck
      } finally {
        Rk.removePendingData(ck)
      }
    }
    var wR = jk(45069),
      TR = jk(44985),
      cR = jk(45325);

    function yR(kk) {
      if (null === kk || void 0 === kk || !kk.min || !kk.max) return null;
      const [Rk, jk, rk] = kk.min, [Yk, Qk, wk] = kk.max, {
        BoundingInfo: Tk,
        jF: ck
      } = (0, wR.d)();
      return new Tk(new ck(Rk, jk, rk), new ck(Yk, Qk, wk))
    }

    function UR(kk) {
      (0, TR.g)(kk) || (kk.geometry && kk.geometry.useBoundingInfoFromGeometry ? kk._updateBoundingInfo() : kk.refreshBoundingInfo(!0, !0))
    }
    class AR {
      constructor(kk, Rk) {
        this.OR = kk, this.decode = Rk, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(kk) {
        let Rk = this.viewData.get(kk.index);
        return Rk || (Rk = this.bufferData.then((() => kk.bytes)), this.viewData.set(kk.index, Rk)), Rk
      }
      viewBuffer(kk) {
        let Rk = this.viewBuffers.get(kk.index);
        return Rk || (Rk = this.viewBytes(kk).then((kk => new((0, wR.d)().GA)(this.OR.YB(), kk, !1))), this.viewBuffers.set(kk.index, Rk)), Rk
      }
      vertexBuffer(kk, Rk) {
        const {
          kind: jk,
          data: rk
        } = Rk, Yk = `${kk.index}:${jk}`;
        let Qk = this.vertexBuffers.get(Yk);
        if (!Qk) {
          const wk = kk.bufferView;
          Qk = wk ? this.viewBuffer(wk).then((kk => this.layoutVertexBuffer(kk, Rk))) : Promise.resolve(rk).then((kk => new((0, wR.d)().VertexBuffer)(this.OR.YB(), kk, jk, !1))), this.vertexBuffers.set(Yk, Qk)
        }
        return Qk
      }
      layoutVertexBuffer(kk, Rk) {
        let {
          kind: jk,
          offset: rk,
          stride: Yk,
          components: Qk,
          glType: wk,
          isNormalized: Tk
        } = Rk;
        const ck = this.OR.YB();
        return new((0, wR.d)().VertexBuffer)(ck, kk, jk, !1, void 0, Yk, void 0, rk, Qk, wk, Tk, !0, void 0, !0)
      }
      load(kk, Rk, jk) {
        const rk = (0, TR.g)(jk),
          Yk = kk => {
            rk || (jk._delayInfo = jk._delayInfo || [], -1 === jk._delayInfo.indexOf(kk) && jk._delayInfo.push(kk))
          },
          Qk = Rk.draco;
        if (Qk) {
          for (const kk in Qk.attributeIds) Yk(kk);
          let wk = this.dracoGeometry.get(Qk.bufferView.index);
          return wk || (wk = this.viewBytes(Qk.bufferView).then((async () => {
            let Yk;
            try {
              Yk = await Jk(Rk, this.decode)
            } catch (ck) {
              throw new Zk.k(`${kk}: ${ck instanceof Error?ck.message:String(ck)}`)
            }
            const Qk = uk(Rk, Yk);
            if (rk) return Qk;
            const wk = yR(Rk.position),
              Tk = new((0, wR.d)().MirroredGeometry)(jk.name, this.OR);
            wk && (Tk._boundingInfo = wk, Tk.useBoundingInfoFromGeometry = !0), Qk.indexData && Tk.setIndices(Qk.indexData);
            for (const kk of Qk.vertexAttributes) Tk.setVerticesBuffer(this.layoutVertexBuffer(kk.data, kk), Qk.vertexCount);
            return Tk.link(Qk), Tk
          })), this.dracoGeometry.set(Qk.bufferView.index, wk)), wk
        }
        const wk = [],
          Tk = Vk(Rk);
        if (rk) return jk.isUnIndexed = !Tk.indexData, jk.hasVertexAlpha = (0, cR.f)(Rk), Promise.resolve(Tk);
        const ck = new((0, wR.d)().MirroredGeometry)(jk.name, this.OR),
          {
            indexData: yk
          } = Tk;
        yk ? wk.push(this.viewBytes(Rk.indices.bufferView).then((() => {
          ck.setIndices(yk)
        }))) : jk.isUnIndexed = !0;
        for (const [Uk, {
            kind: Ak,
            accessor: Ck
          }] of Rk.attributes.entries()) Yk(Ak), wk.push(this.vertexBuffer(Ck, Tk.vertexAttributes[Uk]).then((kk => {
          if ("position" === kk.getKind()) {
            const kk = yR(Ck);
            kk && (ck._boundingInfo = kk, ck.useBoundingInfoFromGeometry = !0)
          }
          ck.setVerticesBuffer(kk, Tk.vertexCount)
        })));
        return (0, cR.f)(Rk) && (jk.hasVertexAlpha = !0), Promise.all(wk).then((() => (ck.link(Tk), ck)))
      }
    }
    var CR, ER = jk(44922),
      GR = jk(43688),
      LR = jk(45247),
      DR = jk(44837),
      bR = jk(44908),
      BR = jk(3354),
      IR = jk(44892);

    function dR(kk, Rk) {
      kk.metadata = kk.metadata || {};
      const jk = kk._internalMetadata = kk._internalMetadata || {},
        rk = jk.lX = jk.lX || {};
      (rk.pointers = rk.pointers || []).push(Rk)
    }

    function lR(kk, Rk) {
      if (Rk && Object.keys(Rk).length > 0) {
        const jk = kk.metadata = kk.metadata || {};
        (jk.lX = jk.lX || {}).extras = Rk
      }
    }

    function SR(kk, Rk) {
      Rk.position = kk.translation ? GR.j.FromArray(kk.translation) : GR.j.Zero(), Rk.rotationQuaternion = kk.rotation ? GR.e.FromArray(kk.rotation) : GR.e.Identity(), Rk.XA = kk.scale ? GR.j.FromArray(kk.scale) : GR.j.One()
    }
    class qR {
      constructor(kk, Rk) {
        if (this.OR = kk, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Rk) {
          const Rk = kk.YB(),
            jk = kk.H6.add((() => {
              this.dispose()
            })),
            rk = Rk.Trk.add((() => {
              for (const kk of [...this.geometries, ...this.meshes, ...this.textures]) kk._rebuild()
            }));
          this.release = () => {
            kk.H6.remove(jk), Rk.Trk.remove(rk)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const kk of this.meshes) this.OR.Urk(kk);
          for (const kk of this.materials) this.OR.addMaterial(kk);
          for (const kk of this.geometries) this.OR.addGeometry(kk);
          for (const kk of this.transformNodes) this.OR.addTransformNode(kk);
          for (const kk of this.textures) this.OR.addTexture(kk)
        }
      }
      dispose() {
        var kk;
        for (const Rk of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const kk of Rk.slice()) kk.dispose();
          Rk.length = 0
        }
        null === (kk = this.release) || void 0 === kk || kk.call(this), this.release = null
      }
    }
    class nR {
      constructor(kk, Rk, jk, rk, Yk, Qk, wk) {
        this.asset = kk, this.OR = Rk, this.tree = jk, this.geometryData = Yk, this.materials = Qk, this.lite = wk, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = rk ? jk : null
      }
      create(kk) {
        if (this.lite) return kk();
        const Rk = this.OR;
        Rk._blockEntityCollection = !!this.container;
        try {
          const Rk = kk();
          return this.container && (Rk._parentContainer = this.container), Rk
        } finally {
          Rk._blockEntityCollection = !1
        }
      }
      node(kk, Rk) {
        return this.create((() => this.lite ? Rk ? (0, LR.e)(this.lite, kk) : (0, LR.j)(this.lite, kk) : Rk ? new((0, wR.d)().Mesh)(kk, this.OR) : new((0, wR.d)().TransformNode)(kk, this.OR)))
      }
      async load() {
        var kk;
        this.asset.model.json.nodes && this.createRoot();
        const Rk = this.lite ? null : this.OR,
          jk = null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.blockMaterialDirtyMechanism) && void 0 !== kk && kk;
        let rk;
        Rk && (Rk.blockMaterialDirtyMechanism = !0);
        try {
          rk = this.loadScene()
        } finally {
          null === Rk || void 0 === Rk || Rk._forceBlockMaterialDirtyMechanism(jk)
        }
        await rk;
        const {
          root: Yk,
          tree: Qk
        } = this;
        Yk && (Yk.zK(!0), Qk.meshes.push(Yk), Qk.rootNodes.push(Yk));
        for (const Tk of this.asset.model.nodes) {
          const kk = this.nodeObjects.get(Tk.index);
          kk && ["TransformNode", "LiteNode"].includes(kk.getClassName()) && Qk.transformNodes.push(kk);
          for (const Rk of null !== (wk = this.nodePrimitives.get(Tk.index)) && void 0 !== wk ? wk : []) {
            var wk;
            Qk.meshes.push(Rk);
            const kk = Rk.geometry;
            kk && !Qk.geometries.includes(kk) && Qk.geometries.push(kk)
          }
        }
      }
      createRoot() {
        const kk = this.node("__root__", !0);
        this.root = kk, kk.zK(!1), this.OR.useRightHandedSystem || SR(gk, kk)
      }
      loadScene() {
        const kk = [];
        for (const Rk of this.asset.model.rootNodes) kk.push(this.loadNode(this.asset.model.nodes[Rk], (kk => {
          kk.parent = this.root
        })));
        return kk.push(Promise.resolve()), Promise.all(kk).then((() => {}))
      }
      loadNode(kk, Rk) {
        const jk = `/nodes/${kk.index}`,
          rk = [],
          Yk = Yk => {
            if (dR(Yk, jk), SR(kk, Yk), kk.hasCamera && !this.OR.useRightHandedSystem) {
              const {
                XA: kk
              } = Yk;
              kk.set(-1, kk.y, kk.z)
            }
            for (const Rk of kk.children) rk.push(this.loadNode(this.asset.model.nodes[Rk], (kk => {
              kk.parent = Yk
            })));
            (jk => {
              lR(jk, kk.extras), Rk(jk)
            })(Yk)
          };
        if (null === kk.mesh) {
          const Rk = this.node(hk(kk), !1);
          this.nodeObjects.set(kk.index, Rk), Yk(Rk)
        } else {
          const Rk = this.asset.model.meshes[kk.mesh];
          rk.push(this.loadMesh(`/meshes/${Rk.index}`, kk, Rk, Yk))
        }
        return Promise.all(rk).then((() => {
          for (const jk of null !== (Rk = this.nodePrimitives.get(kk.index)) && void 0 !== Rk ? Rk : []) {
            var Rk;
            UR(jk)
          }
          return this.nodeObjects.get(kk.index)
        }))
      }
      loadMesh(kk, Rk, jk, rk) {
        const Yk = [],
          Qk = hk(Rk);
        if (1 === jk.primitives.length) {
          const rk = jk.primitives[0];
          Yk.push(this.loadPrimitive(`${kk}/primitives/${rk.index}`, Qk, rk, (kk => {
            this.nodeObjects.set(Rk.index, kk), this.nodePrimitives.set(Rk.index, [kk])
          })))
        } else {
          const rk = this.node(Qk, !1);
          this.nodeObjects.set(Rk.index, rk);
          const wk = [];
          this.nodePrimitives.set(Rk.index, wk);
          for (const Rk of jk.primitives) Yk.push(this.loadPrimitive(`${kk}/primitives/${Rk.index}`, `${Qk}_primitive${Rk.index}`, Rk, (kk => {
            kk.parent = rk, wk.push(kk)
          })))
        }
        const wk = this.nodeObjects.get(Rk.index);
        return rk(wk), Promise.all(Yk).then((() => wk))
      }
      loadPrimitive(kk, Rk, jk, rk) {
        const Yk = [],
          Qk = this.node(Rk, !0);
        if (Qk.sideOrientation = this.OR.useRightHandedSystem ? DR.e.CounterClockWiseSideOrientation : DR.e.ClockWiseSideOrientation, Yk.push(this.geometryData.load(kk, jk, Qk).then((kk => {
            if ((0, TR.g)(Qk)) {
              var Rk, jk;
              const rk = kk;
              Qk.replaceModel(rk, Int32Array.of(0, null !== (Rk = null === (jk = rk.indexData) || void 0 === jk ? void 0 : jk.length) && void 0 !== Rk ? Rk : rk.vertexCount, 0, rk.vertexCount))
            } else this.create((() => (kk.applyToMesh(Qk), kk)))
          }))), this.materials) {
          const kk = 0 === jk.mode ? DR.e.PointListDrawMode : DR.e.TriangleFillMode,
            Rk = null === jk.material ? null : this.asset.model.materials[jk.material];
          Yk.push(this.loadMaterial(Rk, kk, (kk => {
            Qk.material = kk
          })))
        }
        return dR(Qk, kk), rk(Qk), Promise.all(Yk).then((() => Qk))
      }
      loadMaterial(kk, Rk, jk) {
        var rk;
        const Yk = `${null!==(rk=null===kk||void 0===kk?void 0:kk.index)&&void 0!==rk?rk:"default"}:${Rk}`;
        let Qk = this.materialData.get(Yk);
        return Qk || (Qk = this.createMaterial(kk, Rk), this.materialData.set(Yk, Qk)), jk(Qk.material), Qk.promise
      }
      createMaterial(kk, Rk) {
        const jk = kk ? kk.name || `material${kk.index}` : "__GLTFLoader._default",
          {
            style: rk,
            unlit: Yk
          } = this.materials;
        let Qk;
        const wk = this.create((() => {
          const wk = (0, IR.g)({
            name: jk,
            OR: this.OR,
            sets: {
              ...(0, cR.e)(this.asset, kk, rk, Yk),
              fillMode: Rk
            },
            unrendered: !0
          });
          return Qk = wk.model, wk.mirror
        }));
        let Tk = Promise.resolve();
        if (kk) {
          const Rk = `/materials/${kk.index}`,
            rk = Qk.diffuseTexture;
          if (rk && !rk.mirror) Tk = new Promise((kk => setTimeout(kk)));
          else if (rk) {
            const Yk = rk.mirror;
            Yk._parentContainer = this.container, Yk.name = `${jk} (Base Color)`, dR(Yk, `${Rk}${kk.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(Yk), Tk = (0, bR.n)(rk)
          }
          lR(wk, kk.extras), dR(wk, Rk)
        }
        return this.tree.materials.push(wk), {
          material: wk,
          promise: Tk
        }
      }
    }

    function KR() {
      ER.i.dracoDecodes = Sk.decodes, ER.i.dracoWorkersStarted = Sk.workersStarted, ER.i.dracoMostWorkers = Sk.mostWorkers
    }
    async function aR(kk, Rk, jk, Yk, Qk) {
      try {
        return await async function(kk, Rk, jk, Yk, Qk, wk) {
          var Tk;
          let ck;
          const yk = null === (Tk = (0, BR.g)()) || void 0 === Tk ? void 0 : Tk.JA,
            Uk = null !== yk && void 0 !== yk && yk.JH && Rk === yk.e_() ? yk : null,
            Ak = Qk && !Uk;
          return await QR(kk, Rk, jk, Yk, rk.d, (kk => (ck = new qR(Rk, Ak), new nR(kk, Rk, ck, Ak, new AR(Rk, Yk), wk, Uk).load())), !Qk), ck
        }(kk, Rk, jk, zk, Yk, Qk)
      } finally {
        KR()
      }
    }
    async function pR(kk, Rk, jk, Yk) {
      try {
        return await QR(kk, Rk, jk, zk, rk.d, (kk => Yk(kk, new AR(Rk, zk))))
      } finally {
        KR()
      }
    }
    CR = Tk, bk || (bk = {
      scriptUrl: new URL(CR.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(CR.wasmBinaryUrl, location.href).href
    })
  },
  41346: kk => {
    kk.exports = function(kk, Rk, jk, rk) {
      var Yk = self || window;
      try {
        try {
          var Qk;
          try {
            Qk = new Yk.Blob([kk])
          } catch (yk) {
            (Qk = new(Yk.BlobBuilder || Yk.WebKitBlobBuilder || Yk.MozBlobBuilder || Yk.MSBlobBuilder)).append(kk), Qk = Qk.getBlob()
          }
          var wk = Yk.URL || Yk.webkitURL,
            Tk = wk.createObjectURL(Qk),
            ck = new Yk[Rk](Tk, jk);
          return wk.revokeObjectURL(Tk), ck
        } catch (yk) {
          return new Yk[Rk]("data:application/javascript,".concat(encodeURIComponent(kk)), jk)
        }
      } catch (yk) {
        if (!rk) throw Error("Inline worker is not supported");
        return new Yk[Rk](rk, jk)
      }
    }
  },
  66038: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  66045: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);