export const id = 301;
export const ids = [301];
export const modules = {
  43148: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => MV
    });
    PV(7903);
    var tV = PV(70),
      pV = PV(43156),
      fV = PV(43428),
      IV = PV(43537),
      SV = PV(43570),
      gV = PV(43591),
      jV = PV(40082),
      ZV = PV(39964),
      cV = PV(43713),
      bV = PV(43771),
      kV = (PV(43797), PV(1379)),
      LV = PV(219),
      TV = PV(1338),
      wV = PV(24),
      nV = PV(4359),
      eV = PV(1736),
      sV = PV(1596),
      YV = PV(7897),
      UV = PV(7908),
      CV = PV(5752),
      lV = PV(1452);
    const EV = 1.2,
      OV = .2,
      FV = .0066 * Math.PI / 180,
      KV = new Set(["Escape", "KeyG"]),
      rV = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      WV = "ArrowUp",
      dV = new Set([...Object.keys(rV), WV, "ArrowDown"]),
      aV = 32,
      iV = 1,
      zV = 10,
      uV = "F4",
      vV = "Period",
      DV = Math.PI / 2 - .001,
      BV = Math.PI / 6,
      QV = Math.PI / 6,
      oV = 1.08,
      hV = [{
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
      qV = 24,
      GV = 7,
      JV = 4,
      NV = .01,
      RV = 4;

    function MV(VV) {
      let {
        heatmap: XV,
        scale: PV,
        fullyOpaqueFrom: iV,
        bounds: BV,
        fitBounds: QV,
        schematic: oV,
        controls: hV,
        onStepTime: qV,
        onShowAllTime: GV,
        onTogglePlaying: JV,
        getReadout: RV = null
      } = VV;
      const {
        t: MV
      } = (0, TV.F)(), {
        clientEscMenuOptions: fX
      } = (0, wV.k)(["clientEscMenuOptions"]), gX = (0, tV.useRef)(null), jX = (0, tV.useRef)(null), ZX = (0, tV.useRef)(null), cX = (0, nV.c)(gX), [bX, kX] = (0, tV.useState)(!1), [LX, TX] = (0, tV.useState)(!1), [wX, nX] = (0, tV.useState)(!0), eX = (0, tV.useRef)(!1), [sX, YX] = (0, tV.useState)(!1), UX = LX || !wX && sX, [CX, lX] = (0, tV.useState)(!1), [EX, OX] = (0, tV.useState)(!0), [FX, KX] = (0, tV.useState)(null), rX = BV.min, [WX, dX] = (0, tV.useState)(rX);
      WX[0] === rX[0] && WX[1] === rX[1] && WX[2] === rX[2] || (dX(rX), null !== FX && KX({
        ...FX,
        position: IX(FX.position, IX(WX, SX(rX, -1)))
      }));
      const aX = (0, tV.useMemo)((() => function(VV) {
          return [VV.max[0] - VV.min[0] + 1, VV.max[1] - VV.min[1] + 1, VV.max[2] - VV.min[2] + 1]
        }(BV)), [BV]),
        iX = (0, tV.useMemo)((() => function(VV, XV) {
          const PV = [],
            tV = [];
          for (const [pV, fV] of Object.entries(VV.frequencies)) {
            const VV = Number(pV);
            for (const [pV, IV] of Object.entries(fV)) {
              const fV = Number(pV);
              for (const [pV, SV] of Object.entries(IV)) SV <= 0 || (PV.push(VV - XV[0], fV - XV[1], Number(pV) - XV[2]), tV.push(SV))
            }
          }
          return {
            positions: Int32Array.from(PV),
            values: Float64Array.from(tV),
            count: tV.length
          }
        }(XV, rX)), [XV, rX]),
        zX = EV * fX.cameraFOV / 100,
        uX = cX.height > 0 ? cX.width / cX.height : 1,
        vX = (0, tV.useMemo)((() => function(VV, XV) {
          return {
            min: [VV.min[0] - XV[0], VV.min[1] - XV[1], VV.min[2] - XV[2]],
            max: [VV.max[0] - XV[0] + 1, VV.max[1] - XV[1] + 1, VV.max[2] - XV[2] + 1]
          }
        }(QV, rX)), [QV, rX]),
        DX = PX(vX, uX, zX),
        BX = null !== FX && void 0 !== FX ? FX : DX,
        QX = (0, tV.useRef)({
          fittedView: DX,
          fieldOfView: zX,
          mouseSensitivity: fX.mouseSensitivity,
          canLock: wX
        });
      QX.current = {
        fittedView: DX,
        fieldOfView: zX,
        mouseSensitivity: fX.mouseSensitivity,
        canLock: wX
      };
      const oX = (0, tV.useMemo)((() => {
          if (!UX) return null;
          const VV = (VV, PV, tV) => {
              var pV, fV, IV;
              return null !== (pV = null === (fV = XV.frequencies[VV + rX[0]]) || void 0 === fV || null === (IV = fV[PV + rX[1]]) || void 0 === IV ? void 0 : IV[tV + rX[2]]) && void 0 !== pV ? pV : 0
            },
            tV = function(VV, XV, PV, tV) {
              let pV = 0,
                fV = 1 / 0;
              for (const cV of [0, 1, 2]) {
                if (0 === XV[cV]) {
                  if (VV[cV] < 0 || VV[cV] > PV[cV]) return null;
                  continue
                }
                const tV = (0 - VV[cV]) / XV[cV],
                  IV = (PV[cV] - VV[cV]) / XV[cV];
                pV = Math.max(pV, Math.min(tV, IV)), fV = Math.min(fV, Math.max(tV, IV))
              }
              if (pV > fV) return null;
              const IV = [0, 1, 2].map((tV => Math.min(PV[tV] - 1, Math.max(0, Math.floor(VV[tV] + XV[tV] * pV))))),
                SV = [0, 1, 2].map((VV => Math.sign(XV[VV]))),
                gV = [0, 1, 2].map((PV => {
                  if (0 === SV[PV]) return 1 / 0;
                  return ((SV[PV] > 0 ? IV[PV] + 1 : IV[PV]) - VV[PV]) / XV[PV]
                })),
                jV = [0, 1, 2].map((VV => 0 === SV[VV] ? 1 / 0 : Math.abs(1 / XV[VV])));
              let ZV = null;
              for (;;) {
                const VV = tV(IV[0], IV[1], IV[2]);
                if (VV >= 1) return IV;
                VV > 0 && (ZV = [IV[0], IV[1], IV[2]]);
                const XV = gV[0] < gV[1] ? gV[0] < gV[2] ? 0 : 2 : gV[1] < gV[2] ? 1 : 2;
                if (gV[XV] > fV) return ZV;
                if (IV[XV] += SV[XV], gV[XV] += jV[XV], IV[XV] < 0 || IV[XV] >= PV[XV]) return ZV
              }
            }(BX.position, VX(BX), aX, ((XV, tV, pV) => (0, YV.z)(VV(XV, tV, pV), PV, iV)));
          return null === tV ? null : {
            x: tV[0] + rX[0],
            y: tV[1] + rX[1],
            z: tV[2] + rX[2],
            value: VV(tV[0], tV[1], tV[2])
          }
        }), [UX, XV, rX, BX, aX, PV, iV]),
        {
          keyHandlers: hX
        } = (0, UV.c)({
          isEnabled: UX,
          claimedKeyCodes: dV,
          Bb: VV => {
            KX((XV => function(VV, XV) {
              const PV = [Math.sin(VV.heading), 0, Math.cos(VV.heading)],
                tV = IX(IX(SX(PV, XV.forward), SX(XX(VV.heading), XV.right)), [0, XV.up, 0]);
              return {
                ...VV,
                position: IX(VV.position, tV)
              }
            }(null !== XV && void 0 !== XV ? XV : QX.current.fittedView, VV)))
          },
          onZoomChange: lX
        });
      (0, tV.useEffect)((() => {
        const VV = jX.current;
        if (!VV) return;
        let XV;
        try {
          XV = function(VV, XV) {
            const PV = new pV.d(VV, !0, {
                stencil: !1
              }, !0),
              tV = new fV.c(PV),
              [kV, LV, TV] = YV.S;
            tV.clearColor = new jV.c(kV / 255, LV / 255, TV / 255, 1);
            const wV = new IV.b("Heatmap3DCamera", ZV.hL.Zero(), tV);
            wV.fov = XV, wV.minZ = .05;
            const nV = new SV.c("Heatmap3DLight", new ZV.hL(.4, 1, -.6), tV);
            nV.diffuse = jV.Color3.White(), nV.groundColor = jV.Color3.Black(), nV.specular = jV.Color3.Black();
            const eV = new gV.StandardMaterial("Heatmap3DCellMaterial", tV);
            eV.diffuseColor = new jV.Color3(.4, .4, .4), eV.emissiveColor = new jV.Color3(.62, .62, .62), eV.specularColor = jV.Color3.Black();
            const sV = (0, cV.b)("Heatmap3DCells", {
              size: 1
            }, tV);
            sV.material = eV, sV.AT = !1, sV.oL = !0, sV.isVisible = !1;
            const UV = (0, cV.b)("Heatmap3DTranslucentCells", {
              size: 1
            }, tV);
            UV.material = eV, UV.hasVertexAlpha = !0, UV.AT = !1, UV.oL = !0, UV.isVisible = !1;
            const CV = new gV.StandardMaterial("Heatmap3DSchematicMaterial", tV);
            CV.diffuseColor = new jV.Color3(.6, .6, .6), CV.emissiveColor = new jV.Color3(.4, .4, .4), CV.specularColor = jV.Color3.Black();
            const lV = (0, cV.b)("Heatmap3DSchematicBlocks", {
              size: 1
            }, tV);
            lV.material = CV, lV.AT = !1, lV.oL = !0, lV.isVisible = !1;
            const EV = (0, bV.e)("Heatmap3DTarget", {
              lines: mV([-.52, -.52, -.52], [.52, .52, .52])
            }, tV);
            return EV.color = new jV.Color3(.06, .14, .23), EV.renderingGroupId = 1, EV.AT = !1, EV.isVisible = !1, {
              engine: PV,
              RT: tV,
              camera: wV,
              cells: sV,
              translucentCells: UV,
              translucent: {
                Sw: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: lV,
              targetOutline: EV,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: XV,
              needsRender: !0
            }
          }(VV, QX.current.fieldOfView)
        } catch (PV) {
          return console.error("Failed to start the 3D heatmap", PV), void kX(!0)
        }
        return ZX.current = XV, XV.engine.runRenderLoop((() => {
          const VV = XV.camera;
          VV.fov !== XV.targetFieldOfView && (VV.fov += (XV.targetFieldOfView - VV.fov) * (VV.fov > XV.targetFieldOfView ? .3 : .2), Math.abs(XV.targetFieldOfView - VV.fov) < 5e-4 && (VV.fov = XV.targetFieldOfView), XV.needsRender = !0), XV.needsRender && (XV.RT.render(), XV.needsRender = !XV.RT.isReady() || !XV.engine.areAllEffectsReady())
        })), () => {
          ZX.current = null, XV.engine.dispose()
        }
      }), []), (0, tV.useEffect)((() => {
        const VV = jX.current;
        if (!VV) return;
        const XV = () => {
            eX.current = !1, TX(document.pointerLockElement === VV)
          },
          PV = () => {
            eX.current && (eX.current = !1, nX(!1))
          },
          tV = XV => {
            const PV = !QX.current.canLock && document.activeElement === VV && 0 !== (1 & XV.buttons);
            if (document.pointerLockElement !== VV && !PV) return;
            const tV = QX.current.mouseSensitivity * FV;
            KX((VV => function(VV, XV, PV) {
              const tV = 2 * Math.PI;
              return {
                ...VV,
                heading: ((VV.heading + XV) % tV + tV) % tV,
                pitch: Math.max(-DV, Math.min(DV, VV.pitch + PV))
              }
            }(null !== VV && void 0 !== VV ? VV : QX.current.fittedView, XV.movementX * tV, XV.movementY * tV)))
          };
        return document.addEventListener("pointerlockchange", XV), document.addEventListener("pointerlockerror", PV), document.addEventListener("pointermove", tV), () => {
          document.removeEventListener("pointerlockchange", XV), document.removeEventListener("pointerlockerror", PV), document.removeEventListener("pointermove", tV), document.pointerLockElement === VV && (0, CV.e)()
        }
      }), []), (0, tV.useEffect)((() => {
        const VV = ZX.current;
        null !== VV && 0 !== cX.width && 0 !== cX.height && (VV.engine.resize(), VV.needsRender = !0)
      }), [cX.width, cX.height]), (0, tV.useEffect)((() => {
        const VV = ZX.current;
        null !== VV && (VV.targetFieldOfView = zX * (CX ? OV : 1))
      }), [zX, CX]), (0, tV.useEffect)((() => {
        const VV = ZX.current;
        null !== VV && function(VV, XV, PV, tV) {
          const pV = [],
            fV = [],
            IV = [],
            SV = [];
          for (let gV = 0; gV < XV.count; gV++) {
            const VV = XV.values[gV],
              jV = (0, YV.z)(VV, PV, tV);
            if (jV <= 0) continue;
            const [ZV, cV, bV] = (0, YV.q)((0, YV.M)(VV, PV)), kV = jV >= 1;
            (kV ? pV : IV).push(XV.positions[3 * gV] + .5, XV.positions[3 * gV + 1] + .5, XV.positions[3 * gV + 2] + .5), (kV ? fV : SV).push(ZV / 255, cV / 255, bV / 255, jV)
          }
          xV(VV.cells, Float32Array.from(pV), Float32Array.from(fV), fV.length / 4), VV.translucent = {
            Sw: Float32Array.from(IV),
            colours: Float32Array.from(SV),
            count: SV.length / 4
          }, VV.translucentSortedFrom = null, HV(VV), VV.needsRender = !0
        }(VV, iX, PV, iV)
      }), [iX, PV, iV]), (0, tV.useEffect)((() => {
        const VV = ZX.current;
        null !== VV && function(VV, XV) {
          VV.chunkGridOrigin = XV, VV.chunkGridCentre = null, yV(VV)
        }(VV, BV.min)
      }), [BV]), (0, tV.useEffect)((() => {
        const VV = ZX.current;
        null !== VV && function(VV, XV, PV) {
          const tV = [],
            pV = [];
          if (null !== XV) {
            const {
              positions: VV,
              colours: fV,
              count: IV
            } = XV.surface;
            for (let XV = 0; XV < IV; XV++) {
              const IV = [VV[3 * XV], VV[3 * XV + 1], VV[3 * XV + 2]];
              [0, 1, 2].every((VV => IV[VV] >= PV.min[VV] - aV && IV[VV] <= PV.max[VV] + aV)) && (tV.push(IV[0] - PV.min[0] + .5, IV[1] - PV.min[1] + .5, IV[2] - PV.min[2] + .5), pV.push(fV[3 * XV] / 255, fV[3 * XV + 1] / 255, fV[3 * XV + 2] / 255, 1))
            }
          }
          xV(VV.schematicBlocks, Float32Array.from(tV), Float32Array.from(pV), pV.length / 4), VV.needsRender = !0
        }(VV, oV, BV)
      }), [oV, BV]), (0, tV.useEffect)((() => {
        const VV = ZX.current;
        null !== VV && null !== VV.chunkGrid && (VV.chunkGrid.isVisible = EX, VV.needsRender = !0)
      }), [EX, BV]), (0, tV.useEffect)((() => {
        const VV = ZX.current;
        null !== VV && function(VV, XV, PV) {
          const {
            camera: tV
          } = VV;
          tV.position.set(XV.position[0], XV.position[1], XV.position[2]), tV.rotation.set(XV.pitch, XV.heading, 0);
          const pV = (zV + 1) * LV.e.wc * Math.sqrt(3);
          tV.maxZ = Math.max(pV, Math.hypot(...IX(XV.position, SX(pX({
            min: [0, 0, 0],
            max: PV
          }), -1))) + 2 * Math.hypot(...PV)), yV(VV), HV(VV), VV.needsRender = !0
        }(VV, BX, aX)
      }), [BX, aX]), (0, tV.useEffect)((() => {
        const VV = ZX.current;
        null !== VV && (VV.targetOutline.isVisible = null !== oX, null !== oX && VV.targetOutline.position.set(oX.x - rX[0] + .5, oX.y - rX[1] + .5, oX.z - rX[2] + .5), VV.needsRender = !0)
      }), [oX, rX]);
      return (0, lV.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: gX,
        children: [(0, lV.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: jX,
          style: {
            width: `${cX.width}px`,
            height: `${cX.height}px`
          },
          tabIndex: 0,
          "aria-label": MV("3D heatmap"),
          onClick: () => {
            const VV = jX.current;
            if (null === VV) return;
            if (VV.focus({
                preventScroll: !0
              }), LX || !wX) return;
            const XV = VV.requestPointerLock();
            XV instanceof Promise ? XV.catch((VV => {
              VV instanceof DOMException && ("WrongDocumentError" === VV.name || "NotSupportedError" === VV.name) && nX(!1)
            })) : eX.current = !0
          },
          ...hX,
          onKeyDown: VV => {
            if (UX && KV.has(VV.code)) return VV.preventDefault(), void(() => {
              const VV = jX.current;
              null !== VV && document.pointerLockElement === VV ? (0, CV.e)() : null === VV || void 0 === VV || VV.blur()
            })();
            const XV = rV[VV.code];
            return UX && void 0 !== XV ? (VV.preventDefault(), void qV(XV)) : UX && (0, UV.b)("replayPlayPause", VV.code) && !(0, UV.b)("Zoom", VV.code) ? (VV.preventDefault(), void(VV.repeat || JV())) : UX && VV.code === WV ? (VV.preventDefault(), void GV()) : UX && VV.code === vV ? (VV.preventDefault(), void KX(null)) : UX && VV.code === uV ? (VV.preventDefault(), void OX((VV => !VV))) : void hX.onKeyDown(VV)
          },
          onFocus: () => {
            YX(!0)
          },
          onBlur: () => {
            YX(!1), hX.onBlur()
          }
        }), bX && (0, lV.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: MV("3D view isn't available in this browser.")
        }), UX && (0, lV.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, lV.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: BX.position.map(((VV, XV) => (VV + rX[XV]).toFixed(2))).join(" ")
        }), EX && (0, lV.jsx)(AV, {
          heading: BX.heading,
          pitch: BX.pitch,
          onViewFrom: VV => {
            const XV = SX(VV, -1),
              PV = 0 === XV[1] ? {
                heading: Math.atan2(XV[0], XV[2]),
                pitch: 0
              } : {
                heading: BX.heading,
                pitch: XV[1] < 0 ? DV : -DV
              };
            KX(PX(vX, uX, zX, PV))
          },
          onTurn: (VV, XV) => {
            KX((PV => function(VV, XV, PV, tV) {
              return tX(VV, XV, {
                heading: VV.heading + PV * NV,
                pitch: Math.max(-DV, Math.min(DV, VV.pitch + tV * NV))
              })
            }(null !== PV && void 0 !== PV ? PV : QX.current.fittedView, pX(vX), VV, XV)))
          },
          onFlip: () => {
            KX((VV => function(VV, XV) {
              return tX(VV, XV, {
                heading: VV.heading + Math.PI,
                pitch: -VV.pitch
              })
            }(null !== VV && void 0 !== VV ? VV : QX.current.fittedView, pX(vX))))
          }
        }), null !== oX && (0, lV.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === RV ? MV("studio:heatmapBlockReadout", {
            x: oX.x,
            y: oX.y,
            z: oX.z,
            count: (0, kV.N)(oX.value)
          }) : RV(oX.x, oX.y, oX.z, oX.value)
        }), (0, lV.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [hV, (0, lV.jsx)(eV.N, {
            active: null === FX,
            onClick: () => {
              KX(null)
            },
            children: (0, lV.jsx)(sV.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function AV(VV) {
      let {
        heading: XV,
        pitch: PV,
        onViewFrom: pV,
        onTurn: fV,
        onFlip: IV
      } = VV;
      const {
        t: SV
      } = (0, TV.F)(), gV = (0, tV.useRef)(null), jV = VX({
        heading: XV,
        pitch: PV
      }), ZV = XX(XV), cV = jX(jV, ZV), bV = qV + GV + 2, kV = hV.flatMap((VV => [1, -1].map((XV => {
        const PV = SX(VV.direction, XV);
        return {
          ...VV,
          sign: XV,
          direction: PV,
          endX: bV + gX(PV, ZV) * qV,
          endY: bV - gX(PV, cV) * qV,
          depth: gX(PV, jV)
        }
      })))).sort(((VV, XV) => XV.depth - VV.depth));
      return (0, lV.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * bV,
        height: 2 * bV,
        "aria-hidden": !0,
        onPointerDown: VV => {
          var XV, PV;
          VV.currentTarget.setPointerCapture(VV.pointerId);
          const tV = VV.target,
            pV = tV.getAttribute("data-end");
          gV.current = {
            pointerId: VV.pointerId,
            x: VV.clientX,
            y: VV.clientY,
            travel: 0,
            side: null === pV ? null : null !== (XV = null === (PV = kV[Number(pV)]) || void 0 === PV ? void 0 : PV.direction) && void 0 !== XV ? XV : null,
            isOnMiddle: tV.hasAttribute("data-middle")
          }
        },
        onPointerMove: VV => {
          const XV = gV.current;
          if (null === XV || XV.pointerId !== VV.pointerId) return;
          const PV = VV.clientX - XV.x,
            tV = VV.clientY - XV.y;
          XV.x = VV.clientX, XV.y = VV.clientY, XV.travel += Math.abs(PV) + Math.abs(tV), XV.travel >= RV && fV(PV, tV)
        },
        onPointerUp: VV => {
          const XV = gV.current;
          gV.current = null, null === XV || XV.pointerId !== VV.pointerId || XV.travel >= RV || (null !== XV.side ? pV(XV.side) : XV.isOnMiddle && IV())
        },
        onPointerCancel: () => {
          gV.current = null
        },
        children: [kV.map(((VV, XV) => {
          const PV = VV.sign > 0;
          return (0, lV.jsxs)("g", {
            children: [(0, lV.jsx)("line", {
              x1: bV,
              y1: bV,
              x2: VV.endX,
              y2: VV.endY,
              stroke: VV.colour,
              strokeOpacity: PV ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, lV.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": XV,
              cx: VV.endX,
              cy: VV.endY,
              r: PV ? GV : GV - 1,
              fill: VV.colour,
              fillOpacity: PV ? 1 : .3,
              stroke: VV.colour,
              strokeWidth: PV ? 0 : 1.5,
              children: (0, lV.jsx)("title", {
                children: `${SV("View from")} ${PV?"+":"\u2212"}${VV.name}`
              })
            }), PV && (0, lV.jsx)("text", {
              pointerEvents: "none",
              x: VV.endX,
              y: VV.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: VV.name
            })]
          }, `${PV?"+":"-"}${VV.name}`)
        })), (0, lV.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: bV,
          cy: bV,
          r: JV,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, lV.jsx)("title", {
            children: SV("View from the opposite side")
          })
        })]
      })
    }

    function yV(VV) {
      var XV, PV, tV;
      const {
        chunkGridOrigin: pV,
        camera: fV
      } = VV;
      if (null === pV) return;
      const IV = [fV.position.x, fV.position.y, fV.position.z],
        SV = [0, 2].map((VV => Math.floor((IV[VV] + pV[VV]) / LV.e.wc))),
        gV = VV.chunkGridCentre;
      if (null !== gV && gV.every(((VV, XV) => VV === SV[XV]))) return;
      const cV = null === (XV = null === (PV = VV.chunkGrid) || void 0 === PV ? void 0 : PV.isVisible) || void 0 === XV || XV;
      null === (tV = VV.chunkGrid) || void 0 === tV || tV.dispose();
      const [kV, TV] = [0, 2].map(((VV, XV) => {
        const PV = [];
        for (let tV = SV[XV] - zV; tV <= SV[XV] + zV + 1; tV++) PV.push(tV * LV.e.wc - pV[VV]);
        return PV
      })), wV = -pV[1], nV = [];
      for (const jV of TV) nV.push([new ZV.hL(kV[0], wV, jV), new ZV.hL(kV[kV.length - 1], wV, jV)]);
      for (const jV of kV) nV.push([new ZV.hL(jV, wV, TV[0]), new ZV.hL(jV, wV, TV[TV.length - 1])]);
      const eV = (0, bV.e)("Heatmap3DChunkGrid", {
        lines: nV
      }, VV.RT);
      eV.color = new jV.Color3(.45, .6, .78), eV.AT = !1, eV.isVisible = cV, VV.chunkGrid = eV, VV.chunkGridCentre = SV, VV.needsRender = !0
    }

    function xV(VV, XV, PV, tV) {
      VV.VPV("matrix", function(VV, XV) {
        const PV = new Float32Array(16 * XV);
        for (let tV = 0; tV < XV; tV++) {
          const XV = 16 * tV;
          PV[XV] = 1, PV[XV + 5] = 1, PV[XV + 10] = 1, PV[XV + 12] = VV[3 * tV], PV[XV + 13] = VV[3 * tV + 1], PV[XV + 14] = VV[3 * tV + 2], PV[XV + 15] = 1
        }
        return PV
      }(XV, tV), 16, !0), VV.VPV("color", PV, 4, !0), VV.isVisible = tV > 0
    }

    function HV(VV) {
      const {
        camera: XV,
        translucent: PV
      } = VV, tV = [XV.position.x, XV.position.y, XV.position.z], pV = VV.translucentSortedFrom;
      if (null !== pV && Math.hypot(tV[0] - pV[0], tV[1] - pV[1], tV[2] - pV[2]) < iV) return;
      VV.translucentSortedFrom = tV;
      const fV = new Float64Array(PV.count),
        IV = new Uint32Array(PV.count);
      for (let jV = 0; jV < PV.count; jV++) {
        const VV = PV.Sw[3 * jV] - tV[0],
          XV = PV.Sw[3 * jV + 1] - tV[1],
          pV = PV.Sw[3 * jV + 2] - tV[2];
        fV[jV] = VV * VV + XV * XV + pV * pV, IV[jV] = jV
      }
      IV.sort(((VV, XV) => fV[XV] - fV[VV]));
      const SV = new Float32Array(3 * PV.count),
        gV = new Float32Array(4 * PV.count);
      IV.forEach(((VV, XV) => {
        SV.set(PV.Sw.subarray(3 * VV, 3 * VV + 3), 3 * XV), gV.set(PV.colours.subarray(4 * VV, 4 * VV + 4), 4 * XV)
      })), xV(VV.translucentCells, SV, gV, PV.count), VV.needsRender = !0
    }

    function mV(VV, XV) {
      const PV = (PV, tV, pV) => new ZV.hL(0 === PV ? VV[0] : XV[0], 0 === tV ? VV[1] : XV[1], 0 === pV ? VV[2] : XV[2]),
        tV = [];
      for (const pV of [0, 1])
        for (const VV of [0, 1]) tV.push([PV(0, pV, VV), PV(1, pV, VV)], [PV(pV, 0, VV), PV(pV, 1, VV)], [PV(pV, VV, 0), PV(pV, VV, 1)]);
      return tV
    }

    function VX(VV) {
      return [Math.sin(VV.heading) * Math.cos(VV.pitch), -Math.sin(VV.pitch), Math.cos(VV.heading) * Math.cos(VV.pitch)]
    }

    function XX(VV) {
      return [Math.cos(VV), 0, -Math.sin(VV)]
    }

    function PX(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: BV,
        pitch: QV
      };
      const pV = [VV.max[0] - VV.min[0], VV.max[1] - VV.min[1], VV.max[2] - VV.min[2]],
        fV = VX(tV),
        IV = XX(tV.heading),
        SV = jX(fV, IV),
        gV = Math.tan(PV / 2),
        jV = gV * XV;
      let ZV = 1;
      for (const cV of [-pV[0] / 2, pV[0] / 2])
        for (const VV of [-pV[1] / 2, pV[1] / 2])
          for (const XV of [-pV[2] / 2, pV[2] / 2]) {
            const PV = [cV, VV, XV],
              tV = gX(PV, fV);
            ZV = Math.max(ZV, Math.abs(gX(PV, IV)) / jV - tV, Math.abs(gX(PV, SV)) / gV - tV)
          }
      return {
        position: IX([VV.min[0] + pV[0] / 2, VV.min[1] + pV[1] / 2, VV.min[2] + pV[2] / 2], SX(fV, -ZV * oV)),
        heading: tV.heading,
        pitch: tV.pitch
      }
    }

    function tX(VV, XV, PV) {
      const tV = fX(VV),
        pV = fX(PV),
        fV = IX(VV.position, SX(XV, -1)),
        IV = [0, 1, 2].reduce(((VV, XV) => IX(VV, SX(pV[XV], gX(fV, tV[XV])))), [0, 0, 0]);
      return {
        position: IX(XV, IV),
        heading: PV.heading,
        pitch: PV.pitch
      }
    }

    function pX(VV) {
      return SX(IX(VV.min, VV.max), .5)
    }

    function fX(VV) {
      const XV = VX(VV),
        PV = XX(VV.heading);
      return [XV, PV, jX(XV, PV)]
    }

    function IX(VV, XV) {
      return [VV[0] + XV[0], VV[1] + XV[1], VV[2] + XV[2]]
    }

    function SX(VV, XV) {
      return [VV[0] * XV, VV[1] * XV, VV[2] * XV]
    }

    function gX(VV, XV) {
      return VV[0] * XV[0] + VV[1] * XV[1] + VV[2] * XV[2]
    }

    function jX(VV, XV) {
      return [VV[1] * XV[2] - VV[2] * XV[1], VV[2] * XV[0] - VV[0] * XV[2], VV[0] * XV[1] - VV[1] * XV[0]]
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);