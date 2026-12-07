export const id = 266;
export const ids = [266];
export const modules = {
  56946: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      loadGlbAsset: () => Tp,
      loadGlbTree: () => Lp
    });
    var Zx = gx(41539),
      Px = gx(825),
      Ux = gx(1449);

    function bx(xx) {
      return (0, Px.isThroughDiscordProxy)() ? `https://${Ux.d.discordDomain}/${xx.href}` : xx.href
    }
    const Fx = {
      scriptUrl: bx(new gx.U(gx(56949))),
      wasmBinaryUrl: bx(new gx.U(gx(56955)))
    };
    var fx = gx(3032),
      zx = gx(39163),
      kx = gx.n(zx);

    function sx() {
      return kx()('(()=>{class xx extends Error{}function px(px,gx){const Zx=px._malloc(gx);if(0===Zx)throw new xx(`Draco: the decoder\'s heap refused ${gx} bytes`);return Zx}function gx(gx,Zx,Px,Ux){let bx=null,Fx=null,fx=null;try{bx=new gx.Decoder,Fx=new gx.DecoderBuffer,Fx.Init(Zx,Zx.byteLength);let zx=0;const kx=bx.GetEncodedGeometryType(Fx);if(kx===gx.TRIANGULAR_MESH){const px=new gx.Mesh;fx=px;const Zx=bx.DecodeBufferToMesh(Fx,px);if(!Zx.ok()||0===px.ptr)throw new xx(Zx.error_msg());zx=3*px.num_faces()}else{if(kx!==gx.POINT_CLOUD)throw new xx(`Draco: Cannot decode invalid geometry type ${kx}`);{const px=new gx.PointCloud;fx=px;const Zx=bx.DecodeBufferToPointCloud(Fx,px);if(!Zx.ok()||!px.ptr)throw new xx(Zx.error_msg())}}const sx=fx.num_points();if(sx!==Ux.vertices||zx!==Ux.indices)throw new xx(`Draco: decoded ${sx} vertices and ${zx} indices, the accessors declare ${Ux.vertices} and ${Ux.indices}`);const ax=function(xx){return{[xx.DT_FLOAT32]:Float32Array,[xx.DT_INT8]:Int8Array,[xx.DT_INT16]:Int16Array,[xx.DT_INT32]:Int32Array,[xx.DT_UINT8]:Uint8Array,[xx.DT_UINT16]:Uint16Array,[xx.DT_UINT32]:Uint32Array}}(gx),wx=[];for(const px of Object.keys(Px)){const gx=Px[px],Zx=Ux.components[px],Fx=bx.GetAttributeByUniqueId(fx,gx);if(!Fx||0===Fx.ptr)throw new xx(`Draco: no attribute with id ${gx} (${px})`);const zx=Fx.data_type();if(!ax[zx])throw new xx(`Draco: Cannot decode invalid data type ${zx}`);if(Fx.num_components()!==Zx)throw new xx(`Draco: ${px} decodes to ${Fx.num_components()} components, its accessor declares ${Zx}`);wx.push([px,Fx,ax[zx]])}let Nx=null;if(kx===gx.TRIANGULAR_MESH){const xx=4*zx,Zx=px(gx,xx);try{bx.GetTrianglesUInt32Array(fx,xx,Zx),Nx=new Uint32Array(zx),Nx.set(new Uint32Array(gx.HEAPF32.buffer,Zx,zx))}finally{gx._free(Zx)}}const lx=[];for(const[xx,Zx,Px]of wx){const Ux=Zx.num_components(),Fx=sx*Ux,zx=Fx*Px.BYTES_PER_ELEMENT,kx=px(gx,zx);try{bx.GetAttributeDataArrayForAllPoints(fx,Zx,Zx.data_type(),zx,kx),lx.push({kind:xx,data:new Px(gx.HEAPF32.buffer,kx,Fx).slice(),size:Ux,byteOffset:Zx.byte_offset(),byteStride:Zx.byte_stride(),normalized:Zx.normalized()})}finally{gx._free(kx)}}return{indices:Nx,attributes:lx,totalVertices:sx}}finally{fx&&gx.destroy(fx),Fx&&gx.destroy(Fx),bx&&gx.destroy(bx)}}const Zx=self;let Px=null;self.onmessage=xx=>{let{data:px}=xx;if("init"===px.id){try{importScripts(px.url),Px=DracoDecoderModule({wasmBinary:px.wasmBinary}),Zx.postMessage({id:"initDone"})}catch(zx){Zx.postMessage({id:"initError",message:zx instanceof Error?zx.message:String(zx)})}return}const{seq:Ux,data:bx,attributeIds:Fx,expected:fx}=px;Px?Px.then((xx=>{try{const px=gx(xx,bx,Fx,fx),Px=px.attributes.map((xx=>xx.data.buffer));px.indices&&Px.push(px.indices.buffer),Zx.postMessage({id:"decoded",seq:Ux,...px},Px)}catch(zx){Zx.postMessage({id:"decodeError",seq:Ux,message:zx instanceof Error?zx.message:String(zx)})}}),(xx=>{Zx.postMessage({id:"decodeError",seq:Ux,message:xx instanceof Error?xx.message:String(xx)})})):Zx.postMessage({id:"decodeError",seq:Ux,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, gx.p + "dracoDecode.worker.d6aa00e7.worker.js")
    }
    var ax = gx(110),
      wx = gx(5940),
      Nx = gx(1012);
    const lx = 2;
    const Ix = 1e3;
    let cx = null,
      vx = null;
    const dx = [],
      Yx = [];
    let qx = 0;
    const hx = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let nx = null;

    function ox() {
      if (!cx) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: xx,
        wasmBinaryUrl: px
      } = cx;
      return vx ??= (0, fx.M)(px), vx.catch((() => {
        vx = null
      })), hx.workersStarted++, Promise.all([vx, (0, Nx.q)()]).then((px => {
        let [gx] = px;
        return new Promise(((px, Zx) => {
          const Px = new sx;
          Px.onerror = xx => {
            Px.onmessage = null, Px.onerror = null, Px.terminate(), Zx(new Error("Draco: the decode worker failed to start" + (xx.message ? `: ${xx.message}` : " (its script did not load)")))
          }, Px.onmessage = xx => {
            let {
              data: gx
            } = xx;
            Px.onmessage = null, Px.onerror = null, "initDone" === gx.id ? px(Px) : (Px.terminate(), Zx(new Error(`Draco: ${"initError"===gx.id?gx.message:"the worker did not start"}`)))
          };
          const Ux = gx.slice().buffer,
            bx = {
              id: "init",
              url: xx,
              wasmBinary: Ux
            };
          Px.postMessage(bx, [Ux])
        }))
      }))
    }

    function Lx(xx) {
      const px = dx.indexOf(xx); - 1 !== px && dx.splice(px, 1);
      const gx = Yx.shift();
      gx && Cx(gx)
    }

    function Tx(xx, px) {
      xx.busy = !0, xx.releaseTimer && (clearTimeout(xx.releaseTimer), xx.releaseTimer = null);
      xx.worker.then((gx => {
        const Zx = qx++;
        gx.onmessage = Px => {
          let {
            data: Ux
          } = Px;
          if (("decoded" === Ux.id || "decodeError" === Ux.id) && Ux.seq === Zx) {
            if (gx.onmessage = null, gx.onerror = null, "decoded" === Ux.id) return hx.decodes++, px.resolve({
              indices: Ux.indices,
              attributes: Ux.attributes,
              totalVertices: Ux.totalVertices
            }), void(() => {
              const px = Yx.shift();
              px ? Tx(xx, px) : (xx.busy = !1, xx.releaseTimer = setTimeout((() => {
                const px = dx.indexOf(xx); - 1 !== px && dx.splice(px, 1), xx.worker.then((xx => {
                  xx.terminate()
                }))
              }), Ix))
            })();
            gx.terminate(), px.reject(new Error(Ux.message)), Lx(xx)
          }
        }, gx.onerror = Zx => {
          gx.onmessage = null, gx.onerror = null, gx.terminate(), px.reject(new Error(`Draco: the decode worker failed: ${Zx.message}`)), Lx(xx)
        };
        const Px = {
          id: "decode",
          seq: Zx,
          data: px.data,
          attributeIds: px.attributeIds,
          expected: px.expected
        };
        gx.postMessage(Px, [px.data.buffer])
      }), (gx => {
        px.reject(gx instanceof Error ? gx : new Error(String(gx))), Lx(xx)
      }))
    }

    function Cx(xx) {
      const px = dx.find((xx => !xx.busy));
      if (px) Tx(px, xx);
      else {
        if (nx ??= (0, wx.d)() ? 1 : function(xx, px) {
            const gx = xx ? Math.max(1, Math.min(Math.floor(.5 * xx), 4)) : 1;
            return px ? Math.min(gx, lx) : gx
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, ax.isMobile)()), dx.length < nx) {
          const px = {
            worker: ox(),
            busy: !0,
            releaseTimer: null
          };
          return dx.push(px), hx.mostWorkers = Math.max(hx.mostWorkers, dx.length), void Tx(px, xx)
        }
        Yx.push(xx)
      }
    }

    function Hx(xx, px, gx) {
      return new Promise(((Zx, Px) => {
        Cx({
          data: new Int8Array(xx.buffer, xx.byteOffset, xx.byteLength).slice(),
          attributeIds: px,
          expected: gx,
          resolve: Zx,
          reject: Px
        })
      }))
    }
    var Bx = gx(40976),
      ex = gx(40989),
      Xx = gx(37161),
      yx = gx(37152);
    const Dx = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function Jx(xx) {
      const px = (0, yx.f)(xx.byteLength);
      if (px) throw new Xx.m(px);
      const {
        json: gx,
        bin: Zx
      } = (0, Xx.w)(xx), Px = (0, yx.d)(gx, Zx);
      if (Px) throw new Xx.m(Px);
      try {
        return function(xx, px) {
          var gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix;
          const cx = new Map,
            vx = gx => {
              let Zx = cx.get(gx);
              if (!Zx) {
                var Px;
                const Ux = xx.bufferViews[gx],
                  bx = null !== (Px = Ux.byteOffset) && void 0 !== Px ? Px : 0;
                Zx = {
                  index: gx,
                  bytes: px.subarray(bx, bx + Ux.byteLength),
                  byteStride: Ux.byteStride
                }, cx.set(gx, Zx)
              }
              return Zx
            },
            dx = new Map,
            Yx = px => {
              let gx = dx.get(px);
              if (!gx) {
                var Zx;
                const Px = xx.accessors[px];
                gx = {
                  index: px,
                  count: Px.count,
                  type: Px.type,
                  numComponents: Xx.n[Px.type],
                  componentType: Px.componentType,
                  normalized: null !== (Zx = Px.normalized) && void 0 !== Zx && Zx,
                  byteOffset: Px.byteOffset,
                  bufferView: void 0 === Px.bufferView ? null : vx(Px.bufferView),
                  min: Px.min,
                  max: Px.max
                }, dx.set(px, gx)
              }
              return gx
            },
            qx = null !== (gx = null === (Zx = xx.extensionsUsed) || void 0 === Zx ? void 0 : Zx.includes("KHR_draco_mesh_compression")) && void 0 !== gx && gx,
            hx = (null !== (Px = xx.meshes) && void 0 !== Px ? Px : []).map(((px, gx) => {
              const Zx = px.primitives.map(((px, gx) => {
                var Zx, Px, Ux;
                const bx = qx ? null === (Zx = px.extensions) || void 0 === Zx ? void 0 : Zx.KHR_draco_mesh_compression : void 0;
                let Fx = null;
                const fx = [];
                if (bx) {
                  const gx = {
                    vertices: xx.accessors[px.attributes.POSITION].count,
                    indices: void 0 === px.indices ? 0 : xx.accessors[px.indices].count,
                    components: {}
                  };
                  Fx = {
                    bufferView: vx(bx.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: gx
                  };
                  for (const [Zx, Px] of Xx.f) {
                    const Ux = bx.attributes[Zx];
                    if (void 0 === Ux) continue;
                    Fx.attributeIds[Px] = Ux;
                    const fx = px.attributes[Zx];
                    var zx;
                    if (void 0 !== fx) Fx.normalized[Px] = null !== (zx = xx.accessors[fx].normalized) && void 0 !== zx && zx, gx.components[Px] = Xx.n[xx.accessors[fx].type]
                  }
                } else
                  for (const [xx, kx] of Xx.f) {
                    const gx = px.attributes[xx];
                    void 0 !== gx && fx.push({
                      semantic: xx,
                      kind: kx,
                      accessor: Yx(gx)
                    })
                  }
                return {
                  index: gx,
                  mode: null !== (Px = px.mode) && void 0 !== Px ? Px : 4,
                  attributes: fx,
                  indices: bx || void 0 === px.indices ? null : Yx(px.indices),
                  position: void 0 === px.attributes.POSITION ? null : Yx(px.attributes.POSITION),
                  material: null !== (Ux = px.material) && void 0 !== Ux ? Ux : null,
                  draco: Fx
                }
              }));
              return {
                index: gx,
                name: px.name,
                primitives: Zx,
                extras: px.extras
              }
            })),
            nx = (null !== (Ux = xx.nodes) && void 0 !== Ux ? Ux : []).map(((xx, px) => {
              var gx, Zx;
              return {
                index: px,
                name: xx.name,
                children: null !== (gx = xx.children) && void 0 !== gx ? gx : [],
                mesh: null !== (Zx = xx.mesh) && void 0 !== Zx ? Zx : null,
                translation: xx.translation,
                rotation: xx.rotation,
                scale: xx.scale,
                hasCamera: void 0 !== xx.camera,
                extras: xx.extras
              }
            })),
            ox = null !== (bx = null === (Fx = xx.extensionsUsed) || void 0 === Fx ? void 0 : Fx.includes("KHR_materials_unlit")) && void 0 !== bx && bx,
            Lx = null !== (fx = null === (zx = xx.extensionsUsed) || void 0 === zx ? void 0 : zx.includes("KHR_texture_transform")) && void 0 !== fx && fx,
            Tx = (null !== (kx = xx.materials) && void 0 !== kx ? kx : []).map(((xx, px) => {
              var gx, Zx, Px, Ux;
              const bx = xx.pbrMetallicRoughness,
                Fx = null === bx || void 0 === bx ? void 0 : bx.baseColorTexture;
              return {
                index: px,
                name: xx.name,
                extras: xx.extras,
                unlit: ox && void 0 !== (null === (gx = xx.extensions) || void 0 === gx ? void 0 : gx.KHR_materials_unlit),
                pbr: bx ? {
                  baseColorFactor: bx.baseColorFactor,
                  metallicFactor: bx.metallicFactor,
                  roughnessFactor: bx.roughnessFactor
                } : null,
                baseColorTexture: Fx ? {
                  texture: Fx.index,
                  transform: Lx && (null === (Zx = Fx.extensions) || void 0 === Zx ? void 0 : Zx.KHR_texture_transform) || null
                } : null,
                emissiveFactor: xx.emissiveFactor,
                alphaMode: null !== (Px = xx.alphaMode) && void 0 !== Px ? Px : "OPAQUE",
                alphaCutoff: xx.alphaCutoff,
                doubleSided: null !== (Ux = xx.doubleSided) && void 0 !== Ux && Ux
              }
            })),
            Cx = (null !== (sx = xx.textures) && void 0 !== sx ? sx : []).map(((px, gx) => {
              var Zx, Px;
              const Ux = void 0 === px.sampler ? Dx : {
                index: px.sampler,
                ...null === (Zx = xx.samplers) || void 0 === Zx ? void 0 : Zx[px.sampler]
              };
              return {
                index: gx,
                sampler: {
                  index: Ux.index,
                  magFilter: Ux.magFilter,
                  minFilter: Ux.minFilter,
                  wrapS: Ux.wrapS,
                  wrapT: Ux.wrapT
                },
                image: null !== (Px = px.source) && void 0 !== Px ? Px : -1
              }
            })),
            Hx = (null !== (ax = xx.images) && void 0 !== ax ? ax : []).map(((xx, px) => ({
              index: px,
              name: xx.name,
              mimeType: xx.mimeType,
              bufferView: vx(xx.bufferView)
            }))),
            Bx = null !== (wx = (0, Xx.t)(xx)) && void 0 !== wx ? wx : 0;
          return {
            json: xx,
            rootNodes: null !== (Nx = null === (lx = xx.scenes) || void 0 === lx || null === (Ix = lx[Bx]) || void 0 === Ix ? void 0 : Ix.nodes) && void 0 !== Nx ? Nx : [],
            nodes: nx,
            meshes: hx,
            materials: Tx,
            textures: Cx,
            images: Hx
          }
        }(gx, Zx)
      } catch (Ux) {
        throw Ux instanceof Xx.g ? Ux : new Xx.g(`reading the GLB failed: ${Ux instanceof Error?Ux.message:String(Ux)}`)
      }
    }
    async function Qx(xx, px) {
      var gx, Zx;
      const Px = xx.draco;
      if (!Px) throw new Xx.g("not a Draco primitive");
      let Ux;
      try {
        Ux = await px(Px.bufferView.bytes, Px.attributeIds, Px.expected)
      } catch (zx) {
        throw new Xx.g(`Draco decoding failed: ${zx instanceof Error?zx.message:String(zx)}`)
      }
      const {
        vertices: bx,
        indices: Fx,
        components: fx
      } = Px.expected;
      if (Ux.totalVertices !== bx || (null !== (gx = null === (Zx = Ux.indices) || void 0 === Zx ? void 0 : Zx.length) && void 0 !== gx ? gx : 0) !== Fx || Ux.attributes.some((xx => xx.size !== fx[xx.kind] || xx.data.length !== bx * xx.size))) throw new Xx.g("Draco decoding gave other counts than the accessors declare");
      for (const kx of Ux.attributes) {
        const xx = Px.normalized[kx.kind];
        void 0 !== xx && (kx.normalized = xx)
      }
      return Ux
    }
    const Kx = new WeakMap;

    function Wx(xx, px) {
      var gx;
      const Zx = null !== (gx = Kx.get(xx)) && void 0 !== gx ? gx : px(xx);
      return Kx.set(xx, Zx), Zx
    }

    function tx(xx) {
      const px = xx.bufferView,
        gx = 5125 === xx.componentType ? Uint32Array : Uint16Array,
        Zx = px.bytes.buffer,
        Px = px.bytes.byteOffset + (xx.byteOffset || 0);
      return Px % gx.BYTES_PER_ELEMENT !== 0 ? new gx(Zx.slice(Px, Px + xx.count * gx.BYTES_PER_ELEMENT), 0) : new gx(Zx, Px, xx.count)
    }

    function Ox(xx, px) {
      if (xx.min && xx.max) return [new Float64Array(xx.min), new Float64Array(xx.max)];
      const gx = px.find((xx => {
          let {
            kind: px
          } = xx;
          return "position" === px
        })),
        Zx = gx ? (0, ex.l)(gx, xx.count) : new Float32Array(0);
      return (0, ex.r)(Zx.length / 3, ((xx, px) => Zx[3 * xx + px]))
    }

    function Vx(xx) {
      const px = xx.attributes.map((xx => {
          var px, gx;
          let {
            kind: Zx,
            accessor: Px
          } = xx;
          const {
            bufferView: Ux,
            numComponents: bx
          } = Px;
          if (!Ux) {
            return {
              kind: Zx,
              data: Wx(Px, (() => new Float32Array(bx * Px.count))),
              offset: 0,
              stride: 4 * bx,
              components: bx,
              glType: 5126,
              isNormalized: !1
            }
          }
          const Fx = null !== (px = Ux.byteStride) && void 0 !== px ? px : bx * Xx.d[Px.componentType];
          return {
            kind: Zx,
            data: Ux.bytes,
            offset: null !== (gx = Px.byteOffset) && void 0 !== gx ? gx : 0,
            stride: Fx,
            components: bx,
            glType: Px.componentType,
            isNormalized: Px.normalized
          }
        })),
        gx = xx.indices,
        Zx = gx && Wx(gx, tx),
        Px = xx.position;
      return new ex.i(px, Zx, Px.count, ...Ox(Px, px))
    }
    const Mx = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function Gx(xx, px) {
      const gx = px.attributes.map((xx => {
        let {
          kind: px,
          data: gx,
          size: Zx,
          byteOffset: Px,
          byteStride: Ux,
          normalized: bx
        } = xx;
        return {
          kind: px,
          data: gx,
          offset: Px,
          stride: Ux,
          components: Zx,
          glType: 5120 + Mx.indexOf(gx.constructor),
          isNormalized: bx
        }
      }));
      return new ex.i(gx, px.indices, px.totalVertices, ...Ox(xx.position, gx))
    }

    function Sx(xx) {
      const px = xx.lastIndexOf("/");
      return px < 0 ? xx : xx.substring(px + 1)
    }

    function ux(xx) {
      const px = xx.lastIndexOf("/");
      return px < 0 ? "" : xx.substring(0, px + 1)
    }

    function ix(xx) {
      return xx.name || `node${xx.index}`
    }
    const rx = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      mx = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      Ex = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function jx(xx) {
      var px, gx, Zx, Px;
      const Ux = null !== (px = xx.minFilter) && void 0 !== px ? px : 9987;
      return 9729 === (null !== (gx = xx.magFilter) && void 0 !== gx ? gx : 9729) ? null !== (Zx = mx[Ux]) && void 0 !== Zx ? Zx : 3 : null !== (Px = Ex[Ux]) && void 0 !== Px ? Px : 4
    }
    const Rx = {
      33071: 0,
      33648: 2
    };

    function Ax(xx) {
      var px;
      return null !== (px = Rx[null !== xx && void 0 !== xx ? xx : 10497]) && void 0 !== px ? px : 1
    }

    function xp(xx) {
      return 9728 === xx.minFilter || 9729 === xx.minFilter
    }

    function pp(xx) {
      var px, gx, Zx;
      const Px = Float64Array.from(null !== (px = xx.scale) && void 0 !== px ? px : [1, 1, 1]);
      return xx.hasCamera && (Px[0] = -1), {
        translation: Float64Array.from(null !== (gx = xx.translation) && void 0 !== gx ? gx : [0, 0, 0]),
        rotation: Float64Array.from(null !== (Zx = xx.rotation) && void 0 !== Zx ? Zx : [0, 0, 0, 1]),
        scale: Px
      }
    }

    function gp(xx, px) {
      let {
        translation: gx,
        rotation: Zx,
        scale: Px
      } = xx;
      const Ux = new Float32Array(16);
      return (0, Bx.e)(Px, 0, Zx, 0, gx, 0, Ux), px && (0, Bx.s)(Ux, px, 0, Ux), Ux
    }
    class Zp {
      constructor(xx, px, gx, Zx) {
        this.model = xx, this.decode = px, this.fileInfo = gx, this.uniqueRootUrl = Zx, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const Px = new Set,
          Ux = (px, gx) => {
            const Zx = xx.nodes[px];
            if (this.parents.has(Zx)) throw new Xx.g(`/nodes/${px}: Invalid recursive node hierarchy`);
            this.parents.set(Zx, gx);
            const bx = null === Zx.mesh ? [] : xx.meshes[Zx.mesh].primitives,
              Fx = bx.map((xx => {
                const px = bx.length > 1;
                return {
                  name: px ? `${ix(Zx)}_primitive${xx.index}` : ix(Zx),
                  node: Zx,
                  primitive: xx,
                  part: px,
                  geometry: null
                }
              }));
            this.uses.set(Zx, Fx);
            const fx = null !== Zx.mesh && Px.has(Zx.mesh);
            Px.add(Zx.mesh), this.own.set(Zx, fx ? [] : Fx);
            for (const xx of Zx.children) Ux(xx, Zx)
          };
        for (const bx of xx.rootNodes) Ux(bx, null);
        this.primitives = xx.nodes.flatMap((xx => {
          var px;
          return null !== (px = this.own.get(xx)) && void 0 !== px ? px : []
        }))
      }
      decodeGeometries() {
        const xx = new Map;
        return Promise.all(this.primitives.map((async px => {
          const {
            primitive: gx
          } = px, Zx = gx.draco;
          let Px = Zx ? xx.get(Zx.bufferView.index) : Promise.resolve(Vx(gx));
          Px || (Px = Qx(gx, this.decode).then((xx => Gx(gx, xx))), xx.set(Zx.bufferView.index, Px)), px.geometry = await Px
        })))
      }
      parentOf(xx) {
        var px;
        return null !== (px = this.parents.get(xx)) && void 0 !== px ? px : null
      }
      meshesUnder(xx) {
        const px = this.model.nodes.filter((xx => this.uses.has(xx)));
        for (const Zx of px) {
          const px = this.uses.get(Zx),
            gx = px.find((px => px.name === xx));
          if (gx) return 1 === px.length ? this.subtree(Zx) : this.own.get(Zx).includes(gx) ? [gx] : []
        }
        const gx = px.find((px => 1 !== this.uses.get(px).length && ix(px) === xx));
        return gx ? this.subtree(gx) : null
      }
      subtree(xx) {
        return [...this.own.get(xx), ...xx.children.flatMap((xx => this.subtree(this.model.nodes[xx])))]
      }
      worldMatrix(xx, px, gx) {
        let Zx = gp(pp(px ? rx : {}), null);
        const Px = [];
        for (let bx = xx.part ? xx.node : this.parentOf(xx.node); bx; bx = this.parentOf(bx)) Px.unshift(bx);
        for (const bx of Px) Zx = gp(pp(bx), Zx);
        const Ux = pp(xx.part ? {} : xx.node);
        return void 0 !== gx && Ux.scale.fill(gx), gp(Ux, Zx)
      }
      floats(xx) {
        const {
          vertexAttributes: px,
          vertexCount: gx
        } = xx.geometry;
        return new Map(px.map((xx => [xx.kind, (0, ex.l)(xx, gx)])))
      }
      imageUrl(xx) {
        return function(xx, px, gx) {
          let {
            name: Zx
          } = px;
          return `data:${xx}${Zx}#image${gx}`
        }(this.uniqueRootUrl, this.fileInfo, xx)
      }
      textureDesc(xx, px) {
        var gx;
        let {
          texture: Zx,
          transform: Px
        } = xx;
        const {
          sampler: Ux,
          image: bx
        } = this.model.textures[Zx], {
          bufferView: Fx,
          mimeType: fx,
          name: zx
        } = this.model.images[bx], kx = Px && {
          ...Px.offset ? {
            uOffset: Px.offset[0],
            vOffset: Px.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...Px.rotation ? {
            wAng: -Px.rotation
          } : {},
          ...Px.scale ? {
            uScale: Px.scale[0],
            vScale: Px.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(bx),
          noMipmap: xp(Ux),
          invertY: !1,
          samplingMode: jx(Ux),
          data: {
            bytes: Fx.bytes,
            mimeType: fx,
            label: zx,
            context: `/textures/${Zx}`
          },
          sets: {
            wrapU: Ax(Ux.wrapS),
            wrapV: Ax(Ux.wrapT),
            ...kx,
            coordinatesIndex: null !== (gx = null === Px || void 0 === Px ? void 0 : Px.texCoord) && void 0 !== gx ? gx : 0,
            hasAlpha: px
          }
        }
      }
    }
    async function Pp(xx, px, gx, Zx, Px, Ux) {
      let bx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const Fx = function(xx, px, gx) {
          return "string" !== typeof px ? {
            url: "",
            rootUrl: xx,
            name: gx()
          } : px ? px.startsWith("data:") ? {
            url: px,
            rootUrl: xx,
            name: ""
          } : xx ? {
            url: xx + px,
            rootUrl: xx,
            name: px
          } : {
            url: px,
            rootUrl: ux(px),
            name: Sx(px)
          } : {
            url: xx,
            rootUrl: ux(xx),
            name: Sx(xx)
          }
        }(gx, xx, Px),
        fx = {};
      px.addPendingData(fx);
      try {
        const gx = Jx(await async function(xx, px) {
            return "string" !== typeof px ? px : xx.url.startsWith("data:") ? (0, Xx.p)(xx.url) : await (0, Xx.s)(xx.url)
          }(Fx, xx)),
          fx = new Zp(gx, Zx, Fx, function(xx, px) {
            let {
              rootUrl: gx,
              name: Zx
            } = xx;
            return !gx.startsWith("file:") && Zx ? gx : `${gx}${px()}/`
          }(Fx, Px));
        return await Ux(fx), px.importedMeshesFiles && (px.loadingPluginName = "lV", bx && px.importedMeshesFiles.push(Fx.url)), fx
      } finally {
        px.removePendingData(fx)
      }
    }
    var Up = gx(41103),
      bp = gx(40945),
      Fp = gx(41516);

    function fp(xx) {
      if (null === xx || void 0 === xx || !xx.min || !xx.max) return null;
      const [px, gx, Zx] = xx.min, [Px, Ux, bx] = xx.max, {
        BoundingInfo: Fx,
        rN: fx
      } = (0, Up.e)();
      return new Fx(new fx(px, gx, Zx), new fx(Px, Ux, bx))
    }

    function zp(xx) {
      (0, bp.g)(xx) || (xx.geometry && xx.geometry.useBoundingInfoFromGeometry ? xx._updateBoundingInfo() : xx.refreshBoundingInfo(!0, !0))
    }
    class kp {
      constructor(xx, px) {
        this.Rl = xx, this.decode = px, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(xx) {
        let px = this.viewData.get(xx.index);
        return px || (px = this.bufferData.then((() => xx.bytes)), this.viewData.set(xx.index, px)), px
      }
      viewBuffer(xx) {
        let px = this.viewBuffers.get(xx.index);
        return px || (px = this.viewBytes(xx).then((xx => new((0, Up.e)().xs)(this.Rl.uN(), xx, !1))), this.viewBuffers.set(xx.index, px)), px
      }
      vertexBuffer(xx, px) {
        const {
          kind: gx,
          data: Zx
        } = px, Px = `${xx.index}:${gx}`;
        let Ux = this.vertexBuffers.get(Px);
        if (!Ux) {
          const bx = xx.bufferView;
          Ux = bx ? this.viewBuffer(bx).then((xx => this.layoutVertexBuffer(xx, px))) : Promise.resolve(Zx).then((xx => new((0, Up.e)().VertexBuffer)(this.Rl.uN(), xx, gx, !1))), this.vertexBuffers.set(Px, Ux)
        }
        return Ux
      }
      layoutVertexBuffer(xx, px) {
        let {
          kind: gx,
          offset: Zx,
          stride: Px,
          components: Ux,
          glType: bx,
          isNormalized: Fx
        } = px;
        const fx = this.Rl.uN();
        return new((0, Up.e)().VertexBuffer)(fx, xx, gx, !1, void 0, Px, void 0, Zx, Ux, bx, Fx, !0, void 0, !0)
      }
      load(xx, px, gx) {
        const Zx = (0, bp.g)(gx),
          Px = xx => {
            Zx || (gx._delayInfo = gx._delayInfo || [], -1 === gx._delayInfo.indexOf(xx) && gx._delayInfo.push(xx))
          },
          Ux = px.draco;
        if (Ux) {
          for (const xx in Ux.attributeIds) Px(xx);
          let bx = this.dracoGeometry.get(Ux.bufferView.index);
          return bx || (bx = this.viewBytes(Ux.bufferView).then((async () => {
            let Px;
            try {
              Px = await Qx(px, this.decode)
            } catch (fx) {
              throw new Xx.g(`${xx}: ${fx instanceof Error?fx.message:String(fx)}`)
            }
            const Ux = Gx(px, Px);
            if (Zx) return Ux;
            const bx = fp(px.position),
              Fx = new((0, Up.e)().MirroredGeometry)(gx.name, this.Rl);
            bx && (Fx._boundingInfo = bx, Fx.useBoundingInfoFromGeometry = !0), Ux.indexData && Fx.setIndices(Ux.indexData);
            for (const xx of Ux.vertexAttributes) Fx.setVerticesBuffer(this.layoutVertexBuffer(xx.data, xx), Ux.vertexCount);
            return Fx.link(Ux), Fx
          })), this.dracoGeometry.set(Ux.bufferView.index, bx)), bx
        }
        const bx = [],
          Fx = Vx(px);
        if (Zx) return gx.isUnIndexed = !Fx.indexData, gx.hasVertexAlpha = (0, Fp.c)(px), Promise.resolve(Fx);
        const fx = new((0, Up.e)().MirroredGeometry)(gx.name, this.Rl),
          {
            indexData: zx
          } = Fx;
        zx ? bx.push(this.viewBytes(px.indices.bufferView).then((() => {
          fx.setIndices(zx)
        }))) : gx.isUnIndexed = !0;
        for (const [kx, {
            kind: sx,
            accessor: ax
          }] of px.attributes.entries()) Px(sx), bx.push(this.vertexBuffer(ax, Fx.vertexAttributes[kx]).then((xx => {
          if ("position" === xx.getKind()) {
            const xx = fp(ax);
            xx && (fx._boundingInfo = xx, fx.useBoundingInfoFromGeometry = !0)
          }
          fx.setVerticesBuffer(xx, Fx.vertexCount)
        })));
        return (0, Fp.c)(px) && (gx.hasVertexAlpha = !0), Promise.all(bx).then((() => (fx.link(Fx), fx)))
      }
    }
    var sp, ap = gx(40875),
      wp = gx(40660),
      Np = gx(41532),
      lp = gx(40775),
      Ip = gx(40844),
      cp = gx(3009),
      vp = gx(40810);

    function dp(xx, px) {
      xx.metadata = xx.metadata || {};
      const gx = xx._internalMetadata = xx._internalMetadata || {},
        Zx = gx.lV = gx.lV || {};
      (Zx.pointers = Zx.pointers || []).push(px)
    }

    function Yp(xx, px) {
      if (px && Object.keys(px).length > 0) {
        const gx = xx.metadata = xx.metadata || {};
        (gx.lV = gx.lV || {}).extras = px
      }
    }

    function qp(xx, px) {
      px.position = xx.translation ? wp.rN.FromArray(xx.translation) : wp.rN.Zero(), px.rotationQuaternion = xx.rotation ? wp.Quaternion.FromArray(xx.rotation) : wp.Quaternion.Identity(), px.os = xx.scale ? wp.rN.FromArray(xx.scale) : wp.rN.One()
    }
    class hp {
      constructor(xx, px) {
        if (this.Rl = xx, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, px) {
          const px = xx.uN(),
            gx = xx.sG.add((() => {
              this.dispose()
            })),
            Zx = px.SN.add((() => {
              for (const xx of [...this.geometries, ...this.meshes, ...this.textures]) xx._rebuild()
            }));
          this.release = () => {
            xx.sG.remove(gx), px.SN.remove(Zx)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const xx of this.meshes) this.Rl.Ibx(xx);
          for (const xx of this.materials) this.Rl.addMaterial(xx);
          for (const xx of this.geometries) this.Rl.addGeometry(xx);
          for (const xx of this.transformNodes) this.Rl.addTransformNode(xx);
          for (const xx of this.textures) this.Rl.addTexture(xx)
        }
      }
      dispose() {
        var xx;
        for (const px of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const xx of px.slice()) xx.dispose();
          px.length = 0
        }
        null === (xx = this.release) || void 0 === xx || xx.call(this), this.release = null
      }
    }
    class np {
      constructor(xx, px, gx, Zx, Px, Ux, bx) {
        this.asset = xx, this.Rl = px, this.tree = gx, this.geometryData = Px, this.materials = Ux, this.lite = bx, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Zx ? gx : null
      }
      create(xx) {
        if (this.lite) return xx();
        const px = this.Rl;
        px._blockEntityCollection = !!this.container;
        try {
          const px = xx();
          return this.container && (px._parentContainer = this.container), px
        } finally {
          px._blockEntityCollection = !1
        }
      }
      node(xx, px) {
        return this.create((() => this.lite ? px ? (0, Np.e)(this.lite, xx) : (0, Np.r)(this.lite, xx) : px ? new((0, Up.e)().Mesh)(xx, this.Rl) : new((0, Up.e)().TransformNode)(xx, this.Rl)))
      }
      async load() {
        var xx;
        this.asset.model.json.nodes && this.createRoot();
        const px = this.lite ? null : this.Rl,
          gx = null !== (xx = null === px || void 0 === px ? void 0 : px.blockMaterialDirtyMechanism) && void 0 !== xx && xx;
        let Zx;
        px && (px.blockMaterialDirtyMechanism = !0);
        try {
          Zx = this.loadScene()
        } finally {
          null === px || void 0 === px || px._forceBlockMaterialDirtyMechanism(gx)
        }
        await Zx;
        const {
          root: Px,
          tree: Ux
        } = this;
        Px && (Px.pT(!0), Ux.meshes.push(Px), Ux.rootNodes.push(Px));
        for (const Fx of this.asset.model.nodes) {
          const xx = this.nodeObjects.get(Fx.index);
          xx && ["TransformNode", "LiteNode"].includes(xx.getClassName()) && Ux.transformNodes.push(xx);
          for (const px of null !== (bx = this.nodePrimitives.get(Fx.index)) && void 0 !== bx ? bx : []) {
            var bx;
            Ux.meshes.push(px);
            const xx = px.geometry;
            xx && !Ux.geometries.includes(xx) && Ux.geometries.push(xx)
          }
        }
      }
      createRoot() {
        const xx = this.node("__root__", !0);
        this.root = xx, xx.pT(!1), this.Rl.useRightHandedSystem || qp(rx, xx)
      }
      loadScene() {
        const xx = [];
        for (const px of this.asset.model.rootNodes) xx.push(this.loadNode(this.asset.model.nodes[px], (xx => {
          xx.parent = this.root
        })));
        return xx.push(Promise.resolve()), Promise.all(xx).then((() => {}))
      }
      loadNode(xx, px) {
        const gx = `/nodes/${xx.index}`,
          Zx = [],
          Px = Px => {
            if (dp(Px, gx), qp(xx, Px), xx.hasCamera && !this.Rl.useRightHandedSystem) {
              const {
                os: xx
              } = Px;
              xx.set(-1, xx.y, xx.z)
            }
            for (const px of xx.children) Zx.push(this.loadNode(this.asset.model.nodes[px], (xx => {
              xx.parent = Px
            })));
            (gx => {
              Yp(gx, xx.extras), px(gx)
            })(Px)
          };
        if (null === xx.mesh) {
          const px = this.node(ix(xx), !1);
          this.nodeObjects.set(xx.index, px), Px(px)
        } else {
          const px = this.asset.model.meshes[xx.mesh];
          Zx.push(this.loadMesh(`/meshes/${px.index}`, xx, px, Px))
        }
        return Promise.all(Zx).then((() => {
          for (const gx of null !== (px = this.nodePrimitives.get(xx.index)) && void 0 !== px ? px : []) {
            var px;
            zp(gx)
          }
          return this.nodeObjects.get(xx.index)
        }))
      }
      loadMesh(xx, px, gx, Zx) {
        const Px = [],
          Ux = ix(px);
        if (1 === gx.primitives.length) {
          const Zx = gx.primitives[0];
          Px.push(this.loadPrimitive(`${xx}/primitives/${Zx.index}`, Ux, Zx, (xx => {
            this.nodeObjects.set(px.index, xx), this.nodePrimitives.set(px.index, [xx])
          })))
        } else {
          const Zx = this.node(Ux, !1);
          this.nodeObjects.set(px.index, Zx);
          const bx = [];
          this.nodePrimitives.set(px.index, bx);
          for (const px of gx.primitives) Px.push(this.loadPrimitive(`${xx}/primitives/${px.index}`, `${Ux}_primitive${px.index}`, px, (xx => {
            xx.parent = Zx, bx.push(xx)
          })))
        }
        const bx = this.nodeObjects.get(px.index);
        return Zx(bx), Promise.all(Px).then((() => bx))
      }
      loadPrimitive(xx, px, gx, Zx) {
        const Px = [],
          Ux = this.node(px, !0);
        if (Ux.sideOrientation = this.Rl.useRightHandedSystem ? lp.b.CounterClockWiseSideOrientation : lp.b.ClockWiseSideOrientation, Px.push(this.geometryData.load(xx, gx, Ux).then((xx => {
            if ((0, bp.g)(Ux)) {
              var px, gx;
              const Zx = xx;
              Ux.replaceModel(Zx, Int32Array.of(0, null !== (px = null === (gx = Zx.indexData) || void 0 === gx ? void 0 : gx.length) && void 0 !== px ? px : Zx.vertexCount, 0, Zx.vertexCount))
            } else this.create((() => (xx.applyToMesh(Ux), xx)))
          }))), this.materials) {
          const xx = 0 === gx.mode ? lp.b.PointListDrawMode : lp.b.TriangleFillMode,
            px = null === gx.material ? null : this.asset.model.materials[gx.material];
          Px.push(this.loadMaterial(px, xx, (xx => {
            Ux.material = xx
          })))
        }
        return dp(Ux, xx), Zx(Ux), Promise.all(Px).then((() => Ux))
      }
      loadMaterial(xx, px, gx) {
        var Zx;
        const Px = `${null!==(Zx=null===xx||void 0===xx?void 0:xx.index)&&void 0!==Zx?Zx:"default"}:${px}`;
        let Ux = this.materialData.get(Px);
        return Ux || (Ux = this.createMaterial(xx, px), this.materialData.set(Px, Ux)), gx(Ux.material), Ux.promise
      }
      createMaterial(xx, px) {
        const gx = xx ? xx.name || `material${xx.index}` : "__GLTFLoader._default",
          {
            style: Zx,
            unlit: Px
          } = this.materials;
        let Ux;
        const bx = this.create((() => {
          const bx = (0, vp.e)({
            name: gx,
            Rl: this.Rl,
            sets: {
              ...(0, Fp.b)(this.asset, xx, Zx, Px),
              fillMode: px
            },
            unrendered: !0
          });
          return Ux = bx.model, bx.mirror
        }));
        let Fx = Promise.resolve();
        if (xx) {
          const px = `/materials/${xx.index}`,
            Zx = Ux.diffuseTexture;
          if (Zx && !Zx.mirror) Fx = new Promise((xx => setTimeout(xx)));
          else if (Zx) {
            const Px = Zx.mirror;
            Px._parentContainer = this.container, Px.name = `${gx} (Base Color)`, dp(Px, `${px}${xx.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(Px), Fx = (0, Ip.t)(Zx)
          }
          Yp(bx, xx.extras), dp(bx, px)
        }
        return this.tree.materials.push(bx), {
          material: bx,
          promise: Fx
        }
      }
    }

    function op() {
      ap.e.dracoDecodes = hx.decodes, ap.e.dracoWorkersStarted = hx.workersStarted, ap.e.dracoMostWorkers = hx.mostWorkers
    }
    async function Lp(xx, px, gx, Px, Ux) {
      try {
        return await async function(xx, px, gx, Px, Ux, bx) {
          var Fx;
          let fx;
          const zx = null === (Fx = (0, cp.g)()) || void 0 === Fx ? void 0 : Fx.Ts,
            kx = null !== zx && void 0 !== zx && zx.al && px === zx.pG() ? zx : null,
            sx = Ux && !kx;
          return await Pp(xx, px, gx, Px, Zx.d, (xx => (fx = new hp(px, sx), new np(xx, px, fx, sx, new kp(px, Px), bx, kx).load())), !Ux), fx
        }(xx, px, gx, Hx, Px, Ux)
      } finally {
        op()
      }
    }
    async function Tp(xx, px, gx, Px) {
      try {
        return await Pp(xx, px, gx, Hx, Zx.d, (xx => Px(xx, new kp(px, Hx))))
      } finally {
        op()
      }
    }
    sp = Fx, cx || (cx = {
      scriptUrl: new URL(sp.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(sp.wasmBinaryUrl, location.href).href
    })
  },
  39163: xx => {
    xx.exports = function(xx, px, gx, Zx) {
      var Px = self || window;
      try {
        try {
          var Ux;
          try {
            Ux = new Px.Blob([xx])
          } catch (zx) {
            (Ux = new(Px.BlobBuilder || Px.WebKitBlobBuilder || Px.MozBlobBuilder || Px.MSBlobBuilder)).append(xx), Ux = Ux.getBlob()
          }
          var bx = Px.URL || Px.webkitURL,
            Fx = bx.createObjectURL(Ux),
            fx = new Px[px](Fx, gx);
          return bx.revokeObjectURL(Fx), fx
        } catch (zx) {
          return new Px[px]("data:application/javascript,".concat(encodeURIComponent(xx)), gx)
        }
      } catch (zx) {
        if (!Zx) throw Error("Inline worker is not supported");
        return new Px[px](Zx, gx)
      }
    }
  },
  56949: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  56955: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);