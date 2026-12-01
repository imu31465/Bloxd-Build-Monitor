export const id = 277;
export const ids = [277];
export const modules = {
  43648: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      noaDevTools: () => ox
    });
    var rx = Ox(39817),
      Kx = Ox(39795),
      hx = Ox(2650),
      cx = Ox(2082),
      Jx = Ox(43579);

    function tx(xx) {
      const {
        yo: Hx
      } = xx, Ox = Hx.engine, rx = {
        width: Ox.getRenderWidth(),
        height: Ox.getRenderHeight()
      };
      return {
        canvas: Ox.getRenderingCanvas(),
        maxTextureSize: Ox.getCaps().maxTextureSize,
        Bo: () => !xx.vo,
        resize: (xx, Hx) => {
          Ox.setSize(xx, Hx)
        },
        restoreSize: () => {
          Ox.setSize(rx.width, rx.height), Hx.resize()
        },
        onFrameDrawn: Ox => {
          const rx = () => {
            Hx.aG && Ox()
          };
          return xx.on("afterRender", rx), () => {
            xx.off("afterRender", rx)
          }
        }
      }
    }
    var Sx = Ox(35840);

    function Dx(xx, Hx) {
      let {
        width: Sx,
        height: Dx,
        colouring: ox
      } = Hx;
      const ix = "normals" === ox,
        Xx = "depth" === ox;
      return new Promise((Hx => {
        try {
          const Ix = (0, hx.f)();
          if (Ix.yo.Yj) return "screenshot" !== xx || null !== ox ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void Hx()) : void(0, Jx.f)(tx(Ix), Sx, Dx).finally(Hx);
          const jx = Ix.yo.engine,
            Nx = Ix.yo.qL(),
            Ax = Sx,
            fx = Dx;
          Promise.all([Promise.all([Ox.e(296), Ox.e(297), Ox.e(273)]).then((() => Ox(65459))), Promise.all([Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(297), Ox.e(294), Ox.e(298), Ox.e(301), Ox.e(635), Ox.e(278)]).then((() => Ox(65464))), Promise.all([Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(297), Ox.e(294), Ox.e(304), Ox.e(298), Ox.e(306), Ox.e(280)]).then((() => Ox(65467))), Ox.e(676).then((() => Ox(65469))), Promise.all([Ox.e(271), Ox.e(267)]).then((() => Ox(39424))), Ox.e(295).then((() => Ox(65476))), Ox.e(276).then((() => Ox(65480)))]).then((hx => {
            const {
              CreateScreenshotUsingRenderTarget: Jx
            } = hx[1], {
              ShaderMaterial: tx
            } = hx[2], {
              ShaderLanguage: Sx
            } = hx[3], {
              hj: Dx
            } = hx[4], {
              registerDevtoolsShader: ox
            } = hx[6], Ix = Sx.GLSL, Tx = new Map, ax = Nx.meshes.filter((xx => xx.material));
            let Px = !1,
              zx = null;

            function Wx() {
              var xx;
              Px && (Px = !1, (0, rx.h)(Nx.meshes, !1)), null === (xx = zx) || void 0 === xx || xx(), zx = null, ax.forEach((xx => {
                const Hx = Tx.get(xx);
                Hx && (xx.material = Hx)
              }))
            }
            if (ix) {
              const xx = [],
                Hx = [];
              ax.forEach((Ox => {
                const rx = Ox.name.toLowerCase(),
                  Kx = Ox.Kw().boundingBox.center,
                  hx = Nx.activeCamera.position.subtract(Kx).length();
                rx.includes("sky") || rx.includes("background") || rx.includes("environment") || hx > 1e3 ? Hx.push(Ox) : xx.push(Ox)
              })), ox("devtoolsNormal", Ix);
              const Ox = new tx("normalMaterial", Nx, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: Ix
              });
              ox("devtoolsWhite", Ix);
              const rx = new tx("whiteMaterial", Nx, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: Ix
              });
              xx.forEach((xx => {
                Tx.set(xx, xx.material), xx.material = Ox
              })), Hx.forEach((xx => {
                Tx.set(xx, xx.material), xx.material = rx
              }))
            } else if (Xx) {
              ox("devtoolsDepth", Ix);
              const xx = Nx.activeCamera.position;
              let Hx = 0,
                Ox = 1 / 0;
              ax.forEach((rx => {
                const Kx = rx.name.toLowerCase();
                if (Kx.includes("sky") || Kx.includes("background") || Kx.includes("environment")) return;
                const hx = rx.Kw().boundingBox.center,
                  cx = Dx.TransformCoordinates(hx, rx.getWorldMatrix()),
                  Jx = xx.subtract(cx).length();
                Jx > 1e3 || (Hx = Math.max(Hx, Jx), Ox = Math.min(Ox, Jx))
              }));
              const rx = Hx - Ox;
              Hx += .1 * rx, Ox = Math.max(0, Ox - .1 * rx), console.log(`Depth range: min=${Ox.toFixed(2)}, max=${Hx.toFixed(2)}, range=${rx.toFixed(2)}`), rx < 1 && (Hx = Ox + 10);
              const Kx = new tx("depthMaterial", Nx, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: Ix
              });
              Kx.setVector3("cameraPosition", xx), Kx.setFloat("maxDepth", Hx), Kx.setFloat("minDepth", Ox), ax.forEach((xx => {
                Tx.set(xx, xx.material), xx.material = Kx
              }))
            }
            if ((0, rx.h)(Nx.meshes, !0), Px = !0, "glb" === xx && (zx = (0, Kx.e)(Nx.meshes)), "screenshot" === xx) {
              let xx = `bloxd-screenshot-${Ax}x${fx}-${Date.now()}.png`;
              ix ? xx = `bloxd-screenshot-normals-${Ax}x${fx}-${Date.now()}.png` : Xx && (xx = `bloxd-screenshot-depth-${Ax}x${fx}-${Date.now()}.png`), Jx(jx, Nx.activeCamera, {
                width: Ax,
                height: fx
              }, (function(Ox) {
                Wx(), fetch(Ox).then((function(xx) {
                  return xx.blob()
                })).then((function(Ox) {
                  (0, cx.downloadBlob)(Ox, xx), Hx()
                })).catch((function(xx) {
                  console.error("Error processing screenshot:", xx), Hx()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), Wx(), Hx()
              }))
            } else {
              let xx = "oN";
              ix ? xx = "scene-normals" : Xx && (xx = "scene-depth"), ix || Xx ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: xx
                  } = await Promise.all([Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(297), Ox.e(294), Ox.e(304), Ox.e(303), Ox.e(279)]).then((() => Ox(43021))), {
                    Color3: Hx
                  } = await Promise.all([Ox.e(272), Ox.e(275)]).then((() => Ox(39549))), rx = [], Kx = [];
                  if (ax.forEach((xx => {
                      const Hx = xx.name.toLowerCase(),
                        Ox = xx.Kw().boundingBox.center,
                        hx = Nx.activeCamera.position.subtract(Ox).length();
                      Hx.includes("sky") || Hx.includes("background") || Hx.includes("environment") || hx > 1e3 ? Kx.push(xx) : rx.push(xx)
                    })), ix) rx.forEach(((Ox, rx) => {
                    const Kx = Ox.getVerticesData("normal");
                    if (Kx) {
                      const hx = [];
                      for (let xx = 0; xx < Kx.length; xx += 3) {
                        const Hx = Math.abs(Kx[xx]),
                          Ox = Math.abs(Kx[xx + 1]),
                          rx = Math.abs(Kx[xx + 2]);
                        hx.push(Hx, Ox, rx, 1)
                      }
                      Ox.setVerticesData("color", hx);
                      const cx = new xx(`vertexColorMat_${rx}`, Nx);
                      cx.disableLighting = !0, cx.emissiveColor = new Hx(1, 1, 1), cx.specularColor = new Hx(0, 0, 0), Ox.material = cx
                    }
                  })), Kx.forEach(((Ox, rx) => {
                    const Kx = Ox.getVerticesData("position");
                    if (Kx) {
                      const hx = [],
                        cx = Kx.length / 3;
                      for (let xx = 0; xx < cx; xx++) hx.push(1, 1, 1, 1);
                      Ox.setVerticesData("color", hx);
                      const Jx = new xx(`whiteMat_${rx}`, Nx);
                      Jx.disableLighting = !0, Jx.emissiveColor = new Hx(1, 1, 1), Jx.specularColor = new Hx(0, 0, 0), Ox.material = Jx
                    }
                  }));
                  else if (Xx) {
                    const Ox = Nx.activeCamera.position;
                    let Kx = 0,
                      hx = 1 / 0;
                    rx.forEach((xx => {
                      const Hx = xx.Kw().boundingBox.center,
                        rx = Dx.TransformCoordinates(Hx, xx.getWorldMatrix()),
                        cx = Ox.subtract(rx).length();
                      Kx = Math.max(Kx, cx), hx = Math.min(hx, cx)
                    }));
                    const cx = Kx - hx;
                    Kx += .1 * cx, hx = Math.max(0, hx - .1 * cx), cx < 1 && (Kx = hx + 10), ax.forEach(((rx, cx) => {
                      const Jx = rx.name.toLowerCase(),
                        tx = rx.Kw().boundingBox.center,
                        Sx = Dx.TransformCoordinates(tx, rx.getWorldMatrix()),
                        ox = Ox.subtract(Sx).length();
                      if (!(Jx.includes("sky") || Jx.includes("background") || Jx.includes("environment") || ox > 1e3)) {
                        const Ox = 1 - Math.min(Math.max((ox - hx) / (Kx - hx), 0), 1),
                          Jx = new xx(`depthMat_${cx}`, Nx);
                        Jx.diffuseColor = new Hx(Ox, Ox, Ox), Jx.specularColor = new Hx(0, 0, 0), rx.material = Jx
                      }
                    }))
                  }
                })().then((() => Promise.all([Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(297), Ox.e(294), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(306), Ox.e(316), Ox.e(635), Ox.e(285), Ox.e(305), Ox.e(270)]).then((() => Ox(65486))))).then((Hx => Hx.GLTF2Export.GLBAsync(Nx, xx))).then((xx => {
                  Wx(), xx.downloadFiles(), Hx()
                })).catch((xx => {
                  console.error("Error exporting GLB:", xx), Wx(), Hx()
                }))
              }), 100) : Promise.all([Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(297), Ox.e(294), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(306), Ox.e(316), Ox.e(635), Ox.e(285), Ox.e(305), Ox.e(270)]).then((() => Ox(65486))).then((Ox => {
                Ox.GLTF2Export.GLBAsync(Nx, xx).then((xx => {
                  Wx(), xx.downloadFiles(), Hx()
                })).catch((xx => {
                  console.error("Error exporting GLB:", xx), Wx(), Hx()
                }))
              })).catch((xx => {
                console.error("Error importing serializers:", xx), Wx(), Hx()
              }))
            }
          })).catch((xx => {
            console.error("Error downloading the scene:", xx), Hx()
          }))
        } catch (Ix) {
          console.error("Error taking screenshot:", Ix), Hx()
        }
      }))
    }
    const ox = new class {
      constructor() {
        this.tools = Sx.ALL_DEV_TOOLS
      }
      downloadScene(xx, Hx) {
        return Dx(xx, Hx)
      }
      async setAmbientLightIntensity(xx) {
        const {
          Color3: Hx
        } = await Promise.all([Ox.e(272), Ox.e(275)]).then((() => Ox(39549)));
        (0, hx.f)().yo.qL().ambientColor = Hx.FromArray([xx, xx, xx])
      }
      capturePhoto(xx, Hx, Ox) {
        return function(xx, Hx, Ox, rx) {
          return (0, Jx.d)(tx(xx), Hx, Ox, rx)
        }((0, hx.f)(), xx, Hx, Ox)
      }
      snapshotNextFrame() {
        return (0, Jx.i)(tx((0, hx.f)()))
      }
    }
  },
  43579: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx,
      f: () => Sx,
      i: () => tx
    });
    var rx = Ox(2098);
    const Kx = 33177600,
      hx = 3e4;
    let cx = !1;

    function Jx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Jx = 1,
        type: tx = "image/png",
        quality: Sx
      } = rx;
      return xx.Bo() ? cx ? Promise.reject(new Error("A screenshot is already being taken")) : (cx = !0, new Promise(((rx, Dx) => {
        let ox, ix = 2,
          Xx = null;
        const Ix = () => {
          var Hx;
          cx = !1, null === (Hx = Xx) || void 0 === Hx || Hx(), clearTimeout(ox);
          try {
            xx.restoreSize()
          } catch (Ox) {
            console.error("A screenshot couldn't size the canvas back", Ox)
          }
        };
        ox = setTimeout((() => {
          Ix(), Dx(new Error("No frame was drawn to capture"))
        }), hx);
        try {
          const rx = function(xx, Hx, Ox) {
            const rx = Math.max(1, xx),
              hx = Math.max(1, Hx),
              cx = Math.min(1, Ox / Math.max(rx, hx), Math.sqrt(Kx / (rx * hx)));
            return {
              width: Math.max(1, Math.floor(rx * cx)),
              height: Math.max(1, Math.floor(hx * cx))
            }
          }(Hx, Ox, xx.maxTextureSize);
          xx.resize(rx.width, rx.height, Jx * rx.width / Math.max(1, Hx))
        } catch (jx) {
          return Ix(), void Dx(jx)
        }
        Xx = xx.onFrameDrawn((() => {
          if (ix--, ix > 0) return;
          const {
            canvas: Hx
          } = xx, Ox = {
            width: Hx.width,
            height: Hx.height
          };
          try {
            "toBlob" in Hx ? Hx.toBlob((xx => {
              xx ? rx({
                blob: xx,
                ...Ox
              }) : Dx(new Error("The canvas gave no image"))
            }), tx, Sx) : Hx.convertToBlob({
              type: tx,
              quality: Sx
            }).then((xx => {
              rx({
                blob: xx,
                ...Ox
              })
            }), Dx)
          } catch (jx) {
            Dx(jx)
          } finally {
            Ix()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function tx(xx) {
      return xx.Bo() ? new Promise(((Hx, Ox) => {
        let rx;
        const Kx = xx.onFrameDrawn((() => {
          Kx(), clearTimeout(rx), createImageBitmap(xx.canvas).then(Hx, Ox)
        }));
        rx = setTimeout((() => {
          Kx(), Ox(new Error("No frame was drawn to take"))
        }), hx)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function Sx(xx, Hx, Ox) {
      try {
        const Kx = await Jx(xx, Hx, Ox);
        (0, rx.e)(Kx.blob, `bloxd-screenshot-${Kx.width}x${Kx.height}-${Date.now()}.png`)
      } catch (Kx) {
        console.error("Error taking screenshot:", Kx)
      }
    }
  },
  39817: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Sx,
      h: () => Jx,
      j: () => cx
    });
    var rx = Ox(39809),
      Kx = Ox(39822);
    let hx = 0;

    function cx(xx, Hx) {
      const Ox = xx;
      Ox._noaFaceGroups = null !== Hx && void 0 !== Hx ? Hx : null, Ox._noaFaceEpoch = -1, Ox._noaFaceMask = -1, Ox._noaFaceCount = -1, Ox._noaFaceMaterial = null;
      const rx = xx.YG;
      rx && 1 === rx.length && (rx[0].indexStart = 0, rx[0].indexCount = xx.getTotalIndices())
    }

    function Jx(xx, Hx) {
      if (Hx) {
        hx++;
        for (const Hx of xx) {
          const xx = Hx._noaFaceGroups;
          xx && cx(Hx, xx)
        }
      } else hx = Math.max(0, hx - 1)
    }

    function tx(xx, Hx, Ox) {
      let Kx = -1,
        hx = 0;
      for (let cx = 0; cx < rx.e; cx++) {
        const Ox = xx[cx],
          Jx = xx[cx + 1];
        Jx > Ox && Hx & 1 << rx.c[cx] && (Kx < 0 && (Kx = Ox), hx = Jx)
      }
      return Kx < 0 ? (Ox[0] = 0, Ox[1] = 0, 0) : (Ox[0] = Kx, Ox[1] = hx - Kx, hx - Kx)
    }
    class Sx {
      constructor(xx, Hx) {
        this.Ro = xx, this.engine = Hx, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(xx, Hx) {
        if (!Hx) return;
        const Ox = Hx.getProjectionMatrix().m,
          cx = 0 === hx && 0 === Ox[15],
          Jx = Hx.globalPosition,
          {
            engine: Sx
          } = this,
          Dx = cx ? (0, Kx.d)(Ox, Sx.getRenderWidth(), Sx.getRenderHeight()) : 0;
        Jx.x === this.eyeX && Jx.y === this.eyeY && Jx.z === this.eyeZ && Dx === this.focalPx && cx === this.culling || (this.epoch++, this.eyeX = Jx.x, this.eyeY = Jx.y, this.eyeZ = Jx.z, this.focalPx = Dx, this.culling = cx);
        const {
          epoch: ox,
          range: ix
        } = this, Xx = this.Ro / 2, Ix = Xx * Math.sqrt(3), jx = xx.data, Nx = xx.length;
        let Ax = 0;
        for (let hx = 0; hx < Nx; hx++) {
          const xx = jx[hx],
            Hx = xx._noaFaceGroups;
          if (Hx && (xx._noaFaceEpoch !== ox || xx._noaFaceMaterial !== xx.material)) {
            xx._noaFaceEpoch = ox, xx._noaFaceMaterial = xx.material;
            const Ox = xx.YG,
              hx = Ox && 1 === Ox.length ? Ox[0] : null;
            let Sx = -1;
            if (cx && hx && (0, rx.p)(xx.material)) {
              const Ox = xx.position,
                rx = Jx.x - Ox.x,
                hx = Jx.y - Ox.y,
                cx = Jx.z - Ox.z,
                tx = rx - Xx,
                ox = hx - Xx,
                ix = cx - Xx,
                jx = Math.sqrt(tx * tx + ox * ox + ix * ix) + Ix;
              Sx = (0, Kx.p)(Hx, rx, hx, cx, (0, Kx.h)(jx, Dx))
            }
            if (hx && Sx !== xx._noaFaceMask) {
              xx._noaFaceMask = Sx;
              let Ox = 0,
                Kx = Hx[rx.e]; - 1 !== Sx && (Kx = tx(Hx, Sx, ix), Ox = ix[0]), xx._noaFaceCount = Kx, hx.indexStart = 6 * Ox, hx.indexCount = 6 * Kx, hx.setBoundingInfo(xx.Kw())
            }
          }
          Hx && 0 === xx._noaFaceCount || (jx[Ax++] = xx)
        }
        xx.length = Ax
      }
    }
  },
  39795: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx,
      g: () => Jx
    });
    const rx = new WeakSet;
    let Kx = 0;
    const hx = new Set;

    function cx(xx, Hx) {
      xx._data = Hx
    }

    function Jx(xx) {
      var Hx, Ox;
      (null !== (Hx = null === (Ox = xx.getBuffer()) || void 0 === Ox ? void 0 : Ox.ji) && void 0 !== Hx ? Hx : 0) > 0 && (rx.add(xx), 0 === Kx ? cx(xx, null) : hx.add(xx))
    }

    function tx(xx) {
      Kx++;
      for (const Ox of function(xx) {
          const Hx = new Set;
          for (const Kx of xx) {
            const xx = Kx.geometry;
            for (const Kx of Object.values(null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.getVertexBuffers()) && void 0 !== Ox ? Ox : {})) {
              var Ox;
              const xx = Kx.getWrapperBuffer();
              rx.has(xx) && Hx.add(xx)
            }
          }
          return Hx
        }(xx)) Ox.getData() || Sx(Ox), hx.add(Ox);
      let Hx = !0;
      return () => {
        if (Hx && (Hx = !1, Kx--, 0 === Kx)) {
          for (const xx of hx) cx(xx, null);
          hx.clear()
        }
      }
    }

    function Sx(xx) {
      const Hx = xx.getBuffer();
      if (!Hx || !(Hx.ji > 0)) return;
      const Ox = xx._engine,
        rx = new Uint8Array(Hx.ji);
      Ox.bindArrayBuffer(Hx), Ox._gl.getBufferSubData(Ox._gl.ARRAY_BUFFER, 0, rx), Ox._resetVertexBufferBinding(), cx(xx, rx)
    }
  },
  39809: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      e: () => hx,
      g: () => tx,
      h: () => rx,
      k: () => Jx,
      m: () => Kx,
      p: () => Sx
    });
    const rx = 6,
      Kx = [0, 2, 4, 1, 3, 5, 0, 2],
      hx = 6,
      cx = [1, 0, 3, 2, 5, 4];
    for (let Dx = hx; Dx < Kx.length; Dx++)
      if (Kx[Dx] !== Kx[Dx - hx]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const Jx = Kx.length + 1,
      tx = (() => {
        const xx = [];
        for (let Hx = 0; Hx < hx; Hx++) xx[Kx[Hx]] = Hx;
        return xx
      })();

    function Sx(xx) {
      return !!xx && xx.backFaceCulling && (0 === xx.transparencyMode || 1 === xx.transparencyMode)
    }
  },
  39822: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx,
      h: () => tx,
      l: () => Dx,
      p: () => Sx,
      t: () => Ix
    });
    var rx = Ox(39809);
    const Kx = 1 / 16,
      hx = 1 / 64,
      cx = 2048;
    rx.h;

    function Jx(xx, Hx, Ox) {
      return Math.min(Math.abs(xx[0] * Hx), Math.abs(xx[5] * Ox)) / 2
    }

    function tx(xx, Hx) {
      return Kx + hx * xx * xx / Hx
    }

    function Sx(xx, Hx, Ox, Kx, hx) {
      const cx = rx.k;
      return Dx(xx[cx], xx[cx + 1], xx[cx + 2], xx[cx + 3], xx[cx + 4], xx[cx + 5], Hx, Ox, Kx, hx)
    }

    function Dx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
      return (cx <= xx - Sx ? 0 : 1) | (cx >= Hx + Sx ? 0 : 2) | (Jx <= Ox - Sx ? 0 : 4) | (Jx >= rx + Sx ? 0 : 8) | (tx <= Kx - Sx ? 0 : 16) | (tx >= hx + Sx ? 0 : 32)
    }
    const ox = (() => {
        const xx = [];
        for (let Hx = 0; Hx < rx.m.length; Hx++) {
          let Ox = 0;
          for (let Kx = Hx + 1; Kx <= rx.m.length; Kx++) {
            const hx = 1 << rx.m[Kx - 1];
            if (Ox & hx) break;
            Ox |= hx, xx.push({
              start: Hx,
              end: Kx,
              PH: Ox
            })
          }
        }
        return xx
      })(),
      ix = [];

    function Xx(xx, Hx) {
      const Ox = rx.g[Hx];
      return xx[Ox + 1] - xx[Ox]
    }

    function Ix(xx, Hx, Ox) {
      let Kx = 0;
      for (let cx = 0; cx < rx.h; cx++) Xx(xx, cx) > 0 && (Kx |= 1 << cx);
      if (0 === (Hx &= Kx)) return 0;
      if (Hx === Kx) return Ox[0] = 0, Ox[1] = xx[rx.e], 1;
      let hx = null,
        Jx = 1 / 0;
      for (const Sx of function(xx) {
          let Hx = ix[xx];
          if (Hx) return Hx;
          const Ox = new Map,
            rx = (xx, Hx) => {
              const rx = 4 * xx + Hx.length / 2;
              Ox.has(rx) || Ox.set(rx, {
                PH: xx,
                windows: Hx
              })
            };
          for (const hx of ox)
            if ((hx.PH & xx) === xx && rx(hx.PH, [hx.start, hx.end]), 0 !== (hx.PH & xx))
              for (const Hx of ox) Hx.start < hx.end || 0 !== (hx.PH & Hx.PH) || 0 === (Hx.PH & xx) || ((hx.PH | Hx.PH) & xx) !== xx || rx(hx.PH | Hx.PH, [hx.start, hx.end, Hx.start, Hx.end]);
          const Kx = [...Ox.values()];
          return Hx = Kx.filter((xx => !Kx.some((Hx => Hx !== xx && (Hx.PH & xx.PH) === Hx.PH && Hx.windows.length <= xx.windows.length)))), ix[xx] = Hx, Hx
        }(Hx)) {
        let Ox = (Sx.windows.length / 2 - 1) * cx;
        const tx = Sx.PH & ~Hx & Kx;
        for (let Hx = 0; Hx < rx.h; Hx++) tx & 1 << Hx && (Ox += Xx(xx, Hx));
        Ox < Jx && (hx = Sx, Jx = Ox)
      }
      const tx = hx.windows;
      for (let rx = 0; rx < tx.length; rx += 2) {
        const Hx = xx[tx[rx]];
        Ox[rx] = Hx, Ox[rx + 1] = xx[tx[rx + 1]] - Hx
      }
      return tx.length / 2
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);