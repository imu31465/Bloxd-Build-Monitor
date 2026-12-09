export const id = 304;
export const ids = [304];
export const modules = {
  45481: (ee, Qe, je) => {
    je.d(Qe, {
      noaDevTools: () => Ke
    });
    var le = je(41303),
      Me = je(41289),
      ae = je(2981),
      Re = je(2119),
      ne = je(45257);

    function Ye(ee) {
      const {
        CK: Qe
      } = ee, je = Qe.engine, le = {
        width: je.getRenderWidth(),
        height: je.getRenderHeight()
      };
      return {
        canvas: je.getRenderingCanvas(),
        maxTextureSize: je.getCaps().maxTextureSize,
        UK: () => !ee.yK,
        resize: (ee, Qe) => {
          je.setSize(ee, Qe)
        },
        restoreSize: () => {
          je.setSize(le.width, le.height), Qe.resize()
        },
        onFrameDrawn: je => {
          const le = () => {
            Qe.aT && je()
          };
          return ee.on("afterRender", le), () => {
            ee.off("afterRender", le)
          }
        }
      }
    }
    var re = je(36955);

    function oe(ee, Qe) {
      let {
        width: re,
        height: oe,
        colouring: Ke
      } = Qe;
      const ie = "normals" === Ke,
        Ae = "depth" === Ke;
      return new Promise((Qe => {
        try {
          const we = (0, ae.i)();
          if (we.CK.hf) return "screenshot" !== ee || null !== Ke ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void Qe()) : void(0, ne.g)(Ye(we), re, oe).finally(Qe);
          const fe = we.CK.engine,
            Ne = we.CK.yE(),
            Pe = re,
            me = oe;
          Promise.all([Promise.all([je.e(324), je.e(325), je.e(300)]).then((() => je(68139))), Promise.all([je.e(299), je.e(298), je.e(324), je.e(325), je.e(322), je.e(326), je.e(329), je.e(673), je.e(305)]).then((() => je(68143))), Promise.all([je.e(299), je.e(298), je.e(324), je.e(325), je.e(322), je.e(332), je.e(326), je.e(334), je.e(307)]).then((() => je(68149))), je.e(714).then((() => je(68157))), Promise.all([je.e(298), je.e(294)]).then((() => je(40907))), je.e(323).then((() => je(68159))), je.e(303).then((() => je(68165)))]).then((ae => {
            const {
              CreateScreenshotUsingRenderTarget: ne
            } = ae[1], {
              ShaderMaterial: Ye
            } = ae[2], {
              ShaderLanguage: re
            } = ae[3], {
              Qf: oe
            } = ae[4], {
              registerDevtoolsShader: Ke
            } = ae[6], we = re.GLSL, pe = new Map, ce = Ne.meshes.filter((ee => ee.material));
            let ve = !1,
              Se = null;

            function he() {
              var ee;
              ve && (ve = !1, (0, le.h)(Ne.meshes, !1)), null === (ee = Se) || void 0 === ee || ee(), Se = null, ce.forEach((ee => {
                const Qe = pe.get(ee);
                Qe && (ee.material = Qe)
              }))
            }
            if (ie) {
              const ee = [],
                Qe = [];
              ce.forEach((je => {
                const le = je.name.toLowerCase(),
                  Me = je.wZ().boundingBox.center,
                  ae = Ne.activeCamera.position.subtract(Me).length();
                le.includes("sky") || le.includes("background") || le.includes("environment") || ae > 1e3 ? Qe.push(je) : ee.push(je)
              })), Ke("devtoolsNormal", we);
              const je = new Ye("normalMaterial", Ne, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: we
              });
              Ke("devtoolsWhite", we);
              const le = new Ye("whiteMaterial", Ne, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: we
              });
              ee.forEach((ee => {
                pe.set(ee, ee.material), ee.material = je
              })), Qe.forEach((ee => {
                pe.set(ee, ee.material), ee.material = le
              }))
            } else if (Ae) {
              Ke("devtoolsDepth", we);
              const ee = Ne.activeCamera.position;
              let Qe = 0,
                je = 1 / 0;
              ce.forEach((le => {
                const Me = le.name.toLowerCase();
                if (Me.includes("sky") || Me.includes("background") || Me.includes("environment")) return;
                const ae = le.wZ().boundingBox.center,
                  Re = oe.TransformCoordinates(ae, le.getWorldMatrix()),
                  ne = ee.subtract(Re).length();
                ne > 1e3 || (Qe = Math.max(Qe, ne), je = Math.min(je, ne))
              }));
              const le = Qe - je;
              Qe += .1 * le, je = Math.max(0, je - .1 * le), console.log(`Depth range: min=${je.toFixed(2)}, max=${Qe.toFixed(2)}, range=${le.toFixed(2)}`), le < 1 && (Qe = je + 10);
              const Me = new Ye("depthMaterial", Ne, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: we
              });
              Me.setVector3("cameraPosition", ee), Me.setFloat("maxDepth", Qe), Me.setFloat("minDepth", je), ce.forEach((ee => {
                pe.set(ee, ee.material), ee.material = Me
              }))
            }
            if ((0, le.h)(Ne.meshes, !0), ve = !0, "glb" === ee && (Se = (0, Me.c)(Ne.meshes)), "screenshot" === ee) {
              let ee = `bloxd-screenshot-${Pe}x${me}-${Date.now()}.png`;
              ie ? ee = `bloxd-screenshot-normals-${Pe}x${me}-${Date.now()}.png` : Ae && (ee = `bloxd-screenshot-depth-${Pe}x${me}-${Date.now()}.png`), ne(fe, Ne.activeCamera, {
                width: Pe,
                height: me
              }, (function(je) {
                he(), fetch(je).then((function(ee) {
                  return ee.blob()
                })).then((function(je) {
                  (0, Re.downloadBlob)(je, ee), Qe()
                })).catch((function(ee) {
                  console.error("Error processing screenshot:", ee), Qe()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), he(), Qe()
              }))
            } else {
              let ee = "KN";
              ie ? ee = "scene-normals" : Ae && (ee = "scene-depth"), ie || Ae ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: ee
                  } = await Promise.all([je.e(299), je.e(298), je.e(324), je.e(325), je.e(322), je.e(332), je.e(331), je.e(306)]).then((() => je(44687))), {
                    Color3: Qe
                  } = await Promise.all([je.e(299), je.e(302)]).then((() => je(41040))), le = [], Me = [];
                  if (ce.forEach((ee => {
                      const Qe = ee.name.toLowerCase(),
                        je = ee.wZ().boundingBox.center,
                        ae = Ne.activeCamera.position.subtract(je).length();
                      Qe.includes("sky") || Qe.includes("background") || Qe.includes("environment") || ae > 1e3 ? Me.push(ee) : le.push(ee)
                    })), ie) le.forEach(((je, le) => {
                    const Me = je.getVerticesData("normal");
                    if (Me) {
                      const ae = [];
                      for (let ee = 0; ee < Me.length; ee += 3) {
                        const Qe = Math.abs(Me[ee]),
                          je = Math.abs(Me[ee + 1]),
                          le = Math.abs(Me[ee + 2]);
                        ae.push(Qe, je, le, 1)
                      }
                      je.setVerticesData("color", ae);
                      const Re = new ee(`vertexColorMat_${le}`, Ne);
                      Re.disableLighting = !0, Re.emissiveColor = new Qe(1, 1, 1), Re.specularColor = new Qe(0, 0, 0), je.material = Re
                    }
                  })), Me.forEach(((je, le) => {
                    const Me = je.getVerticesData("position");
                    if (Me) {
                      const ae = [],
                        Re = Me.length / 3;
                      for (let ee = 0; ee < Re; ee++) ae.push(1, 1, 1, 1);
                      je.setVerticesData("color", ae);
                      const ne = new ee(`whiteMat_${le}`, Ne);
                      ne.disableLighting = !0, ne.emissiveColor = new Qe(1, 1, 1), ne.specularColor = new Qe(0, 0, 0), je.material = ne
                    }
                  }));
                  else if (Ae) {
                    const je = Ne.activeCamera.position;
                    let Me = 0,
                      ae = 1 / 0;
                    le.forEach((ee => {
                      const Qe = ee.wZ().boundingBox.center,
                        le = oe.TransformCoordinates(Qe, ee.getWorldMatrix()),
                        Re = je.subtract(le).length();
                      Me = Math.max(Me, Re), ae = Math.min(ae, Re)
                    }));
                    const Re = Me - ae;
                    Me += .1 * Re, ae = Math.max(0, ae - .1 * Re), Re < 1 && (Me = ae + 10), ce.forEach(((le, Re) => {
                      const ne = le.name.toLowerCase(),
                        Ye = le.wZ().boundingBox.center,
                        re = oe.TransformCoordinates(Ye, le.getWorldMatrix()),
                        Ke = je.subtract(re).length();
                      if (!(ne.includes("sky") || ne.includes("background") || ne.includes("environment") || Ke > 1e3)) {
                        const je = 1 - Math.min(Math.max((Ke - ae) / (Me - ae), 0), 1),
                          ne = new ee(`depthMat_${Re}`, Ne);
                        ne.diffuseColor = new Qe(je, je, je), ne.specularColor = new Qe(0, 0, 0), le.material = ne
                      }
                    }))
                  }
                })().then((() => Promise.all([je.e(299), je.e(298), je.e(324), je.e(325), je.e(322), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(334), je.e(350), je.e(673), je.e(312), je.e(333), je.e(297)]).then((() => je(68173))))).then((Qe => Qe.GLTF2Export.GLBAsync(Ne, ee))).then((ee => {
                  he(), ee.downloadFiles(), Qe()
                })).catch((ee => {
                  console.error("Error exporting GLB:", ee), he(), Qe()
                }))
              }), 100) : Promise.all([je.e(299), je.e(298), je.e(324), je.e(325), je.e(322), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(334), je.e(350), je.e(673), je.e(312), je.e(333), je.e(297)]).then((() => je(68173))).then((je => {
                je.GLTF2Export.GLBAsync(Ne, ee).then((ee => {
                  he(), ee.downloadFiles(), Qe()
                })).catch((ee => {
                  console.error("Error exporting GLB:", ee), he(), Qe()
                }))
              })).catch((ee => {
                console.error("Error importing serializers:", ee), he(), Qe()
              }))
            }
          })).catch((ee => {
            console.error("Error downloading the scene:", ee), Qe()
          }))
        } catch (we) {
          console.error("Error taking screenshot:", we), Qe()
        }
      }))
    }
    const Ke = new class {
      constructor() {
        this.tools = re.ALL_DEV_TOOLS
      }
      downloadScene(ee, Qe) {
        return oe(ee, Qe)
      }
      async setAmbientLightIntensity(ee) {
        const {
          Color3: Qe
        } = await Promise.all([je.e(299), je.e(302)]).then((() => je(41040)));
        (0, ae.i)().CK.yE().ambientColor = Qe.FromArray([ee, ee, ee])
      }
      capturePhoto(ee, Qe, je) {
        return function(ee, Qe, je, le) {
          return (0, ne.d)(Ye(ee), Qe, je, le)
        }((0, ae.i)(), ee, Qe, je)
      }
      snapshotNextFrame() {
        return (0, ne.k)(Ye((0, ae.i)()))
      }
    }
  },
  45257: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => re,
      k: () => Ye
    });
    var le = je(2132);
    const Me = 33177600,
      ae = 3e4;
    let Re = !1;

    function ne(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: ne = 1,
        type: Ye = "image/png",
        quality: re
      } = le;
      return ee.UK() ? Re ? Promise.reject(new Error("A screenshot is already being taken")) : (Re = !0, new Promise(((le, oe) => {
        let Ke, ie = 2,
          Ae = null;
        const we = () => {
          var Qe;
          Re = !1, null === (Qe = Ae) || void 0 === Qe || Qe(), clearTimeout(Ke);
          try {
            ee.restoreSize()
          } catch (je) {
            console.error("A screenshot couldn't size the canvas back", je)
          }
        };
        Ke = setTimeout((() => {
          we(), oe(new Error("No frame was drawn to capture"))
        }), ae);
        try {
          const le = function(ee, Qe, je) {
            const le = Math.max(1, ee),
              ae = Math.max(1, Qe),
              Re = Math.min(1, je / Math.max(le, ae), Math.sqrt(Me / (le * ae)));
            return {
              width: Math.max(1, Math.floor(le * Re)),
              height: Math.max(1, Math.floor(ae * Re))
            }
          }(Qe, je, ee.maxTextureSize);
          ee.resize(le.width, le.height, ne * le.width / Math.max(1, Qe))
        } catch (fe) {
          return we(), void oe(fe)
        }
        Ae = ee.onFrameDrawn((() => {
          if (ie--, ie > 0) return;
          const {
            canvas: Qe
          } = ee, je = {
            width: Qe.width,
            height: Qe.height
          };
          try {
            "toBlob" in Qe ? Qe.toBlob((ee => {
              ee ? le({
                blob: ee,
                ...je
              }) : oe(new Error("The canvas gave no image"))
            }), Ye, re) : Qe.convertToBlob({
              type: Ye,
              quality: re
            }).then((ee => {
              le({
                blob: ee,
                ...je
              })
            }), oe)
          } catch (fe) {
            oe(fe)
          } finally {
            we()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function Ye(ee) {
      return ee.UK() ? new Promise(((Qe, je) => {
        let le;
        const Me = ee.onFrameDrawn((() => {
          Me(), clearTimeout(le), createImageBitmap(ee.canvas).then(Qe, je)
        }));
        le = setTimeout((() => {
          Me(), je(new Error("No frame was drawn to take"))
        }), ae)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function re(ee, Qe, je) {
      try {
        const Me = await ne(ee, Qe, je);
        (0, le.c)(Me.blob, `bloxd-screenshot-${Me.width}x${Me.height}-${Date.now()}.png`)
      } catch (Me) {
        console.error("Error taking screenshot:", Me)
      }
    }
  },
  41303: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      h: () => ne,
      j: () => Re
    });
    var le = je(41299),
      Me = je(41305);
    let ae = 0;

    function Re(ee, Qe) {
      const je = ee;
      je._noaFaceGroups = null !== Qe && void 0 !== Qe ? Qe : null, je._noaFaceEpoch = -1, je._noaFaceMask = -1, je._noaFaceCount = -1, je._noaFaceMaterial = null;
      const le = ee.fT;
      le && 1 === le.length && (le[0].indexStart = 0, le[0].indexCount = ee.getTotalIndices())
    }

    function ne(ee, Qe) {
      if (Qe) {
        ae++;
        for (const Qe of ee) {
          const ee = Qe._noaFaceGroups;
          ee && Re(Qe, ee)
        }
      } else ae = Math.max(0, ae - 1)
    }

    function Ye(ee, Qe, je) {
      let Me = -1,
        ae = 0;
      for (let Re = 0; Re < le.f; Re++) {
        const je = ee[Re],
          ne = ee[Re + 1];
        ne > je && Qe & 1 << le.c[Re] && (Me < 0 && (Me = je), ae = ne)
      }
      return Me < 0 ? (je[0] = 0, je[1] = 0, 0) : (je[0] = Me, je[1] = ae - Me, ae - Me)
    }
    class re {
      constructor(ee, Qe) {
        this.tK = ee, this.engine = Qe, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(ee, Qe) {
        if (!Qe) return;
        const je = Qe.getProjectionMatrix().m,
          Re = 0 === ae && 0 === je[15],
          ne = Qe.globalPosition,
          {
            engine: re
          } = this,
          oe = Re ? (0, Me.b)(je, re.getRenderWidth(), re.getRenderHeight()) : 0;
        ne.x === this.eyeX && ne.y === this.eyeY && ne.z === this.eyeZ && oe === this.focalPx && Re === this.culling || (this.epoch++, this.eyeX = ne.x, this.eyeY = ne.y, this.eyeZ = ne.z, this.focalPx = oe, this.culling = Re);
        const {
          epoch: Ke,
          range: ie
        } = this, Ae = this.tK / 2, we = Ae * Math.sqrt(3), fe = ee.data, Ne = ee.length;
        let Pe = 0;
        for (let ae = 0; ae < Ne; ae++) {
          const ee = fe[ae],
            Qe = ee._noaFaceGroups;
          if (Qe && (ee._noaFaceEpoch !== Ke || ee._noaFaceMaterial !== ee.material)) {
            ee._noaFaceEpoch = Ke, ee._noaFaceMaterial = ee.material;
            const je = ee.fT,
              ae = je && 1 === je.length ? je[0] : null;
            let re = -1;
            if (Re && ae && (0, le.u)(ee.material)) {
              const je = ee.position,
                le = ne.x - je.x,
                ae = ne.y - je.y,
                Re = ne.z - je.z,
                Ye = le - Ae,
                Ke = ae - Ae,
                ie = Re - Ae,
                fe = Math.sqrt(Ye * Ye + Ke * Ke + ie * ie) + we;
              re = (0, Me.l)(Qe, le, ae, Re, (0, Me.f)(fe, oe))
            }
            if (ae && re !== ee._noaFaceMask) {
              ee._noaFaceMask = re;
              let je = 0,
                Me = Qe[le.f]; - 1 !== re && (Me = Ye(Qe, re, ie), je = ie[0]), ee._noaFaceCount = Me, ae.indexStart = 6 * je, ae.indexCount = 6 * Me, ae.setBoundingInfo(ee.wZ())
            }
          }
          Qe && 0 === ee._noaFaceCount || (fe[Pe++] = ee)
        }
        ee.length = Pe
      }
    }
  },
  41289: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye,
      g: () => ne
    });
    const le = new WeakSet;
    let Me = 0;
    const ae = new Set;

    function Re(ee, Qe) {
      ee._data = Qe
    }

    function ne(ee) {
      var Qe, je;
      (null !== (Qe = null === (je = ee.getBuffer()) || void 0 === je ? void 0 : je.capacity) && void 0 !== Qe ? Qe : 0) > 0 && (le.add(ee), 0 === Me ? Re(ee, null) : ae.add(ee))
    }

    function Ye(ee) {
      Me++;
      for (const je of function(ee) {
          const Qe = new Set;
          for (const Me of ee) {
            const ee = Me.geometry;
            for (const Me of Object.values(null !== (je = null === ee || void 0 === ee ? void 0 : ee.getVertexBuffers()) && void 0 !== je ? je : {})) {
              var je;
              const ee = Me.getWrapperBuffer();
              le.has(ee) && Qe.add(ee)
            }
          }
          return Qe
        }(ee)) je.getData() || re(je), ae.add(je);
      let Qe = !0;
      return () => {
        if (Qe && (Qe = !1, Me--, 0 === Me)) {
          for (const ee of ae) Re(ee, null);
          ae.clear()
        }
      }
    }

    function re(ee) {
      const Qe = ee.getBuffer();
      if (!Qe || !(Qe.capacity > 0)) return;
      const je = ee._engine,
        le = new Uint8Array(Qe.capacity);
      je.bindArrayBuffer(Qe), je._gl.getBufferSubData(je._gl.ARRAY_BUFFER, 0, le), je._resetVertexBufferBinding(), Re(ee, le)
    }
  },
  41299: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => ae,
      h: () => Ye,
      l: () => le,
      o: () => ne,
      r: () => Me,
      u: () => re
    });
    const le = 6,
      Me = [0, 2, 4, 1, 3, 5, 0, 2],
      ae = 6,
      Re = [1, 0, 3, 2, 5, 4];
    for (let oe = ae; oe < Me.length; oe++)
      if (Me[oe] !== Me[oe - ae]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const ne = Me.length + 1,
      Ye = (() => {
        const ee = [];
        for (let Qe = 0; Qe < ae; Qe++) ee[Me[Qe]] = Qe;
        return ee
      })();

    function re(ee) {
      return !!ee && ee.backFaceCulling && (0 === ee.transparencyMode || 1 === ee.transparencyMode)
    }
  },
  41305: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne,
      f: () => Ye,
      j: () => oe,
      l: () => re,
      m: () => we
    });
    var le = je(41299);
    const Me = 1 / 16,
      ae = 1 / 64,
      Re = 2048;
    le.l;

    function ne(ee, Qe, je) {
      return Math.min(Math.abs(ee[0] * Qe), Math.abs(ee[5] * je)) / 2
    }

    function Ye(ee, Qe) {
      return Me + ae * ee * ee / Qe
    }

    function re(ee, Qe, je, Me, ae) {
      const Re = le.o;
      return oe(ee[Re], ee[Re + 1], ee[Re + 2], ee[Re + 3], ee[Re + 4], ee[Re + 5], Qe, je, Me, ae)
    }

    function oe(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
      return (Re <= ee - re ? 0 : 1) | (Re >= Qe + re ? 0 : 2) | (ne <= je - re ? 0 : 4) | (ne >= le + re ? 0 : 8) | (Ye <= Me - re ? 0 : 16) | (Ye >= ae + re ? 0 : 32)
    }
    const Ke = (() => {
        const ee = [];
        for (let Qe = 0; Qe < le.r.length; Qe++) {
          let je = 0;
          for (let Me = Qe + 1; Me <= le.r.length; Me++) {
            const ae = 1 << le.r[Me - 1];
            if (je & ae) break;
            je |= ae, ee.push({
              start: Qe,
              end: Me,
              vQ: je
            })
          }
        }
        return ee
      })(),
      ie = [];

    function Ae(ee, Qe) {
      const je = le.h[Qe];
      return ee[je + 1] - ee[je]
    }

    function we(ee, Qe, je) {
      let Me = 0;
      for (let Re = 0; Re < le.l; Re++) Ae(ee, Re) > 0 && (Me |= 1 << Re);
      if (0 === (Qe &= Me)) return 0;
      if (Qe === Me) return je[0] = 0, je[1] = ee[le.f], 1;
      let ae = null,
        ne = 1 / 0;
      for (const re of function(ee) {
          let Qe = ie[ee];
          if (Qe) return Qe;
          const je = new Map,
            le = (ee, Qe) => {
              const le = 4 * ee + Qe.length / 2;
              je.has(le) || je.set(le, {
                vQ: ee,
                windows: Qe
              })
            };
          for (const ae of Ke)
            if ((ae.vQ & ee) === ee && le(ae.vQ, [ae.start, ae.end]), 0 !== (ae.vQ & ee))
              for (const Qe of Ke) Qe.start < ae.end || 0 !== (ae.vQ & Qe.vQ) || 0 === (Qe.vQ & ee) || ((ae.vQ | Qe.vQ) & ee) !== ee || le(ae.vQ | Qe.vQ, [ae.start, ae.end, Qe.start, Qe.end]);
          const Me = [...je.values()];
          return Qe = Me.filter((ee => !Me.some((Qe => Qe !== ee && (Qe.vQ & ee.vQ) === Qe.vQ && Qe.windows.length <= ee.windows.length)))), ie[ee] = Qe, Qe
        }(Qe)) {
        let je = (re.windows.length / 2 - 1) * Re;
        const Ye = re.vQ & ~Qe & Me;
        for (let Qe = 0; Qe < le.l; Qe++) Ye & 1 << Qe && (je += Ae(ee, Qe));
        je < ne && (ae = re, ne = je)
      }
      const Ye = ae.windows;
      for (let le = 0; le < Ye.length; le += 2) {
        const Qe = ee[Ye[le]];
        je[le] = Qe, je[le + 1] = ee[Ye[le + 1]] - Qe
      }
      return Ye.length / 2
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);