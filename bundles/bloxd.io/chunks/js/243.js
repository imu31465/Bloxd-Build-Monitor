export const id = 243;
export const ids = [243];
export const modules = {
  54874: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      loadGlbAsset: () => uH,
      loadGlbTree: () => FH
    });
    var rx = Ox(40270),
      Kx = Ox(142),
      hx = Ox(1376);

    function cx(xx) {
      return (0, Kx.isDiscordClient)() ? `https://${hx.e.discordDomain}/${xx.href}` : xx.href
    }
    const Jx = {
      scriptUrl: cx(new Ox.U(Ox(54879))),
      wasmBinaryUrl: cx(new Ox.U(Ox(54881)))
    };
    var tx = Ox(2677),
      Sx = Ox(38213),
      Dx = Ox.n(Sx);

    function ox() {
      return Dx()('(()=>{class xx extends Error{}function Hx(Hx,Ox){const rx=Hx._malloc(Ox);if(0===rx)throw new xx(`Draco: the decoder\'s heap refused ${Ox} bytes`);return rx}function Ox(Ox,rx,Kx,hx){let cx=null,Jx=null,tx=null;try{cx=new Ox.Decoder,Jx=new Ox.DecoderBuffer,Jx.Init(rx,rx.byteLength);let Sx=0;const Dx=cx.GetEncodedGeometryType(Jx);if(Dx===Ox.TRIANGULAR_MESH){const Hx=new Ox.Mesh;tx=Hx;const rx=cx.DecodeBufferToMesh(Jx,Hx);if(!rx.ok()||0===Hx.ptr)throw new xx(rx.error_msg());Sx=3*Hx.num_faces()}else{if(Dx!==Ox.POINT_CLOUD)throw new xx(`Draco: Cannot decode invalid geometry type ${Dx}`);{const Hx=new Ox.PointCloud;tx=Hx;const rx=cx.DecodeBufferToPointCloud(Jx,Hx);if(!rx.ok()||!Hx.ptr)throw new xx(rx.error_msg())}}const ox=tx.num_points();if(ox!==hx.vertices||Sx!==hx.indices)throw new xx(`Draco: decoded ${ox} vertices and ${Sx} indices, the accessors declare ${hx.vertices} and ${hx.indices}`);const ix=function(xx){return{[xx.DT_FLOAT32]:Float32Array,[xx.DT_INT8]:Int8Array,[xx.DT_INT16]:Int16Array,[xx.DT_INT32]:Int32Array,[xx.DT_UINT8]:Uint8Array,[xx.DT_UINT16]:Uint16Array,[xx.DT_UINT32]:Uint32Array}}(Ox),Xx=[];for(const Hx of Object.keys(Kx)){const Ox=Kx[Hx],rx=hx.components[Hx],Jx=cx.GetAttributeByUniqueId(tx,Ox);if(!Jx||0===Jx.ptr)throw new xx(`Draco: no attribute with id ${Ox} (${Hx})`);const Sx=Jx.data_type();if(!ix[Sx])throw new xx(`Draco: Cannot decode invalid data type ${Sx}`);if(Jx.num_components()!==rx)throw new xx(`Draco: ${Hx} decodes to ${Jx.num_components()} components, its accessor declares ${rx}`);Xx.push([Hx,Jx,ix[Sx]])}let Ix=null;if(Dx===Ox.TRIANGULAR_MESH){const xx=4*Sx,rx=Hx(Ox,xx);try{cx.GetTrianglesUInt32Array(tx,xx,rx),Ix=new Uint32Array(Sx),Ix.set(new Uint32Array(Ox.HEAPF32.buffer,rx,Sx))}finally{Ox._free(rx)}}const jx=[];for(const[xx,rx,Kx]of Xx){const hx=rx.num_components(),Jx=ox*hx,Sx=Jx*Kx.BYTES_PER_ELEMENT,Dx=Hx(Ox,Sx);try{cx.GetAttributeDataArrayForAllPoints(tx,rx,rx.data_type(),Sx,Dx),jx.push({kind:xx,data:new Kx(Ox.HEAPF32.buffer,Dx,Jx).slice(),size:hx,byteOffset:rx.byte_offset(),byteStride:rx.byte_stride(),normalized:rx.normalized()})}finally{Ox._free(Dx)}}return{indices:Ix,attributes:jx,totalVertices:ox}}finally{tx&&Ox.destroy(tx),Jx&&Ox.destroy(Jx),cx&&Ox.destroy(cx)}}const rx=self;let Kx=null;self.onmessage=xx=>{let{data:Hx}=xx;if("init"===Hx.id){try{importScripts(Hx.url),Kx=DracoDecoderModule({wasmBinary:Hx.wasmBinary}),rx.postMessage({id:"initDone"})}catch(Sx){rx.postMessage({id:"initError",message:Sx instanceof Error?Sx.message:String(Sx)})}return}const{seq:hx,data:cx,attributeIds:Jx,expected:tx}=Hx;Kx?Kx.then((xx=>{try{const Hx=Ox(xx,cx,Jx,tx),Kx=Hx.attributes.map((xx=>xx.data.buffer));Hx.indices&&Kx.push(Hx.indices.buffer),rx.postMessage({id:"decoded",seq:hx,...Hx},Kx)}catch(Sx){rx.postMessage({id:"decodeError",seq:hx,message:Sx instanceof Error?Sx.message:String(Sx)})}}),(xx=>{rx.postMessage({id:"decodeError",seq:hx,message:xx instanceof Error?xx.message:String(xx)})})):rx.postMessage({id:"decodeError",seq:hx,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, Ox.p + "dracoDecode.worker.c6261be5.worker.js")
    }
    var ix = Ox(99),
      Xx = Ox(5471),
      Ix = Ox(369);
    const jx = 2;
    const Nx = 1e3;
    let Ax = null,
      fx = null;
    const Tx = [],
      ax = [];
    let Px = 0;
    const zx = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let Wx = null;

    function Yx() {
      if (!Ax) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: xx,
        wasmBinaryUrl: Hx
      } = Ax;
      return fx ??= (0, tx.B)(Hx), fx.catch((() => {
        fx = null
      })), zx.workersStarted++, Promise.all([fx, (0, Ix.o)()]).then((Hx => {
        let [Ox] = Hx;
        return new Promise(((Hx, rx) => {
          const Kx = new ox;
          Kx.onerror = xx => {
            Kx.onmessage = null, Kx.onerror = null, Kx.terminate(), rx(new Error("Draco: the decode worker failed to start" + (xx.message ? `: ${xx.message}` : " (its script did not load)")))
          }, Kx.onmessage = xx => {
            let {
              data: Ox
            } = xx;
            Kx.onmessage = null, Kx.onerror = null, "initDone" === Ox.id ? Hx(Kx) : (Kx.terminate(), rx(new Error(`Draco: ${"initError"===Ox.id?Ox.message:"the worker did not start"}`)))
          };
          const hx = Ox.slice().buffer,
            cx = {
              id: "init",
              url: xx,
              wasmBinary: hx
            };
          Kx.postMessage(cx, [hx])
        }))
      }))
    }

    function Fx(xx) {
      const Hx = Tx.indexOf(xx); - 1 !== Hx && Tx.splice(Hx, 1);
      const Ox = ax.shift();
      Ox && dx(Ox)
    }

    function ux(xx, Hx) {
      xx.busy = !0, xx.releaseTimer && (clearTimeout(xx.releaseTimer), xx.releaseTimer = null);
      xx.worker.then((Ox => {
        const rx = Px++;
        Ox.onmessage = Kx => {
          let {
            data: hx
          } = Kx;
          if (("decoded" === hx.id || "decodeError" === hx.id) && hx.seq === rx) {
            if (Ox.onmessage = null, Ox.onerror = null, "decoded" === hx.id) return zx.decodes++, Hx.resolve({
              indices: hx.indices,
              attributes: hx.attributes,
              totalVertices: hx.totalVertices
            }), void(() => {
              const Hx = ax.shift();
              Hx ? ux(xx, Hx) : (xx.busy = !1, xx.releaseTimer = setTimeout((() => {
                const Hx = Tx.indexOf(xx); - 1 !== Hx && Tx.splice(Hx, 1), xx.worker.then((xx => {
                  xx.terminate()
                }))
              }), Nx))
            })();
            Ox.terminate(), Hx.reject(new Error(hx.message)), Fx(xx)
          }
        }, Ox.onerror = rx => {
          Ox.onmessage = null, Ox.onerror = null, Ox.terminate(), Hx.reject(new Error(`Draco: the decode worker failed: ${rx.message}`)), Fx(xx)
        };
        const Kx = {
          id: "decode",
          seq: rx,
          data: Hx.data,
          attributeIds: Hx.attributeIds,
          expected: Hx.expected
        };
        Ox.postMessage(Kx, [Hx.data.buffer])
      }), (Ox => {
        Hx.reject(Ox instanceof Error ? Ox : new Error(String(Ox))), Fx(xx)
      }))
    }

    function dx(xx) {
      const Hx = Tx.find((xx => !xx.busy));
      if (Hx) ux(Hx, xx);
      else {
        if (Wx ??= (0, Xx.i)() ? 1 : function(xx, Hx) {
            const Ox = xx ? Math.max(1, Math.min(Math.floor(.5 * xx), 4)) : 1;
            return Hx ? Math.min(Ox, jx) : Ox
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, ix.isMobile)()), Tx.length < Wx) {
          const Hx = {
            worker: Yx(),
            busy: !0,
            releaseTimer: null
          };
          return Tx.push(Hx), zx.mostWorkers = Math.max(zx.mostWorkers, Tx.length), void ux(Hx, xx)
        }
        ax.push(xx)
      }
    }

    function Gx(xx, Hx, Ox) {
      return new Promise(((rx, Kx) => {
        dx({
          data: new Int8Array(xx.buffer, xx.byteOffset, xx.byteLength).slice(),
          attributeIds: Hx,
          expected: Ox,
          resolve: rx,
          reject: Kx
        })
      }))
    }
    var bx = Ox(39734),
      Mx = Ox(39739),
      Qx = Ox(36164),
      mx = Ox(36157);
    const sx = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function nx(xx) {
      const Hx = (0, mx.f)(xx.byteLength);
      if (Hx) throw new Qx.m(Hx);
      const {
        json: Ox,
        bin: rx
      } = (0, Qx.B)(xx), Kx = (0, mx.d)(Ox, rx);
      if (Kx) throw new Qx.m(Kx);
      try {
        return function(xx, Hx) {
          var Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx;
          const Ax = new Map,
            fx = Ox => {
              let rx = Ax.get(Ox);
              if (!rx) {
                var Kx;
                const hx = xx.bufferViews[Ox],
                  cx = null !== (Kx = hx.byteOffset) && void 0 !== Kx ? Kx : 0;
                rx = {
                  index: Ox,
                  bytes: Hx.subarray(cx, cx + hx.byteLength),
                  byteStride: hx.byteStride
                }, Ax.set(Ox, rx)
              }
              return rx
            },
            Tx = new Map,
            ax = Hx => {
              let Ox = Tx.get(Hx);
              if (!Ox) {
                var rx;
                const Kx = xx.accessors[Hx];
                Ox = {
                  index: Hx,
                  count: Kx.count,
                  type: Kx.type,
                  numComponents: Qx.n[Kx.type],
                  componentType: Kx.componentType,
                  normalized: null !== (rx = Kx.normalized) && void 0 !== rx && rx,
                  byteOffset: Kx.byteOffset,
                  bufferView: void 0 === Kx.bufferView ? null : fx(Kx.bufferView),
                  min: Kx.min,
                  max: Kx.max
                }, Tx.set(Hx, Ox)
              }
              return Ox
            },
            Px = null !== (Ox = null === (rx = xx.extensionsUsed) || void 0 === rx ? void 0 : rx.includes("KHR_draco_mesh_compression")) && void 0 !== Ox && Ox,
            zx = (null !== (Kx = xx.meshes) && void 0 !== Kx ? Kx : []).map(((Hx, Ox) => {
              const rx = Hx.primitives.map(((Hx, Ox) => {
                var rx, Kx, hx;
                const cx = Px ? null === (rx = Hx.extensions) || void 0 === rx ? void 0 : rx.KHR_draco_mesh_compression : void 0;
                let Jx = null;
                const tx = [];
                if (cx) {
                  const Ox = {
                    vertices: xx.accessors[Hx.attributes.POSITION].count,
                    indices: void 0 === Hx.indices ? 0 : xx.accessors[Hx.indices].count,
                    components: {}
                  };
                  Jx = {
                    bufferView: fx(cx.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: Ox
                  };
                  for (const [rx, Kx] of Qx.g) {
                    const hx = cx.attributes[rx];
                    if (void 0 === hx) continue;
                    Jx.attributeIds[Kx] = hx;
                    const tx = Hx.attributes[rx];
                    var Sx;
                    if (void 0 !== tx) Jx.normalized[Kx] = null !== (Sx = xx.accessors[tx].normalized) && void 0 !== Sx && Sx, Ox.components[Kx] = Qx.n[xx.accessors[tx].type]
                  }
                } else
                  for (const [xx, Dx] of Qx.g) {
                    const Ox = Hx.attributes[xx];
                    void 0 !== Ox && tx.push({
                      semantic: xx,
                      kind: Dx,
                      accessor: ax(Ox)
                    })
                  }
                return {
                  index: Ox,
                  mode: null !== (Kx = Hx.mode) && void 0 !== Kx ? Kx : 4,
                  attributes: tx,
                  indices: cx || void 0 === Hx.indices ? null : ax(Hx.indices),
                  position: void 0 === Hx.attributes.POSITION ? null : ax(Hx.attributes.POSITION),
                  material: null !== (hx = Hx.material) && void 0 !== hx ? hx : null,
                  draco: Jx
                }
              }));
              return {
                index: Ox,
                name: Hx.name,
                primitives: rx,
                extras: Hx.extras
              }
            })),
            Wx = (null !== (hx = xx.nodes) && void 0 !== hx ? hx : []).map(((xx, Hx) => {
              var Ox, rx;
              return {
                index: Hx,
                name: xx.name,
                children: null !== (Ox = xx.children) && void 0 !== Ox ? Ox : [],
                mesh: null !== (rx = xx.mesh) && void 0 !== rx ? rx : null,
                translation: xx.translation,
                rotation: xx.rotation,
                scale: xx.scale,
                hasCamera: void 0 !== xx.camera,
                extras: xx.extras
              }
            })),
            Yx = null !== (cx = null === (Jx = xx.extensionsUsed) || void 0 === Jx ? void 0 : Jx.includes("KHR_materials_unlit")) && void 0 !== cx && cx,
            Fx = null !== (tx = null === (Sx = xx.extensionsUsed) || void 0 === Sx ? void 0 : Sx.includes("KHR_texture_transform")) && void 0 !== tx && tx,
            ux = (null !== (Dx = xx.materials) && void 0 !== Dx ? Dx : []).map(((xx, Hx) => {
              var Ox, rx, Kx, hx;
              const cx = xx.pbrMetallicRoughness,
                Jx = null === cx || void 0 === cx ? void 0 : cx.baseColorTexture;
              return {
                index: Hx,
                name: xx.name,
                extras: xx.extras,
                unlit: Yx && void 0 !== (null === (Ox = xx.extensions) || void 0 === Ox ? void 0 : Ox.KHR_materials_unlit),
                pbr: cx ? {
                  baseColorFactor: cx.baseColorFactor,
                  metallicFactor: cx.metallicFactor,
                  roughnessFactor: cx.roughnessFactor
                } : null,
                baseColorTexture: Jx ? {
                  texture: Jx.index,
                  transform: Fx && (null === (rx = Jx.extensions) || void 0 === rx ? void 0 : rx.KHR_texture_transform) || null
                } : null,
                emissiveFactor: xx.emissiveFactor,
                alphaMode: null !== (Kx = xx.alphaMode) && void 0 !== Kx ? Kx : "OPAQUE",
                alphaCutoff: xx.alphaCutoff,
                doubleSided: null !== (hx = xx.doubleSided) && void 0 !== hx && hx
              }
            })),
            dx = (null !== (ox = xx.textures) && void 0 !== ox ? ox : []).map(((Hx, Ox) => {
              var rx, Kx;
              const hx = void 0 === Hx.sampler ? sx : {
                index: Hx.sampler,
                ...null === (rx = xx.samplers) || void 0 === rx ? void 0 : rx[Hx.sampler]
              };
              return {
                index: Ox,
                sampler: {
                  index: hx.index,
                  magFilter: hx.magFilter,
                  minFilter: hx.minFilter,
                  wrapS: hx.wrapS,
                  wrapT: hx.wrapT
                },
                image: null !== (Kx = Hx.source) && void 0 !== Kx ? Kx : -1
              }
            })),
            Gx = (null !== (ix = xx.images) && void 0 !== ix ? ix : []).map(((xx, Hx) => ({
              index: Hx,
              name: xx.name,
              mimeType: xx.mimeType,
              bufferView: fx(xx.bufferView)
            }))),
            bx = null !== (Xx = (0, Qx.y)(xx)) && void 0 !== Xx ? Xx : 0;
          return {
            json: xx,
            rootNodes: null !== (Ix = null === (jx = xx.scenes) || void 0 === jx || null === (Nx = jx[bx]) || void 0 === Nx ? void 0 : Nx.nodes) && void 0 !== Ix ? Ix : [],
            nodes: Wx,
            meshes: zx,
            materials: ux,
            textures: dx,
            images: Gx
          }
        }(Ox, rx)
      } catch (hx) {
        throw hx instanceof Qx.i ? hx : new Qx.i(`reading the GLB failed: ${hx instanceof Error?hx.message:String(hx)}`)
      }
    }
    async function lx(xx, Hx) {
      var Ox, rx;
      const Kx = xx.draco;
      if (!Kx) throw new Qx.i("not a Draco primitive");
      let hx;
      try {
        hx = await Hx(Kx.bufferView.bytes, Kx.attributeIds, Kx.expected)
      } catch (Sx) {
        throw new Qx.i(`Draco decoding failed: ${Sx instanceof Error?Sx.message:String(Sx)}`)
      }
      const {
        vertices: cx,
        indices: Jx,
        components: tx
      } = Kx.expected;
      if (hx.totalVertices !== cx || (null !== (Ox = null === (rx = hx.indices) || void 0 === rx ? void 0 : rx.length) && void 0 !== Ox ? Ox : 0) !== Jx || hx.attributes.some((xx => xx.size !== tx[xx.kind] || xx.data.length !== cx * xx.size))) throw new Qx.i("Draco decoding gave other counts than the accessors declare");
      for (const Dx of hx.attributes) {
        const xx = Kx.normalized[Dx.kind];
        void 0 !== xx && (Dx.normalized = xx)
      }
      return hx
    }
    const ex = new WeakMap;

    function px(xx, Hx) {
      var Ox;
      const rx = null !== (Ox = ex.get(xx)) && void 0 !== Ox ? Ox : Hx(xx);
      return ex.set(xx, rx), rx
    }

    function Ex(xx) {
      const Hx = xx.bufferView,
        Ox = 5125 === xx.componentType ? Uint32Array : Uint16Array,
        rx = Hx.bytes.buffer,
        Kx = Hx.bytes.byteOffset + (xx.byteOffset || 0);
      return Kx % Ox.BYTES_PER_ELEMENT !== 0 ? new Ox(rx.slice(Kx, Kx + xx.count * Ox.BYTES_PER_ELEMENT), 0) : new Ox(rx, Kx, xx.count)
    }

    function Rx(xx, Hx) {
      if (xx.min && xx.max) return [new Float64Array(xx.min), new Float64Array(xx.max)];
      const Ox = Hx.find((xx => {
          let {
            kind: Hx
          } = xx;
          return "position" === Hx
        })),
        rx = Ox ? (0, Mx.g)(Ox, xx.count) : new Float32Array(0);
      return (0, Mx.t)(rx.length / 3, ((xx, Hx) => rx[3 * xx + Hx]))
    }

    function Ux(xx) {
      const Hx = xx.attributes.map((xx => {
          var Hx, Ox;
          let {
            kind: rx,
            accessor: Kx
          } = xx;
          const {
            bufferView: hx,
            numComponents: cx
          } = Kx;
          if (!hx) {
            return {
              kind: rx,
              data: px(Kx, (() => new Float32Array(cx * Kx.count))),
              offset: 0,
              stride: 4 * cx,
              components: cx,
              glType: 5126,
              isNormalized: !1
            }
          }
          const Jx = null !== (Hx = hx.byteStride) && void 0 !== Hx ? Hx : cx * Qx.b[Kx.componentType];
          return {
            kind: rx,
            data: hx.bytes,
            offset: null !== (Ox = Kx.byteOffset) && void 0 !== Ox ? Ox : 0,
            stride: Jx,
            components: cx,
            glType: Kx.componentType,
            isNormalized: Kx.normalized
          }
        })),
        Ox = xx.indices,
        rx = Ox && px(Ox, Ex),
        Kx = xx.position;
      return new Mx.c(Hx, rx, Kx.count, ...Rx(Kx, Hx))
    }
    const qx = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function Lx(xx, Hx) {
      const Ox = Hx.attributes.map((xx => {
        let {
          kind: Hx,
          data: Ox,
          size: rx,
          byteOffset: Kx,
          byteStride: hx,
          normalized: cx
        } = xx;
        return {
          kind: Hx,
          data: Ox,
          offset: Kx,
          stride: hx,
          components: rx,
          glType: 5120 + qx.indexOf(Ox.constructor),
          isNormalized: cx
        }
      }));
      return new Mx.c(Ox, Hx.indices, Hx.totalVertices, ...Rx(xx.position, Ox))
    }

    function Vx(xx) {
      const Hx = xx.lastIndexOf("/");
      return Hx < 0 ? xx : xx.substring(Hx + 1)
    }

    function wx(xx) {
      const Hx = xx.lastIndexOf("/");
      return Hx < 0 ? "" : xx.substring(0, Hx + 1)
    }

    function Bx(xx) {
      return xx.name || `node${xx.index}`
    }
    const Zx = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      gx = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      Cx = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function kx(xx) {
      var Hx, Ox, rx, Kx;
      const hx = null !== (Hx = xx.minFilter) && void 0 !== Hx ? Hx : 9987;
      return 9729 === (null !== (Ox = xx.magFilter) && void 0 !== Ox ? Ox : 9729) ? null !== (rx = gx[hx]) && void 0 !== rx ? rx : 3 : null !== (Kx = Cx[hx]) && void 0 !== Kx ? Kx : 4
    }
    const yx = {
      33071: 0,
      33648: 2
    };

    function vx(xx) {
      var Hx;
      return null !== (Hx = yx[null !== xx && void 0 !== xx ? xx : 10497]) && void 0 !== Hx ? Hx : 1
    }

    function xH(xx) {
      return 9728 === xx.minFilter || 9729 === xx.minFilter
    }

    function HH(xx) {
      var Hx, Ox, rx;
      const Kx = Float64Array.from(null !== (Hx = xx.scale) && void 0 !== Hx ? Hx : [1, 1, 1]);
      return xx.hasCamera && (Kx[0] = -1), {
        translation: Float64Array.from(null !== (Ox = xx.translation) && void 0 !== Ox ? Ox : [0, 0, 0]),
        rotation: Float64Array.from(null !== (rx = xx.rotation) && void 0 !== rx ? rx : [0, 0, 0, 1]),
        scale: Kx
      }
    }

    function OH(xx, Hx) {
      let {
        translation: Ox,
        rotation: rx,
        scale: Kx
      } = xx;
      const hx = new Float32Array(16);
      return (0, bx.b)(Kx, 0, rx, 0, Ox, 0, hx), Hx && (0, bx.l)(hx, Hx, 0, hx), hx
    }
    class rH {
      constructor(xx, Hx, Ox, rx) {
        this.model = xx, this.decode = Hx, this.fileInfo = Ox, this.uniqueRootUrl = rx, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const Kx = new Set,
          hx = (Hx, Ox) => {
            const rx = xx.nodes[Hx];
            if (this.parents.has(rx)) throw new Qx.i(`/nodes/${Hx}: Invalid recursive node hierarchy`);
            this.parents.set(rx, Ox);
            const cx = null === rx.mesh ? [] : xx.meshes[rx.mesh].primitives,
              Jx = cx.map((xx => {
                const Hx = cx.length > 1;
                return {
                  name: Hx ? `${Bx(rx)}_primitive${xx.index}` : Bx(rx),
                  node: rx,
                  primitive: xx,
                  part: Hx,
                  geometry: null
                }
              }));
            this.uses.set(rx, Jx);
            const tx = null !== rx.mesh && Kx.has(rx.mesh);
            Kx.add(rx.mesh), this.own.set(rx, tx ? [] : Jx);
            for (const xx of rx.children) hx(xx, rx)
          };
        for (const cx of xx.rootNodes) hx(cx, null);
        this.primitives = xx.nodes.flatMap((xx => {
          var Hx;
          return null !== (Hx = this.own.get(xx)) && void 0 !== Hx ? Hx : []
        }))
      }
      decodeGeometries() {
        const xx = new Map;
        return Promise.all(this.primitives.map((async Hx => {
          const {
            primitive: Ox
          } = Hx, rx = Ox.draco;
          let Kx = rx ? xx.get(rx.bufferView.index) : Promise.resolve(Ux(Ox));
          Kx || (Kx = lx(Ox, this.decode).then((xx => Lx(Ox, xx))), xx.set(rx.bufferView.index, Kx)), Hx.geometry = await Kx
        })))
      }
      parentOf(xx) {
        var Hx;
        return null !== (Hx = this.parents.get(xx)) && void 0 !== Hx ? Hx : null
      }
      meshesUnder(xx) {
        const Hx = this.model.nodes.filter((xx => this.uses.has(xx)));
        for (const rx of Hx) {
          const Hx = this.uses.get(rx),
            Ox = Hx.find((Hx => Hx.name === xx));
          if (Ox) return 1 === Hx.length ? this.subtree(rx) : this.own.get(rx).includes(Ox) ? [Ox] : []
        }
        const Ox = Hx.find((Hx => 1 !== this.uses.get(Hx).length && Bx(Hx) === xx));
        return Ox ? this.subtree(Ox) : null
      }
      subtree(xx) {
        return [...this.own.get(xx), ...xx.children.flatMap((xx => this.subtree(this.model.nodes[xx])))]
      }
      worldMatrix(xx, Hx, Ox) {
        let rx = OH(HH(Hx ? Zx : {}), null);
        const Kx = [];
        for (let cx = xx.part ? xx.node : this.parentOf(xx.node); cx; cx = this.parentOf(cx)) Kx.unshift(cx);
        for (const cx of Kx) rx = OH(HH(cx), rx);
        const hx = HH(xx.part ? {} : xx.node);
        return void 0 !== Ox && hx.scale.fill(Ox), OH(hx, rx)
      }
      floats(xx) {
        const {
          vertexAttributes: Hx,
          vertexCount: Ox
        } = xx.geometry;
        return new Map(Hx.map((xx => [xx.kind, (0, Mx.g)(xx, Ox)])))
      }
      imageUrl(xx) {
        return function(xx, Hx, Ox) {
          let {
            name: rx
          } = Hx;
          return `data:${xx}${rx}#image${Ox}`
        }(this.uniqueRootUrl, this.fileInfo, xx)
      }
      textureDesc(xx, Hx) {
        var Ox;
        let {
          texture: rx,
          transform: Kx
        } = xx;
        const {
          sampler: hx,
          image: cx
        } = this.model.textures[rx], {
          bufferView: Jx,
          mimeType: tx,
          name: Sx
        } = this.model.images[cx], Dx = Kx && {
          ...Kx.offset ? {
            uOffset: Kx.offset[0],
            vOffset: Kx.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...Kx.rotation ? {
            wAng: -Kx.rotation
          } : {},
          ...Kx.scale ? {
            uScale: Kx.scale[0],
            vScale: Kx.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(cx),
          noMipmap: xH(hx),
          invertY: !1,
          samplingMode: kx(hx),
          data: {
            bytes: Jx.bytes,
            mimeType: tx,
            label: Sx,
            context: `/textures/${rx}`
          },
          sets: {
            wrapU: vx(hx.wrapS),
            wrapV: vx(hx.wrapT),
            ...Dx,
            coordinatesIndex: null !== (Ox = null === Kx || void 0 === Kx ? void 0 : Kx.texCoord) && void 0 !== Ox ? Ox : 0,
            hasAlpha: Hx
          }
        }
      }
    }
    async function KH(xx, Hx, Ox, rx, Kx, hx) {
      let cx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const Jx = function(xx, Hx, Ox) {
          return "string" !== typeof Hx ? {
            url: "",
            rootUrl: xx,
            name: Ox()
          } : Hx ? Hx.startsWith("data:") ? {
            url: Hx,
            rootUrl: xx,
            name: ""
          } : xx ? {
            url: xx + Hx,
            rootUrl: xx,
            name: Hx
          } : {
            url: Hx,
            rootUrl: wx(Hx),
            name: Vx(Hx)
          } : {
            url: xx,
            rootUrl: wx(xx),
            name: Vx(xx)
          }
        }(Ox, xx, Kx),
        tx = {};
      Hx.addPendingData(tx);
      try {
        const Ox = nx(await async function(xx, Hx) {
            return "string" !== typeof Hx ? Hx : xx.url.startsWith("data:") ? (0, Qx.r)(xx.url) : await (0, Qx.v)(xx.url)
          }(Jx, xx)),
          tx = new rH(Ox, rx, Jx, function(xx, Hx) {
            let {
              rootUrl: Ox,
              name: rx
            } = xx;
            return !Ox.startsWith("file:") && rx ? Ox : `${Ox}${Hx()}/`
          }(Jx, Kx));
        return await hx(tx), Hx.importedMeshesFiles && (Hx.loadingPluginName = "zq", cx && Hx.importedMeshesFiles.push(Jx.url)), tx
      } finally {
        Hx.removePendingData(tx)
      }
    }
    var hH = Ox(39859),
      cH = Ox(39710),
      JH = Ox(40252);

    function tH(xx) {
      if (null === xx || void 0 === xx || !xx.min || !xx.max) return null;
      const [Hx, Ox, rx] = xx.min, [Kx, hx, cx] = xx.max, {
        BoundingInfo: Jx,
        hj: tx
      } = (0, hH.d)();
      return new Jx(new tx(Hx, Ox, rx), new tx(Kx, hx, cx))
    }

    function SH(xx) {
      (0, cH.h)(xx) || (xx.geometry && xx.geometry.useBoundingInfoFromGeometry ? xx._updateBoundingInfo() : xx.refreshBoundingInfo(!0, !0))
    }
    class DH {
      constructor(xx, Hx) {
        this.oN = xx, this.decode = Hx, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(xx) {
        let Hx = this.viewData.get(xx.index);
        return Hx || (Hx = this.bufferData.then((() => xx.bytes)), this.viewData.set(xx.index, Hx)), Hx
      }
      viewBuffer(xx) {
        let Hx = this.viewBuffers.get(xx.index);
        return Hx || (Hx = this.viewBytes(xx).then((xx => new((0, hH.d)().Po)(this.oN.rj(), xx, !1))), this.viewBuffers.set(xx.index, Hx)), Hx
      }
      vertexBuffer(xx, Hx) {
        const {
          kind: Ox,
          data: rx
        } = Hx, Kx = `${xx.index}:${Ox}`;
        let hx = this.vertexBuffers.get(Kx);
        if (!hx) {
          const cx = xx.bufferView;
          hx = cx ? this.viewBuffer(cx).then((xx => this.layoutVertexBuffer(xx, Hx))) : Promise.resolve(rx).then((xx => new((0, hH.d)().VertexBuffer)(this.oN.rj(), xx, Ox, !1))), this.vertexBuffers.set(Kx, hx)
        }
        return hx
      }
      layoutVertexBuffer(xx, Hx) {
        let {
          kind: Ox,
          offset: rx,
          stride: Kx,
          components: hx,
          glType: cx,
          isNormalized: Jx
        } = Hx;
        const tx = this.oN.rj();
        return new((0, hH.d)().VertexBuffer)(tx, xx, Ox, !1, void 0, Kx, void 0, rx, hx, cx, Jx, !0, void 0, !0)
      }
      load(xx, Hx, Ox) {
        const rx = (0, cH.h)(Ox),
          Kx = xx => {
            rx || (Ox._delayInfo = Ox._delayInfo || [], -1 === Ox._delayInfo.indexOf(xx) && Ox._delayInfo.push(xx))
          },
          hx = Hx.draco;
        if (hx) {
          for (const xx in hx.attributeIds) Kx(xx);
          let cx = this.dracoGeometry.get(hx.bufferView.index);
          return cx || (cx = this.viewBytes(hx.bufferView).then((async () => {
            let Kx;
            try {
              Kx = await lx(Hx, this.decode)
            } catch (tx) {
              throw new Qx.i(`${xx}: ${tx instanceof Error?tx.message:String(tx)}`)
            }
            const hx = Lx(Hx, Kx);
            if (rx) return hx;
            const cx = tH(Hx.position),
              Jx = new((0, hH.d)().MirroredGeometry)(Ox.name, this.oN);
            cx && (Jx._boundingInfo = cx, Jx.useBoundingInfoFromGeometry = !0), hx.indexData && Jx.setIndices(hx.indexData);
            for (const xx of hx.vertexAttributes) Jx.setVerticesBuffer(this.layoutVertexBuffer(xx.data, xx), hx.vertexCount);
            return Jx.link(hx), Jx
          })), this.dracoGeometry.set(hx.bufferView.index, cx)), cx
        }
        const cx = [],
          Jx = Ux(Hx);
        if (rx) return Ox.isUnIndexed = !Jx.indexData, Ox.hasVertexAlpha = (0, JH.d)(Hx), Promise.resolve(Jx);
        const tx = new((0, hH.d)().MirroredGeometry)(Ox.name, this.oN),
          {
            indexData: Sx
          } = Jx;
        Sx ? cx.push(this.viewBytes(Hx.indices.bufferView).then((() => {
          tx.setIndices(Sx)
        }))) : Ox.isUnIndexed = !0;
        for (const [Dx, {
            kind: ox,
            accessor: ix
          }] of Hx.attributes.entries()) Kx(ox), cx.push(this.vertexBuffer(ix, Jx.vertexAttributes[Dx]).then((xx => {
          if ("position" === xx.getKind()) {
            const xx = tH(ix);
            xx && (tx._boundingInfo = xx, tx.useBoundingInfoFromGeometry = !0)
          }
          tx.setVerticesBuffer(xx, Jx.vertexCount)
        })));
        return (0, JH.d)(Hx) && (Ox.hasVertexAlpha = !0), Promise.all(cx).then((() => (tx.link(Jx), tx)))
      }
    }
    var oH, iH = Ox(39645),
      XH = Ox(39424),
      IH = Ox(40266),
      jH = Ox(39542),
      NH = Ox(39621),
      AH = Ox(2650),
      fH = Ox(39591);

    function TH(xx, Hx) {
      xx.metadata = xx.metadata || {};
      const Ox = xx._internalMetadata = xx._internalMetadata || {},
        rx = Ox.zq = Ox.zq || {};
      (rx.pointers = rx.pointers || []).push(Hx)
    }

    function aH(xx, Hx) {
      if (Hx && Object.keys(Hx).length > 0) {
        const Ox = xx.metadata = xx.metadata || {};
        (Ox.zq = Ox.zq || {}).extras = Hx
      }
    }

    function PH(xx, Hx) {
      Hx.position = xx.translation ? XH.hj.FromArray(xx.translation) : XH.hj.Zero(), Hx.rotationQuaternion = xx.rotation ? XH.Quaternion.FromArray(xx.rotation) : XH.Quaternion.Identity(), Hx.Co = xx.scale ? XH.hj.FromArray(xx.scale) : XH.hj.One()
    }
    class zH {
      constructor(xx, Hx) {
        if (this.oN = xx, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Hx) {
          const Hx = xx.rj(),
            Ox = xx.gL.add((() => {
              this.dispose()
            })),
            rx = Hx.Oj.add((() => {
              for (const xx of [...this.geometries, ...this.meshes, ...this.textures]) xx._rebuild()
            }));
          this.release = () => {
            xx.gL.remove(Ox), Hx.Oj.remove(rx)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const xx of this.meshes) this.oN.Khx(xx);
          for (const xx of this.materials) this.oN.addMaterial(xx);
          for (const xx of this.geometries) this.oN.addGeometry(xx);
          for (const xx of this.transformNodes) this.oN.addTransformNode(xx);
          for (const xx of this.textures) this.oN.addTexture(xx)
        }
      }
      dispose() {
        var xx;
        for (const Hx of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const xx of Hx.slice()) xx.dispose();
          Hx.length = 0
        }
        null === (xx = this.release) || void 0 === xx || xx.call(this), this.release = null
      }
    }
    class WH {
      constructor(xx, Hx, Ox, rx, Kx, hx, cx) {
        this.asset = xx, this.oN = Hx, this.tree = Ox, this.geometryData = Kx, this.materials = hx, this.lite = cx, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = rx ? Ox : null
      }
      create(xx) {
        if (this.lite) return xx();
        const Hx = this.oN;
        Hx._blockEntityCollection = !!this.container;
        try {
          const Hx = xx();
          return this.container && (Hx._parentContainer = this.container), Hx
        } finally {
          Hx._blockEntityCollection = !1
        }
      }
      node(xx, Hx) {
        return this.create((() => this.lite ? Hx ? (0, IH.h)(this.lite, xx) : (0, IH.u)(this.lite, xx) : Hx ? new((0, hH.d)().Mesh)(xx, this.oN) : new((0, hH.d)().TransformNode)(xx, this.oN)))
      }
      async load() {
        var xx;
        this.asset.model.json.nodes && this.createRoot();
        const Hx = this.lite ? null : this.oN,
          Ox = null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.blockMaterialDirtyMechanism) && void 0 !== xx && xx;
        let rx;
        Hx && (Hx.blockMaterialDirtyMechanism = !0);
        try {
          rx = this.loadScene()
        } finally {
          null === Hx || void 0 === Hx || Hx._forceBlockMaterialDirtyMechanism(Ox)
        }
        await rx;
        const {
          root: Kx,
          tree: hx
        } = this;
        Kx && (Kx.aY(!0), hx.meshes.push(Kx), hx.rootNodes.push(Kx));
        for (const Jx of this.asset.model.nodes) {
          const xx = this.nodeObjects.get(Jx.index);
          xx && ["TransformNode", "LiteNode"].includes(xx.getClassName()) && hx.transformNodes.push(xx);
          for (const Hx of null !== (cx = this.nodePrimitives.get(Jx.index)) && void 0 !== cx ? cx : []) {
            var cx;
            hx.meshes.push(Hx);
            const xx = Hx.geometry;
            xx && !hx.geometries.includes(xx) && hx.geometries.push(xx)
          }
        }
      }
      createRoot() {
        const xx = this.node("__root__", !0);
        this.root = xx, xx.aY(!1), this.oN.useRightHandedSystem || PH(Zx, xx)
      }
      loadScene() {
        const xx = [];
        for (const Hx of this.asset.model.rootNodes) xx.push(this.loadNode(this.asset.model.nodes[Hx], (xx => {
          xx.parent = this.root
        })));
        return xx.push(Promise.resolve()), Promise.all(xx).then((() => {}))
      }
      loadNode(xx, Hx) {
        const Ox = `/nodes/${xx.index}`,
          rx = [],
          Kx = Kx => {
            if (TH(Kx, Ox), PH(xx, Kx), xx.hasCamera && !this.oN.useRightHandedSystem) {
              const {
                Co: xx
              } = Kx;
              xx.set(-1, xx.y, xx.z)
            }
            for (const Hx of xx.children) rx.push(this.loadNode(this.asset.model.nodes[Hx], (xx => {
              xx.parent = Kx
            })));
            (Ox => {
              aH(Ox, xx.extras), Hx(Ox)
            })(Kx)
          };
        if (null === xx.mesh) {
          const Hx = this.node(Bx(xx), !1);
          this.nodeObjects.set(xx.index, Hx), Kx(Hx)
        } else {
          const Hx = this.asset.model.meshes[xx.mesh];
          rx.push(this.loadMesh(`/meshes/${Hx.index}`, xx, Hx, Kx))
        }
        return Promise.all(rx).then((() => {
          for (const Ox of null !== (Hx = this.nodePrimitives.get(xx.index)) && void 0 !== Hx ? Hx : []) {
            var Hx;
            SH(Ox)
          }
          return this.nodeObjects.get(xx.index)
        }))
      }
      loadMesh(xx, Hx, Ox, rx) {
        const Kx = [],
          hx = Bx(Hx);
        if (1 === Ox.primitives.length) {
          const rx = Ox.primitives[0];
          Kx.push(this.loadPrimitive(`${xx}/primitives/${rx.index}`, hx, rx, (xx => {
            this.nodeObjects.set(Hx.index, xx), this.nodePrimitives.set(Hx.index, [xx])
          })))
        } else {
          const rx = this.node(hx, !1);
          this.nodeObjects.set(Hx.index, rx);
          const cx = [];
          this.nodePrimitives.set(Hx.index, cx);
          for (const Hx of Ox.primitives) Kx.push(this.loadPrimitive(`${xx}/primitives/${Hx.index}`, `${hx}_primitive${Hx.index}`, Hx, (xx => {
            xx.parent = rx, cx.push(xx)
          })))
        }
        const cx = this.nodeObjects.get(Hx.index);
        return rx(cx), Promise.all(Kx).then((() => cx))
      }
      loadPrimitive(xx, Hx, Ox, rx) {
        const Kx = [],
          hx = this.node(Hx, !0);
        if (hx.sideOrientation = this.oN.useRightHandedSystem ? jH.b.CounterClockWiseSideOrientation : jH.b.ClockWiseSideOrientation, Kx.push(this.geometryData.load(xx, Ox, hx).then((xx => {
            if ((0, cH.h)(hx)) {
              var Hx, Ox;
              const rx = xx;
              hx.replaceModel(rx, Int32Array.of(0, null !== (Hx = null === (Ox = rx.indexData) || void 0 === Ox ? void 0 : Ox.length) && void 0 !== Hx ? Hx : rx.vertexCount, 0, rx.vertexCount))
            } else this.create((() => (xx.applyToMesh(hx), xx)))
          }))), this.materials) {
          const xx = 0 === Ox.mode ? jH.b.PointListDrawMode : jH.b.TriangleFillMode,
            Hx = null === Ox.material ? null : this.asset.model.materials[Ox.material];
          Kx.push(this.loadMaterial(Hx, xx, (xx => {
            hx.material = xx
          })))
        }
        return TH(hx, xx), rx(hx), Promise.all(Kx).then((() => hx))
      }
      loadMaterial(xx, Hx, Ox) {
        var rx;
        const Kx = `${null!==(rx=null===xx||void 0===xx?void 0:xx.index)&&void 0!==rx?rx:"default"}:${Hx}`;
        let hx = this.materialData.get(Kx);
        return hx || (hx = this.createMaterial(xx, Hx), this.materialData.set(Kx, hx)), Ox(hx.material), hx.promise
      }
      createMaterial(xx, Hx) {
        const Ox = xx ? xx.name || `material${xx.index}` : "__GLTFLoader._default",
          {
            style: rx,
            unlit: Kx
          } = this.materials;
        let hx;
        const cx = this.create((() => {
          const cx = (0, fH.e)({
            name: Ox,
            oN: this.oN,
            sets: {
              ...(0, JH.c)(this.asset, xx, rx, Kx),
              fillMode: Hx
            },
            unrendered: !0
          });
          return hx = cx.model, cx.mirror
        }));
        let Jx = Promise.resolve();
        if (xx) {
          const Hx = `/materials/${xx.index}`,
            rx = hx.diffuseTexture;
          if (rx && !rx.mirror) Jx = new Promise((xx => setTimeout(xx)));
          else if (rx) {
            const Kx = rx.mirror;
            Kx._parentContainer = this.container, Kx.name = `${Ox} (Base Color)`, TH(Kx, `${Hx}${xx.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(Kx), Jx = (0, NH.v)(rx)
          }
          aH(cx, xx.extras), TH(cx, Hx)
        }
        return this.tree.materials.push(cx), {
          material: cx,
          promise: Jx
        }
      }
    }

    function YH() {
      iH.e.dracoDecodes = zx.decodes, iH.e.dracoWorkersStarted = zx.workersStarted, iH.e.dracoMostWorkers = zx.mostWorkers
    }
    async function FH(xx, Hx, Ox, Kx, hx) {
      try {
        return await async function(xx, Hx, Ox, Kx, hx, cx) {
          var Jx;
          let tx;
          const Sx = null === (Jx = (0, AH.f)()) || void 0 === Jx ? void 0 : Jx.yo,
            Dx = null !== Sx && void 0 !== Sx && Sx.Yj && Hx === Sx.qL() ? Sx : null,
            ox = hx && !Dx;
          return await KH(xx, Hx, Ox, Kx, rx.d, (xx => (tx = new zH(Hx, ox), new WH(xx, Hx, tx, ox, new DH(Hx, Kx), cx, Dx).load())), !hx), tx
        }(xx, Hx, Ox, Gx, Kx, hx)
      } finally {
        YH()
      }
    }
    async function uH(xx, Hx, Ox, Kx) {
      try {
        return await KH(xx, Hx, Ox, Gx, rx.d, (xx => Kx(xx, new DH(Hx, Gx))))
      } finally {
        YH()
      }
    }
    oH = Jx, Ax || (Ax = {
      scriptUrl: new URL(oH.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(oH.wasmBinaryUrl, location.href).href
    })
  },
  38213: xx => {
    xx.exports = function(xx, Hx, Ox, rx) {
      var Kx = self || window;
      try {
        try {
          var hx;
          try {
            hx = new Kx.Blob([xx])
          } catch (Sx) {
            (hx = new(Kx.BlobBuilder || Kx.WebKitBlobBuilder || Kx.MozBlobBuilder || Kx.MSBlobBuilder)).append(xx), hx = hx.getBlob()
          }
          var cx = Kx.URL || Kx.webkitURL,
            Jx = cx.createObjectURL(hx),
            tx = new Kx[Hx](Jx, Ox);
          return cx.revokeObjectURL(Jx), tx
        } catch (Sx) {
          return new Kx[Hx]("data:application/javascript,".concat(encodeURIComponent(xx)), Ox)
        }
      } catch (Sx) {
        if (!rx) throw Error("Inline worker is not supported");
        return new Kx[Hx](rx, Ox)
      }
    }
  },
  54879: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  54881: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);