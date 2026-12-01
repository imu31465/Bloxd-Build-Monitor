export const id = 254;
export const ids = [254];
export const modules = {
  54804: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      loadGlbAsset: () => uL,
      loadGlbTree: () => fL
    });
    var pr = tr(40150),
      sr = tr(144),
      Kr = tr(1338);

    function Cr(rr) {
      return (0, sr.isDiscordClient)() ? `https://${Kr.e.discordDomain}/${rr.href}` : rr.href
    }
    const br = {
      scriptUrl: Cr(new tr.U(tr(54812))),
      wasmBinaryUrl: Cr(new tr.U(tr(54819)))
    };
    var kr = tr(2627),
      Sr = tr(38044),
      Rr = tr.n(Sr);

    function Nr() {
      return Rr()('(()=>{class rr extends Error{}function Lr(Lr,tr){const pr=Lr._malloc(tr);if(0===pr)throw new rr(`Draco: the decoder\'s heap refused ${tr} bytes`);return pr}function tr(tr,pr,sr,Kr){let Cr=null,br=null,kr=null;try{Cr=new tr.Decoder,br=new tr.DecoderBuffer,br.Init(pr,pr.byteLength);let Sr=0;const Rr=Cr.GetEncodedGeometryType(br);if(Rr===tr.TRIANGULAR_MESH){const Lr=new tr.Mesh;kr=Lr;const pr=Cr.DecodeBufferToMesh(br,Lr);if(!pr.ok()||0===Lr.ptr)throw new rr(pr.error_msg());Sr=3*Lr.num_faces()}else{if(Rr!==tr.POINT_CLOUD)throw new rr(`Draco: Cannot decode invalid geometry type ${Rr}`);{const Lr=new tr.PointCloud;kr=Lr;const pr=Cr.DecodeBufferToPointCloud(br,Lr);if(!pr.ok()||!Lr.ptr)throw new rr(pr.error_msg())}}const Nr=kr.num_points();if(Nr!==Kr.vertices||Sr!==Kr.indices)throw new rr(`Draco: decoded ${Nr} vertices and ${Sr} indices, the accessors declare ${Kr.vertices} and ${Kr.indices}`);const yr=function(rr){return{[rr.DT_FLOAT32]:Float32Array,[rr.DT_INT8]:Int8Array,[rr.DT_INT16]:Int16Array,[rr.DT_INT32]:Int32Array,[rr.DT_UINT8]:Uint8Array,[rr.DT_UINT16]:Uint16Array,[rr.DT_UINT32]:Uint32Array}}(tr),qr=[];for(const Lr of Object.keys(sr)){const tr=sr[Lr],pr=Kr.components[Lr],br=Cr.GetAttributeByUniqueId(kr,tr);if(!br||0===br.ptr)throw new rr(`Draco: no attribute with id ${tr} (${Lr})`);const Sr=br.data_type();if(!yr[Sr])throw new rr(`Draco: Cannot decode invalid data type ${Sr}`);if(br.num_components()!==pr)throw new rr(`Draco: ${Lr} decodes to ${br.num_components()} components, its accessor declares ${pr}`);qr.push([Lr,br,yr[Sr]])}let Br=null;if(Rr===tr.TRIANGULAR_MESH){const rr=4*Sr,pr=Lr(tr,rr);try{Cr.GetTrianglesUInt32Array(kr,rr,pr),Br=new Uint32Array(Sr),Br.set(new Uint32Array(tr.HEAPF32.buffer,pr,Sr))}finally{tr._free(pr)}}const ar=[];for(const[rr,pr,sr]of qr){const Kr=pr.num_components(),br=Nr*Kr,Sr=br*sr.BYTES_PER_ELEMENT,Rr=Lr(tr,Sr);try{Cr.GetAttributeDataArrayForAllPoints(kr,pr,pr.data_type(),Sr,Rr),ar.push({kind:rr,data:new sr(tr.HEAPF32.buffer,Rr,br).slice(),size:Kr,byteOffset:pr.byte_offset(),byteStride:pr.byte_stride(),normalized:pr.normalized()})}finally{tr._free(Rr)}}return{indices:Br,attributes:ar,totalVertices:Nr}}finally{kr&&tr.destroy(kr),br&&tr.destroy(br),Cr&&tr.destroy(Cr)}}const pr=self;let sr=null;self.onmessage=rr=>{let{data:Lr}=rr;if("init"===Lr.id){try{importScripts(Lr.url),sr=DracoDecoderModule({wasmBinary:Lr.wasmBinary}),pr.postMessage({id:"initDone"})}catch(Sr){pr.postMessage({id:"initError",message:Sr instanceof Error?Sr.message:String(Sr)})}return}const{seq:Kr,data:Cr,attributeIds:br,expected:kr}=Lr;sr?sr.then((rr=>{try{const Lr=tr(rr,Cr,br,kr),sr=Lr.attributes.map((rr=>rr.data.buffer));Lr.indices&&sr.push(Lr.indices.buffer),pr.postMessage({id:"decoded",seq:Kr,...Lr},sr)}catch(Sr){pr.postMessage({id:"decodeError",seq:Kr,message:Sr instanceof Error?Sr.message:String(Sr)})}}),(rr=>{pr.postMessage({id:"decodeError",seq:Kr,message:rr instanceof Error?rr.message:String(rr)})})):pr.postMessage({id:"decodeError",seq:Kr,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, tr.p + "dracoDecode.worker.f25de68b.worker.js")
    }
    var yr = tr(107),
      qr = tr(5491),
      Br = tr(346);
    const ar = 2;
    const er = 1e3;
    let Zr = null,
      vr = null;
    const wr = [],
      xr = [];
    let jr = 0;
    const gr = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let cr = null;

    function lr() {
      if (!Zr) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: rr,
        wasmBinaryUrl: Lr
      } = Zr;
      return vr ??= (0, kr.E)(Lr), vr.catch((() => {
        vr = null
      })), gr.workersStarted++, Promise.all([vr, (0, Br.l)()]).then((Lr => {
        let [tr] = Lr;
        return new Promise(((Lr, pr) => {
          const sr = new Nr;
          sr.onerror = rr => {
            sr.onmessage = null, sr.onerror = null, sr.terminate(), pr(new Error("Draco: the decode worker failed to start" + (rr.message ? `: ${rr.message}` : " (its script did not load)")))
          }, sr.onmessage = rr => {
            let {
              data: tr
            } = rr;
            sr.onmessage = null, sr.onerror = null, "initDone" === tr.id ? Lr(sr) : (sr.terminate(), pr(new Error(`Draco: ${"initError"===tr.id?tr.message:"the worker did not start"}`)))
          };
          const Kr = tr.slice().buffer,
            Cr = {
              id: "init",
              url: rr,
              wasmBinary: Kr
            };
          sr.postMessage(Cr, [Kr])
        }))
      }))
    }

    function fr(rr) {
      const Lr = wr.indexOf(rr); - 1 !== Lr && wr.splice(Lr, 1);
      const tr = xr.shift();
      tr && Hr(tr)
    }

    function ur(rr, Lr) {
      rr.busy = !0, rr.releaseTimer && (clearTimeout(rr.releaseTimer), rr.releaseTimer = null);
      rr.worker.then((tr => {
        const pr = jr++;
        tr.onmessage = sr => {
          let {
            data: Kr
          } = sr;
          if (("decoded" === Kr.id || "decodeError" === Kr.id) && Kr.seq === pr) {
            if (tr.onmessage = null, tr.onerror = null, "decoded" === Kr.id) return gr.decodes++, Lr.resolve({
              indices: Kr.indices,
              attributes: Kr.attributes,
              totalVertices: Kr.totalVertices
            }), void(() => {
              const Lr = xr.shift();
              Lr ? ur(rr, Lr) : (rr.busy = !1, rr.releaseTimer = setTimeout((() => {
                const Lr = wr.indexOf(rr); - 1 !== Lr && wr.splice(Lr, 1), rr.worker.then((rr => {
                  rr.terminate()
                }))
              }), er))
            })();
            tr.terminate(), Lr.reject(new Error(Kr.message)), fr(rr)
          }
        }, tr.onerror = pr => {
          tr.onmessage = null, tr.onerror = null, tr.terminate(), Lr.reject(new Error(`Draco: the decode worker failed: ${pr.message}`)), fr(rr)
        };
        const sr = {
          id: "decode",
          seq: pr,
          data: Lr.data,
          attributeIds: Lr.attributeIds,
          expected: Lr.expected
        };
        tr.postMessage(sr, [Lr.data.buffer])
      }), (tr => {
        Lr.reject(tr instanceof Error ? tr : new Error(String(tr))), fr(rr)
      }))
    }

    function Hr(rr) {
      const Lr = wr.find((rr => !rr.busy));
      if (Lr) ur(Lr, rr);
      else {
        if (cr ??= (0, qr.g)() ? 1 : function(rr, Lr) {
            const tr = rr ? Math.max(1, Math.min(Math.floor(.5 * rr), 4)) : 1;
            return Lr ? Math.min(tr, ar) : tr
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, yr.isMobile)()), wr.length < cr) {
          const Lr = {
            worker: lr(),
            busy: !0,
            releaseTimer: null
          };
          return wr.push(Lr), gr.mostWorkers = Math.max(gr.mostWorkers, wr.length), void ur(Lr, rr)
        }
        xr.push(rr)
      }
    }

    function Er(rr, Lr, tr) {
      return new Promise(((pr, sr) => {
        Hr({
          data: new Int8Array(rr.buffer, rr.byteOffset, rr.byteLength).slice(),
          attributeIds: Lr,
          expected: tr,
          resolve: pr,
          reject: sr
        })
      }))
    }
    var Yr = tr(39596),
      Fr = tr(39610),
      ir = tr(36139),
      nr = tr(36132);
    const Dr = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Tr(rr) {
      const Lr = (0, nr.e)(rr.byteLength);
      if (Lr) throw new ir.k(Lr);
      const {
        json: tr,
        bin: pr
      } = (0, ir.s)(rr), sr = (0, nr.c)(tr, pr);
      if (sr) throw new ir.k(sr);
      try {
        return function(rr, Lr) {
          var tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er;
          const Zr = new Map,
            vr = tr => {
              let pr = Zr.get(tr);
              if (!pr) {
                var sr;
                const Kr = rr.bufferViews[tr],
                  Cr = null !== (sr = Kr.byteOffset) && void 0 !== sr ? sr : 0;
                pr = {
                  index: tr,
                  bytes: Lr.subarray(Cr, Cr + Kr.byteLength),
                  byteStride: Kr.byteStride
                }, Zr.set(tr, pr)
              }
              return pr
            },
            wr = new Map,
            xr = Lr => {
              let tr = wr.get(Lr);
              if (!tr) {
                var pr;
                const sr = rr.accessors[Lr];
                tr = {
                  index: Lr,
                  count: sr.count,
                  type: sr.type,
                  numComponents: ir.n[sr.type],
                  componentType: sr.componentType,
                  normalized: null !== (pr = sr.normalized) && void 0 !== pr && pr,
                  byteOffset: sr.byteOffset,
                  bufferView: void 0 === sr.bufferView ? null : vr(sr.bufferView),
                  min: sr.min,
                  max: sr.max
                }, wr.set(Lr, tr)
              }
              return tr
            },
            jr = null !== (tr = null === (pr = rr.extensionsUsed) || void 0 === pr ? void 0 : pr.includes("KHR_draco_mesh_compression")) && void 0 !== tr && tr,
            gr = (null !== (sr = rr.meshes) && void 0 !== sr ? sr : []).map(((Lr, tr) => {
              const pr = Lr.primitives.map(((Lr, tr) => {
                var pr, sr, Kr;
                const Cr = jr ? null === (pr = Lr.extensions) || void 0 === pr ? void 0 : pr.KHR_draco_mesh_compression : void 0;
                let br = null;
                const kr = [];
                if (Cr) {
                  const tr = {
                    vertices: rr.accessors[Lr.attributes.POSITION].count,
                    indices: void 0 === Lr.indices ? 0 : rr.accessors[Lr.indices].count,
                    components: {}
                  };
                  br = {
                    bufferView: vr(Cr.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: tr
                  };
                  for (const [pr, sr] of ir.e) {
                    const Kr = Cr.attributes[pr];
                    if (void 0 === Kr) continue;
                    br.attributeIds[sr] = Kr;
                    const kr = Lr.attributes[pr];
                    var Sr;
                    if (void 0 !== kr) br.normalized[sr] = null !== (Sr = rr.accessors[kr].normalized) && void 0 !== Sr && Sr, tr.components[sr] = ir.n[rr.accessors[kr].type]
                  }
                } else
                  for (const [rr, Rr] of ir.e) {
                    const tr = Lr.attributes[rr];
                    void 0 !== tr && kr.push({
                      semantic: rr,
                      kind: Rr,
                      accessor: xr(tr)
                    })
                  }
                return {
                  index: tr,
                  mode: null !== (sr = Lr.mode) && void 0 !== sr ? sr : 4,
                  attributes: kr,
                  indices: Cr || void 0 === Lr.indices ? null : xr(Lr.indices),
                  position: void 0 === Lr.attributes.POSITION ? null : xr(Lr.attributes.POSITION),
                  material: null !== (Kr = Lr.material) && void 0 !== Kr ? Kr : null,
                  draco: br
                }
              }));
              return {
                index: tr,
                name: Lr.name,
                primitives: pr,
                extras: Lr.extras
              }
            })),
            cr = (null !== (Kr = rr.nodes) && void 0 !== Kr ? Kr : []).map(((rr, Lr) => {
              var tr, pr;
              return {
                index: Lr,
                name: rr.name,
                children: null !== (tr = rr.children) && void 0 !== tr ? tr : [],
                mesh: null !== (pr = rr.mesh) && void 0 !== pr ? pr : null,
                translation: rr.translation,
                rotation: rr.rotation,
                scale: rr.scale,
                hasCamera: void 0 !== rr.camera,
                extras: rr.extras
              }
            })),
            lr = null !== (Cr = null === (br = rr.extensionsUsed) || void 0 === br ? void 0 : br.includes("KHR_materials_unlit")) && void 0 !== Cr && Cr,
            fr = null !== (kr = null === (Sr = rr.extensionsUsed) || void 0 === Sr ? void 0 : Sr.includes("KHR_texture_transform")) && void 0 !== kr && kr,
            ur = (null !== (Rr = rr.materials) && void 0 !== Rr ? Rr : []).map(((rr, Lr) => {
              var tr, pr, sr, Kr;
              const Cr = rr.pbrMetallicRoughness,
                br = null === Cr || void 0 === Cr ? void 0 : Cr.baseColorTexture;
              return {
                index: Lr,
                name: rr.name,
                extras: rr.extras,
                unlit: lr && void 0 !== (null === (tr = rr.extensions) || void 0 === tr ? void 0 : tr.KHR_materials_unlit),
                pbr: Cr ? {
                  baseColorFactor: Cr.baseColorFactor,
                  metallicFactor: Cr.metallicFactor,
                  roughnessFactor: Cr.roughnessFactor
                } : null,
                baseColorTexture: br ? {
                  texture: br.index,
                  transform: fr && (null === (pr = br.extensions) || void 0 === pr ? void 0 : pr.KHR_texture_transform) || null
                } : null,
                emissiveFactor: rr.emissiveFactor,
                alphaMode: null !== (sr = rr.alphaMode) && void 0 !== sr ? sr : "OPAQUE",
                alphaCutoff: rr.alphaCutoff,
                doubleSided: null !== (Kr = rr.doubleSided) && void 0 !== Kr && Kr
              }
            })),
            Hr = (null !== (Nr = rr.textures) && void 0 !== Nr ? Nr : []).map(((Lr, tr) => {
              var pr, sr;
              const Kr = void 0 === Lr.sampler ? Dr : {
                index: Lr.sampler,
                ...null === (pr = rr.samplers) || void 0 === pr ? void 0 : pr[Lr.sampler]
              };
              return {
                index: tr,
                sampler: {
                  index: Kr.index,
                  magFilter: Kr.magFilter,
                  minFilter: Kr.minFilter,
                  wrapS: Kr.wrapS,
                  wrapT: Kr.wrapT
                },
                image: null !== (sr = Lr.source) && void 0 !== sr ? sr : -1
              }
            })),
            Er = (null !== (yr = rr.images) && void 0 !== yr ? yr : []).map(((rr, Lr) => ({
              index: Lr,
              name: rr.name,
              mimeType: rr.mimeType,
              bufferView: vr(rr.bufferView)
            }))),
            Yr = null !== (qr = (0, ir.r)(rr)) && void 0 !== qr ? qr : 0;
          return {
            json: rr,
            rootNodes: null !== (Br = null === (ar = rr.scenes) || void 0 === ar || null === (er = ar[Yr]) || void 0 === er ? void 0 : er.nodes) && void 0 !== Br ? Br : [],
            nodes: cr,
            meshes: gr,
            materials: ur,
            textures: Hr,
            images: Er
          }
        }(tr, pr)
      } catch (Kr) {
        throw Kr instanceof ir.g ? Kr : new ir.g(`reading the GLB failed: ${Kr instanceof Error?Kr.message:String(Kr)}`)
      }
    }
    async function Jr(rr, Lr) {
      var tr, pr;
      const sr = rr.draco;
      if (!sr) throw new ir.g("not a Draco primitive");
      let Kr;
      try {
        Kr = await Lr(sr.bufferView.bytes, sr.attributeIds, sr.expected)
      } catch (Sr) {
        throw new ir.g(`Draco decoding failed: ${Sr instanceof Error?Sr.message:String(Sr)}`)
      }
      const {
        vertices: Cr,
        indices: br,
        components: kr
      } = sr.expected;
      if (Kr.totalVertices !== Cr || (null !== (tr = null === (pr = Kr.indices) || void 0 === pr ? void 0 : pr.length) && void 0 !== tr ? tr : 0) !== br || Kr.attributes.some((rr => rr.size !== kr[rr.kind] || rr.data.length !== Cr * rr.size))) throw new ir.g("Draco decoding gave other counts than the accessors declare");
      for (const Rr of Kr.attributes) {
        const rr = sr.normalized[Rr.kind];
        void 0 !== rr && (Rr.normalized = rr)
      }
      return Kr
    }
    const Wr = new WeakMap;

    function Pr(rr, Lr) {
      var tr;
      const pr = null !== (tr = Wr.get(rr)) && void 0 !== tr ? tr : Lr(rr);
      return Wr.set(rr, pr), pr
    }

    function or(rr) {
      const Lr = rr.bufferView,
        tr = 5125 === rr.componentType ? Uint32Array : Uint16Array,
        pr = Lr.bytes.buffer,
        sr = Lr.bytes.byteOffset + (rr.byteOffset || 0);
      return sr % tr.BYTES_PER_ELEMENT !== 0 ? new tr(pr.slice(sr, sr + rr.count * tr.BYTES_PER_ELEMENT), 0) : new tr(pr, sr, rr.count)
    }

    function Or(rr, Lr) {
      if (rr.min && rr.max) return [new Float64Array(rr.min), new Float64Array(rr.max)];
      const tr = Lr.find((rr => {
          let {
            kind: Lr
          } = rr;
          return "position" === Lr
        })),
        pr = tr ? (0, Fr.l)(tr, rr.count) : new Float32Array(0);
      return (0, Fr.z)(pr.length / 3, ((rr, Lr) => pr[3 * rr + Lr]))
    }

    function Ar(rr) {
      const Lr = rr.attributes.map((rr => {
          var Lr, tr;
          let {
            kind: pr,
            accessor: sr
          } = rr;
          const {
            bufferView: Kr,
            numComponents: Cr
          } = sr;
          if (!Kr) {
            return {
              kind: pr,
              data: Pr(sr, (() => new Float32Array(Cr * sr.count))),
              offset: 0,
              stride: 4 * Cr,
              components: Cr,
              glType: 5126,
              isNormalized: !1
            }
          }
          const br = null !== (Lr = Kr.byteStride) && void 0 !== Lr ? Lr : Cr * ir.b[sr.componentType];
          return {
            kind: pr,
            data: Kr.bytes,
            offset: null !== (tr = sr.byteOffset) && void 0 !== tr ? tr : 0,
            stride: br,
            components: Cr,
            glType: sr.componentType,
            isNormalized: sr.normalized
          }
        })),
        tr = rr.indices,
        pr = tr && Pr(tr, or),
        sr = rr.position;
      return new Fr.i(Lr, pr, sr.count, ...Or(sr, Lr))
    }
    const dr = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function Ir(rr, Lr) {
      const tr = Lr.attributes.map((rr => {
        let {
          kind: Lr,
          data: tr,
          size: pr,
          byteOffset: sr,
          byteStride: Kr,
          normalized: Cr
        } = rr;
        return {
          kind: Lr,
          data: tr,
          offset: sr,
          stride: Kr,
          components: pr,
          glType: 5120 + dr.indexOf(tr.constructor),
          isNormalized: Cr
        }
      }));
      return new Fr.i(tr, Lr.indices, Lr.totalVertices, ...Or(rr.position, tr))
    }

    function Xr(rr) {
      const Lr = rr.lastIndexOf("/");
      return Lr < 0 ? rr : rr.substring(Lr + 1)
    }

    function Mr(rr) {
      const Lr = rr.lastIndexOf("/");
      return Lr < 0 ? "" : rr.substring(0, Lr + 1)
    }

    function hr(rr) {
      return rr.name || `node${rr.index}`
    }
    const mr = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      Gr = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      Qr = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function Vr(rr) {
      var Lr, tr, pr, sr;
      const Kr = null !== (Lr = rr.minFilter) && void 0 !== Lr ? Lr : 9987;
      return 9729 === (null !== (tr = rr.magFilter) && void 0 !== tr ? tr : 9729) ? null !== (pr = Gr[Kr]) && void 0 !== pr ? pr : 3 : null !== (sr = Qr[Kr]) && void 0 !== sr ? sr : 4
    }
    const zr = {
      33071: 0,
      33648: 2
    };

    function Ur(rr) {
      var Lr;
      return null !== (Lr = zr[null !== rr && void 0 !== rr ? rr : 10497]) && void 0 !== Lr ? Lr : 1
    }

    function rL(rr) {
      return 9728 === rr.minFilter || 9729 === rr.minFilter
    }

    function LL(rr) {
      var Lr, tr, pr;
      const sr = Float64Array.from(null !== (Lr = rr.scale) && void 0 !== Lr ? Lr : [1, 1, 1]);
      return rr.hasCamera && (sr[0] = -1), {
        translation: Float64Array.from(null !== (tr = rr.translation) && void 0 !== tr ? tr : [0, 0, 0]),
        rotation: Float64Array.from(null !== (pr = rr.rotation) && void 0 !== pr ? pr : [0, 0, 0, 1]),
        scale: sr
      }
    }

    function tL(rr, Lr) {
      let {
        translation: tr,
        rotation: pr,
        scale: sr
      } = rr;
      const Kr = new Float32Array(16);
      return (0, Yr.c)(sr, 0, pr, 0, tr, 0, Kr), Lr && (0, Yr.l)(Kr, Lr, 0, Kr), Kr
    }
    class pL {
      constructor(rr, Lr, tr, pr) {
        this.model = rr, this.decode = Lr, this.fileInfo = tr, this.uniqueRootUrl = pr, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const sr = new Set,
          Kr = (Lr, tr) => {
            const pr = rr.nodes[Lr];
            if (this.parents.has(pr)) throw new ir.g(`/nodes/${Lr}: Invalid recursive node hierarchy`);
            this.parents.set(pr, tr);
            const Cr = null === pr.mesh ? [] : rr.meshes[pr.mesh].primitives,
              br = Cr.map((rr => {
                const Lr = Cr.length > 1;
                return {
                  name: Lr ? `${hr(pr)}_primitive${rr.index}` : hr(pr),
                  node: pr,
                  primitive: rr,
                  part: Lr,
                  geometry: null
                }
              }));
            this.uses.set(pr, br);
            const kr = null !== pr.mesh && sr.has(pr.mesh);
            sr.add(pr.mesh), this.own.set(pr, kr ? [] : br);
            for (const rr of pr.children) Kr(rr, pr)
          };
        for (const Cr of rr.rootNodes) Kr(Cr, null);
        this.primitives = rr.nodes.flatMap((rr => {
          var Lr;
          return null !== (Lr = this.own.get(rr)) && void 0 !== Lr ? Lr : []
        }))
      }
      decodeGeometries() {
        const rr = new Map;
        return Promise.all(this.primitives.map((async Lr => {
          const {
            primitive: tr
          } = Lr, pr = tr.draco;
          let sr = pr ? rr.get(pr.bufferView.index) : Promise.resolve(Ar(tr));
          sr || (sr = Jr(tr, this.decode).then((rr => Ir(tr, rr))), rr.set(pr.bufferView.index, sr)), Lr.geometry = await sr
        })))
      }
      parentOf(rr) {
        var Lr;
        return null !== (Lr = this.parents.get(rr)) && void 0 !== Lr ? Lr : null
      }
      meshesUnder(rr) {
        const Lr = this.model.nodes.filter((rr => this.uses.has(rr)));
        for (const pr of Lr) {
          const Lr = this.uses.get(pr),
            tr = Lr.find((Lr => Lr.name === rr));
          if (tr) return 1 === Lr.length ? this.subtree(pr) : this.own.get(pr).includes(tr) ? [tr] : []
        }
        const tr = Lr.find((Lr => 1 !== this.uses.get(Lr).length && hr(Lr) === rr));
        return tr ? this.subtree(tr) : null
      }
      subtree(rr) {
        return [...this.own.get(rr), ...rr.children.flatMap((rr => this.subtree(this.model.nodes[rr])))]
      }
      worldMatrix(rr, Lr, tr) {
        let pr = tL(LL(Lr ? mr : {}), null);
        const sr = [];
        for (let Cr = rr.part ? rr.node : this.parentOf(rr.node); Cr; Cr = this.parentOf(Cr)) sr.unshift(Cr);
        for (const Cr of sr) pr = tL(LL(Cr), pr);
        const Kr = LL(rr.part ? {} : rr.node);
        return void 0 !== tr && Kr.scale.fill(tr), tL(Kr, pr)
      }
      floats(rr) {
        const {
          vertexAttributes: Lr,
          vertexCount: tr
        } = rr.geometry;
        return new Map(Lr.map((rr => [rr.kind, (0, Fr.l)(rr, tr)])))
      }
      imageUrl(rr) {
        return function(rr, Lr, tr) {
          let {
            name: pr
          } = Lr;
          return `data:${rr}${pr}#image${tr}`
        }(this.uniqueRootUrl, this.fileInfo, rr)
      }
      textureDesc(rr, Lr) {
        var tr;
        let {
          texture: pr,
          transform: sr
        } = rr;
        const {
          sampler: Kr,
          image: Cr
        } = this.model.textures[pr], {
          bufferView: br,
          mimeType: kr,
          name: Sr
        } = this.model.images[Cr], Rr = sr && {
          ...sr.offset ? {
            uOffset: sr.offset[0],
            vOffset: sr.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...sr.rotation ? {
            wAng: -sr.rotation
          } : {},
          ...sr.scale ? {
            uScale: sr.scale[0],
            vScale: sr.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(Cr),
          noMipmap: rL(Kr),
          invertY: !1,
          samplingMode: Vr(Kr),
          data: {
            bytes: br.bytes,
            mimeType: kr,
            label: Sr,
            context: `/textures/${pr}`
          },
          sets: {
            wrapU: Ur(Kr.wrapS),
            wrapV: Ur(Kr.wrapT),
            ...Rr,
            coordinatesIndex: null !== (tr = null === sr || void 0 === sr ? void 0 : sr.texCoord) && void 0 !== tr ? tr : 0,
            hasAlpha: Lr
          }
        }
      }
    }
    async function sL(rr, Lr, tr, pr, sr, Kr) {
      let Cr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const br = function(rr, Lr, tr) {
          return "string" !== typeof Lr ? {
            url: "",
            rootUrl: rr,
            name: tr()
          } : Lr ? Lr.startsWith("data:") ? {
            url: Lr,
            rootUrl: rr,
            name: ""
          } : rr ? {
            url: rr + Lr,
            rootUrl: rr,
            name: Lr
          } : {
            url: Lr,
            rootUrl: Mr(Lr),
            name: Xr(Lr)
          } : {
            url: rr,
            rootUrl: Mr(rr),
            name: Xr(rr)
          }
        }(tr, rr, sr),
        kr = {};
      Lr.addPendingData(kr);
      try {
        const tr = Tr(await async function(rr, Lr) {
            return "string" !== typeof Lr ? Lr : rr.url.startsWith("data:") ? (0, ir.p)(rr.url) : await (0, ir.q)(rr.url)
          }(br, rr)),
          kr = new pL(tr, pr, br, function(rr, Lr) {
            let {
              rootUrl: tr,
              name: pr
            } = rr;
            return !tr.startsWith("file:") && pr ? tr : `${tr}${Lr()}/`
          }(br, sr));
        return await Kr(kr), Lr.importedMeshesFiles && (Lr.loadingPluginName = "RP", Cr && Lr.importedMeshesFiles.push(br.url)), kr
      } finally {
        Lr.removePendingData(kr)
      }
    }
    var KL = tr(39726),
      CL = tr(39572),
      bL = tr(40136);

    function kL(rr) {
      if (null === rr || void 0 === rr || !rr.min || !rr.max) return null;
      const [Lr, tr, pr] = rr.min, [sr, Kr, Cr] = rr.max, {
        BoundingInfo: br,
        ra: kr
      } = (0, KL.e)();
      return new br(new kr(Lr, tr, pr), new kr(sr, Kr, Cr))
    }

    function SL(rr) {
      (0, CL.f)(rr) || (rr.geometry && rr.geometry.useBoundingInfoFromGeometry ? rr._updateBoundingInfo() : rr.refreshBoundingInfo(!0, !0))
    }
    class RL {
      constructor(rr, Lr) {
        this.Se = rr, this.decode = Lr, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(rr) {
        let Lr = this.viewData.get(rr.index);
        return Lr || (Lr = this.bufferData.then((() => rr.bytes)), this.viewData.set(rr.index, Lr)), Lr
      }
      viewBuffer(rr) {
        let Lr = this.viewBuffers.get(rr.index);
        return Lr || (Lr = this.viewBytes(rr).then((rr => new((0, KL.e)().BN)(this.Se.zB(), rr, !1))), this.viewBuffers.set(rr.index, Lr)), Lr
      }
      vertexBuffer(rr, Lr) {
        const {
          kind: tr,
          data: pr
        } = Lr, sr = `${rr.index}:${tr}`;
        let Kr = this.vertexBuffers.get(sr);
        if (!Kr) {
          const Cr = rr.bufferView;
          Kr = Cr ? this.viewBuffer(Cr).then((rr => this.layoutVertexBuffer(rr, Lr))) : Promise.resolve(pr).then((rr => new((0, KL.e)().VertexBuffer)(this.Se.zB(), rr, tr, !1))), this.vertexBuffers.set(sr, Kr)
        }
        return Kr
      }
      layoutVertexBuffer(rr, Lr) {
        let {
          kind: tr,
          offset: pr,
          stride: sr,
          components: Kr,
          glType: Cr,
          isNormalized: br
        } = Lr;
        const kr = this.Se.zB();
        return new((0, KL.e)().VertexBuffer)(kr, rr, tr, !1, void 0, sr, void 0, pr, Kr, Cr, br, !0, void 0, !0)
      }
      load(rr, Lr, tr) {
        const pr = (0, CL.f)(tr),
          sr = rr => {
            pr || (tr._delayInfo = tr._delayInfo || [], -1 === tr._delayInfo.indexOf(rr) && tr._delayInfo.push(rr))
          },
          Kr = Lr.draco;
        if (Kr) {
          for (const rr in Kr.attributeIds) sr(rr);
          let Cr = this.dracoGeometry.get(Kr.bufferView.index);
          return Cr || (Cr = this.viewBytes(Kr.bufferView).then((async () => {
            let sr;
            try {
              sr = await Jr(Lr, this.decode)
            } catch (kr) {
              throw new ir.g(`${rr}: ${kr instanceof Error?kr.message:String(kr)}`)
            }
            const Kr = Ir(Lr, sr);
            if (pr) return Kr;
            const Cr = kL(Lr.position),
              br = new((0, KL.e)().MirroredGeometry)(tr.name, this.Se);
            Cr && (br._boundingInfo = Cr, br.useBoundingInfoFromGeometry = !0), Kr.indexData && br.setIndices(Kr.indexData);
            for (const rr of Kr.vertexAttributes) br.setVerticesBuffer(this.layoutVertexBuffer(rr.data, rr), Kr.vertexCount);
            return br.link(Kr), br
          })), this.dracoGeometry.set(Kr.bufferView.index, Cr)), Cr
        }
        const Cr = [],
          br = Ar(Lr);
        if (pr) return tr.isUnIndexed = !br.indexData, tr.hasVertexAlpha = (0, bL.f)(Lr), Promise.resolve(br);
        const kr = new((0, KL.e)().MirroredGeometry)(tr.name, this.Se),
          {
            indexData: Sr
          } = br;
        Sr ? Cr.push(this.viewBytes(Lr.indices.bufferView).then((() => {
          kr.setIndices(Sr)
        }))) : tr.isUnIndexed = !0;
        for (const [Rr, {
            kind: Nr,
            accessor: yr
          }] of Lr.attributes.entries()) sr(Nr), Cr.push(this.vertexBuffer(yr, br.vertexAttributes[Rr]).then((rr => {
          if ("position" === rr.getKind()) {
            const rr = kL(yr);
            rr && (kr._boundingInfo = rr, kr.useBoundingInfoFromGeometry = !0)
          }
          kr.setVerticesBuffer(rr, br.vertexCount)
        })));
        return (0, bL.f)(Lr) && (tr.hasVertexAlpha = !0), Promise.all(Cr).then((() => (kr.link(br), kr)))
      }
    }
    var NL, yL = tr(39517),
      qL = tr(39277),
      BL = tr(40142),
      aL = tr(39399),
      eL = tr(39492),
      ZL = tr(2600),
      vL = tr(39447);

    function wL(rr, Lr) {
      rr.metadata = rr.metadata || {};
      const tr = rr._internalMetadata = rr._internalMetadata || {},
        pr = tr.RP = tr.RP || {};
      (pr.pointers = pr.pointers || []).push(Lr)
    }

    function xL(rr, Lr) {
      if (Lr && Object.keys(Lr).length > 0) {
        const tr = rr.metadata = rr.metadata || {};
        (tr.RP = tr.RP || {}).extras = Lr
      }
    }

    function jL(rr, Lr) {
      Lr.position = rr.translation ? qL.ra.FromArray(rr.translation) : qL.ra.Zero(), Lr.rotationQuaternion = rr.rotation ? qL.Quaternion.FromArray(rr.rotation) : qL.Quaternion.Identity(), Lr.JN = rr.scale ? qL.ra.FromArray(rr.scale) : qL.ra.One()
    }
    class gL {
      constructor(rr, Lr) {
        if (this.Se = rr, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Lr) {
          const Lr = rr.zB(),
            tr = rr.pM.add((() => {
              this.dispose()
            })),
            pr = Lr.VB.add((() => {
              for (const rr of [...this.geometries, ...this.meshes, ...this.textures]) rr._rebuild()
            }));
          this.release = () => {
            rr.pM.remove(tr), Lr.VB.remove(pr)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const rr of this.meshes) this.Se.mKr(rr);
          for (const rr of this.materials) this.Se.addMaterial(rr);
          for (const rr of this.geometries) this.Se.addGeometry(rr);
          for (const rr of this.transformNodes) this.Se.addTransformNode(rr);
          for (const rr of this.textures) this.Se.addTexture(rr)
        }
      }
      dispose() {
        var rr;
        for (const Lr of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const rr of Lr.slice()) rr.dispose();
          Lr.length = 0
        }
        null === (rr = this.release) || void 0 === rr || rr.call(this), this.release = null
      }
    }
    class cL {
      constructor(rr, Lr, tr, pr, sr, Kr, Cr) {
        this.asset = rr, this.Se = Lr, this.tree = tr, this.geometryData = sr, this.materials = Kr, this.lite = Cr, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = pr ? tr : null
      }
      create(rr) {
        if (this.lite) return rr();
        const Lr = this.Se;
        Lr._blockEntityCollection = !!this.container;
        try {
          const Lr = rr();
          return this.container && (Lr._parentContainer = this.container), Lr
        } finally {
          Lr._blockEntityCollection = !1
        }
      }
      node(rr, Lr) {
        return this.create((() => this.lite ? Lr ? (0, BL.d)(this.lite, rr) : (0, BL.r)(this.lite, rr) : Lr ? new((0, KL.e)().Mesh)(rr, this.Se) : new((0, KL.e)().TransformNode)(rr, this.Se)))
      }
      async load() {
        var rr;
        this.asset.model.json.nodes && this.createRoot();
        const Lr = this.lite ? null : this.Se,
          tr = null !== (rr = null === Lr || void 0 === Lr ? void 0 : Lr.blockMaterialDirtyMechanism) && void 0 !== rr && rr;
        let pr;
        Lr && (Lr.blockMaterialDirtyMechanism = !0);
        try {
          pr = this.loadScene()
        } finally {
          null === Lr || void 0 === Lr || Lr._forceBlockMaterialDirtyMechanism(tr)
        }
        await pr;
        const {
          root: sr,
          tree: Kr
        } = this;
        sr && (sr.UH(!0), Kr.meshes.push(sr), Kr.rootNodes.push(sr));
        for (const br of this.asset.model.nodes) {
          const rr = this.nodeObjects.get(br.index);
          rr && ["TransformNode", "LiteNode"].includes(rr.getClassName()) && Kr.transformNodes.push(rr);
          for (const Lr of null !== (Cr = this.nodePrimitives.get(br.index)) && void 0 !== Cr ? Cr : []) {
            var Cr;
            Kr.meshes.push(Lr);
            const rr = Lr.geometry;
            rr && !Kr.geometries.includes(rr) && Kr.geometries.push(rr)
          }
        }
      }
      createRoot() {
        const rr = this.node("__root__", !0);
        this.root = rr, rr.UH(!1), this.Se.useRightHandedSystem || jL(mr, rr)
      }
      loadScene() {
        const rr = [];
        for (const Lr of this.asset.model.rootNodes) rr.push(this.loadNode(this.asset.model.nodes[Lr], (rr => {
          rr.parent = this.root
        })));
        return rr.push(Promise.resolve()), Promise.all(rr).then((() => {}))
      }
      loadNode(rr, Lr) {
        const tr = `/nodes/${rr.index}`,
          pr = [],
          sr = sr => {
            if (wL(sr, tr), jL(rr, sr), rr.hasCamera && !this.Se.useRightHandedSystem) {
              const {
                JN: rr
              } = sr;
              rr.set(-1, rr.y, rr.z)
            }
            for (const Lr of rr.children) pr.push(this.loadNode(this.asset.model.nodes[Lr], (rr => {
              rr.parent = sr
            })));
            (tr => {
              xL(tr, rr.extras), Lr(tr)
            })(sr)
          };
        if (null === rr.mesh) {
          const Lr = this.node(hr(rr), !1);
          this.nodeObjects.set(rr.index, Lr), sr(Lr)
        } else {
          const Lr = this.asset.model.meshes[rr.mesh];
          pr.push(this.loadMesh(`/meshes/${Lr.index}`, rr, Lr, sr))
        }
        return Promise.all(pr).then((() => {
          for (const tr of null !== (Lr = this.nodePrimitives.get(rr.index)) && void 0 !== Lr ? Lr : []) {
            var Lr;
            SL(tr)
          }
          return this.nodeObjects.get(rr.index)
        }))
      }
      loadMesh(rr, Lr, tr, pr) {
        const sr = [],
          Kr = hr(Lr);
        if (1 === tr.primitives.length) {
          const pr = tr.primitives[0];
          sr.push(this.loadPrimitive(`${rr}/primitives/${pr.index}`, Kr, pr, (rr => {
            this.nodeObjects.set(Lr.index, rr), this.nodePrimitives.set(Lr.index, [rr])
          })))
        } else {
          const pr = this.node(Kr, !1);
          this.nodeObjects.set(Lr.index, pr);
          const Cr = [];
          this.nodePrimitives.set(Lr.index, Cr);
          for (const Lr of tr.primitives) sr.push(this.loadPrimitive(`${rr}/primitives/${Lr.index}`, `${Kr}_primitive${Lr.index}`, Lr, (rr => {
            rr.parent = pr, Cr.push(rr)
          })))
        }
        const Cr = this.nodeObjects.get(Lr.index);
        return pr(Cr), Promise.all(sr).then((() => Cr))
      }
      loadPrimitive(rr, Lr, tr, pr) {
        const sr = [],
          Kr = this.node(Lr, !0);
        if (Kr.sideOrientation = this.Se.useRightHandedSystem ? aL.d.CounterClockWiseSideOrientation : aL.d.ClockWiseSideOrientation, sr.push(this.geometryData.load(rr, tr, Kr).then((rr => {
            if ((0, CL.f)(Kr)) {
              var Lr, tr;
              const pr = rr;
              Kr.replaceModel(pr, Int32Array.of(0, null !== (Lr = null === (tr = pr.indexData) || void 0 === tr ? void 0 : tr.length) && void 0 !== Lr ? Lr : pr.vertexCount, 0, pr.vertexCount))
            } else this.create((() => (rr.applyToMesh(Kr), rr)))
          }))), this.materials) {
          const rr = 0 === tr.mode ? aL.d.PointListDrawMode : aL.d.TriangleFillMode,
            Lr = null === tr.material ? null : this.asset.model.materials[tr.material];
          sr.push(this.loadMaterial(Lr, rr, (rr => {
            Kr.material = rr
          })))
        }
        return wL(Kr, rr), pr(Kr), Promise.all(sr).then((() => Kr))
      }
      loadMaterial(rr, Lr, tr) {
        var pr;
        const sr = `${null!==(pr=null===rr||void 0===rr?void 0:rr.index)&&void 0!==pr?pr:"default"}:${Lr}`;
        let Kr = this.materialData.get(sr);
        return Kr || (Kr = this.createMaterial(rr, Lr), this.materialData.set(sr, Kr)), tr(Kr.material), Kr.promise
      }
      createMaterial(rr, Lr) {
        const tr = rr ? rr.name || `material${rr.index}` : "__GLTFLoader._default",
          {
            style: pr,
            unlit: sr
          } = this.materials;
        let Kr;
        const Cr = this.create((() => {
          const Cr = (0, vL.c)({
            name: tr,
            Se: this.Se,
            sets: {
              ...(0, bL.d)(this.asset, rr, pr, sr),
              fillMode: Lr
            },
            unrendered: !0
          });
          return Kr = Cr.model, Cr.mirror
        }));
        let br = Promise.resolve();
        if (rr) {
          const Lr = `/materials/${rr.index}`,
            pr = Kr.diffuseTexture;
          if (pr && !pr.mirror) br = new Promise((rr => setTimeout(rr)));
          else if (pr) {
            const sr = pr.mirror;
            sr._parentContainer = this.container, sr.name = `${tr} (Base Color)`, wL(sr, `${Lr}${rr.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(sr), br = (0, eL.r)(pr)
          }
          xL(Cr, rr.extras), wL(Cr, Lr)
        }
        return this.tree.materials.push(Cr), {
          material: Cr,
          promise: br
        }
      }
    }

    function lL() {
      yL.f.dracoDecodes = gr.decodes, yL.f.dracoWorkersStarted = gr.workersStarted, yL.f.dracoMostWorkers = gr.mostWorkers
    }
    async function fL(rr, Lr, tr, sr, Kr) {
      try {
        return await async function(rr, Lr, tr, sr, Kr, Cr) {
          var br;
          let kr;
          const Sr = null === (br = (0, ZL.g)()) || void 0 === br ? void 0 : br.PN,
            Rr = null !== Sr && void 0 !== Sr && Sr.ja && Lr === Sr.rM() ? Sr : null,
            Nr = Kr && !Rr;
          return await sL(rr, Lr, tr, sr, pr.d, (rr => (kr = new gL(Lr, Nr), new cL(rr, Lr, kr, Nr, new RL(Lr, sr), Cr, Rr).load())), !Kr), kr
        }(rr, Lr, tr, Er, sr, Kr)
      } finally {
        lL()
      }
    }
    async function uL(rr, Lr, tr, sr) {
      try {
        return await sL(rr, Lr, tr, Er, pr.d, (rr => sr(rr, new RL(Lr, Er))))
      } finally {
        lL()
      }
    }
    NL = br, Zr || (Zr = {
      scriptUrl: new URL(NL.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(NL.wasmBinaryUrl, location.href).href
    })
  },
  38044: rr => {
    rr.exports = function(rr, Lr, tr, pr) {
      var sr = self || window;
      try {
        try {
          var Kr;
          try {
            Kr = new sr.Blob([rr])
          } catch (Sr) {
            (Kr = new(sr.BlobBuilder || sr.WebKitBlobBuilder || sr.MozBlobBuilder || sr.MSBlobBuilder)).append(rr), Kr = Kr.getBlob()
          }
          var Cr = sr.URL || sr.webkitURL,
            br = Cr.createObjectURL(Kr),
            kr = new sr[Lr](br, tr);
          return Cr.revokeObjectURL(br), kr
        } catch (Sr) {
          return new sr[Lr]("data:application/javascript,".concat(encodeURIComponent(rr)), tr)
        }
      } catch (Sr) {
        if (!pr) throw Error("Inline worker is not supported");
        return new sr[Lr](pr, tr)
      }
    }
  },
  54812: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  54819: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);