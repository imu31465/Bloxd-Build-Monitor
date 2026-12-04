export const id = 297;
export const ids = [297];
export const modules = {
  44785: (ss, ds, xs) => {
    xs.d(ds, {
      noaDevTools: () => Ns
    });
    var fs = xs(40656),
      Bs = xs(40635),
      Gs = xs(2807),
      Ys = xs(2102),
      Xs = xs(44585);

    function rs(ss) {
      const {
        CE: ds
      } = ss, xs = ds.engine, fs = {
        width: xs.getRenderWidth(),
        height: xs.getRenderHeight()
      };
      return {
        canvas: xs.getRenderingCanvas(),
        maxTextureSize: xs.getCaps().maxTextureSize,
        UE: () => !ss.AE,
        resize: (ss, ds) => {
          xs.setSize(ss, ds)
        },
        restoreSize: () => {
          xs.setSize(fs.width, fs.height), ds.resize()
        },
        onFrameDrawn: xs => {
          const fs = () => {
            ds.Qv && xs()
          };
          return ss.on("afterRender", fs), () => {
            ss.off("afterRender", fs)
          }
        }
      }
    }
    var Es = xs(36508);

    function qs(ss, ds) {
      let {
        width: Es,
        height: qs,
        colouring: Ns
      } = ds;
      const Ks = "normals" === Ns,
        ws = "depth" === Ns;
      return new Promise((ds => {
        try {
          const Ls = (0, Gs.e)();
          if (Ls.CE.Ew) return "screenshot" !== ss || null !== Ns ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void ds()) : void(0, Xs.e)(rs(Ls), Es, qs).finally(ds);
          const Vs = Ls.CE.engine,
            Fs = Ls.CE.x_(),
            is = Es,
            Os = qs;
          Promise.all([Promise.all([xs.e(316), xs.e(317), xs.e(293)]).then((() => xs(67169))), Promise.all([xs.e(292), xs.e(291), xs.e(316), xs.e(317), xs.e(314), xs.e(318), xs.e(321), xs.e(664), xs.e(298)]).then((() => xs(67175))), Promise.all([xs.e(292), xs.e(291), xs.e(316), xs.e(317), xs.e(314), xs.e(324), xs.e(318), xs.e(326), xs.e(300)]).then((() => xs(67184))), xs.e(705).then((() => xs(67188))), Promise.all([xs.e(291), xs.e(287)]).then((() => xs(40271))), xs.e(315).then((() => xs(67190))), xs.e(296).then((() => xs(67195)))]).then((Gs => {
            const {
              CreateScreenshotUsingRenderTarget: Xs
            } = Gs[1], {
              ShaderMaterial: rs
            } = Gs[2], {
              ShaderLanguage: Es
            } = Gs[3], {
              kK: qs
            } = Gs[4], {
              registerDevtoolsShader: Ns
            } = Gs[6], Ls = Es.GLSL, ps = new Map, us = Fs.meshes.filter((ss => ss.material));
            let gs = !1,
              es = null;

            function Rs() {
              var ss;
              gs && (gs = !1, (0, fs.i)(Fs.meshes, !1)), null === (ss = es) || void 0 === ss || ss(), es = null, us.forEach((ss => {
                const ds = ps.get(ss);
                ds && (ss.material = ds)
              }))
            }
            if (Ks) {
              const ss = [],
                ds = [];
              us.forEach((xs => {
                const fs = xs.name.toLowerCase(),
                  Bs = xs.A_().boundingBox.center,
                  Gs = Fs.activeCamera.position.subtract(Bs).length();
                fs.includes("sky") || fs.includes("background") || fs.includes("environment") || Gs > 1e3 ? ds.push(xs) : ss.push(xs)
              })), Ns("devtoolsNormal", Ls);
              const xs = new rs("normalMaterial", Fs, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: Ls
              });
              Ns("devtoolsWhite", Ls);
              const fs = new rs("whiteMaterial", Fs, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: Ls
              });
              ss.forEach((ss => {
                ps.set(ss, ss.material), ss.material = xs
              })), ds.forEach((ss => {
                ps.set(ss, ss.material), ss.material = fs
              }))
            } else if (ws) {
              Ns("devtoolsDepth", Ls);
              const ss = Fs.activeCamera.position;
              let ds = 0,
                xs = 1 / 0;
              us.forEach((fs => {
                const Bs = fs.name.toLowerCase();
                if (Bs.includes("sky") || Bs.includes("background") || Bs.includes("environment")) return;
                const Gs = fs.A_().boundingBox.center,
                  Ys = qs.TransformCoordinates(Gs, fs.getWorldMatrix()),
                  Xs = ss.subtract(Ys).length();
                Xs > 1e3 || (ds = Math.max(ds, Xs), xs = Math.min(xs, Xs))
              }));
              const fs = ds - xs;
              ds += .1 * fs, xs = Math.max(0, xs - .1 * fs), console.log(`Depth range: min=${xs.toFixed(2)}, max=${ds.toFixed(2)}, range=${fs.toFixed(2)}`), fs < 1 && (ds = xs + 10);
              const Bs = new rs("depthMaterial", Fs, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: Ls
              });
              Bs.setVector3("cameraPosition", ss), Bs.setFloat("maxDepth", ds), Bs.setFloat("minDepth", xs), us.forEach((ss => {
                ps.set(ss, ss.material), ss.material = Bs
              }))
            }
            if ((0, fs.i)(Fs.meshes, !0), gs = !0, "glb" === ss && (es = (0, Bs.c)(Fs.meshes)), "screenshot" === ss) {
              let ss = `bloxd-screenshot-${is}x${Os}-${Date.now()}.png`;
              Ks ? ss = `bloxd-screenshot-normals-${is}x${Os}-${Date.now()}.png` : ws && (ss = `bloxd-screenshot-depth-${is}x${Os}-${Date.now()}.png`), Xs(Vs, Fs.activeCamera, {
                width: is,
                height: Os
              }, (function(xs) {
                Rs(), fetch(xs).then((function(ss) {
                  return ss.blob()
                })).then((function(xs) {
                  (0, Ys.downloadBlob)(xs, ss), ds()
                })).catch((function(ss) {
                  console.error("Error processing screenshot:", ss), ds()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), Rs(), ds()
              }))
            } else {
              let ss = "Dw";
              Ks ? ss = "scene-normals" : ws && (ss = "scene-depth"), Ks || ws ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: ss
                  } = await Promise.all([xs.e(292), xs.e(291), xs.e(316), xs.e(317), xs.e(314), xs.e(324), xs.e(323), xs.e(299)]).then((() => xs(43983))), {
                    Color3: ds
                  } = await Promise.all([xs.e(292), xs.e(295)]).then((() => xs(40387))), fs = [], Bs = [];
                  if (us.forEach((ss => {
                      const ds = ss.name.toLowerCase(),
                        xs = ss.A_().boundingBox.center,
                        Gs = Fs.activeCamera.position.subtract(xs).length();
                      ds.includes("sky") || ds.includes("background") || ds.includes("environment") || Gs > 1e3 ? Bs.push(ss) : fs.push(ss)
                    })), Ks) fs.forEach(((xs, fs) => {
                    const Bs = xs.getVerticesData("normal");
                    if (Bs) {
                      const Gs = [];
                      for (let ss = 0; ss < Bs.length; ss += 3) {
                        const ds = Math.abs(Bs[ss]),
                          xs = Math.abs(Bs[ss + 1]),
                          fs = Math.abs(Bs[ss + 2]);
                        Gs.push(ds, xs, fs, 1)
                      }
                      xs.setVerticesData("color", Gs);
                      const Ys = new ss(`vertexColorMat_${fs}`, Fs);
                      Ys.disableLighting = !0, Ys.emissiveColor = new ds(1, 1, 1), Ys.specularColor = new ds(0, 0, 0), xs.material = Ys
                    }
                  })), Bs.forEach(((xs, fs) => {
                    const Bs = xs.getVerticesData("position");
                    if (Bs) {
                      const Gs = [],
                        Ys = Bs.length / 3;
                      for (let ss = 0; ss < Ys; ss++) Gs.push(1, 1, 1, 1);
                      xs.setVerticesData("color", Gs);
                      const Xs = new ss(`whiteMat_${fs}`, Fs);
                      Xs.disableLighting = !0, Xs.emissiveColor = new ds(1, 1, 1), Xs.specularColor = new ds(0, 0, 0), xs.material = Xs
                    }
                  }));
                  else if (ws) {
                    const xs = Fs.activeCamera.position;
                    let Bs = 0,
                      Gs = 1 / 0;
                    fs.forEach((ss => {
                      const ds = ss.A_().boundingBox.center,
                        fs = qs.TransformCoordinates(ds, ss.getWorldMatrix()),
                        Ys = xs.subtract(fs).length();
                      Bs = Math.max(Bs, Ys), Gs = Math.min(Gs, Ys)
                    }));
                    const Ys = Bs - Gs;
                    Bs += .1 * Ys, Gs = Math.max(0, Gs - .1 * Ys), Ys < 1 && (Bs = Gs + 10), us.forEach(((fs, Ys) => {
                      const Xs = fs.name.toLowerCase(),
                        rs = fs.A_().boundingBox.center,
                        Es = qs.TransformCoordinates(rs, fs.getWorldMatrix()),
                        Ns = xs.subtract(Es).length();
                      if (!(Xs.includes("sky") || Xs.includes("background") || Xs.includes("environment") || Ns > 1e3)) {
                        const xs = 1 - Math.min(Math.max((Ns - Gs) / (Bs - Gs), 0), 1),
                          Xs = new ss(`depthMat_${Ys}`, Fs);
                        Xs.diffuseColor = new ds(xs, xs, xs), Xs.specularColor = new ds(0, 0, 0), fs.material = Xs
                      }
                    }))
                  }
                })().then((() => Promise.all([xs.e(292), xs.e(291), xs.e(316), xs.e(317), xs.e(314), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(326), xs.e(341), xs.e(664), xs.e(304), xs.e(325), xs.e(290)]).then((() => xs(67204))))).then((ds => ds.GLTF2Export.GLBAsync(Fs, ss))).then((ss => {
                  Rs(), ss.downloadFiles(), ds()
                })).catch((ss => {
                  console.error("Error exporting GLB:", ss), Rs(), ds()
                }))
              }), 100) : Promise.all([xs.e(292), xs.e(291), xs.e(316), xs.e(317), xs.e(314), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(326), xs.e(341), xs.e(664), xs.e(304), xs.e(325), xs.e(290)]).then((() => xs(67204))).then((xs => {
                xs.GLTF2Export.GLBAsync(Fs, ss).then((ss => {
                  Rs(), ss.downloadFiles(), ds()
                })).catch((ss => {
                  console.error("Error exporting GLB:", ss), Rs(), ds()
                }))
              })).catch((ss => {
                console.error("Error importing serializers:", ss), Rs(), ds()
              }))
            }
          })).catch((ss => {
            console.error("Error downloading the scene:", ss), ds()
          }))
        } catch (Ls) {
          console.error("Error taking screenshot:", Ls), ds()
        }
      }))
    }
    const Ns = new class {
      constructor() {
        this.tools = Es.ALL_DEV_TOOLS
      }
      downloadScene(ss, ds) {
        return qs(ss, ds)
      }
      async setAmbientLightIntensity(ss) {
        const {
          Color3: ds
        } = await Promise.all([xs.e(292), xs.e(295)]).then((() => xs(40387)));
        (0, Gs.e)().CE.x_().ambientColor = ds.FromArray([ss, ss, ss])
      }
      capturePhoto(ss, ds, xs) {
        return function(ss, ds, xs, fs) {
          return (0, Xs.b)(rs(ss), ds, xs, fs)
        }((0, Gs.e)(), ss, ds, xs)
      }
      snapshotNextFrame() {
        return (0, Xs.i)(rs((0, Gs.e)()))
      }
    }
  },
  44585: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      e: () => Es,
      i: () => rs
    });
    var fs = xs(2116);
    const Bs = 33177600,
      Gs = 3e4;
    let Ys = !1;

    function Xs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Xs = 1,
        type: rs = "image/png",
        quality: Es
      } = fs;
      return ss.UE() ? Ys ? Promise.reject(new Error("A screenshot is already being taken")) : (Ys = !0, new Promise(((fs, qs) => {
        let Ns, Ks = 2,
          ws = null;
        const Ls = () => {
          var ds;
          Ys = !1, null === (ds = ws) || void 0 === ds || ds(), clearTimeout(Ns);
          try {
            ss.restoreSize()
          } catch (xs) {
            console.error("A screenshot couldn't size the canvas back", xs)
          }
        };
        Ns = setTimeout((() => {
          Ls(), qs(new Error("No frame was drawn to capture"))
        }), Gs);
        try {
          const fs = function(ss, ds, xs) {
            const fs = Math.max(1, ss),
              Gs = Math.max(1, ds),
              Ys = Math.min(1, xs / Math.max(fs, Gs), Math.sqrt(Bs / (fs * Gs)));
            return {
              width: Math.max(1, Math.floor(fs * Ys)),
              height: Math.max(1, Math.floor(Gs * Ys))
            }
          }(ds, xs, ss.maxTextureSize);
          ss.resize(fs.width, fs.height, Xs * fs.width / Math.max(1, ds))
        } catch (Vs) {
          return Ls(), void qs(Vs)
        }
        ws = ss.onFrameDrawn((() => {
          if (Ks--, Ks > 0) return;
          const {
            canvas: ds
          } = ss, xs = {
            width: ds.width,
            height: ds.height
          };
          try {
            "toBlob" in ds ? ds.toBlob((ss => {
              ss ? fs({
                blob: ss,
                ...xs
              }) : qs(new Error("The canvas gave no image"))
            }), rs, Es) : ds.convertToBlob({
              type: rs,
              quality: Es
            }).then((ss => {
              fs({
                blob: ss,
                ...xs
              })
            }), qs)
          } catch (Vs) {
            qs(Vs)
          } finally {
            Ls()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function rs(ss) {
      return ss.UE() ? new Promise(((ds, xs) => {
        let fs;
        const Bs = ss.onFrameDrawn((() => {
          Bs(), clearTimeout(fs), createImageBitmap(ss.canvas).then(ds, xs)
        }));
        fs = setTimeout((() => {
          Bs(), xs(new Error("No frame was drawn to take"))
        }), Gs)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function Es(ss, ds, xs) {
      try {
        const Bs = await Xs(ss, ds, xs);
        (0, fs.d)(Bs.blob, `bloxd-screenshot-${Bs.width}x${Bs.height}-${Date.now()}.png`)
      } catch (Bs) {
        console.error("Error taking screenshot:", Bs)
      }
    }
  },
  40656: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Es,
      i: () => Xs,
      k: () => Ys
    });
    var fs = xs(40649),
      Bs = xs(40665);
    let Gs = 0;

    function Ys(ss, ds) {
      const xs = ss;
      xs._noaFaceGroups = null !== ds && void 0 !== ds ? ds : null, xs._noaFaceEpoch = -1, xs._noaFaceMask = -1, xs._noaFaceCount = -1, xs._noaFaceMaterial = null;
      const fs = ss.KU;
      fs && 1 === fs.length && (fs[0].indexStart = 0, fs[0].indexCount = ss.getTotalIndices())
    }

    function Xs(ss, ds) {
      if (ds) {
        Gs++;
        for (const ds of ss) {
          const ss = ds._noaFaceGroups;
          ss && Ys(ds, ss)
        }
      } else Gs = Math.max(0, Gs - 1)
    }

    function rs(ss, ds, xs) {
      let Bs = -1,
        Gs = 0;
      for (let Ys = 0; Ys < fs.g; Ys++) {
        const xs = ss[Ys],
          Xs = ss[Ys + 1];
        Xs > xs && ds & 1 << fs.e[Ys] && (Bs < 0 && (Bs = xs), Gs = Xs)
      }
      return Bs < 0 ? (xs[0] = 0, xs[1] = 0, 0) : (xs[0] = Bs, xs[1] = Gs - Bs, Gs - Bs)
    }
    class Es {
      constructor(ss, ds) {
        this.SE = ss, this.engine = ds, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(ss, ds) {
        if (!ds) return;
        const xs = ds.getProjectionMatrix().m,
          Ys = 0 === Gs && 0 === xs[15],
          Xs = ds.globalPosition,
          {
            engine: Es
          } = this,
          qs = Ys ? (0, Bs.e)(xs, Es.getRenderWidth(), Es.getRenderHeight()) : 0;
        Xs.x === this.eyeX && Xs.y === this.eyeY && Xs.z === this.eyeZ && qs === this.focalPx && Ys === this.culling || (this.epoch++, this.eyeX = Xs.x, this.eyeY = Xs.y, this.eyeZ = Xs.z, this.focalPx = qs, this.culling = Ys);
        const {
          epoch: Ns,
          range: Ks
        } = this, ws = this.SE / 2, Ls = ws * Math.sqrt(3), Vs = ss.data, Fs = ss.length;
        let is = 0;
        for (let Gs = 0; Gs < Fs; Gs++) {
          const ss = Vs[Gs],
            ds = ss._noaFaceGroups;
          if (ds && (ss._noaFaceEpoch !== Ns || ss._noaFaceMaterial !== ss.material)) {
            ss._noaFaceEpoch = Ns, ss._noaFaceMaterial = ss.material;
            const xs = ss.KU,
              Gs = xs && 1 === xs.length ? xs[0] : null;
            let Es = -1;
            if (Ys && Gs && (0, fs.s)(ss.material)) {
              const xs = ss.position,
                fs = Xs.x - xs.x,
                Gs = Xs.y - xs.y,
                Ys = Xs.z - xs.z,
                rs = fs - ws,
                Ns = Gs - ws,
                Ks = Ys - ws,
                Vs = Math.sqrt(rs * rs + Ns * Ns + Ks * Ks) + Ls;
              Es = (0, Bs.o)(ds, fs, Gs, Ys, (0, Bs.h)(Vs, qs))
            }
            if (Gs && Es !== ss._noaFaceMask) {
              ss._noaFaceMask = Es;
              let xs = 0,
                Bs = ds[fs.g]; - 1 !== Es && (Bs = rs(ds, Es, Ks), xs = Ks[0]), ss._noaFaceCount = Bs, Gs.indexStart = 6 * xs, Gs.indexCount = 6 * Bs, Gs.setBoundingInfo(ss.A_())
            }
          }
          ds && 0 === ss._noaFaceCount || (Vs[is++] = ss)
        }
        ss.length = is
      }
    }
  },
  40635: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs,
      f: () => Xs
    });
    const fs = new WeakSet;
    let Bs = 0;
    const Gs = new Set;

    function Ys(ss, ds) {
      ss._data = ds
    }

    function Xs(ss) {
      var ds, xs;
      (null !== (ds = null === (xs = ss.getBuffer()) || void 0 === xs ? void 0 : xs.capacity) && void 0 !== ds ? ds : 0) > 0 && (fs.add(ss), 0 === Bs ? Ys(ss, null) : Gs.add(ss))
    }

    function rs(ss) {
      Bs++;
      for (const xs of function(ss) {
          const ds = new Set;
          for (const Bs of ss) {
            const ss = Bs.geometry;
            for (const Bs of Object.values(null !== (xs = null === ss || void 0 === ss ? void 0 : ss.getVertexBuffers()) && void 0 !== xs ? xs : {})) {
              var xs;
              const ss = Bs.getWrapperBuffer();
              fs.has(ss) && ds.add(ss)
            }
          }
          return ds
        }(ss)) xs.getData() || Es(xs), Gs.add(xs);
      let ds = !0;
      return () => {
        if (ds && (ds = !1, Bs--, 0 === Bs)) {
          for (const ss of Gs) Ys(ss, null);
          Gs.clear()
        }
      }
    }

    function Es(ss) {
      const ds = ss.getBuffer();
      if (!ds || !(ds.capacity > 0)) return;
      const xs = ss._engine,
        fs = new Uint8Array(ds.capacity);
      xs.bindArrayBuffer(ds), xs._gl.getBufferSubData(xs._gl.ARRAY_BUFFER, 0, fs), xs._resetVertexBufferBinding(), Ys(ss, fs)
    }
  },
  40649: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      g: () => Gs,
      j: () => rs,
      k: () => fs,
      o: () => Xs,
      p: () => Bs,
      s: () => Es
    });
    const fs = 6,
      Bs = [0, 2, 4, 1, 3, 5, 0, 2],
      Gs = 6,
      Ys = [1, 0, 3, 2, 5, 4];
    for (let qs = Gs; qs < Bs.length; qs++)
      if (Bs[qs] !== Bs[qs - Gs]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const Xs = Bs.length + 1,
      rs = (() => {
        const ss = [];
        for (let ds = 0; ds < Gs; ds++) ss[Bs[ds]] = ds;
        return ss
      })();

    function Es(ss) {
      return !!ss && ss.backFaceCulling && (0 === ss.transparencyMode || 1 === ss.transparencyMode)
    }
  },
  40665: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      h: () => rs,
      k: () => qs,
      o: () => Es,
      q: () => Ls
    });
    var fs = xs(40649);
    const Bs = 1 / 16,
      Gs = 1 / 64,
      Ys = 2048;
    fs.k;

    function Xs(ss, ds, xs) {
      return Math.min(Math.abs(ss[0] * ds), Math.abs(ss[5] * xs)) / 2
    }

    function rs(ss, ds) {
      return Bs + Gs * ss * ss / ds
    }

    function Es(ss, ds, xs, Bs, Gs) {
      const Ys = fs.o;
      return qs(ss[Ys], ss[Ys + 1], ss[Ys + 2], ss[Ys + 3], ss[Ys + 4], ss[Ys + 5], ds, xs, Bs, Gs)
    }

    function qs(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
      return (Ys <= ss - Es ? 0 : 1) | (Ys >= ds + Es ? 0 : 2) | (Xs <= xs - Es ? 0 : 4) | (Xs >= fs + Es ? 0 : 8) | (rs <= Bs - Es ? 0 : 16) | (rs >= Gs + Es ? 0 : 32)
    }
    const Ns = (() => {
        const ss = [];
        for (let ds = 0; ds < fs.p.length; ds++) {
          let xs = 0;
          for (let Bs = ds + 1; Bs <= fs.p.length; Bs++) {
            const Gs = 1 << fs.p[Bs - 1];
            if (xs & Gs) break;
            xs |= Gs, ss.push({
              start: ds,
              end: Bs,
              Pj: xs
            })
          }
        }
        return ss
      })(),
      Ks = [];

    function ws(ss, ds) {
      const xs = fs.j[ds];
      return ss[xs + 1] - ss[xs]
    }

    function Ls(ss, ds, xs) {
      let Bs = 0;
      for (let Ys = 0; Ys < fs.k; Ys++) ws(ss, Ys) > 0 && (Bs |= 1 << Ys);
      if (0 === (ds &= Bs)) return 0;
      if (ds === Bs) return xs[0] = 0, xs[1] = ss[fs.g], 1;
      let Gs = null,
        Xs = 1 / 0;
      for (const Es of function(ss) {
          let ds = Ks[ss];
          if (ds) return ds;
          const xs = new Map,
            fs = (ss, ds) => {
              const fs = 4 * ss + ds.length / 2;
              xs.has(fs) || xs.set(fs, {
                Pj: ss,
                windows: ds
              })
            };
          for (const Gs of Ns)
            if ((Gs.Pj & ss) === ss && fs(Gs.Pj, [Gs.start, Gs.end]), 0 !== (Gs.Pj & ss))
              for (const ds of Ns) ds.start < Gs.end || 0 !== (Gs.Pj & ds.Pj) || 0 === (ds.Pj & ss) || ((Gs.Pj | ds.Pj) & ss) !== ss || fs(Gs.Pj | ds.Pj, [Gs.start, Gs.end, ds.start, ds.end]);
          const Bs = [...xs.values()];
          return ds = Bs.filter((ss => !Bs.some((ds => ds !== ss && (ds.Pj & ss.Pj) === ds.Pj && ds.windows.length <= ss.windows.length)))), Ks[ss] = ds, ds
        }(ds)) {
        let xs = (Es.windows.length / 2 - 1) * Ys;
        const rs = Es.Pj & ~ds & Bs;
        for (let ds = 0; ds < fs.k; ds++) rs & 1 << ds && (xs += ws(ss, ds));
        xs < Xs && (Gs = Es, Xs = xs)
      }
      const rs = Gs.windows;
      for (let fs = 0; fs < rs.length; fs += 2) {
        const ds = ss[rs[fs]];
        xs[fs] = ds, xs[fs + 1] = ss[rs[fs + 1]] - ds
      }
      return rs.length / 2
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);