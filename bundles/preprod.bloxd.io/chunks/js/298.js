export const id = 298;
export const ids = [298];
export const modules = {
  42617: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => cF
    });
    pF(7743);
    var HF = pF(51),
      oF = pF(42626),
      vF = pF(42903),
      WF = pF(43001),
      tF = pF(43033),
      KF = pF(43050),
      zF = pF(39503),
      CF = pF(39408),
      qF = pF(43183),
      gF = pF(43230),
      iF = (pF(43255), pF(1348)),
      lF = pF(182),
      sF = pF(1314),
      ZF = pF(20),
      yF = pF(4049),
      JF = pF(1665),
      RF = pF(1550),
      DF = pF(7739),
      hF = pF(7746),
      bF = pF(5599),
      OF = pF(1429);
    const YF = 1.2,
      XF = .2,
      QF = .0066 * Math.PI / 180,
      mF = new Set(["Escape", "KeyG"]),
      IF = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      MF = "ArrowUp",
      TF = new Set([...Object.keys(IF), MF, "ArrowDown"]),
      LF = 32,
      xF = 1,
      fF = 10,
      aF = "F4",
      VF = "Period",
      EF = Math.PI / 2 - .001,
      dF = Math.PI / 6,
      nF = Math.PI / 6,
      BF = 1.08,
      AF = [{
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
      UF = 24,
      eF = 7,
      GF = 4,
      SF = .01,
      wF = 4;

    function cF(FF) {
      let {
        heatmap: jF,
        scale: pF,
        fullyOpaqueFrom: xF,
        bounds: dF,
        fitBounds: nF,
        schematic: BF,
        controls: AF,
        onStepTime: UF,
        onShowAllTime: eF,
        onTogglePlaying: GF,
        getReadout: wF = null
      } = FF;
      const {
        t: cF
      } = (0, sF.C)(), {
        clientEscMenuOptions: vj
      } = (0, ZF.p)(["clientEscMenuOptions"]), Kj = (0, HF.useRef)(null), zj = (0, HF.useRef)(null), Cj = (0, HF.useRef)(null), qj = (0, yF.d)(Kj), [gj, ij] = (0, HF.useState)(!1), [lj, sj] = (0, HF.useState)(!1), [Zj, yj] = (0, HF.useState)(!0), Jj = (0, HF.useRef)(!1), [Rj, Dj] = (0, HF.useState)(!1), hj = lj || !Zj && Rj, [bj, Oj] = (0, HF.useState)(!1), [Yj, Xj] = (0, HF.useState)(!0), [Qj, mj] = (0, HF.useState)(null), Ij = dF.min, [Mj, Tj] = (0, HF.useState)(Ij);
      Mj[0] === Ij[0] && Mj[1] === Ij[1] && Mj[2] === Ij[2] || (Tj(Ij), null !== Qj && mj({
        ...Qj,
        position: Wj(Qj.position, Wj(Mj, tj(Ij, -1)))
      }));
      const Lj = (0, HF.useMemo)((() => function(FF) {
          return [FF.max[0] - FF.min[0] + 1, FF.max[1] - FF.min[1] + 1, FF.max[2] - FF.min[2] + 1]
        }(dF)), [dF]),
        xj = (0, HF.useMemo)((() => function(FF, jF) {
          const pF = [],
            HF = [];
          for (const [oF, vF] of Object.entries(FF.frequencies)) {
            const FF = Number(oF);
            for (const [oF, WF] of Object.entries(vF)) {
              const vF = Number(oF);
              for (const [oF, tF] of Object.entries(WF)) tF <= 0 || (pF.push(FF - jF[0], vF - jF[1], Number(oF) - jF[2]), HF.push(tF))
            }
          }
          return {
            positions: Int32Array.from(pF),
            values: Float64Array.from(HF),
            count: HF.length
          }
        }(jF, Ij)), [jF, Ij]),
        fj = YF * vj.cameraFOV / 100,
        aj = qj.height > 0 ? qj.width / qj.height : 1,
        Vj = (0, HF.useMemo)((() => function(FF, jF) {
          return {
            min: [FF.min[0] - jF[0], FF.min[1] - jF[1], FF.min[2] - jF[2]],
            max: [FF.max[0] - jF[0] + 1, FF.max[1] - jF[1] + 1, FF.max[2] - jF[2] + 1]
          }
        }(nF, Ij)), [nF, Ij]),
        Ej = pj(Vj, aj, fj),
        dj = null !== Qj && void 0 !== Qj ? Qj : Ej,
        nj = (0, HF.useRef)({
          fittedView: Ej,
          fieldOfView: fj,
          mouseSensitivity: vj.mouseSensitivity,
          canLock: Zj
        });
      nj.current = {
        fittedView: Ej,
        fieldOfView: fj,
        mouseSensitivity: vj.mouseSensitivity,
        canLock: Zj
      };
      const Bj = (0, HF.useMemo)((() => {
          if (!hj) return null;
          const FF = (FF, pF, HF) => {
              var oF, vF, WF;
              return null !== (oF = null === (vF = jF.frequencies[FF + Ij[0]]) || void 0 === vF || null === (WF = vF[pF + Ij[1]]) || void 0 === WF ? void 0 : WF[HF + Ij[2]]) && void 0 !== oF ? oF : 0
            },
            HF = function(FF, jF, pF, HF) {
              let oF = 0,
                vF = 1 / 0;
              for (const qF of [0, 1, 2]) {
                if (0 === jF[qF]) {
                  if (FF[qF] < 0 || FF[qF] > pF[qF]) return null;
                  continue
                }
                const HF = (0 - FF[qF]) / jF[qF],
                  WF = (pF[qF] - FF[qF]) / jF[qF];
                oF = Math.max(oF, Math.min(HF, WF)), vF = Math.min(vF, Math.max(HF, WF))
              }
              if (oF > vF) return null;
              const WF = [0, 1, 2].map((HF => Math.min(pF[HF] - 1, Math.max(0, Math.floor(FF[HF] + jF[HF] * oF))))),
                tF = [0, 1, 2].map((FF => Math.sign(jF[FF]))),
                KF = [0, 1, 2].map((pF => {
                  if (0 === tF[pF]) return 1 / 0;
                  return ((tF[pF] > 0 ? WF[pF] + 1 : WF[pF]) - FF[pF]) / jF[pF]
                })),
                zF = [0, 1, 2].map((FF => 0 === tF[FF] ? 1 / 0 : Math.abs(1 / jF[FF])));
              let CF = null;
              for (;;) {
                const FF = HF(WF[0], WF[1], WF[2]);
                if (FF >= 1) return WF;
                FF > 0 && (CF = [WF[0], WF[1], WF[2]]);
                const jF = KF[0] < KF[1] ? KF[0] < KF[2] ? 0 : 2 : KF[1] < KF[2] ? 1 : 2;
                if (KF[jF] > vF) return CF;
                if (WF[jF] += tF[jF], KF[jF] += zF[jF], WF[jF] < 0 || WF[jF] >= pF[jF]) return CF
              }
            }(dj.position, Fj(dj), Lj, ((jF, HF, oF) => (0, DF.w)(FF(jF, HF, oF), pF, xF)));
          return null === HF ? null : {
            x: HF[0] + Ij[0],
            y: HF[1] + Ij[1],
            z: HF[2] + Ij[2],
            value: FF(HF[0], HF[1], HF[2])
          }
        }), [hj, jF, Ij, dj, Lj, pF, xF]),
        {
          keyHandlers: Aj
        } = (0, hF.d)({
          isEnabled: hj,
          claimedKeyCodes: TF,
          Bg: FF => {
            mj((jF => function(FF, jF) {
              const pF = [Math.sin(FF.heading), 0, Math.cos(FF.heading)],
                HF = Wj(Wj(tj(pF, jF.forward), tj(jj(FF.heading), jF.right)), [0, jF.up, 0]);
              return {
                ...FF,
                position: Wj(FF.position, HF)
              }
            }(null !== jF && void 0 !== jF ? jF : nj.current.fittedView, FF)))
          },
          onZoomChange: Oj
        });
      (0, HF.useEffect)((() => {
        const FF = zj.current;
        if (!FF) return;
        let jF;
        try {
          jF = function(FF, jF) {
            const pF = new oF.d(FF, !0, {
                stencil: !1
              }, !0),
              HF = new vF.d(pF),
              [iF, lF, sF] = DF.R;
            HF.clearColor = new zF.b(iF / 255, lF / 255, sF / 255, 1);
            const ZF = new WF.e("Heatmap3DCamera", CF.wl.Zero(), HF);
            ZF.fov = jF, ZF.minZ = .05;
            const yF = new tF.c("Heatmap3DLight", new CF.wl(.4, 1, -.6), HF);
            yF.diffuse = zF.Color3.White(), yF.groundColor = zF.Color3.Black(), yF.specular = zF.Color3.Black();
            const JF = new KF.StandardMaterial("Heatmap3DCellMaterial", HF);
            JF.diffuseColor = new zF.Color3(.4, .4, .4), JF.emissiveColor = new zF.Color3(.62, .62, .62), JF.specularColor = zF.Color3.Black();
            const RF = (0, qF.c)("Heatmap3DCells", {
              size: 1
            }, HF);
            RF.material = JF, RF.gZ = !1, RF.Sl = !0, RF.isVisible = !1;
            const hF = (0, qF.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, HF);
            hF.material = JF, hF.hasVertexAlpha = !0, hF.gZ = !1, hF.Sl = !0, hF.isVisible = !1;
            const bF = new KF.StandardMaterial("Heatmap3DSchematicMaterial", HF);
            bF.diffuseColor = new zF.Color3(.6, .6, .6), bF.emissiveColor = new zF.Color3(.4, .4, .4), bF.specularColor = zF.Color3.Black();
            const OF = (0, qF.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, HF);
            OF.material = bF, OF.gZ = !1, OF.Sl = !0, OF.isVisible = !1;
            const YF = (0, gF.d)("Heatmap3DTarget", {
              lines: NF([-.52, -.52, -.52], [.52, .52, .52])
            }, HF);
            return YF.color = new zF.Color3(.06, .14, .23), YF.renderingGroupId = 1, YF.gZ = !1, YF.isVisible = !1, {
              engine: pF,
              CZ: HF,
              camera: ZF,
              cells: RF,
              translucentCells: hF,
              translucent: {
                OZ: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: OF,
              targetOutline: YF,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: jF,
              needsRender: !0
            }
          }(FF, nj.current.fieldOfView)
        } catch (pF) {
          return console.error("Failed to start the 3D heatmap", pF), void ij(!0)
        }
        return Cj.current = jF, jF.engine.runRenderLoop((() => {
          const FF = jF.camera;
          FF.fov !== jF.targetFieldOfView && (FF.fov += (jF.targetFieldOfView - FF.fov) * (FF.fov > jF.targetFieldOfView ? .3 : .2), Math.abs(jF.targetFieldOfView - FF.fov) < 5e-4 && (FF.fov = jF.targetFieldOfView), jF.needsRender = !0), jF.needsRender && (jF.CZ.render(), jF.needsRender = !jF.CZ.isReady() || !jF.engine.areAllEffectsReady())
        })), () => {
          Cj.current = null, jF.engine.dispose()
        }
      }), []), (0, HF.useEffect)((() => {
        const FF = zj.current;
        if (!FF) return;
        const jF = () => {
            Jj.current = !1, sj(document.pointerLockElement === FF)
          },
          pF = () => {
            Jj.current && (Jj.current = !1, yj(!1))
          },
          HF = jF => {
            const pF = !nj.current.canLock && document.activeElement === FF && 0 !== (1 & jF.buttons);
            if (document.pointerLockElement !== FF && !pF) return;
            const HF = nj.current.mouseSensitivity * QF;
            mj((FF => function(FF, jF, pF) {
              const HF = 2 * Math.PI;
              return {
                ...FF,
                heading: ((FF.heading + jF) % HF + HF) % HF,
                pitch: Math.max(-EF, Math.min(EF, FF.pitch + pF))
              }
            }(null !== FF && void 0 !== FF ? FF : nj.current.fittedView, jF.movementX * HF, jF.movementY * HF)))
          };
        return document.addEventListener("pointerlockchange", jF), document.addEventListener("pointerlockerror", pF), document.addEventListener("pointermove", HF), () => {
          document.removeEventListener("pointerlockchange", jF), document.removeEventListener("pointerlockerror", pF), document.removeEventListener("pointermove", HF), document.pointerLockElement === FF && (0, bF.c)()
        }
      }), []), (0, HF.useEffect)((() => {
        const FF = Cj.current;
        null !== FF && 0 !== qj.width && 0 !== qj.height && (FF.engine.resize(), FF.needsRender = !0)
      }), [qj.width, qj.height]), (0, HF.useEffect)((() => {
        const FF = Cj.current;
        null !== FF && (FF.targetFieldOfView = fj * (bj ? XF : 1))
      }), [fj, bj]), (0, HF.useEffect)((() => {
        const FF = Cj.current;
        null !== FF && function(FF, jF, pF, HF) {
          const oF = [],
            vF = [],
            WF = [],
            tF = [];
          for (let KF = 0; KF < jF.count; KF++) {
            const FF = jF.values[KF],
              zF = (0, DF.w)(FF, pF, HF);
            if (zF <= 0) continue;
            const [CF, qF, gF] = (0, DF.n)((0, DF.F)(FF, pF)), iF = zF >= 1;
            (iF ? oF : WF).push(jF.positions[3 * KF] + .5, jF.positions[3 * KF + 1] + .5, jF.positions[3 * KF + 2] + .5), (iF ? vF : tF).push(CF / 255, qF / 255, gF / 255, zF)
          }
          kF(FF.cells, Float32Array.from(oF), Float32Array.from(vF), vF.length / 4), FF.translucent = {
            OZ: Float32Array.from(WF),
            colours: Float32Array.from(tF),
            count: tF.length / 4
          }, FF.translucentSortedFrom = null, PF(FF), FF.needsRender = !0
        }(FF, xj, pF, xF)
      }), [xj, pF, xF]), (0, HF.useEffect)((() => {
        const FF = Cj.current;
        null !== FF && function(FF, jF) {
          FF.chunkGridOrigin = jF, FF.chunkGridCentre = null, rF(FF)
        }(FF, dF.min)
      }), [dF]), (0, HF.useEffect)((() => {
        const FF = Cj.current;
        null !== FF && function(FF, jF, pF) {
          const HF = [],
            oF = [];
          if (null !== jF) {
            const {
              positions: FF,
              colours: vF,
              count: WF
            } = jF.surface;
            for (let jF = 0; jF < WF; jF++) {
              const WF = [FF[3 * jF], FF[3 * jF + 1], FF[3 * jF + 2]];
              [0, 1, 2].every((FF => WF[FF] >= pF.min[FF] - LF && WF[FF] <= pF.max[FF] + LF)) && (HF.push(WF[0] - pF.min[0] + .5, WF[1] - pF.min[1] + .5, WF[2] - pF.min[2] + .5), oF.push(vF[3 * jF] / 255, vF[3 * jF + 1] / 255, vF[3 * jF + 2] / 255, 1))
            }
          }
          kF(FF.schematicBlocks, Float32Array.from(HF), Float32Array.from(oF), oF.length / 4), FF.needsRender = !0
        }(FF, BF, dF)
      }), [BF, dF]), (0, HF.useEffect)((() => {
        const FF = Cj.current;
        null !== FF && null !== FF.chunkGrid && (FF.chunkGrid.isVisible = Yj, FF.needsRender = !0)
      }), [Yj, dF]), (0, HF.useEffect)((() => {
        const FF = Cj.current;
        null !== FF && function(FF, jF, pF) {
          const {
            camera: HF
          } = FF;
          HF.position.set(jF.position[0], jF.position[1], jF.position[2]), HF.rotation.set(jF.pitch, jF.heading, 0);
          const oF = (fF + 1) * lF.i.Jq * Math.sqrt(3);
          HF.maxZ = Math.max(oF, Math.hypot(...Wj(jF.position, tj(oj({
            min: [0, 0, 0],
            max: pF
          }), -1))) + 2 * Math.hypot(...pF)), rF(FF), PF(FF), FF.needsRender = !0
        }(FF, dj, Lj)
      }), [dj, Lj]), (0, HF.useEffect)((() => {
        const FF = Cj.current;
        null !== FF && (FF.targetOutline.isVisible = null !== Bj, null !== Bj && FF.targetOutline.position.set(Bj.x - Ij[0] + .5, Bj.y - Ij[1] + .5, Bj.z - Ij[2] + .5), FF.needsRender = !0)
      }), [Bj, Ij]);
      return (0, OF.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Kj,
        children: [(0, OF.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: zj,
          style: {
            width: `${qj.width}px`,
            height: `${qj.height}px`
          },
          tabIndex: 0,
          "aria-label": cF("3D heatmap"),
          onClick: () => {
            const FF = zj.current;
            if (null === FF) return;
            if (FF.focus({
                preventScroll: !0
              }), lj || !Zj) return;
            const jF = FF.requestPointerLock();
            jF instanceof Promise ? jF.catch((FF => {
              FF instanceof DOMException && ("WrongDocumentError" === FF.name || "NotSupportedError" === FF.name) && yj(!1)
            })) : Jj.current = !0
          },
          ...Aj,
          onKeyDown: FF => {
            if (hj && mF.has(FF.code)) return FF.preventDefault(), void(() => {
              const FF = zj.current;
              null !== FF && document.pointerLockElement === FF ? (0, bF.c)() : null === FF || void 0 === FF || FF.blur()
            })();
            const jF = IF[FF.code];
            return hj && void 0 !== jF ? (FF.preventDefault(), void UF(jF)) : hj && (0, hF.c)("replayPlayPause", FF.code) && !(0, hF.c)("Zoom", FF.code) ? (FF.preventDefault(), void(FF.repeat || GF())) : hj && FF.code === MF ? (FF.preventDefault(), void eF()) : hj && FF.code === VF ? (FF.preventDefault(), void mj(null)) : hj && FF.code === aF ? (FF.preventDefault(), void Xj((FF => !FF))) : void Aj.onKeyDown(FF)
          },
          onFocus: () => {
            Dj(!0)
          },
          onBlur: () => {
            Dj(!1), Aj.onBlur()
          }
        }), gj && (0, OF.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: cF("3D view isn't available in this browser.")
        }), hj && (0, OF.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, OF.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: dj.position.map(((FF, jF) => (FF + Ij[jF]).toFixed(2))).join(" ")
        }), Yj && (0, OF.jsx)(uF, {
          heading: dj.heading,
          pitch: dj.pitch,
          onViewFrom: FF => {
            const jF = tj(FF, -1),
              pF = 0 === jF[1] ? {
                heading: Math.atan2(jF[0], jF[2]),
                pitch: 0
              } : {
                heading: dj.heading,
                pitch: jF[1] < 0 ? EF : -EF
              };
            mj(pj(Vj, aj, fj, pF))
          },
          onTurn: (FF, jF) => {
            mj((pF => function(FF, jF, pF, HF) {
              return Hj(FF, jF, {
                heading: FF.heading + pF * SF,
                pitch: Math.max(-EF, Math.min(EF, FF.pitch + HF * SF))
              })
            }(null !== pF && void 0 !== pF ? pF : nj.current.fittedView, oj(Vj), FF, jF)))
          },
          onFlip: () => {
            mj((FF => function(FF, jF) {
              return Hj(FF, jF, {
                heading: FF.heading + Math.PI,
                pitch: -FF.pitch
              })
            }(null !== FF && void 0 !== FF ? FF : nj.current.fittedView, oj(Vj))))
          }
        }), null !== Bj && (0, OF.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === wF ? cF("studio:heatmapBlockReadout", {
            x: Bj.x,
            y: Bj.y,
            z: Bj.z,
            count: (0, iF.R)(Bj.value)
          }) : wF(Bj.x, Bj.y, Bj.z, Bj.value)
        }), (0, OF.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [AF, (0, OF.jsx)(JF.O, {
            active: null === Qj,
            onClick: () => {
              mj(null)
            },
            children: (0, OF.jsx)(RF.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function uF(FF) {
      let {
        heading: jF,
        pitch: pF,
        onViewFrom: oF,
        onTurn: vF,
        onFlip: WF
      } = FF;
      const {
        t: tF
      } = (0, sF.C)(), KF = (0, HF.useRef)(null), zF = Fj({
        heading: jF,
        pitch: pF
      }), CF = jj(jF), qF = zj(zF, CF), gF = UF + eF + 2, iF = AF.flatMap((FF => [1, -1].map((jF => {
        const pF = tj(FF.direction, jF);
        return {
          ...FF,
          sign: jF,
          direction: pF,
          endX: gF + Kj(pF, CF) * UF,
          endY: gF - Kj(pF, qF) * UF,
          depth: Kj(pF, zF)
        }
      })))).sort(((FF, jF) => jF.depth - FF.depth));
      return (0, OF.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * gF,
        height: 2 * gF,
        "aria-hidden": !0,
        onPointerDown: FF => {
          var jF, pF;
          FF.currentTarget.setPointerCapture(FF.pointerId);
          const HF = FF.target,
            oF = HF.getAttribute("data-end");
          KF.current = {
            pointerId: FF.pointerId,
            x: FF.clientX,
            y: FF.clientY,
            travel: 0,
            side: null === oF ? null : null !== (jF = null === (pF = iF[Number(oF)]) || void 0 === pF ? void 0 : pF.direction) && void 0 !== jF ? jF : null,
            isOnMiddle: HF.hasAttribute("data-middle")
          }
        },
        onPointerMove: FF => {
          const jF = KF.current;
          if (null === jF || jF.pointerId !== FF.pointerId) return;
          const pF = FF.clientX - jF.x,
            HF = FF.clientY - jF.y;
          jF.x = FF.clientX, jF.y = FF.clientY, jF.travel += Math.abs(pF) + Math.abs(HF), jF.travel >= wF && vF(pF, HF)
        },
        onPointerUp: FF => {
          const jF = KF.current;
          KF.current = null, null === jF || jF.pointerId !== FF.pointerId || jF.travel >= wF || (null !== jF.side ? oF(jF.side) : jF.isOnMiddle && WF())
        },
        onPointerCancel: () => {
          KF.current = null
        },
        children: [iF.map(((FF, jF) => {
          const pF = FF.sign > 0;
          return (0, OF.jsxs)("g", {
            children: [(0, OF.jsx)("line", {
              x1: gF,
              y1: gF,
              x2: FF.endX,
              y2: FF.endY,
              stroke: FF.colour,
              strokeOpacity: pF ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, OF.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": jF,
              cx: FF.endX,
              cy: FF.endY,
              r: pF ? eF : eF - 1,
              fill: FF.colour,
              fillOpacity: pF ? 1 : .3,
              stroke: FF.colour,
              strokeWidth: pF ? 0 : 1.5,
              children: (0, OF.jsx)("title", {
                children: `${tF("View from")} ${pF?"+":"\u2212"}${FF.name}`
              })
            }), pF && (0, OF.jsx)("text", {
              pointerEvents: "none",
              x: FF.endX,
              y: FF.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: FF.name
            })]
          }, `${pF?"+":"-"}${FF.name}`)
        })), (0, OF.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: gF,
          cy: gF,
          r: GF,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, OF.jsx)("title", {
            children: tF("View from the opposite side")
          })
        })]
      })
    }

    function rF(FF) {
      var jF, pF, HF;
      const {
        chunkGridOrigin: oF,
        camera: vF
      } = FF;
      if (null === oF) return;
      const WF = [vF.position.x, vF.position.y, vF.position.z],
        tF = [0, 2].map((FF => Math.floor((WF[FF] + oF[FF]) / lF.i.Jq))),
        KF = FF.chunkGridCentre;
      if (null !== KF && KF.every(((FF, jF) => FF === tF[jF]))) return;
      const qF = null === (jF = null === (pF = FF.chunkGrid) || void 0 === pF ? void 0 : pF.isVisible) || void 0 === jF || jF;
      null === (HF = FF.chunkGrid) || void 0 === HF || HF.dispose();
      const [iF, sF] = [0, 2].map(((FF, jF) => {
        const pF = [];
        for (let HF = tF[jF] - fF; HF <= tF[jF] + fF + 1; HF++) pF.push(HF * lF.i.Jq - oF[FF]);
        return pF
      })), ZF = -oF[1], yF = [];
      for (const zF of sF) yF.push([new CF.wl(iF[0], ZF, zF), new CF.wl(iF[iF.length - 1], ZF, zF)]);
      for (const zF of iF) yF.push([new CF.wl(zF, ZF, sF[0]), new CF.wl(zF, ZF, sF[sF.length - 1])]);
      const JF = (0, gF.d)("Heatmap3DChunkGrid", {
        lines: yF
      }, FF.CZ);
      JF.color = new zF.Color3(.45, .6, .78), JF.gZ = !1, JF.isVisible = qF, FF.chunkGrid = JF, FF.chunkGridCentre = tF, FF.needsRender = !0
    }

    function kF(FF, jF, pF, HF) {
      FF.wjF("matrix", function(FF, jF) {
        const pF = new Float32Array(16 * jF);
        for (let HF = 0; HF < jF; HF++) {
          const jF = 16 * HF;
          pF[jF] = 1, pF[jF + 5] = 1, pF[jF + 10] = 1, pF[jF + 12] = FF[3 * HF], pF[jF + 13] = FF[3 * HF + 1], pF[jF + 14] = FF[3 * HF + 2], pF[jF + 15] = 1
        }
        return pF
      }(jF, HF), 16, !0), FF.wjF("color", pF, 4, !0), FF.isVisible = HF > 0
    }

    function PF(FF) {
      const {
        camera: jF,
        translucent: pF
      } = FF, HF = [jF.position.x, jF.position.y, jF.position.z], oF = FF.translucentSortedFrom;
      if (null !== oF && Math.hypot(HF[0] - oF[0], HF[1] - oF[1], HF[2] - oF[2]) < xF) return;
      FF.translucentSortedFrom = HF;
      const vF = new Float64Array(pF.count),
        WF = new Uint32Array(pF.count);
      for (let zF = 0; zF < pF.count; zF++) {
        const FF = pF.OZ[3 * zF] - HF[0],
          jF = pF.OZ[3 * zF + 1] - HF[1],
          oF = pF.OZ[3 * zF + 2] - HF[2];
        vF[zF] = FF * FF + jF * jF + oF * oF, WF[zF] = zF
      }
      WF.sort(((FF, jF) => vF[jF] - vF[FF]));
      const tF = new Float32Array(3 * pF.count),
        KF = new Float32Array(4 * pF.count);
      WF.forEach(((FF, jF) => {
        tF.set(pF.OZ.subarray(3 * FF, 3 * FF + 3), 3 * jF), KF.set(pF.colours.subarray(4 * FF, 4 * FF + 4), 4 * jF)
      })), kF(FF.translucentCells, tF, KF, pF.count), FF.needsRender = !0
    }

    function NF(FF, jF) {
      const pF = (pF, HF, oF) => new CF.wl(0 === pF ? FF[0] : jF[0], 0 === HF ? FF[1] : jF[1], 0 === oF ? FF[2] : jF[2]),
        HF = [];
      for (const oF of [0, 1])
        for (const FF of [0, 1]) HF.push([pF(0, oF, FF), pF(1, oF, FF)], [pF(oF, 0, FF), pF(oF, 1, FF)], [pF(oF, FF, 0), pF(oF, FF, 1)]);
      return HF
    }

    function Fj(FF) {
      return [Math.sin(FF.heading) * Math.cos(FF.pitch), -Math.sin(FF.pitch), Math.cos(FF.heading) * Math.cos(FF.pitch)]
    }

    function jj(FF) {
      return [Math.cos(FF), 0, -Math.sin(FF)]
    }

    function pj(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: dF,
        pitch: nF
      };
      const oF = [FF.max[0] - FF.min[0], FF.max[1] - FF.min[1], FF.max[2] - FF.min[2]],
        vF = Fj(HF),
        WF = jj(HF.heading),
        tF = zj(vF, WF),
        KF = Math.tan(pF / 2),
        zF = KF * jF;
      let CF = 1;
      for (const qF of [-oF[0] / 2, oF[0] / 2])
        for (const FF of [-oF[1] / 2, oF[1] / 2])
          for (const jF of [-oF[2] / 2, oF[2] / 2]) {
            const pF = [qF, FF, jF],
              HF = Kj(pF, vF);
            CF = Math.max(CF, Math.abs(Kj(pF, WF)) / zF - HF, Math.abs(Kj(pF, tF)) / KF - HF)
          }
      return {
        position: Wj([FF.min[0] + oF[0] / 2, FF.min[1] + oF[1] / 2, FF.min[2] + oF[2] / 2], tj(vF, -CF * BF)),
        heading: HF.heading,
        pitch: HF.pitch
      }
    }

    function Hj(FF, jF, pF) {
      const HF = vj(FF),
        oF = vj(pF),
        vF = Wj(FF.position, tj(jF, -1)),
        WF = [0, 1, 2].reduce(((FF, jF) => Wj(FF, tj(oF[jF], Kj(vF, HF[jF])))), [0, 0, 0]);
      return {
        position: Wj(jF, WF),
        heading: pF.heading,
        pitch: pF.pitch
      }
    }

    function oj(FF) {
      return tj(Wj(FF.min, FF.max), .5)
    }

    function vj(FF) {
      const jF = Fj(FF),
        pF = jj(FF.heading);
      return [jF, pF, zj(jF, pF)]
    }

    function Wj(FF, jF) {
      return [FF[0] + jF[0], FF[1] + jF[1], FF[2] + jF[2]]
    }

    function tj(FF, jF) {
      return [FF[0] * jF, FF[1] * jF, FF[2] * jF]
    }

    function Kj(FF, jF) {
      return FF[0] * jF[0] + FF[1] * jF[1] + FF[2] * jF[2]
    }

    function zj(FF, jF) {
      return [FF[1] * jF[2] - FF[2] * jF[1], FF[2] * jF[0] - FF[0] * jF[2], FF[0] * jF[1] - FF[1] * jF[0]]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);