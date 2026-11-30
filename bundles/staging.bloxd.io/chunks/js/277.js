export const id = 277;
export const ids = [277];
export const modules = {
  43281: (ss, Qs, fs) => {
    fs.d(Qs, {
      noaDevTools: () => Hs
    });
    var Ts = fs(39441),
      ws = fs(39420),
      Ds = fs(2438),
      Ks = fs(1921),
      ls = fs(43218);

    function Fs(ss) {
      const {
        jH: Qs
      } = ss, fs = Qs.engine, Ts = {
        width: fs.getRenderWidth(),
        height: fs.getRenderHeight()
      };
      return {
        canvas: fs.getRenderingCanvas(),
        maxTextureSize: fs.getCaps().maxTextureSize,
        nH: () => !ss.CH,
        resize: (ss, Qs) => {
          fs.setSize(ss, Qs)
        },
        restoreSize: () => {
          fs.setSize(Ts.width, Ts.height), Qs.resize()
        },
        onFrameDrawn: fs => {
          const Ts = () => {
            Qs.Hk && fs()
          };
          return ss.on("afterRender", Ts), () => {
            ss.off("afterRender", Ts)
          }
        }
      }
    }
    var vs = fs(35590);

    function Us(ss, Qs) {
      let {
        width: vs,
        height: Us,
        colouring: Hs
      } = Qs;
      const as = "normals" === Hs,
        Bs = "depth" === Hs;
      return new Promise((Qs => {
        try {
          const Os = (0, Ds.h)();
          if (Os.jH.oO) return "screenshot" !== ss || null !== Hs ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void Qs()) : void(0, ls.f)(Fs(Os), vs, Us).finally(Qs);
          const As = Os.jH.engine,
            Ms = Os.jH.Rm(),
            ys = vs,
            es = Us;
          Promise.all([Promise.all([fs.e(296), fs.e(297), fs.e(273)]).then((() => fs(65123))), Promise.all([fs.e(272), fs.e(271), fs.e(296), fs.e(297), fs.e(294), fs.e(298), fs.e(301), fs.e(635), fs.e(278)]).then((() => fs(65131))), Promise.all([fs.e(272), fs.e(271), fs.e(296), fs.e(297), fs.e(294), fs.e(304), fs.e(298), fs.e(306), fs.e(280)]).then((() => fs(65134))), fs.e(676).then((() => fs(65143))), Promise.all([fs.e(271), fs.e(267)]).then((() => fs(39044))), fs.e(295).then((() => fs(65146))), fs.e(276).then((() => fs(65148)))]).then((Ds => {
            const {
              CreateScreenshotUsingRenderTarget: ls
            } = Ds[1], {
              ShaderMaterial: Fs
            } = Ds[2], {
              ShaderLanguage: vs
            } = Ds[3], {
              rO: Us
            } = Ds[4], {
              registerDevtoolsShader: Hs
            } = Ds[6], Os = vs.GLSL, ns = new Map, Ns = Ms.meshes.filter((ss => ss.material));
            let cs = !1,
              Gs = null;

            function Cs() {
              var ss;
              cs && (cs = !1, (0, Ts.h)(Ms.meshes, !1)), null === (ss = Gs) || void 0 === ss || ss(), Gs = null, Ns.forEach((ss => {
                const Qs = ns.get(ss);
                Qs && (ss.material = Qs)
              }))
            }
            if (as) {
              const ss = [],
                Qs = [];
              Ns.forEach((fs => {
                const Ts = fs.name.toLowerCase(),
                  ws = fs.XV().boundingBox.center,
                  Ds = Ms.activeCamera.position.subtract(ws).length();
                Ts.includes("sky") || Ts.includes("background") || Ts.includes("environment") || Ds > 1e3 ? Qs.push(fs) : ss.push(fs)
              })), Hs("devtoolsNormal", Os);
              const fs = new Fs("normalMaterial", Ms, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: Os
              });
              Hs("devtoolsWhite", Os);
              const Ts = new Fs("whiteMaterial", Ms, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: Os
              });
              ss.forEach((ss => {
                ns.set(ss, ss.material), ss.material = fs
              })), Qs.forEach((ss => {
                ns.set(ss, ss.material), ss.material = Ts
              }))
            } else if (Bs) {
              Hs("devtoolsDepth", Os);
              const ss = Ms.activeCamera.position;
              let Qs = 0,
                fs = 1 / 0;
              Ns.forEach((Ts => {
                const ws = Ts.name.toLowerCase();
                if (ws.includes("sky") || ws.includes("background") || ws.includes("environment")) return;
                const Ds = Ts.XV().boundingBox.center,
                  Ks = Us.TransformCoordinates(Ds, Ts.getWorldMatrix()),
                  ls = ss.subtract(Ks).length();
                ls > 1e3 || (Qs = Math.max(Qs, ls), fs = Math.min(fs, ls))
              }));
              const Ts = Qs - fs;
              Qs += .1 * Ts, fs = Math.max(0, fs - .1 * Ts), console.log(`Depth range: min=${fs.toFixed(2)}, max=${Qs.toFixed(2)}, range=${Ts.toFixed(2)}`), Ts < 1 && (Qs = fs + 10);
              const ws = new Fs("depthMaterial", Ms, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: Os
              });
              ws.setVector3("cameraPosition", ss), ws.setFloat("maxDepth", Qs), ws.setFloat("minDepth", fs), Ns.forEach((ss => {
                ns.set(ss, ss.material), ss.material = ws
              }))
            }
            if ((0, Ts.h)(Ms.meshes, !0), cs = !0, "glb" === ss && (Gs = (0, ws.b)(Ms.meshes)), "screenshot" === ss) {
              let ss = `bloxd-screenshot-${ys}x${es}-${Date.now()}.png`;
              as ? ss = `bloxd-screenshot-normals-${ys}x${es}-${Date.now()}.png` : Bs && (ss = `bloxd-screenshot-depth-${ys}x${es}-${Date.now()}.png`), ls(As, Ms.activeCamera, {
                width: ys,
                height: es
              }, (function(fs) {
                Cs(), fetch(fs).then((function(ss) {
                  return ss.blob()
                })).then((function(fs) {
                  (0, Ks.downloadBlob)(fs, ss), Qs()
                })).catch((function(ss) {
                  console.error("Error processing screenshot:", ss), Qs()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), Cs(), Qs()
              }))
            } else {
              let ss = "qA";
              as ? ss = "scene-normals" : Bs && (ss = "scene-depth"), as || Bs ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: ss
                  } = await Promise.all([fs.e(272), fs.e(271), fs.e(296), fs.e(297), fs.e(294), fs.e(304), fs.e(303), fs.e(279)]).then((() => fs(42650))), {
                    Color3: Qs
                  } = await Promise.all([fs.e(272), fs.e(275)]).then((() => fs(39164))), Ts = [], ws = [];
                  if (Ns.forEach((ss => {
                      const Qs = ss.name.toLowerCase(),
                        fs = ss.XV().boundingBox.center,
                        Ds = Ms.activeCamera.position.subtract(fs).length();
                      Qs.includes("sky") || Qs.includes("background") || Qs.includes("environment") || Ds > 1e3 ? ws.push(ss) : Ts.push(ss)
                    })), as) Ts.forEach(((fs, Ts) => {
                    const ws = fs.getVerticesData("normal");
                    if (ws) {
                      const Ds = [];
                      for (let ss = 0; ss < ws.length; ss += 3) {
                        const Qs = Math.abs(ws[ss]),
                          fs = Math.abs(ws[ss + 1]),
                          Ts = Math.abs(ws[ss + 2]);
                        Ds.push(Qs, fs, Ts, 1)
                      }
                      fs.setVerticesData("color", Ds);
                      const Ks = new ss(`vertexColorMat_${Ts}`, Ms);
                      Ks.disableLighting = !0, Ks.emissiveColor = new Qs(1, 1, 1), Ks.specularColor = new Qs(0, 0, 0), fs.material = Ks
                    }
                  })), ws.forEach(((fs, Ts) => {
                    const ws = fs.getVerticesData("position");
                    if (ws) {
                      const Ds = [],
                        Ks = ws.length / 3;
                      for (let ss = 0; ss < Ks; ss++) Ds.push(1, 1, 1, 1);
                      fs.setVerticesData("color", Ds);
                      const ls = new ss(`whiteMat_${Ts}`, Ms);
                      ls.disableLighting = !0, ls.emissiveColor = new Qs(1, 1, 1), ls.specularColor = new Qs(0, 0, 0), fs.material = ls
                    }
                  }));
                  else if (Bs) {
                    const fs = Ms.activeCamera.position;
                    let ws = 0,
                      Ds = 1 / 0;
                    Ts.forEach((ss => {
                      const Qs = ss.XV().boundingBox.center,
                        Ts = Us.TransformCoordinates(Qs, ss.getWorldMatrix()),
                        Ks = fs.subtract(Ts).length();
                      ws = Math.max(ws, Ks), Ds = Math.min(Ds, Ks)
                    }));
                    const Ks = ws - Ds;
                    ws += .1 * Ks, Ds = Math.max(0, Ds - .1 * Ks), Ks < 1 && (ws = Ds + 10), Ns.forEach(((Ts, Ks) => {
                      const ls = Ts.name.toLowerCase(),
                        Fs = Ts.XV().boundingBox.center,
                        vs = Us.TransformCoordinates(Fs, Ts.getWorldMatrix()),
                        Hs = fs.subtract(vs).length();
                      if (!(ls.includes("sky") || ls.includes("background") || ls.includes("environment") || Hs > 1e3)) {
                        const fs = 1 - Math.min(Math.max((Hs - Ds) / (ws - Ds), 0), 1),
                          ls = new ss(`depthMat_${Ks}`, Ms);
                        ls.diffuseColor = new Qs(fs, fs, fs), ls.specularColor = new Qs(0, 0, 0), Ts.material = ls
                      }
                    }))
                  }
                })().then((() => Promise.all([fs.e(272), fs.e(271), fs.e(296), fs.e(297), fs.e(294), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(306), fs.e(316), fs.e(635), fs.e(285), fs.e(305), fs.e(270)]).then((() => fs(65157))))).then((Qs => Qs.GLTF2Export.GLBAsync(Ms, ss))).then((ss => {
                  Cs(), ss.downloadFiles(), Qs()
                })).catch((ss => {
                  console.error("Error exporting GLB:", ss), Cs(), Qs()
                }))
              }), 100) : Promise.all([fs.e(272), fs.e(271), fs.e(296), fs.e(297), fs.e(294), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(306), fs.e(316), fs.e(635), fs.e(285), fs.e(305), fs.e(270)]).then((() => fs(65157))).then((fs => {
                fs.GLTF2Export.GLBAsync(Ms, ss).then((ss => {
                  Cs(), ss.downloadFiles(), Qs()
                })).catch((ss => {
                  console.error("Error exporting GLB:", ss), Cs(), Qs()
                }))
              })).catch((ss => {
                console.error("Error importing serializers:", ss), Cs(), Qs()
              }))
            }
          })).catch((ss => {
            console.error("Error downloading the scene:", ss), Qs()
          }))
        } catch (Os) {
          console.error("Error taking screenshot:", Os), Qs()
        }
      }))
    }
    const Hs = new class {
      constructor() {
        this.tools = vs.ALL_DEV_TOOLS
      }
      downloadScene(ss, Qs) {
        return Us(ss, Qs)
      }
      async setAmbientLightIntensity(ss) {
        const {
          Color3: Qs
        } = await Promise.all([fs.e(272), fs.e(275)]).then((() => fs(39164)));
        (0, Ds.h)().jH.Rm().ambientColor = Qs.FromArray([ss, ss, ss])
      }
      capturePhoto(ss, Qs, fs) {
        return function(ss, Qs, fs, Ts) {
          return (0, ls.c)(Fs(ss), Qs, fs, Ts)
        }((0, Ds.h)(), ss, Qs, fs)
      }
      snapshotNextFrame() {
        return (0, ls.j)(Fs((0, Ds.h)()))
      }
    }
  },
  43218: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      f: () => vs,
      j: () => Fs
    });
    var Ts = fs(1932);
    const ws = 33177600,
      Ds = 3e4;
    let Ks = !1;

    function ls(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: ls = 1,
        type: Fs = "image/png",
        quality: vs
      } = Ts;
      return ss.nH() ? Ks ? Promise.reject(new Error("A screenshot is already being taken")) : (Ks = !0, new Promise(((Ts, Us) => {
        let Hs, as = 2,
          Bs = null;
        const Os = () => {
          var Qs;
          Ks = !1, null === (Qs = Bs) || void 0 === Qs || Qs(), clearTimeout(Hs);
          try {
            ss.restoreSize()
          } catch (fs) {
            console.error("A screenshot couldn't size the canvas back", fs)
          }
        };
        Hs = setTimeout((() => {
          Os(), Us(new Error("No frame was drawn to capture"))
        }), Ds);
        try {
          const Ts = function(ss, Qs, fs) {
            const Ts = Math.max(1, ss),
              Ds = Math.max(1, Qs),
              Ks = Math.min(1, fs / Math.max(Ts, Ds), Math.sqrt(ws / (Ts * Ds)));
            return {
              width: Math.max(1, Math.floor(Ts * Ks)),
              height: Math.max(1, Math.floor(Ds * Ks))
            }
          }(Qs, fs, ss.maxTextureSize);
          ss.resize(Ts.width, Ts.height, ls * Ts.width / Math.max(1, Qs))
        } catch (As) {
          return Os(), void Us(As)
        }
        Bs = ss.onFrameDrawn((() => {
          if (as--, as > 0) return;
          const {
            canvas: Qs
          } = ss, fs = {
            width: Qs.width,
            height: Qs.height
          };
          try {
            "toBlob" in Qs ? Qs.toBlob((ss => {
              ss ? Ts({
                blob: ss,
                ...fs
              }) : Us(new Error("The canvas gave no image"))
            }), Fs, vs) : Qs.convertToBlob({
              type: Fs,
              quality: vs
            }).then((ss => {
              Ts({
                blob: ss,
                ...fs
              })
            }), Us)
          } catch (As) {
            Us(As)
          } finally {
            Os()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function Fs(ss) {
      return ss.nH() ? new Promise(((Qs, fs) => {
        let Ts;
        const ws = ss.onFrameDrawn((() => {
          ws(), clearTimeout(Ts), createImageBitmap(ss.canvas).then(Qs, fs)
        }));
        Ts = setTimeout((() => {
          ws(), fs(new Error("No frame was drawn to take"))
        }), Ds)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function vs(ss, Qs, fs) {
      try {
        const ws = await ls(ss, Qs, fs);
        (0, Ts.c)(ws.blob, `bloxd-screenshot-${ws.width}x${ws.height}-${Date.now()}.png`)
      } catch (ws) {
        console.error("Error taking screenshot:", ws)
      }
    }
  },
  39441: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      h: () => ls,
      k: () => Ks
    });
    var Ts = fs(39432),
      ws = fs(39446);
    let Ds = 0;

    function Ks(ss, Qs) {
      const fs = ss;
      fs._noaFaceGroups = null !== Qs && void 0 !== Qs ? Qs : null, fs._noaFaceEpoch = -1, fs._noaFaceMask = -1, fs._noaFaceCount = -1, fs._noaFaceMaterial = null;
      const Ts = ss.Zk;
      Ts && 1 === Ts.length && (Ts[0].indexStart = 0, Ts[0].indexCount = ss.getTotalIndices())
    }

    function ls(ss, Qs) {
      if (Qs) {
        Ds++;
        for (const Qs of ss) {
          const ss = Qs._noaFaceGroups;
          ss && Ks(Qs, ss)
        }
      } else Ds = Math.max(0, Ds - 1)
    }

    function Fs(ss, Qs, fs) {
      let ws = -1,
        Ds = 0;
      for (let Ks = 0; Ks < Ts.g; Ks++) {
        const fs = ss[Ks],
          ls = ss[Ks + 1];
        ls > fs && Qs & 1 << Ts.c[Ks] && (ws < 0 && (ws = fs), Ds = ls)
      }
      return ws < 0 ? (fs[0] = 0, fs[1] = 0, 0) : (fs[0] = ws, fs[1] = Ds - ws, Ds - ws)
    }
    class vs {
      constructor(ss, Qs) {
        this.BH = ss, this.engine = Qs, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(ss, Qs) {
        if (!Qs) return;
        const fs = Qs.getProjectionMatrix().m,
          Ks = 0 === Ds && 0 === fs[15],
          ls = Qs.globalPosition,
          {
            engine: vs
          } = this,
          Us = Ks ? (0, ws.c)(fs, vs.getRenderWidth(), vs.getRenderHeight()) : 0;
        ls.x === this.eyeX && ls.y === this.eyeY && ls.z === this.eyeZ && Us === this.focalPx && Ks === this.culling || (this.epoch++, this.eyeX = ls.x, this.eyeY = ls.y, this.eyeZ = ls.z, this.focalPx = Us, this.culling = Ks);
        const {
          epoch: Hs,
          range: as
        } = this, Bs = this.BH / 2, Os = Bs * Math.sqrt(3), As = ss.data, Ms = ss.length;
        let ys = 0;
        for (let Ds = 0; Ds < Ms; Ds++) {
          const ss = As[Ds],
            Qs = ss._noaFaceGroups;
          if (Qs && (ss._noaFaceEpoch !== Hs || ss._noaFaceMaterial !== ss.material)) {
            ss._noaFaceEpoch = Hs, ss._noaFaceMaterial = ss.material;
            const fs = ss.Zk,
              Ds = fs && 1 === fs.length ? fs[0] : null;
            let vs = -1;
            if (Ks && Ds && (0, Ts.p)(ss.material)) {
              const fs = ss.position,
                Ts = ls.x - fs.x,
                Ds = ls.y - fs.y,
                Ks = ls.z - fs.z,
                Fs = Ts - Bs,
                Hs = Ds - Bs,
                as = Ks - Bs,
                As = Math.sqrt(Fs * Fs + Hs * Hs + as * as) + Os;
              vs = (0, ws.f)(Qs, Ts, Ds, Ks, (0, ws.d)(As, Us))
            }
            if (Ds && vs !== ss._noaFaceMask) {
              ss._noaFaceMask = vs;
              let fs = 0,
                ws = Qs[Ts.g]; - 1 !== vs && (ws = Fs(Qs, vs, as), fs = as[0]), ss._noaFaceCount = ws, Ds.indexStart = 6 * fs, Ds.indexCount = 6 * ws, Ds.setBoundingInfo(ss.XV())
            }
          }
          Qs && 0 === ss._noaFaceCount || (As[ys++] = ss)
        }
        ss.length = ys
      }
    }
  },
  39420: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Fs,
      d: () => ls
    });
    const Ts = new WeakSet;
    let ws = 0;
    const Ds = new Set;

    function Ks(ss, Qs) {
      ss._data = Qs
    }

    function ls(ss) {
      var Qs, fs;
      (null !== (Qs = null === (fs = ss.getBuffer()) || void 0 === fs ? void 0 : fs.gH) && void 0 !== Qs ? Qs : 0) > 0 && (Ts.add(ss), 0 === ws ? Ks(ss, null) : Ds.add(ss))
    }

    function Fs(ss) {
      ws++;
      for (const fs of function(ss) {
          const Qs = new Set;
          for (const ws of ss) {
            const ss = ws.geometry;
            for (const ws of Object.values(null !== (fs = null === ss || void 0 === ss ? void 0 : ss.getVertexBuffers()) && void 0 !== fs ? fs : {})) {
              var fs;
              const ss = ws.getWrapperBuffer();
              Ts.has(ss) && Qs.add(ss)
            }
          }
          return Qs
        }(ss)) fs.getData() || vs(fs), Ds.add(fs);
      let Qs = !0;
      return () => {
        if (Qs && (Qs = !1, ws--, 0 === ws)) {
          for (const ss of Ds) Ks(ss, null);
          Ds.clear()
        }
      }
    }

    function vs(ss) {
      const Qs = ss.getBuffer();
      if (!Qs || !(Qs.gH > 0)) return;
      const fs = ss._engine,
        Ts = new Uint8Array(Qs.gH);
      fs.bindArrayBuffer(Qs), fs._gl.getBufferSubData(fs._gl.ARRAY_BUFFER, 0, Ts), fs._resetVertexBufferBinding(), Ks(ss, Ts)
    }
  },
  39432: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      g: () => Ds,
      h: () => Fs,
      i: () => Ts,
      k: () => ls,
      n: () => ws,
      p: () => vs
    });
    const Ts = 6,
      ws = [0, 2, 4, 1, 3, 5, 0, 2],
      Ds = 6,
      Ks = [1, 0, 3, 2, 5, 4];
    for (let Us = Ds; Us < ws.length; Us++)
      if (ws[Us] !== ws[Us - Ds]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const ls = ws.length + 1,
      Fs = (() => {
        const ss = [];
        for (let Qs = 0; Qs < Ds; Qs++) ss[ws[Qs]] = Qs;
        return ss
      })();

    function vs(ss) {
      return !!ss && ss.backFaceCulling && (0 === ss.transparencyMode || 1 === ss.transparencyMode)
    }
  },
  39446: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      d: () => Fs,
      e: () => Us,
      f: () => vs,
      i: () => Os
    });
    var Ts = fs(39432);
    const ws = 1 / 16,
      Ds = 1 / 64,
      Ks = 2048;
    Ts.i;

    function ls(ss, Qs, fs) {
      return Math.min(Math.abs(ss[0] * Qs), Math.abs(ss[5] * fs)) / 2
    }

    function Fs(ss, Qs) {
      return ws + Ds * ss * ss / Qs
    }

    function vs(ss, Qs, fs, ws, Ds) {
      const Ks = Ts.k;
      return Us(ss[Ks], ss[Ks + 1], ss[Ks + 2], ss[Ks + 3], ss[Ks + 4], ss[Ks + 5], Qs, fs, ws, Ds)
    }

    function Us(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
      return (Ks <= ss - vs ? 0 : 1) | (Ks >= Qs + vs ? 0 : 2) | (ls <= fs - vs ? 0 : 4) | (ls >= Ts + vs ? 0 : 8) | (Fs <= ws - vs ? 0 : 16) | (Fs >= Ds + vs ? 0 : 32)
    }
    const Hs = (() => {
        const ss = [];
        for (let Qs = 0; Qs < Ts.n.length; Qs++) {
          let fs = 0;
          for (let ws = Qs + 1; ws <= Ts.n.length; ws++) {
            const Ds = 1 << Ts.n[ws - 1];
            if (fs & Ds) break;
            fs |= Ds, ss.push({
              start: Qs,
              end: ws,
              jQ: fs
            })
          }
        }
        return ss
      })(),
      as = [];

    function Bs(ss, Qs) {
      const fs = Ts.h[Qs];
      return ss[fs + 1] - ss[fs]
    }

    function Os(ss, Qs, fs) {
      let ws = 0;
      for (let Ks = 0; Ks < Ts.i; Ks++) Bs(ss, Ks) > 0 && (ws |= 1 << Ks);
      if (0 === (Qs &= ws)) return 0;
      if (Qs === ws) return fs[0] = 0, fs[1] = ss[Ts.g], 1;
      let Ds = null,
        ls = 1 / 0;
      for (const vs of function(ss) {
          let Qs = as[ss];
          if (Qs) return Qs;
          const fs = new Map,
            Ts = (ss, Qs) => {
              const Ts = 4 * ss + Qs.length / 2;
              fs.has(Ts) || fs.set(Ts, {
                jQ: ss,
                windows: Qs
              })
            };
          for (const Ds of Hs)
            if ((Ds.jQ & ss) === ss && Ts(Ds.jQ, [Ds.start, Ds.end]), 0 !== (Ds.jQ & ss))
              for (const Qs of Hs) Qs.start < Ds.end || 0 !== (Ds.jQ & Qs.jQ) || 0 === (Qs.jQ & ss) || ((Ds.jQ | Qs.jQ) & ss) !== ss || Ts(Ds.jQ | Qs.jQ, [Ds.start, Ds.end, Qs.start, Qs.end]);
          const ws = [...fs.values()];
          return Qs = ws.filter((ss => !ws.some((Qs => Qs !== ss && (Qs.jQ & ss.jQ) === Qs.jQ && Qs.windows.length <= ss.windows.length)))), as[ss] = Qs, Qs
        }(Qs)) {
        let fs = (vs.windows.length / 2 - 1) * Ks;
        const Fs = vs.jQ & ~Qs & ws;
        for (let Qs = 0; Qs < Ts.i; Qs++) Fs & 1 << Qs && (fs += Bs(ss, Qs));
        fs < ls && (Ds = vs, ls = fs)
      }
      const Fs = Ds.windows;
      for (let Ts = 0; Ts < Fs.length; Ts += 2) {
        const Qs = ss[Fs[Ts]];
        fs[Ts] = Qs, fs[Ts + 1] = ss[Fs[Ts + 1]] - Qs
      }
      return Fs.length / 2
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);