export const id = 292;
export const ids = [292];
export const modules = {
  42347: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => GC
    });
    lC(7655);
    var oC = lC(81),
      aC = lC(42352),
      PC = lC(42639),
      AC = lC(42747),
      KC = lC(42788),
      LC = lC(42810),
      vC = lC(39266),
      bC = lC(39136),
      cC = lC(42937),
      hC = lC(42983),
      kC = (lC(43008), lC(1355)),
      QC = lC(226),
      rC = lC(1312),
      yC = lC(22),
      iC = lC(4038),
      XC = lC(1700),
      RC = lC(1581),
      EC = lC(7649),
      xC = lC(7662),
      nC = lC(5494),
      wC = lC(1431);
    const uC = 1.2,
      jC = .2,
      SC = .0066 * Math.PI / 180,
      BC = new Set(["Escape", "KeyG"]),
      sC = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      ZC = "ArrowUp",
      UC = new Set([...Object.keys(sC), ZC, "ArrowDown"]),
      TC = 32,
      dC = 1,
      MC = 10,
      IC = "F4",
      eC = "Period",
      qC = Math.PI / 2 - .001,
      tC = Math.PI / 6,
      FC = Math.PI / 6,
      JC = 1.08,
      OC = [{
        name: "X",
        direction: [1, 0, 0],
        colour: "#e5534b"
      }, {
        name: "Y",
        direction: [0, 1, 0],
        colour: "#57ab5a"
      }, {
        name: "Z",
        direction: [0, 0, 1],
        colour: "#539bf5"
      }],
      VC = 24,
      HC = 7,
      WC = 4,
      mC = .01,
      fC = 4;

    function GC(CC) {
      let {
        heatmap: DC,
        scale: lC,
        fullyOpaqueFrom: dC,
        bounds: tC,
        fitBounds: FC,
        schematic: JC,
        controls: OC,
        onStepTime: VC,
        onShowAllTime: HC,
        onTogglePlaying: WC,
        getReadout: fC = null
      } = CC;
      const {
        t: GC
      } = (0, rC.E)(), {
        clientEscMenuOptions: PD
      } = (0, yC.n)(["clientEscMenuOptions"]), LD = (0, oC.useRef)(null), vD = (0, oC.useRef)(null), bD = (0, oC.useRef)(null), cD = (0, iC.e)(LD), [hD, kD] = (0, oC.useState)(!1), [QD, rD] = (0, oC.useState)(!1), [yD, iD] = (0, oC.useState)(!0), XD = (0, oC.useRef)(!1), [RD, ED] = (0, oC.useState)(!1), xD = QD || !yD && RD, [nD, wD] = (0, oC.useState)(!1), [uD, jD] = (0, oC.useState)(!0), [SD, BD] = (0, oC.useState)(null), sD = tC.min, [ZD, UD] = (0, oC.useState)(sD);
      ZD[0] === sD[0] && ZD[1] === sD[1] && ZD[2] === sD[2] || (UD(sD), null !== SD && BD({
        ...SD,
        position: AD(SD.position, AD(ZD, KD(sD, -1)))
      }));
      const TD = (0, oC.useMemo)((() => function(CC) {
          return [CC.max[0] - CC.min[0] + 1, CC.max[1] - CC.min[1] + 1, CC.max[2] - CC.min[2] + 1]
        }(tC)), [tC]),
        dD = (0, oC.useMemo)((() => function(CC, DC) {
          const lC = [],
            oC = [];
          for (const [aC, PC] of Object.entries(CC.frequencies)) {
            const CC = Number(aC);
            for (const [aC, AC] of Object.entries(PC)) {
              const PC = Number(aC);
              for (const [aC, KC] of Object.entries(AC)) KC <= 0 || (lC.push(CC - DC[0], PC - DC[1], Number(aC) - DC[2]), oC.push(KC))
            }
          }
          return {
            positions: Int32Array.from(lC),
            values: Float64Array.from(oC),
            count: oC.length
          }
        }(DC, sD)), [DC, sD]),
        MD = uC * PD.cameraFOV / 100,
        ID = cD.height > 0 ? cD.width / cD.height : 1,
        eD = (0, oC.useMemo)((() => function(CC, DC) {
          return {
            min: [CC.min[0] - DC[0], CC.min[1] - DC[1], CC.min[2] - DC[2]],
            max: [CC.max[0] - DC[0] + 1, CC.max[1] - DC[1] + 1, CC.max[2] - DC[2] + 1]
          }
        }(FC, sD)), [FC, sD]),
        qD = lD(eD, ID, MD),
        tD = null !== SD && void 0 !== SD ? SD : qD,
        FD = (0, oC.useRef)({
          fittedView: qD,
          fieldOfView: MD,
          mouseSensitivity: PD.mouseSensitivity,
          canLock: yD
        });
      FD.current = {
        fittedView: qD,
        fieldOfView: MD,
        mouseSensitivity: PD.mouseSensitivity,
        canLock: yD
      };
      const JD = (0, oC.useMemo)((() => {
          if (!xD) return null;
          const CC = (CC, lC, oC) => {
              var aC, PC, AC;
              return null !== (aC = null === (PC = DC.frequencies[CC + sD[0]]) || void 0 === PC || null === (AC = PC[lC + sD[1]]) || void 0 === AC ? void 0 : AC[oC + sD[2]]) && void 0 !== aC ? aC : 0
            },
            oC = function(CC, DC, lC, oC) {
              let aC = 0,
                PC = 1 / 0;
              for (const cC of [0, 1, 2]) {
                if (0 === DC[cC]) {
                  if (CC[cC] < 0 || CC[cC] > lC[cC]) return null;
                  continue
                }
                const oC = (0 - CC[cC]) / DC[cC],
                  AC = (lC[cC] - CC[cC]) / DC[cC];
                aC = Math.max(aC, Math.min(oC, AC)), PC = Math.min(PC, Math.max(oC, AC))
              }
              if (aC > PC) return null;
              const AC = [0, 1, 2].map((oC => Math.min(lC[oC] - 1, Math.max(0, Math.floor(CC[oC] + DC[oC] * aC))))),
                KC = [0, 1, 2].map((CC => Math.sign(DC[CC]))),
                LC = [0, 1, 2].map((lC => {
                  if (0 === KC[lC]) return 1 / 0;
                  return ((KC[lC] > 0 ? AC[lC] + 1 : AC[lC]) - CC[lC]) / DC[lC]
                })),
                vC = [0, 1, 2].map((CC => 0 === KC[CC] ? 1 / 0 : Math.abs(1 / DC[CC])));
              let bC = null;
              for (;;) {
                const CC = oC(AC[0], AC[1], AC[2]);
                if (CC >= 1) return AC;
                CC > 0 && (bC = [AC[0], AC[1], AC[2]]);
                const DC = LC[0] < LC[1] ? LC[0] < LC[2] ? 0 : 2 : LC[1] < LC[2] ? 1 : 2;
                if (LC[DC] > PC) return bC;
                if (AC[DC] += KC[DC], LC[DC] += vC[DC], AC[DC] < 0 || AC[DC] >= lC[DC]) return bC
              }
            }(tD.position, CD(tD), TD, ((DC, oC, aC) => (0, EC.F)(CC(DC, oC, aC), lC, dC)));
          return null === oC ? null : {
            x: oC[0] + sD[0],
            y: oC[1] + sD[1],
            z: oC[2] + sD[2],
            value: CC(oC[0], oC[1], oC[2])
          }
        }), [xD, DC, sD, tD, TD, lC, dC]),
        {
          keyHandlers: OD
        } = (0, xC.e)({
          isEnabled: xD,
          claimedKeyCodes: UC,
          eh: CC => {
            BD((DC => function(CC, DC) {
              const lC = [Math.sin(CC.heading), 0, Math.cos(CC.heading)],
                oC = AD(AD(KD(lC, DC.forward), KD(DD(CC.heading), DC.right)), [0, DC.up, 0]);
              return {
                ...CC,
                position: AD(CC.position, oC)
              }
            }(null !== DC && void 0 !== DC ? DC : FD.current.fittedView, CC)))
          },
          onZoomChange: wD
        });
      (0, oC.useEffect)((() => {
        const CC = vD.current;
        if (!CC) return;
        let DC;
        try {
          DC = function(CC, DC) {
            const lC = new aC.b(CC, !0, {
                stencil: !1
              }, !0),
              oC = new PC.e(lC),
              [kC, QC, rC] = EC.S;
            oC.clearColor = new vC.e(kC / 255, QC / 255, rC / 255, 1);
            const yC = new AC.c("Heatmap3DCamera", bC.tQ.Zero(), oC);
            yC.fov = DC, yC.minZ = .05;
            const iC = new KC.b("Heatmap3DLight", new bC.tQ(.4, 1, -.6), oC);
            iC.diffuse = vC.Color3.White(), iC.groundColor = vC.Color3.Black(), iC.specular = vC.Color3.Black();
            const XC = new LC.StandardMaterial("Heatmap3DCellMaterial", oC);
            XC.diffuseColor = new vC.Color3(.4, .4, .4), XC.emissiveColor = new vC.Color3(.62, .62, .62), XC.specularColor = vC.Color3.Black();
            const RC = (0, cC.c)("Heatmap3DCells", {
              size: 1
            }, oC);
            RC.material = XC, RC.zr = !1, RC.qQ = !0, RC.isVisible = !1;
            const xC = (0, cC.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, oC);
            xC.material = XC, xC.hasVertexAlpha = !0, xC.zr = !1, xC.qQ = !0, xC.isVisible = !1;
            const nC = new LC.StandardMaterial("Heatmap3DSchematicMaterial", oC);
            nC.diffuseColor = new vC.Color3(.6, .6, .6), nC.emissiveColor = new vC.Color3(.4, .4, .4), nC.specularColor = vC.Color3.Black();
            const wC = (0, cC.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, oC);
            wC.material = nC, wC.zr = !1, wC.qQ = !0, wC.isVisible = !1;
            const uC = (0, hC.c)("Heatmap3DTarget", {
              lines: pC([-.52, -.52, -.52], [.52, .52, .52])
            }, oC);
            return uC.color = new vC.Color3(.06, .14, .23), uC.renderingGroupId = 1, uC.zr = !1, uC.isVisible = !1, {
              engine: lC,
              mr: oC,
              camera: yC,
              cells: RC,
              translucentCells: xC,
              translucent: {
                hy: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: wC,
              targetOutline: uC,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: DC,
              needsRender: !0
            }
          }(CC, FD.current.fieldOfView)
        } catch (lC) {
          return console.error("Failed to start the 3D heatmap", lC), void kD(!0)
        }
        return bD.current = DC, DC.engine.runRenderLoop((() => {
          const CC = DC.camera;
          CC.fov !== DC.targetFieldOfView && (CC.fov += (DC.targetFieldOfView - CC.fov) * (CC.fov > DC.targetFieldOfView ? .3 : .2), Math.abs(DC.targetFieldOfView - CC.fov) < 5e-4 && (CC.fov = DC.targetFieldOfView), DC.needsRender = !0), DC.needsRender && (DC.mr.render(), DC.needsRender = !DC.mr.isReady() || !DC.engine.areAllEffectsReady())
        })), () => {
          bD.current = null, DC.engine.dispose()
        }
      }), []), (0, oC.useEffect)((() => {
        const CC = vD.current;
        if (!CC) return;
        const DC = () => {
            XD.current = !1, rD(document.pointerLockElement === CC)
          },
          lC = () => {
            XD.current && (XD.current = !1, iD(!1))
          },
          oC = DC => {
            const lC = !FD.current.canLock && document.activeElement === CC && 0 !== (1 & DC.buttons);
            if (document.pointerLockElement !== CC && !lC) return;
            const oC = FD.current.mouseSensitivity * SC;
            BD((CC => function(CC, DC, lC) {
              const oC = 2 * Math.PI;
              return {
                ...CC,
                heading: ((CC.heading + DC) % oC + oC) % oC,
                pitch: Math.max(-qC, Math.min(qC, CC.pitch + lC))
              }
            }(null !== CC && void 0 !== CC ? CC : FD.current.fittedView, DC.movementX * oC, DC.movementY * oC)))
          };
        return document.addEventListener("pointerlockchange", DC), document.addEventListener("pointerlockerror", lC), document.addEventListener("pointermove", oC), () => {
          document.removeEventListener("pointerlockchange", DC), document.removeEventListener("pointerlockerror", lC), document.removeEventListener("pointermove", oC), document.pointerLockElement === CC && (0, nC.d)()
        }
      }), []), (0, oC.useEffect)((() => {
        const CC = bD.current;
        null !== CC && 0 !== cD.width && 0 !== cD.height && (CC.engine.resize(), CC.needsRender = !0)
      }), [cD.width, cD.height]), (0, oC.useEffect)((() => {
        const CC = bD.current;
        null !== CC && (CC.targetFieldOfView = MD * (nD ? jC : 1))
      }), [MD, nD]), (0, oC.useEffect)((() => {
        const CC = bD.current;
        null !== CC && function(CC, DC, lC, oC) {
          const aC = [],
            PC = [],
            AC = [],
            KC = [];
          for (let LC = 0; LC < DC.count; LC++) {
            const CC = DC.values[LC],
              vC = (0, EC.F)(CC, lC, oC);
            if (vC <= 0) continue;
            const [bC, cC, hC] = (0, EC.t)((0, EC.M)(CC, lC)), kC = vC >= 1;
            (kC ? aC : AC).push(DC.positions[3 * LC] + .5, DC.positions[3 * LC + 1] + .5, DC.positions[3 * LC + 2] + .5), (kC ? PC : KC).push(bC / 255, cC / 255, hC / 255, vC)
          }
          YC(CC.cells, Float32Array.from(aC), Float32Array.from(PC), PC.length / 4), CC.translucent = {
            hy: Float32Array.from(AC),
            colours: Float32Array.from(KC),
            count: KC.length / 4
          }, CC.translucentSortedFrom = null, NC(CC), CC.needsRender = !0
        }(CC, dD, lC, dC)
      }), [dD, lC, dC]), (0, oC.useEffect)((() => {
        const CC = bD.current;
        null !== CC && function(CC, DC) {
          CC.chunkGridOrigin = DC, CC.chunkGridCentre = null, zC(CC)
        }(CC, tC.min)
      }), [tC]), (0, oC.useEffect)((() => {
        const CC = bD.current;
        null !== CC && function(CC, DC, lC) {
          const oC = [],
            aC = [];
          if (null !== DC) {
            const {
              positions: CC,
              colours: PC,
              count: AC
            } = DC.surface;
            for (let DC = 0; DC < AC; DC++) {
              const AC = [CC[3 * DC], CC[3 * DC + 1], CC[3 * DC + 2]];
              [0, 1, 2].every((CC => AC[CC] >= lC.min[CC] - TC && AC[CC] <= lC.max[CC] + TC)) && (oC.push(AC[0] - lC.min[0] + .5, AC[1] - lC.min[1] + .5, AC[2] - lC.min[2] + .5), aC.push(PC[3 * DC] / 255, PC[3 * DC + 1] / 255, PC[3 * DC + 2] / 255, 1))
            }
          }
          YC(CC.schematicBlocks, Float32Array.from(oC), Float32Array.from(aC), aC.length / 4), CC.needsRender = !0
        }(CC, JC, tC)
      }), [JC, tC]), (0, oC.useEffect)((() => {
        const CC = bD.current;
        null !== CC && null !== CC.chunkGrid && (CC.chunkGrid.isVisible = uD, CC.needsRender = !0)
      }), [uD, tC]), (0, oC.useEffect)((() => {
        const CC = bD.current;
        null !== CC && function(CC, DC, lC) {
          const {
            camera: oC
          } = CC;
          oC.position.set(DC.position[0], DC.position[1], DC.position[2]), oC.rotation.set(DC.pitch, DC.heading, 0);
          const aC = (MC + 1) * QC.c.kc * Math.sqrt(3);
          oC.maxZ = Math.max(aC, Math.hypot(...AD(DC.position, KD(aD({
            min: [0, 0, 0],
            max: lC
          }), -1))) + 2 * Math.hypot(...lC)), zC(CC), NC(CC), CC.needsRender = !0
        }(CC, tD, TD)
      }), [tD, TD]), (0, oC.useEffect)((() => {
        const CC = bD.current;
        null !== CC && (CC.targetOutline.isVisible = null !== JD, null !== JD && CC.targetOutline.position.set(JD.x - sD[0] + .5, JD.y - sD[1] + .5, JD.z - sD[2] + .5), CC.needsRender = !0)
      }), [JD, sD]);
      return (0, wC.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: LD,
        children: [(0, wC.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: vD,
          style: {
            width: `${cD.width}px`,
            height: `${cD.height}px`
          },
          tabIndex: 0,
          "aria-label": GC("3D heatmap"),
          onClick: () => {
            const CC = vD.current;
            if (null === CC) return;
            if (CC.focus({
                preventScroll: !0
              }), QD || !yD) return;
            const DC = CC.requestPointerLock();
            DC instanceof Promise ? DC.catch((CC => {
              CC instanceof DOMException && ("WrongDocumentError" === CC.name || "NotSupportedError" === CC.name) && iD(!1)
            })) : XD.current = !0
          },
          ...OD,
          onKeyDown: CC => {
            if (xD && BC.has(CC.code)) return CC.preventDefault(), void(() => {
              const CC = vD.current;
              null !== CC && document.pointerLockElement === CC ? (0, nC.d)() : null === CC || void 0 === CC || CC.blur()
            })();
            const DC = sC[CC.code];
            return xD && void 0 !== DC ? (CC.preventDefault(), void VC(DC)) : xD && (0, xC.c)("replayPlayPause", CC.code) && !(0, xC.c)("Zoom", CC.code) ? (CC.preventDefault(), void(CC.repeat || WC())) : xD && CC.code === ZC ? (CC.preventDefault(), void HC()) : xD && CC.code === eC ? (CC.preventDefault(), void BD(null)) : xD && CC.code === IC ? (CC.preventDefault(), void jD((CC => !CC))) : void OD.onKeyDown(CC)
          },
          onFocus: () => {
            ED(!0)
          },
          onBlur: () => {
            ED(!1), OD.onBlur()
          }
        }), hD && (0, wC.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: GC("3D view isn't available in this browser.")
        }), xD && (0, wC.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, wC.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: tD.position.map(((CC, DC) => (CC + sD[DC]).toFixed(2))).join(" ")
        }), uD && (0, wC.jsx)(gC, {
          heading: tD.heading,
          pitch: tD.pitch,
          onViewFrom: CC => {
            const DC = KD(CC, -1),
              lC = 0 === DC[1] ? {
                heading: Math.atan2(DC[0], DC[2]),
                pitch: 0
              } : {
                heading: tD.heading,
                pitch: DC[1] < 0 ? qC : -qC
              };
            BD(lD(eD, ID, MD, lC))
          },
          onTurn: (CC, DC) => {
            BD((lC => function(CC, DC, lC, oC) {
              return oD(CC, DC, {
                heading: CC.heading + lC * mC,
                pitch: Math.max(-qC, Math.min(qC, CC.pitch + oC * mC))
              })
            }(null !== lC && void 0 !== lC ? lC : FD.current.fittedView, aD(eD), CC, DC)))
          },
          onFlip: () => {
            BD((CC => function(CC, DC) {
              return oD(CC, DC, {
                heading: CC.heading + Math.PI,
                pitch: -CC.pitch
              })
            }(null !== CC && void 0 !== CC ? CC : FD.current.fittedView, aD(eD))))
          }
        }), null !== JD && (0, wC.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === fC ? GC("studio:heatmapBlockReadout", {
            x: JD.x,
            y: JD.y,
            z: JD.z,
            count: (0, kC.I)(JD.value)
          }) : fC(JD.x, JD.y, JD.z, JD.value)
        }), (0, wC.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [OC, (0, wC.jsx)(XC.P, {
            active: null === SD,
            onClick: () => {
              BD(null)
            },
            children: (0, wC.jsx)(RC.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function gC(CC) {
      let {
        heading: DC,
        pitch: lC,
        onViewFrom: aC,
        onTurn: PC,
        onFlip: AC
      } = CC;
      const {
        t: KC
      } = (0, rC.E)(), LC = (0, oC.useRef)(null), vC = CD({
        heading: DC,
        pitch: lC
      }), bC = DD(DC), cC = vD(vC, bC), hC = VC + HC + 2, kC = OC.flatMap((CC => [1, -1].map((DC => {
        const lC = KD(CC.direction, DC);
        return {
          ...CC,
          sign: DC,
          direction: lC,
          endX: hC + LD(lC, bC) * VC,
          endY: hC - LD(lC, cC) * VC,
          depth: LD(lC, vC)
        }
      })))).sort(((CC, DC) => DC.depth - CC.depth));
      return (0, wC.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * hC,
        height: 2 * hC,
        "aria-hidden": !0,
        onPointerDown: CC => {
          var DC, lC;
          CC.currentTarget.setPointerCapture(CC.pointerId);
          const oC = CC.target,
            aC = oC.getAttribute("data-end");
          LC.current = {
            pointerId: CC.pointerId,
            x: CC.clientX,
            y: CC.clientY,
            travel: 0,
            side: null === aC ? null : null !== (DC = null === (lC = kC[Number(aC)]) || void 0 === lC ? void 0 : lC.direction) && void 0 !== DC ? DC : null,
            isOnMiddle: oC.hasAttribute("data-middle")
          }
        },
        onPointerMove: CC => {
          const DC = LC.current;
          if (null === DC || DC.pointerId !== CC.pointerId) return;
          const lC = CC.clientX - DC.x,
            oC = CC.clientY - DC.y;
          DC.x = CC.clientX, DC.y = CC.clientY, DC.travel += Math.abs(lC) + Math.abs(oC), DC.travel >= fC && PC(lC, oC)
        },
        onPointerUp: CC => {
          const DC = LC.current;
          LC.current = null, null === DC || DC.pointerId !== CC.pointerId || DC.travel >= fC || (null !== DC.side ? aC(DC.side) : DC.isOnMiddle && AC())
        },
        onPointerCancel: () => {
          LC.current = null
        },
        children: [kC.map(((CC, DC) => {
          const lC = CC.sign > 0;
          return (0, wC.jsxs)("g", {
            children: [(0, wC.jsx)("line", {
              x1: hC,
              y1: hC,
              x2: CC.endX,
              y2: CC.endY,
              stroke: CC.colour,
              strokeOpacity: lC ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, wC.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": DC,
              cx: CC.endX,
              cy: CC.endY,
              r: lC ? HC : HC - 1,
              fill: CC.colour,
              fillOpacity: lC ? 1 : .3,
              stroke: CC.colour,
              strokeWidth: lC ? 0 : 1.5,
              children: (0, wC.jsx)("title", {
                children: `${KC("View from")} ${lC?"+":"\u2212"}${CC.name}`
              })
            }), lC && (0, wC.jsx)("text", {
              pointerEvents: "none",
              x: CC.endX,
              y: CC.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: CC.name
            })]
          }, `${lC?"+":"-"}${CC.name}`)
        })), (0, wC.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: hC,
          cy: hC,
          r: WC,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, wC.jsx)("title", {
            children: KC("View from the opposite side")
          })
        })]
      })
    }

    function zC(CC) {
      var DC, lC, oC;
      const {
        chunkGridOrigin: aC,
        camera: PC
      } = CC;
      if (null === aC) return;
      const AC = [PC.position.x, PC.position.y, PC.position.z],
        KC = [0, 2].map((CC => Math.floor((AC[CC] + aC[CC]) / QC.c.kc))),
        LC = CC.chunkGridCentre;
      if (null !== LC && LC.every(((CC, DC) => CC === KC[DC]))) return;
      const cC = null === (DC = null === (lC = CC.chunkGrid) || void 0 === lC ? void 0 : lC.isVisible) || void 0 === DC || DC;
      null === (oC = CC.chunkGrid) || void 0 === oC || oC.dispose();
      const [kC, rC] = [0, 2].map(((CC, DC) => {
        const lC = [];
        for (let oC = KC[DC] - MC; oC <= KC[DC] + MC + 1; oC++) lC.push(oC * QC.c.kc - aC[CC]);
        return lC
      })), yC = -aC[1], iC = [];
      for (const vC of rC) iC.push([new bC.tQ(kC[0], yC, vC), new bC.tQ(kC[kC.length - 1], yC, vC)]);
      for (const vC of kC) iC.push([new bC.tQ(vC, yC, rC[0]), new bC.tQ(vC, yC, rC[rC.length - 1])]);
      const XC = (0, hC.c)("Heatmap3DChunkGrid", {
        lines: iC
      }, CC.mr);
      XC.color = new vC.Color3(.45, .6, .78), XC.zr = !1, XC.isVisible = cC, CC.chunkGrid = XC, CC.chunkGridCentre = KC, CC.needsRender = !0
    }

    function YC(CC, DC, lC, oC) {
      CC.wDC("matrix", function(CC, DC) {
        const lC = new Float32Array(16 * DC);
        for (let oC = 0; oC < DC; oC++) {
          const DC = 16 * oC;
          lC[DC] = 1, lC[DC + 5] = 1, lC[DC + 10] = 1, lC[DC + 12] = CC[3 * oC], lC[DC + 13] = CC[3 * oC + 1], lC[DC + 14] = CC[3 * oC + 2], lC[DC + 15] = 1
        }
        return lC
      }(DC, oC), 16, !0), CC.wDC("color", lC, 4, !0), CC.isVisible = oC > 0
    }

    function NC(CC) {
      const {
        camera: DC,
        translucent: lC
      } = CC, oC = [DC.position.x, DC.position.y, DC.position.z], aC = CC.translucentSortedFrom;
      if (null !== aC && Math.hypot(oC[0] - aC[0], oC[1] - aC[1], oC[2] - aC[2]) < dC) return;
      CC.translucentSortedFrom = oC;
      const PC = new Float64Array(lC.count),
        AC = new Uint32Array(lC.count);
      for (let vC = 0; vC < lC.count; vC++) {
        const CC = lC.hy[3 * vC] - oC[0],
          DC = lC.hy[3 * vC + 1] - oC[1],
          aC = lC.hy[3 * vC + 2] - oC[2];
        PC[vC] = CC * CC + DC * DC + aC * aC, AC[vC] = vC
      }
      AC.sort(((CC, DC) => PC[DC] - PC[CC]));
      const KC = new Float32Array(3 * lC.count),
        LC = new Float32Array(4 * lC.count);
      AC.forEach(((CC, DC) => {
        KC.set(lC.hy.subarray(3 * CC, 3 * CC + 3), 3 * DC), LC.set(lC.colours.subarray(4 * CC, 4 * CC + 4), 4 * DC)
      })), YC(CC.translucentCells, KC, LC, lC.count), CC.needsRender = !0
    }

    function pC(CC, DC) {
      const lC = (lC, oC, aC) => new bC.tQ(0 === lC ? CC[0] : DC[0], 0 === oC ? CC[1] : DC[1], 0 === aC ? CC[2] : DC[2]),
        oC = [];
      for (const aC of [0, 1])
        for (const CC of [0, 1]) oC.push([lC(0, aC, CC), lC(1, aC, CC)], [lC(aC, 0, CC), lC(aC, 1, CC)], [lC(aC, CC, 0), lC(aC, CC, 1)]);
      return oC
    }

    function CD(CC) {
      return [Math.sin(CC.heading) * Math.cos(CC.pitch), -Math.sin(CC.pitch), Math.cos(CC.heading) * Math.cos(CC.pitch)]
    }

    function DD(CC) {
      return [Math.cos(CC), 0, -Math.sin(CC)]
    }

    function lD(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: tC,
        pitch: FC
      };
      const aC = [CC.max[0] - CC.min[0], CC.max[1] - CC.min[1], CC.max[2] - CC.min[2]],
        PC = CD(oC),
        AC = DD(oC.heading),
        KC = vD(PC, AC),
        LC = Math.tan(lC / 2),
        vC = LC * DC;
      let bC = 1;
      for (const cC of [-aC[0] / 2, aC[0] / 2])
        for (const CC of [-aC[1] / 2, aC[1] / 2])
          for (const DC of [-aC[2] / 2, aC[2] / 2]) {
            const lC = [cC, CC, DC],
              oC = LD(lC, PC);
            bC = Math.max(bC, Math.abs(LD(lC, AC)) / vC - oC, Math.abs(LD(lC, KC)) / LC - oC)
          }
      return {
        position: AD([CC.min[0] + aC[0] / 2, CC.min[1] + aC[1] / 2, CC.min[2] + aC[2] / 2], KD(PC, -bC * JC)),
        heading: oC.heading,
        pitch: oC.pitch
      }
    }

    function oD(CC, DC, lC) {
      const oC = PD(CC),
        aC = PD(lC),
        PC = AD(CC.position, KD(DC, -1)),
        AC = [0, 1, 2].reduce(((CC, DC) => AD(CC, KD(aC[DC], LD(PC, oC[DC])))), [0, 0, 0]);
      return {
        position: AD(DC, AC),
        heading: lC.heading,
        pitch: lC.pitch
      }
    }

    function aD(CC) {
      return KD(AD(CC.min, CC.max), .5)
    }

    function PD(CC) {
      const DC = CD(CC),
        lC = DD(CC.heading);
      return [DC, lC, vD(DC, lC)]
    }

    function AD(CC, DC) {
      return [CC[0] + DC[0], CC[1] + DC[1], CC[2] + DC[2]]
    }

    function KD(CC, DC) {
      return [CC[0] * DC, CC[1] * DC, CC[2] * DC]
    }

    function LD(CC, DC) {
      return CC[0] * DC[0] + CC[1] * DC[1] + CC[2] * DC[2]
    }

    function vD(CC, DC) {
      return [CC[1] * DC[2] - CC[2] * DC[1], CC[2] * DC[0] - CC[0] * DC[2], CC[0] * DC[1] - CC[1] * DC[0]]
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);