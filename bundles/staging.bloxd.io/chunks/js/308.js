export const id = 308;
export const ids = [308];
export const modules = {
  66075: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      loadGlbAsset: () => MP,
      loadGlbTree: () => qP
    });
    var Fw = Uw(43131),
      Dw = Uw(868),
      uw = Uw(1541);

    function jw(ww) {
      return (0, Dw.isThroughDiscordProxy)() ? `https://${uw.b.discordDomain}/${ww.href}` : ww.href
    }
    const pw = {
      scriptUrl: jw(new Uw.U(Uw(66079))),
      wasmBinaryUrl: jw(new Uw.U(Uw(66085)))
    };
    var ow = Uw(3395),
      Lw = Uw(41109),
      Kw = Uw.n(Lw);

    function tw() {
      return Kw()('(()=>{class ww extends Error{}function Pw(Pw,Uw){const Fw=Pw._malloc(Uw);if(0===Fw)throw new ww(`Draco: the decoder\'s heap refused ${Uw} bytes`);return Fw}function Uw(Uw,Fw,Dw,uw){let jw=null,pw=null,ow=null;try{jw=new Uw.Decoder,pw=new Uw.DecoderBuffer,pw.Init(Fw,Fw.byteLength);let Lw=0;const Kw=jw.GetEncodedGeometryType(pw);if(Kw===Uw.TRIANGULAR_MESH){const Pw=new Uw.Mesh;ow=Pw;const Fw=jw.DecodeBufferToMesh(pw,Pw);if(!Fw.ok()||0===Pw.ptr)throw new ww(Fw.error_msg());Lw=3*Pw.num_faces()}else{if(Kw!==Uw.POINT_CLOUD)throw new ww(`Draco: Cannot decode invalid geometry type ${Kw}`);{const Pw=new Uw.PointCloud;ow=Pw;const Fw=jw.DecodeBufferToPointCloud(pw,Pw);if(!Fw.ok()||!Pw.ptr)throw new ww(Fw.error_msg())}}const tw=ow.num_points();if(tw!==uw.vertices||Lw!==uw.indices)throw new ww(`Draco: decoded ${tw} vertices and ${Lw} indices, the accessors declare ${uw.vertices} and ${uw.indices}`);const ew=function(ww){return{[ww.DT_FLOAT32]:Float32Array,[ww.DT_INT8]:Int8Array,[ww.DT_INT16]:Int16Array,[ww.DT_INT32]:Int32Array,[ww.DT_UINT8]:Uint8Array,[ww.DT_UINT16]:Uint16Array,[ww.DT_UINT32]:Uint32Array}}(Uw),Qw=[];for(const Pw of Object.keys(Dw)){const Uw=Dw[Pw],Fw=uw.components[Pw],pw=jw.GetAttributeByUniqueId(ow,Uw);if(!pw||0===pw.ptr)throw new ww(`Draco: no attribute with id ${Uw} (${Pw})`);const Lw=pw.data_type();if(!ew[Lw])throw new ww(`Draco: Cannot decode invalid data type ${Lw}`);if(pw.num_components()!==Fw)throw new ww(`Draco: ${Pw} decodes to ${pw.num_components()} components, its accessor declares ${Fw}`);Qw.push([Pw,pw,ew[Lw]])}let hw=null;if(Kw===Uw.TRIANGULAR_MESH){const ww=4*Lw,Fw=Pw(Uw,ww);try{jw.GetTrianglesUInt32Array(ow,ww,Fw),hw=new Uint32Array(Lw),hw.set(new Uint32Array(Uw.HEAPF32.buffer,Fw,Lw))}finally{Uw._free(Fw)}}const Ew=[];for(const[ww,Fw,Dw]of Qw){const uw=Fw.num_components(),pw=tw*uw,Lw=pw*Dw.BYTES_PER_ELEMENT,Kw=Pw(Uw,Lw);try{jw.GetAttributeDataArrayForAllPoints(ow,Fw,Fw.data_type(),Lw,Kw),Ew.push({kind:ww,data:new Dw(Uw.HEAPF32.buffer,Kw,pw).slice(),size:uw,byteOffset:Fw.byte_offset(),byteStride:Fw.byte_stride(),normalized:Fw.normalized()})}finally{Uw._free(Kw)}}return{indices:hw,attributes:Ew,totalVertices:tw}}finally{ow&&Uw.destroy(ow),pw&&Uw.destroy(pw),jw&&Uw.destroy(jw)}}const Fw=self;let Dw=null;self.onmessage=ww=>{let{data:Pw}=ww;if("init"===Pw.id){try{importScripts(Pw.url),Dw=DracoDecoderModule({wasmBinary:Pw.wasmBinary}),Fw.postMessage({id:"initDone"})}catch(Lw){Fw.postMessage({id:"initError",message:Lw instanceof Error?Lw.message:String(Lw)})}return}const{seq:uw,data:jw,attributeIds:pw,expected:ow}=Pw;Dw?Dw.then((ww=>{try{const Pw=Uw(ww,jw,pw,ow),Dw=Pw.attributes.map((ww=>ww.data.buffer));Pw.indices&&Dw.push(Pw.indices.buffer),Fw.postMessage({id:"decoded",seq:uw,...Pw},Dw)}catch(Lw){Fw.postMessage({id:"decodeError",seq:uw,message:Lw instanceof Error?Lw.message:String(Lw)})}}),(ww=>{Fw.postMessage({id:"decodeError",seq:uw,message:ww instanceof Error?ww.message:String(ww)})})):Fw.postMessage({id:"decodeError",seq:uw,message:"Draco: the decoder module is not loaded"})}})();', "Worker", void 0, Uw.p + "dracoDecode.worker.7d383609.worker.js")
    }
    var ew = Uw(127),
      Qw = Uw(6842),
      hw = Uw(1037);
    const Ew = 2;
    const Zw = 1e3;
    let gw = null,
      Ww = null;
    const nw = [],
      sw = [];
    let aw = 0;
    const Aw = {
      decodes: 0,
      workersStarted: 0,
      mostWorkers: 0
    };
    let lw = null;

    function dw() {
      if (!gw) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
      const {
        scriptUrl: ww,
        wasmBinaryUrl: Pw
      } = gw;
      return Ww ??= (0, ow.z)(Pw), Ww.catch((() => {
        Ww = null
      })), Aw.workersStarted++, Promise.all([Ww, (0, hw.i)()]).then((Pw => {
        let [Uw] = Pw;
        return new Promise(((Pw, Fw) => {
          const Dw = new tw;
          Dw.onerror = ww => {
            Dw.onmessage = null, Dw.onerror = null, Dw.terminate(), Fw(new Error("Draco: the decode worker failed to start" + (ww.message ? `: ${ww.message}` : " (its script did not load)")))
          }, Dw.onmessage = ww => {
            let {
              data: Uw
            } = ww;
            Dw.onmessage = null, Dw.onerror = null, "initDone" === Uw.id ? Pw(Dw) : (Dw.terminate(), Fw(new Error(`Draco: ${"initError"===Uw.id?Uw.message:"the worker did not start"}`)))
          };
          const uw = Uw.slice().buffer,
            jw = {
              id: "init",
              url: ww,
              wasmBinary: uw
            };
          Dw.postMessage(jw, [uw])
        }))
      }))
    }

    function Hw(ww) {
      const Pw = nw.indexOf(ww); - 1 !== Pw && nw.splice(Pw, 1);
      const Uw = sw.shift();
      Uw && Mw(Uw)
    }

    function qw(ww, Pw) {
      ww.busy = !0, ww.releaseTimer && (clearTimeout(ww.releaseTimer), ww.releaseTimer = null);
      ww.worker.then((Uw => {
        const Fw = aw++;
        Uw.onmessage = Dw => {
          let {
            data: uw
          } = Dw;
          if (("decoded" === uw.id || "decodeError" === uw.id) && uw.seq === Fw) {
            if (Uw.onmessage = null, Uw.onerror = null, "decoded" === uw.id) return Aw.decodes++, Pw.resolve({
              indices: uw.indices,
              attributes: uw.attributes,
              totalVertices: uw.totalVertices
            }), void(() => {
              const Pw = sw.shift();
              Pw ? qw(ww, Pw) : (ww.busy = !1, ww.releaseTimer = setTimeout((() => {
                const Pw = nw.indexOf(ww); - 1 !== Pw && nw.splice(Pw, 1), ww.worker.then((ww => {
                  ww.terminate()
                }))
              }), Zw))
            })();
            Uw.terminate(), Pw.reject(new Error(uw.message)), Hw(ww)
          }
        }, Uw.onerror = Fw => {
          Uw.onmessage = null, Uw.onerror = null, Uw.terminate(), Pw.reject(new Error(`Draco: the decode worker failed: ${Fw.message}`)), Hw(ww)
        };
        const Dw = {
          id: "decode",
          seq: Fw,
          data: Pw.data,
          attributeIds: Pw.attributeIds,
          expected: Pw.expected
        };
        Uw.postMessage(Dw, [Pw.data.buffer])
      }), (Uw => {
        Pw.reject(Uw instanceof Error ? Uw : new Error(String(Uw))), Hw(ww)
      }))
    }

    function Mw(ww) {
      const Pw = nw.find((ww => !ww.busy));
      if (Pw) qw(Pw, ww);
      else {
        if (lw ??= (0, Qw.h)() ? 1 : function(ww, Pw) {
            const Uw = ww ? Math.max(1, Math.min(Math.floor(.5 * ww), 4)) : 1;
            return Pw ? Math.min(Uw, Ew) : Uw
          }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, ew.isMobile)()), nw.length < lw) {
          const Pw = {
            worker: dw(),
            busy: !0,
            releaseTimer: null
          };
          return nw.push(Pw), Aw.mostWorkers = Math.max(Aw.mostWorkers, nw.length), void qw(Pw, ww)
        }
        sw.push(ww)
      }
    }

    function mw(ww, Pw, Uw) {
      return new Promise(((Fw, Dw) => {
        Mw({
          data: new Int8Array(ww.buffer, ww.byteOffset, ww.byteLength).slice(),
          attributeIds: Pw,
          expected: Uw,
          resolve: Fw,
          reject: Dw
        })
      }))
    }
    var fw = Uw(44958),
      Bw = Uw(44973),
      zw = Uw(6103),
      Yw = Uw(6097);
    const Sw = {
      index: -1,
      magFilter: void 0,
      minFilter: void 0,
      wrapS: void 0,
      wrapT: void 0
    };

    function iw(ww) {
      const Pw = (0, Yw.h)(ww.byteLength);
      if (Pw) throw new zw.o(Pw);
      const {
        json: Uw,
        bin: Fw
      } = (0, zw.x)(ww), Dw = (0, Yw.f)(Uw, Fw);
      if (Dw) throw new zw.o(Dw);
      try {
        return function(ww, Pw) {
          var Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw, ew, Qw, hw, Ew, Zw;
          const gw = new Map,
            Ww = Uw => {
              let Fw = gw.get(Uw);
              if (!Fw) {
                var Dw;
                const uw = ww.bufferViews[Uw],
                  jw = null !== (Dw = uw.byteOffset) && void 0 !== Dw ? Dw : 0;
                Fw = {
                  index: Uw,
                  bytes: Pw.subarray(jw, jw + uw.byteLength),
                  byteStride: uw.byteStride
                }, gw.set(Uw, Fw)
              }
              return Fw
            },
            nw = new Map,
            sw = Pw => {
              let Uw = nw.get(Pw);
              if (!Uw) {
                var Fw;
                const Dw = ww.accessors[Pw];
                Uw = {
                  index: Pw,
                  count: Dw.count,
                  type: Dw.type,
                  numComponents: zw.q[Dw.type],
                  componentType: Dw.componentType,
                  normalized: null !== (Fw = Dw.normalized) && void 0 !== Fw && Fw,
                  byteOffset: Dw.byteOffset,
                  bufferView: void 0 === Dw.bufferView ? null : Ww(Dw.bufferView),
                  min: Dw.min,
                  max: Dw.max
                }, nw.set(Pw, Uw)
              }
              return Uw
            },
            aw = null !== (Uw = null === (Fw = ww.extensionsUsed) || void 0 === Fw ? void 0 : Fw.includes("KHR_draco_mesh_compression")) && void 0 !== Uw && Uw,
            Aw = (null !== (Dw = ww.meshes) && void 0 !== Dw ? Dw : []).map(((Pw, Uw) => {
              const Fw = Pw.primitives.map(((Pw, Uw) => {
                var Fw, Dw, uw;
                const jw = aw ? null === (Fw = Pw.extensions) || void 0 === Fw ? void 0 : Fw.KHR_draco_mesh_compression : void 0;
                let pw = null;
                const ow = [];
                if (jw) {
                  const Uw = {
                    vertices: ww.accessors[Pw.attributes.POSITION].count,
                    indices: void 0 === Pw.indices ? 0 : ww.accessors[Pw.indices].count,
                    components: {}
                  };
                  pw = {
                    bufferView: Ww(jw.bufferView),
                    attributeIds: {},
                    normalized: {},
                    expected: Uw
                  };
                  for (const [Fw, Dw] of zw.j) {
                    const uw = jw.attributes[Fw];
                    if (void 0 === uw) continue;
                    pw.attributeIds[Dw] = uw;
                    const ow = Pw.attributes[Fw];
                    var Lw;
                    if (void 0 !== ow) pw.normalized[Dw] = null !== (Lw = ww.accessors[ow].normalized) && void 0 !== Lw && Lw, Uw.components[Dw] = zw.q[ww.accessors[ow].type]
                  }
                } else
                  for (const [ww, Kw] of zw.j) {
                    const Uw = Pw.attributes[ww];
                    void 0 !== Uw && ow.push({
                      semantic: ww,
                      kind: Kw,
                      accessor: sw(Uw)
                    })
                  }
                return {
                  index: Uw,
                  mode: null !== (Dw = Pw.mode) && void 0 !== Dw ? Dw : 4,
                  attributes: ow,
                  indices: jw || void 0 === Pw.indices ? null : sw(Pw.indices),
                  position: void 0 === Pw.attributes.POSITION ? null : sw(Pw.attributes.POSITION),
                  material: null !== (uw = Pw.material) && void 0 !== uw ? uw : null,
                  draco: pw
                }
              }));
              return {
                index: Uw,
                name: Pw.name,
                primitives: Fw,
                extras: Pw.extras
              }
            })),
            lw = (null !== (uw = ww.nodes) && void 0 !== uw ? uw : []).map(((ww, Pw) => {
              var Uw, Fw;
              return {
                index: Pw,
                name: ww.name,
                children: null !== (Uw = ww.children) && void 0 !== Uw ? Uw : [],
                mesh: null !== (Fw = ww.mesh) && void 0 !== Fw ? Fw : null,
                translation: ww.translation,
                rotation: ww.rotation,
                scale: ww.scale,
                hasCamera: void 0 !== ww.camera,
                extras: ww.extras
              }
            })),
            dw = null !== (jw = null === (pw = ww.extensionsUsed) || void 0 === pw ? void 0 : pw.includes("KHR_materials_unlit")) && void 0 !== jw && jw,
            Hw = null !== (ow = null === (Lw = ww.extensionsUsed) || void 0 === Lw ? void 0 : Lw.includes("KHR_texture_transform")) && void 0 !== ow && ow,
            qw = (null !== (Kw = ww.materials) && void 0 !== Kw ? Kw : []).map(((ww, Pw) => {
              var Uw, Fw, Dw, uw;
              const jw = ww.pbrMetallicRoughness,
                pw = null === jw || void 0 === jw ? void 0 : jw.baseColorTexture;
              return {
                index: Pw,
                name: ww.name,
                extras: ww.extras,
                unlit: dw && void 0 !== (null === (Uw = ww.extensions) || void 0 === Uw ? void 0 : Uw.KHR_materials_unlit),
                pbr: jw ? {
                  baseColorFactor: jw.baseColorFactor,
                  metallicFactor: jw.metallicFactor,
                  roughnessFactor: jw.roughnessFactor
                } : null,
                baseColorTexture: pw ? {
                  texture: pw.index,
                  transform: Hw && (null === (Fw = pw.extensions) || void 0 === Fw ? void 0 : Fw.KHR_texture_transform) || null
                } : null,
                emissiveFactor: ww.emissiveFactor,
                alphaMode: null !== (Dw = ww.alphaMode) && void 0 !== Dw ? Dw : "OPAQUE",
                alphaCutoff: ww.alphaCutoff,
                doubleSided: null !== (uw = ww.doubleSided) && void 0 !== uw && uw
              }
            })),
            Mw = (null !== (tw = ww.textures) && void 0 !== tw ? tw : []).map(((Pw, Uw) => {
              var Fw, Dw;
              const uw = void 0 === Pw.sampler ? Sw : {
                index: Pw.sampler,
                ...null === (Fw = ww.samplers) || void 0 === Fw ? void 0 : Fw[Pw.sampler]
              };
              return {
                index: Uw,
                sampler: {
                  index: uw.index,
                  magFilter: uw.magFilter,
                  minFilter: uw.minFilter,
                  wrapS: uw.wrapS,
                  wrapT: uw.wrapT
                },
                image: null !== (Dw = Pw.source) && void 0 !== Dw ? Dw : -1
              }
            })),
            mw = (null !== (ew = ww.images) && void 0 !== ew ? ew : []).map(((ww, Pw) => ({
              index: Pw,
              name: ww.name,
              mimeType: ww.mimeType,
              bufferView: Ww(ww.bufferView)
            }))),
            fw = null !== (Qw = (0, zw.w)(ww)) && void 0 !== Qw ? Qw : 0;
          return {
            json: ww,
            rootNodes: null !== (hw = null === (Ew = ww.scenes) || void 0 === Ew || null === (Zw = Ew[fw]) || void 0 === Zw ? void 0 : Zw.nodes) && void 0 !== hw ? hw : [],
            nodes: lw,
            meshes: Aw,
            materials: qw,
            textures: Mw,
            images: mw
          }
        }(Uw, Fw)
      } catch (uw) {
        throw uw instanceof zw.l ? uw : new zw.l(`reading the GLB failed: ${uw instanceof Error?uw.message:String(uw)}`)
      }
    }
    async function kw(ww, Pw) {
      var Uw, Fw;
      const Dw = ww.draco;
      if (!Dw) throw new zw.l("not a Draco primitive");
      let uw;
      try {
        uw = await Pw(Dw.bufferView.bytes, Dw.attributeIds, Dw.expected)
      } catch (Lw) {
        throw new zw.l(`Draco decoding failed: ${Lw instanceof Error?Lw.message:String(Lw)}`)
      }
      const {
        vertices: jw,
        indices: pw,
        components: ow
      } = Dw.expected;
      if (uw.totalVertices !== jw || (null !== (Uw = null === (Fw = uw.indices) || void 0 === Fw ? void 0 : Fw.length) && void 0 !== Uw ? Uw : 0) !== pw || uw.attributes.some((ww => ww.size !== ow[ww.kind] || ww.data.length !== jw * ww.size))) throw new zw.l("Draco decoding gave other counts than the accessors declare");
      for (const Kw of uw.attributes) {
        const ww = Dw.normalized[Kw.kind];
        void 0 !== ww && (Kw.normalized = ww)
      }
      return uw
    }
    const xw = new WeakMap;

    function Gw(ww, Pw) {
      var Uw;
      const Fw = null !== (Uw = xw.get(ww)) && void 0 !== Uw ? Uw : Pw(ww);
      return xw.set(ww, Fw), Fw
    }

    function vw(ww) {
      const Pw = ww.bufferView,
        Uw = 5125 === ww.componentType ? Uint32Array : Uint16Array,
        Fw = Pw.bytes.buffer,
        Dw = Pw.bytes.byteOffset + (ww.byteOffset || 0);
      return Dw % Uw.BYTES_PER_ELEMENT !== 0 ? new Uw(Fw.slice(Dw, Dw + ww.count * Uw.BYTES_PER_ELEMENT), 0) : new Uw(Fw, Dw, ww.count)
    }

    function Cw(ww, Pw) {
      if (ww.min && ww.max) return [new Float64Array(ww.min), new Float64Array(ww.max)];
      const Uw = Pw.find((ww => {
          let {
            kind: Pw
          } = ww;
          return "position" === Pw
        })),
        Fw = Uw ? (0, Bw.e)(Uw, ww.count) : new Float32Array(0);
      return (0, Bw.q)(Fw.length / 3, ((ww, Pw) => Fw[3 * ww + Pw]))
    }

    function yw(ww) {
      const Pw = ww.attributes.map((ww => {
          var Pw, Uw;
          let {
            kind: Fw,
            accessor: Dw
          } = ww;
          const {
            bufferView: uw,
            numComponents: jw
          } = Dw;
          if (!uw) {
            return {
              kind: Fw,
              data: Gw(Dw, (() => new Float32Array(jw * Dw.count))),
              offset: 0,
              stride: 4 * jw,
              components: jw,
              glType: 5126,
              isNormalized: !1
            }
          }
          const pw = null !== (Pw = uw.byteStride) && void 0 !== Pw ? Pw : jw * zw.d[Dw.componentType];
          return {
            kind: Fw,
            data: uw.bytes,
            offset: null !== (Uw = Dw.byteOffset) && void 0 !== Uw ? Uw : 0,
            stride: pw,
            components: jw,
            glType: Dw.componentType,
            isNormalized: Dw.normalized
          }
        })),
        Uw = ww.indices,
        Fw = Uw && Gw(Uw, vw),
        Dw = ww.position;
      return new Bw.d(Pw, Fw, Dw.count, ...Cw(Dw, Pw))
    }
    const Rw = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];

    function Ow(ww, Pw) {
      const Uw = Pw.attributes.map((ww => {
        let {
          kind: Pw,
          data: Uw,
          size: Fw,
          byteOffset: Dw,
          byteStride: uw,
          normalized: jw
        } = ww;
        return {
          kind: Pw,
          data: Uw,
          offset: Dw,
          stride: uw,
          components: Fw,
          glType: 5120 + Rw.indexOf(Uw.constructor),
          isNormalized: jw
        }
      }));
      return new Bw.d(Uw, Pw.indices, Pw.totalVertices, ...Cw(ww.position, Uw))
    }

    function Tw(ww) {
      const Pw = ww.lastIndexOf("/");
      return Pw < 0 ? ww : ww.substring(Pw + 1)
    }

    function Jw(ww) {
      const Pw = ww.lastIndexOf("/");
      return Pw < 0 ? "" : ww.substring(0, Pw + 1)
    }

    function Vw(ww) {
      return ww.name || `node${ww.index}`
    }
    const rw = {
        rotation: [0, 1, 0, 0],
        scale: [1, 1, -1]
      },
      Iw = {
        9728: 12,
        9729: 2,
        9984: 9,
        9985: 11,
        9986: 10
      },
      Xw = {
        9728: 1,
        9729: 7,
        9984: 4,
        9985: 5,
        9986: 8,
        9987: 6
      };

    function Nw(ww) {
      var Pw, Uw, Fw, Dw;
      const uw = null !== (Pw = ww.minFilter) && void 0 !== Pw ? Pw : 9987;
      return 9729 === (null !== (Uw = ww.magFilter) && void 0 !== Uw ? Uw : 9729) ? null !== (Fw = Iw[uw]) && void 0 !== Fw ? Fw : 3 : null !== (Dw = Xw[uw]) && void 0 !== Dw ? Dw : 4
    }
    const bw = {
      33071: 0,
      33648: 2
    };

    function wP(ww) {
      var Pw;
      return null !== (Pw = bw[null !== ww && void 0 !== ww ? ww : 10497]) && void 0 !== Pw ? Pw : 1
    }

    function PP(ww) {
      return 9728 === ww.minFilter || 9729 === ww.minFilter
    }

    function UP(ww) {
      var Pw, Uw, Fw;
      const Dw = Float64Array.from(null !== (Pw = ww.scale) && void 0 !== Pw ? Pw : [1, 1, 1]);
      return ww.hasCamera && (Dw[0] = -1), {
        translation: Float64Array.from(null !== (Uw = ww.translation) && void 0 !== Uw ? Uw : [0, 0, 0]),
        rotation: Float64Array.from(null !== (Fw = ww.rotation) && void 0 !== Fw ? Fw : [0, 0, 0, 1]),
        scale: Dw
      }
    }

    function FP(ww, Pw) {
      let {
        translation: Uw,
        rotation: Fw,
        scale: Dw
      } = ww;
      const uw = new Float32Array(16);
      return (0, fw.c)(Dw, 0, Fw, 0, Uw, 0, uw), Pw && (0, fw.l)(uw, Pw, 0, uw), uw
    }
    class DP {
      constructor(ww, Pw, Uw, Fw) {
        this.model = ww, this.decode = Pw, this.fileInfo = Uw, this.uniqueRootUrl = Fw, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
        const Dw = new Set,
          uw = (Pw, Uw) => {
            const Fw = ww.nodes[Pw];
            if (this.parents.has(Fw)) throw new zw.l(`/nodes/${Pw}: Invalid recursive node hierarchy`);
            this.parents.set(Fw, Uw);
            const jw = null === Fw.mesh ? [] : ww.meshes[Fw.mesh].primitives,
              pw = jw.map((ww => {
                const Pw = jw.length > 1;
                return {
                  name: Pw ? `${Vw(Fw)}_primitive${ww.index}` : Vw(Fw),
                  node: Fw,
                  primitive: ww,
                  part: Pw,
                  geometry: null
                }
              }));
            this.uses.set(Fw, pw);
            const ow = null !== Fw.mesh && Dw.has(Fw.mesh);
            Dw.add(Fw.mesh), this.own.set(Fw, ow ? [] : pw);
            for (const ww of Fw.children) uw(ww, Fw)
          };
        for (const jw of ww.rootNodes) uw(jw, null);
        this.primitives = ww.nodes.flatMap((ww => {
          var Pw;
          return null !== (Pw = this.own.get(ww)) && void 0 !== Pw ? Pw : []
        }))
      }
      decodeGeometries() {
        const ww = new Map;
        return Promise.all(this.primitives.map((async Pw => {
          const {
            primitive: Uw
          } = Pw, Fw = Uw.draco;
          let Dw = Fw ? ww.get(Fw.bufferView.index) : Promise.resolve(yw(Uw));
          Dw || (Dw = kw(Uw, this.decode).then((ww => Ow(Uw, ww))), ww.set(Fw.bufferView.index, Dw)), Pw.geometry = await Dw
        })))
      }
      parentOf(ww) {
        var Pw;
        return null !== (Pw = this.parents.get(ww)) && void 0 !== Pw ? Pw : null
      }
      meshesUnder(ww) {
        const Pw = this.model.nodes.filter((ww => this.uses.has(ww)));
        for (const Fw of Pw) {
          const Pw = this.uses.get(Fw),
            Uw = Pw.find((Pw => Pw.name === ww));
          if (Uw) return 1 === Pw.length ? this.subtree(Fw) : this.own.get(Fw).includes(Uw) ? [Uw] : []
        }
        const Uw = Pw.find((Pw => 1 !== this.uses.get(Pw).length && Vw(Pw) === ww));
        return Uw ? this.subtree(Uw) : null
      }
      subtree(ww) {
        return [...this.own.get(ww), ...ww.children.flatMap((ww => this.subtree(this.model.nodes[ww])))]
      }
      worldMatrix(ww, Pw, Uw) {
        let Fw = FP(UP(Pw ? rw : {}), null);
        const Dw = [];
        for (let jw = ww.part ? ww.node : this.parentOf(ww.node); jw; jw = this.parentOf(jw)) Dw.unshift(jw);
        for (const jw of Dw) Fw = FP(UP(jw), Fw);
        const uw = UP(ww.part ? {} : ww.node);
        return void 0 !== Uw && uw.scale.fill(Uw), FP(uw, Fw)
      }
      floats(ww) {
        const {
          vertexAttributes: Pw,
          vertexCount: Uw
        } = ww.geometry;
        return new Map(Pw.map((ww => [ww.kind, (0, Bw.e)(ww, Uw)])))
      }
      imageUrl(ww) {
        return function(ww, Pw, Uw) {
          let {
            name: Fw
          } = Pw;
          return `data:${ww}${Fw}#image${Uw}`
        }(this.uniqueRootUrl, this.fileInfo, ww)
      }
      textureDesc(ww, Pw) {
        var Uw;
        let {
          texture: Fw,
          transform: Dw
        } = ww;
        const {
          sampler: uw,
          image: jw
        } = this.model.textures[Fw], {
          bufferView: pw,
          mimeType: ow,
          name: Lw
        } = this.model.images[jw], Kw = Dw && {
          ...Dw.offset ? {
            uOffset: Dw.offset[0],
            vOffset: Dw.offset[1]
          } : {},
          uRotationCenter: 0,
          vRotationCenter: 0,
          ...Dw.rotation ? {
            wAng: -Dw.rotation
          } : {},
          ...Dw.scale ? {
            uScale: Dw.scale[0],
            vScale: Dw.scale[1]
          } : {}
        };
        return {
          url: this.imageUrl(jw),
          noMipmap: PP(uw),
          invertY: !1,
          samplingMode: Nw(uw),
          data: {
            bytes: pw.bytes,
            mimeType: ow,
            label: Lw,
            context: `/textures/${Fw}`
          },
          sets: {
            wrapU: wP(uw.wrapS),
            wrapV: wP(uw.wrapT),
            ...Kw,
            coordinatesIndex: null !== (Uw = null === Dw || void 0 === Dw ? void 0 : Dw.texCoord) && void 0 !== Uw ? Uw : 0,
            hasAlpha: Pw
          }
        }
      }
    }
    async function uP(ww, Pw, Uw, Fw, Dw, uw) {
      let jw = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      const pw = function(ww, Pw, Uw) {
          return "string" !== typeof Pw ? {
            url: "",
            rootUrl: ww,
            name: Uw()
          } : Pw ? Pw.startsWith("data:") ? {
            url: Pw,
            rootUrl: ww,
            name: ""
          } : ww ? {
            url: ww + Pw,
            rootUrl: ww,
            name: Pw
          } : {
            url: Pw,
            rootUrl: Jw(Pw),
            name: Tw(Pw)
          } : {
            url: ww,
            rootUrl: Jw(ww),
            name: Tw(ww)
          }
        }(Uw, ww, Dw),
        ow = {};
      Pw.addPendingData(ow);
      try {
        const Uw = iw(await async function(ww, Pw) {
            return "string" !== typeof Pw ? Pw : ww.url.startsWith("data:") ? (0, zw.t)(ww.url) : await (0, zw.v)(ww.url)
          }(pw, ww)),
          ow = new DP(Uw, Fw, pw, function(ww, Pw) {
            let {
              rootUrl: Uw,
              name: Fw
            } = ww;
            return !Uw.startsWith("file:") && Fw ? Uw : `${Uw}${Pw()}/`
          }(pw, Dw));
        return await uw(ow), Pw.importedMeshesFiles && (Pw.loadingPluginName = "Nx", jw && Pw.importedMeshesFiles.push(pw.url)), ow
      } finally {
        Pw.removePendingData(ow)
      }
    }
    var jP = Uw(45012),
      pP = Uw(44925),
      oP = Uw(45277);

    function LP(ww) {
      if (null === ww || void 0 === ww || !ww.min || !ww.max) return null;
      const [Pw, Uw, Fw] = ww.min, [Dw, uw, jw] = ww.max, {
        BoundingInfo: pw,
        FY: ow
      } = (0, jP.d)();
      return new pw(new ow(Pw, Uw, Fw), new ow(Dw, uw, jw))
    }

    function KP(ww) {
      (0, pP.f)(ww) || (ww.geometry && ww.geometry.useBoundingInfoFromGeometry ? ww._updateBoundingInfo() : ww.refreshBoundingInfo(!0, !0))
    }
    class tP {
      constructor(ww, Pw) {
        this.OF = ww, this.decode = Pw, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
      }
      viewBytes(ww) {
        let Pw = this.viewData.get(ww.index);
        return Pw || (Pw = this.bufferData.then((() => ww.bytes)), this.viewData.set(ww.index, Pw)), Pw
      }
      viewBuffer(ww) {
        let Pw = this.viewBuffers.get(ww.index);
        return Pw || (Pw = this.viewBytes(ww).then((ww => new((0, jP.d)().tt)(this.OF.jW(), ww, !1))), this.viewBuffers.set(ww.index, Pw)), Pw
      }
      vertexBuffer(ww, Pw) {
        const {
          kind: Uw,
          data: Fw
        } = Pw, Dw = `${ww.index}:${Uw}`;
        let uw = this.vertexBuffers.get(Dw);
        if (!uw) {
          const jw = ww.bufferView;
          uw = jw ? this.viewBuffer(jw).then((ww => this.layoutVertexBuffer(ww, Pw))) : Promise.resolve(Fw).then((ww => new((0, jP.d)().VertexBuffer)(this.OF.jW(), ww, Uw, !1))), this.vertexBuffers.set(Dw, uw)
        }
        return uw
      }
      layoutVertexBuffer(ww, Pw) {
        let {
          kind: Uw,
          offset: Fw,
          stride: Dw,
          components: uw,
          glType: jw,
          isNormalized: pw
        } = Pw;
        const ow = this.OF.jW();
        return new((0, jP.d)().VertexBuffer)(ow, ww, Uw, !1, void 0, Dw, void 0, Fw, uw, jw, pw, !0, void 0, !0)
      }
      load(ww, Pw, Uw) {
        const Fw = (0, pP.f)(Uw),
          Dw = ww => {
            Fw || (Uw._delayInfo = Uw._delayInfo || [], -1 === Uw._delayInfo.indexOf(ww) && Uw._delayInfo.push(ww))
          },
          uw = Pw.draco;
        if (uw) {
          for (const ww in uw.attributeIds) Dw(ww);
          let jw = this.dracoGeometry.get(uw.bufferView.index);
          return jw || (jw = this.viewBytes(uw.bufferView).then((async () => {
            let Dw;
            try {
              Dw = await kw(Pw, this.decode)
            } catch (ow) {
              throw new zw.l(`${ww}: ${ow instanceof Error?ow.message:String(ow)}`)
            }
            const uw = Ow(Pw, Dw);
            if (Fw) return uw;
            const jw = LP(Pw.position),
              pw = new((0, jP.d)().MirroredGeometry)(Uw.name, this.OF);
            jw && (pw._boundingInfo = jw, pw.useBoundingInfoFromGeometry = !0), uw.indexData && pw.setIndices(uw.indexData);
            for (const ww of uw.vertexAttributes) pw.setVerticesBuffer(this.layoutVertexBuffer(ww.data, ww), uw.vertexCount);
            return pw.link(uw), pw
          })), this.dracoGeometry.set(uw.bufferView.index, jw)), jw
        }
        const jw = [],
          pw = yw(Pw);
        if (Fw) return Uw.isUnIndexed = !pw.indexData, Uw.hasVertexAlpha = (0, oP.f)(Pw), Promise.resolve(pw);
        const ow = new((0, jP.d)().MirroredGeometry)(Uw.name, this.OF),
          {
            indexData: Lw
          } = pw;
        Lw ? jw.push(this.viewBytes(Pw.indices.bufferView).then((() => {
          ow.setIndices(Lw)
        }))) : Uw.isUnIndexed = !0;
        for (const [Kw, {
            kind: tw,
            accessor: ew
          }] of Pw.attributes.entries()) Dw(tw), jw.push(this.vertexBuffer(ew, pw.vertexAttributes[Kw]).then((ww => {
          if ("position" === ww.getKind()) {
            const ww = LP(ew);
            ww && (ow._boundingInfo = ww, ow.useBoundingInfoFromGeometry = !0)
          }
          ow.setVerticesBuffer(ww, pw.vertexCount)
        })));
        return (0, oP.f)(Pw) && (Uw.hasVertexAlpha = !0), Promise.all(jw).then((() => (ow.link(pw), ow)))
      }
    }
    var eP, QP = Uw(44850),
      hP = Uw(43508),
      EP = Uw(45194),
      ZP = Uw(44767),
      gP = Uw(44836),
      WP = Uw(3381),
      nP = Uw(44798);

    function sP(ww, Pw) {
      ww.metadata = ww.metadata || {};
      const Uw = ww._internalMetadata = ww._internalMetadata || {},
        Fw = Uw.Nx = Uw.Nx || {};
      (Fw.pointers = Fw.pointers || []).push(Pw)
    }

    function aP(ww, Pw) {
      if (Pw && Object.keys(Pw).length > 0) {
        const Uw = ww.metadata = ww.metadata || {};
        (Uw.Nx = Uw.Nx || {}).extras = Pw
      }
    }

    function AP(ww, Pw) {
      Pw.position = ww.translation ? hP.m.FromArray(ww.translation) : hP.m.Zero(), Pw.rotationQuaternion = ww.rotation ? hP.f.FromArray(ww.rotation) : hP.f.Identity(), Pw.xt = ww.scale ? hP.m.FromArray(ww.scale) : hP.m.One()
    }
    class lP {
      constructor(ww, Pw) {
        if (this.OF = ww, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Pw) {
          const Pw = ww.jW(),
            Uw = ww.u6.add((() => {
              this.dispose()
            })),
            Fw = Pw.fUw.add((() => {
              for (const ww of [...this.geometries, ...this.meshes, ...this.textures]) ww._rebuild()
            }));
          this.release = () => {
            ww.u6.remove(Uw), Pw.fUw.remove(Fw)
          }
        }
      }
      getNodes() {
        return [...this.meshes, ...this.transformNodes]
      }
      addAllToScene() {
        if (this.release) {
          this.release(), this.release = null;
          for (const ww of this.meshes) this.OF.YUw(ww);
          for (const ww of this.materials) this.OF.addMaterial(ww);
          for (const ww of this.geometries) this.OF.addGeometry(ww);
          for (const ww of this.transformNodes) this.OF.addTransformNode(ww);
          for (const ww of this.textures) this.OF.addTexture(ww)
        }
      }
      dispose() {
        var ww;
        for (const Pw of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
          for (const ww of Pw.slice()) ww.dispose();
          Pw.length = 0
        }
        null === (ww = this.release) || void 0 === ww || ww.call(this), this.release = null
      }
    }
    class dP {
      constructor(ww, Pw, Uw, Fw, Dw, uw, jw) {
        this.asset = ww, this.OF = Pw, this.tree = Uw, this.geometryData = Dw, this.materials = uw, this.lite = jw, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Fw ? Uw : null
      }
      create(ww) {
        if (this.lite) return ww();
        const Pw = this.OF;
        Pw._blockEntityCollection = !!this.container;
        try {
          const Pw = ww();
          return this.container && (Pw._parentContainer = this.container), Pw
        } finally {
          Pw._blockEntityCollection = !1
        }
      }
      node(ww, Pw) {
        return this.create((() => this.lite ? Pw ? (0, EP.e)(this.lite, ww) : (0, EP.k)(this.lite, ww) : Pw ? new((0, jP.d)().Mesh)(ww, this.OF) : new((0, jP.d)().TransformNode)(ww, this.OF)))
      }
      async load() {
        var ww;
        this.asset.model.json.nodes && this.createRoot();
        const Pw = this.lite ? null : this.OF,
          Uw = null !== (ww = null === Pw || void 0 === Pw ? void 0 : Pw.blockMaterialDirtyMechanism) && void 0 !== ww && ww;
        let Fw;
        Pw && (Pw.blockMaterialDirtyMechanism = !0);
        try {
          Fw = this.loadScene()
        } finally {
          null === Pw || void 0 === Pw || Pw._forceBlockMaterialDirtyMechanism(Uw)
        }
        await Fw;
        const {
          root: Dw,
          tree: uw
        } = this;
        Dw && (Dw.XM(!0), uw.meshes.push(Dw), uw.rootNodes.push(Dw));
        for (const pw of this.asset.model.nodes) {
          const ww = this.nodeObjects.get(pw.index);
          ww && ["TransformNode", "LiteNode"].includes(ww.getClassName()) && uw.transformNodes.push(ww);
          for (const Pw of null !== (jw = this.nodePrimitives.get(pw.index)) && void 0 !== jw ? jw : []) {
            var jw;
            uw.meshes.push(Pw);
            const ww = Pw.geometry;
            ww && !uw.geometries.includes(ww) && uw.geometries.push(ww)
          }
        }
      }
      createRoot() {
        const ww = this.node("__root__", !0);
        this.root = ww, ww.XM(!1), this.OF.useRightHandedSystem || AP(rw, ww)
      }
      loadScene() {
        const ww = [];
        for (const Pw of this.asset.model.rootNodes) ww.push(this.loadNode(this.asset.model.nodes[Pw], (ww => {
          ww.parent = this.root
        })));
        return ww.push(Promise.resolve()), Promise.all(ww).then((() => {}))
      }
      loadNode(ww, Pw) {
        const Uw = `/nodes/${ww.index}`,
          Fw = [],
          Dw = Dw => {
            if (sP(Dw, Uw), AP(ww, Dw), ww.hasCamera && !this.OF.useRightHandedSystem) {
              const {
                xt: ww
              } = Dw;
              ww.set(-1, ww.y, ww.z)
            }
            for (const Pw of ww.children) Fw.push(this.loadNode(this.asset.model.nodes[Pw], (ww => {
              ww.parent = Dw
            })));
            (Uw => {
              aP(Uw, ww.extras), Pw(Uw)
            })(Dw)
          };
        if (null === ww.mesh) {
          const Pw = this.node(Vw(ww), !1);
          this.nodeObjects.set(ww.index, Pw), Dw(Pw)
        } else {
          const Pw = this.asset.model.meshes[ww.mesh];
          Fw.push(this.loadMesh(`/meshes/${Pw.index}`, ww, Pw, Dw))
        }
        return Promise.all(Fw).then((() => {
          for (const Uw of null !== (Pw = this.nodePrimitives.get(ww.index)) && void 0 !== Pw ? Pw : []) {
            var Pw;
            KP(Uw)
          }
          return this.nodeObjects.get(ww.index)
        }))
      }
      loadMesh(ww, Pw, Uw, Fw) {
        const Dw = [],
          uw = Vw(Pw);
        if (1 === Uw.primitives.length) {
          const Fw = Uw.primitives[0];
          Dw.push(this.loadPrimitive(`${ww}/primitives/${Fw.index}`, uw, Fw, (ww => {
            this.nodeObjects.set(Pw.index, ww), this.nodePrimitives.set(Pw.index, [ww])
          })))
        } else {
          const Fw = this.node(uw, !1);
          this.nodeObjects.set(Pw.index, Fw);
          const jw = [];
          this.nodePrimitives.set(Pw.index, jw);
          for (const Pw of Uw.primitives) Dw.push(this.loadPrimitive(`${ww}/primitives/${Pw.index}`, `${uw}_primitive${Pw.index}`, Pw, (ww => {
            ww.parent = Fw, jw.push(ww)
          })))
        }
        const jw = this.nodeObjects.get(Pw.index);
        return Fw(jw), Promise.all(Dw).then((() => jw))
      }
      loadPrimitive(ww, Pw, Uw, Fw) {
        const Dw = [],
          uw = this.node(Pw, !0);
        if (uw.sideOrientation = this.OF.useRightHandedSystem ? ZP.c.CounterClockWiseSideOrientation : ZP.c.ClockWiseSideOrientation, Dw.push(this.geometryData.load(ww, Uw, uw).then((ww => {
            if ((0, pP.f)(uw)) {
              var Pw, Uw;
              const Fw = ww;
              uw.replaceModel(Fw, Int32Array.of(0, null !== (Pw = null === (Uw = Fw.indexData) || void 0 === Uw ? void 0 : Uw.length) && void 0 !== Pw ? Pw : Fw.vertexCount, 0, Fw.vertexCount))
            } else this.create((() => (ww.applyToMesh(uw), ww)))
          }))), this.materials) {
          const ww = 0 === Uw.mode ? ZP.c.PointListDrawMode : ZP.c.TriangleFillMode,
            Pw = null === Uw.material ? null : this.asset.model.materials[Uw.material];
          Dw.push(this.loadMaterial(Pw, ww, (ww => {
            uw.material = ww
          })))
        }
        return sP(uw, ww), Fw(uw), Promise.all(Dw).then((() => uw))
      }
      loadMaterial(ww, Pw, Uw) {
        var Fw;
        const Dw = `${null!==(Fw=null===ww||void 0===ww?void 0:ww.index)&&void 0!==Fw?Fw:"default"}:${Pw}`;
        let uw = this.materialData.get(Dw);
        return uw || (uw = this.createMaterial(ww, Pw), this.materialData.set(Dw, uw)), Uw(uw.material), uw.promise
      }
      createMaterial(ww, Pw) {
        const Uw = ww ? ww.name || `material${ww.index}` : "__GLTFLoader._default",
          {
            style: Fw,
            unlit: Dw
          } = this.materials;
        let uw;
        const jw = this.create((() => {
          const jw = (0, nP.g)({
            name: Uw,
            OF: this.OF,
            sets: {
              ...(0, oP.d)(this.asset, ww, Fw, Dw),
              fillMode: Pw
            },
            unrendered: !0
          });
          return uw = jw.model, jw.mirror
        }));
        let pw = Promise.resolve();
        if (ww) {
          const Pw = `/materials/${ww.index}`,
            Fw = uw.diffuseTexture;
          if (Fw && !Fw.mirror) pw = new Promise((ww => setTimeout(ww)));
          else if (Fw) {
            const Dw = Fw.mirror;
            Dw._parentContainer = this.container, Dw.name = `${Uw} (Base Color)`, sP(Dw, `${Pw}${ww.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(Dw), pw = (0, gP.q)(Fw)
          }
          aP(jw, ww.extras), sP(jw, Pw)
        }
        return this.tree.materials.push(jw), {
          material: jw,
          promise: pw
        }
      }
    }

    function HP() {
      QP.c.dracoDecodes = Aw.decodes, QP.c.dracoWorkersStarted = Aw.workersStarted, QP.c.dracoMostWorkers = Aw.mostWorkers
    }
    async function qP(ww, Pw, Uw, Dw, uw) {
      try {
        return await async function(ww, Pw, Uw, Dw, uw, jw) {
          var pw;
          let ow;
          const Lw = null === (pw = (0, WP.f)()) || void 0 === pw ? void 0 : pw.vt,
            Kw = null !== Lw && void 0 !== Lw && Lw.Qk && Pw === Lw.K4() ? Lw : null,
            tw = uw && !Kw;
          return await uP(ww, Pw, Uw, Dw, Fw.d, (ww => (ow = new lP(Pw, tw), new dP(ww, Pw, ow, tw, new tP(Pw, Dw), jw, Kw).load())), !uw), ow
        }(ww, Pw, Uw, mw, Dw, uw)
      } finally {
        HP()
      }
    }
    async function MP(ww, Pw, Uw, Dw) {
      try {
        return await uP(ww, Pw, Uw, mw, Fw.d, (ww => Dw(ww, new tP(Pw, mw))))
      } finally {
        HP()
      }
    }
    eP = pw, gw || (gw = {
      scriptUrl: new URL(eP.scriptUrl, location.href).href,
      wasmBinaryUrl: new URL(eP.wasmBinaryUrl, location.href).href
    })
  },
  41109: ww => {
    ww.exports = function(ww, Pw, Uw, Fw) {
      var Dw = self || window;
      try {
        try {
          var uw;
          try {
            uw = new Dw.Blob([ww])
          } catch (Lw) {
            (uw = new(Dw.BlobBuilder || Dw.WebKitBlobBuilder || Dw.MozBlobBuilder || Dw.MSBlobBuilder)).append(ww), uw = uw.getBlob()
          }
          var jw = Dw.URL || Dw.webkitURL,
            pw = jw.createObjectURL(uw),
            ow = new Dw[Pw](pw, Uw);
          return jw.revokeObjectURL(pw), ow
        } catch (Lw) {
          return new Dw[Pw]("data:application/javascript,".concat(encodeURIComponent(ww)), Uw)
        }
      } catch (Lw) {
        if (!Fw) throw Error("Inline worker is not supported");
        return new Dw[Pw](Fw, Uw)
      }
    }
  },
  66079: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
  },
  66085: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);