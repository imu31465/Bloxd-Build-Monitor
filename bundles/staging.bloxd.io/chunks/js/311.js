export const id = 311;
export const ids = [311];
export const modules = {
  43282: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => NF
    });
    IF(8258);
    var KF = IF(83),
      sF = IF(43286),
      AF = IF(43543),
      uF = IF(43655),
      iF = IF(43705),
      bF = IF(43718),
      oF = IF(40175),
      rF = IF(40068),
      GF = IF(43860),
      kF = IF(43912),
      QF = (IF(43935), IF(432)),
      YF = IF(879),
      zF = IF(1393),
      BF = IF(26),
      JF = IF(4390),
      SF = IF(1714),
      VF = IF(1625),
      tF = IF(8251),
      RF = IF(8262),
      pF = IF(5775),
      fF = IF(1490);
    const MF = 1.2,
      eF = .2,
      DF = .0066 * Math.PI / 180,
      LF = new Set(["Escape", "KeyG"]),
      CF = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      xF = "ArrowUp",
      aF = new Set([...Object.keys(CF), xF, "ArrowDown"]),
      qF = 32,
      PF = 1,
      TF = 10,
      dF = "F4",
      XF = "Period",
      yF = Math.PI / 2 - .001,
      lF = Math.PI / 6,
      HF = Math.PI / 6,
      OF = 1.08,
      UF = [{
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
      hF = 24,
      mF = 7,
      nF = 4,
      ZF = .01,
      jF = 4;

    function NF(FF) {
      let {
        heatmap: cF,
        scale: IF,
        fullyOpaqueFrom: PF,
        bounds: lF,
        fitBounds: HF,
        schematic: OF,
        controls: UF,
        onStepTime: hF,
        onShowAllTime: mF,
        onTogglePlaying: nF,
        getReadout: jF = null
      } = FF;
      const {
        t: NF
      } = (0, zF.F)(), {
        clientEscMenuOptions: Ac
      } = (0, BF.n)(["clientEscMenuOptions"]), bc = (0, KF.useRef)(null), oc = (0, KF.useRef)(null), rc = (0, KF.useRef)(null), Gc = (0, JF.b)(bc), [kc, Qc] = (0, KF.useState)(!1), [Yc, zc] = (0, KF.useState)(!1), [Bc, Jc] = (0, KF.useState)(!0), Sc = (0, KF.useRef)(!1), [Vc, tc] = (0, KF.useState)(!1), Rc = Yc || !Bc && Vc, [pc, fc] = (0, KF.useState)(!1), [Mc, ec] = (0, KF.useState)(!0), [Dc, Lc] = (0, KF.useState)(null), Cc = lF.min, [xc, ac] = (0, KF.useState)(Cc);
      xc[0] === Cc[0] && xc[1] === Cc[1] && xc[2] === Cc[2] || (ac(Cc), null !== Dc && Lc({
        ...Dc,
        position: uc(Dc.position, uc(xc, ic(Cc, -1)))
      }));
      const qc = (0, KF.useMemo)((() => function(FF) {
          return [FF.max[0] - FF.min[0] + 1, FF.max[1] - FF.min[1] + 1, FF.max[2] - FF.min[2] + 1]
        }(lF)), [lF]),
        Pc = (0, KF.useMemo)((() => function(FF, cF) {
          const IF = [],
            KF = [];
          for (const [sF, AF] of Object.entries(FF.frequencies)) {
            const FF = Number(sF);
            for (const [sF, uF] of Object.entries(AF)) {
              const AF = Number(sF);
              for (const [sF, iF] of Object.entries(uF)) iF <= 0 || (IF.push(FF - cF[0], AF - cF[1], Number(sF) - cF[2]), KF.push(iF))
            }
          }
          return {
            positions: Int32Array.from(IF),
            values: Float64Array.from(KF),
            count: KF.length
          }
        }(cF, Cc)), [cF, Cc]),
        Tc = MF * Ac.cameraFOV / 100,
        dc = Gc.height > 0 ? Gc.width / Gc.height : 1,
        Xc = (0, KF.useMemo)((() => function(FF, cF) {
          return {
            min: [FF.min[0] - cF[0], FF.min[1] - cF[1], FF.min[2] - cF[2]],
            max: [FF.max[0] - cF[0] + 1, FF.max[1] - cF[1] + 1, FF.max[2] - cF[2] + 1]
          }
        }(HF, Cc)), [HF, Cc]),
        yc = Ic(Xc, dc, Tc),
        lc = null !== Dc && void 0 !== Dc ? Dc : yc,
        Hc = (0, KF.useRef)({
          fittedView: yc,
          fieldOfView: Tc,
          mouseSensitivity: Ac.mouseSensitivity,
          canLock: Bc
        });
      Hc.current = {
        fittedView: yc,
        fieldOfView: Tc,
        mouseSensitivity: Ac.mouseSensitivity,
        canLock: Bc
      };
      const Oc = (0, KF.useMemo)((() => {
          if (!Rc) return null;
          const FF = (FF, IF, KF) => {
              var sF, AF, uF;
              return null !== (sF = null === (AF = cF.frequencies[FF + Cc[0]]) || void 0 === AF || null === (uF = AF[IF + Cc[1]]) || void 0 === uF ? void 0 : uF[KF + Cc[2]]) && void 0 !== sF ? sF : 0
            },
            KF = function(FF, cF, IF, KF) {
              let sF = 0,
                AF = 1 / 0;
              for (const GF of [0, 1, 2]) {
                if (0 === cF[GF]) {
                  if (FF[GF] < 0 || FF[GF] > IF[GF]) return null;
                  continue
                }
                const KF = (0 - FF[GF]) / cF[GF],
                  uF = (IF[GF] - FF[GF]) / cF[GF];
                sF = Math.max(sF, Math.min(KF, uF)), AF = Math.min(AF, Math.max(KF, uF))
              }
              if (sF > AF) return null;
              const uF = [0, 1, 2].map((KF => Math.min(IF[KF] - 1, Math.max(0, Math.floor(FF[KF] + cF[KF] * sF))))),
                iF = [0, 1, 2].map((FF => Math.sign(cF[FF]))),
                bF = [0, 1, 2].map((IF => {
                  if (0 === iF[IF]) return 1 / 0;
                  return ((iF[IF] > 0 ? uF[IF] + 1 : uF[IF]) - FF[IF]) / cF[IF]
                })),
                oF = [0, 1, 2].map((FF => 0 === iF[FF] ? 1 / 0 : Math.abs(1 / cF[FF])));
              let rF = null;
              for (;;) {
                const FF = KF(uF[0], uF[1], uF[2]);
                if (FF >= 1) return uF;
                FF > 0 && (rF = [uF[0], uF[1], uF[2]]);
                const cF = bF[0] < bF[1] ? bF[0] < bF[2] ? 0 : 2 : bF[1] < bF[2] ? 1 : 2;
                if (bF[cF] > AF) return rF;
                if (uF[cF] += iF[cF], bF[cF] += oF[cF], uF[cF] < 0 || uF[cF] >= IF[cF]) return rF
              }
            }(lc.position, Fc(lc), qc, ((cF, KF, sF) => (0, tF.v)(FF(cF, KF, sF), IF, PF)));
          return null === KF ? null : {
            x: KF[0] + Cc[0],
            y: KF[1] + Cc[1],
            z: KF[2] + Cc[2],
            value: FF(KF[0], KF[1], KF[2])
          }
        }), [Rc, cF, Cc, lc, qc, IF, PF]),
        {
          keyHandlers: Uc
        } = (0, RF.e)({
          isEnabled: Rc,
          claimedKeyCodes: aF,
          cQ: FF => {
            Lc((cF => function(FF, cF) {
              const IF = [Math.sin(FF.heading), 0, Math.cos(FF.heading)],
                KF = uc(uc(ic(IF, cF.forward), ic(cc(FF.heading), cF.right)), [0, cF.up, 0]);
              return {
                ...FF,
                position: uc(FF.position, KF)
              }
            }(null !== cF && void 0 !== cF ? cF : Hc.current.fittedView, FF)))
          },
          onZoomChange: fc
        });
      (0, KF.useEffect)((() => {
        const FF = oc.current;
        if (!FF) return;
        let cF;
        try {
          cF = function(FF, cF) {
            const IF = new sF.d(FF, !0, {
                stencil: !1
              }, !0),
              KF = new AF.c(IF),
              [QF, YF, zF] = tF.Q;
            KF.clearColor = new oF.c(QF / 255, YF / 255, zF / 255, 1);
            const BF = new uF.c("Heatmap3DCamera", rF.vY.Zero(), KF);
            BF.fov = cF, BF.minZ = .05;
            const JF = new iF.d("Heatmap3DLight", new rF.vY(.4, 1, -.6), KF);
            JF.diffuse = oF.Color3.White(), JF.groundColor = oF.Color3.Black(), JF.specular = oF.Color3.Black();
            const SF = new bF.StandardMaterial("Heatmap3DCellMaterial", KF);
            SF.diffuseColor = new oF.Color3(.4, .4, .4), SF.emissiveColor = new oF.Color3(.62, .62, .62), SF.specularColor = oF.Color3.Black();
            const VF = (0, GF.b)("Heatmap3DCells", {
              size: 1
            }, KF);
            VF.material = SF, VF.rB = !1, VF.WY = !0, VF.isVisible = !1;
            const RF = (0, GF.b)("Heatmap3DTranslucentCells", {
              size: 1
            }, KF);
            RF.material = SF, RF.hasVertexAlpha = !0, RF.rB = !1, RF.WY = !0, RF.isVisible = !1;
            const pF = new bF.StandardMaterial("Heatmap3DSchematicMaterial", KF);
            pF.diffuseColor = new oF.Color3(.6, .6, .6), pF.emissiveColor = new oF.Color3(.4, .4, .4), pF.specularColor = oF.Color3.Black();
            const fF = (0, GF.b)("Heatmap3DSchematicBlocks", {
              size: 1
            }, KF);
            fF.material = pF, fF.rB = !1, fF.WY = !0, fF.isVisible = !1;
            const MF = (0, kF.b)("Heatmap3DTarget", {
              lines: vF([-.52, -.52, -.52], [.52, .52, .52])
            }, KF);
            return MF.color = new oF.Color3(.06, .14, .23), MF.renderingGroupId = 1, MF.rB = !1, MF.isVisible = !1, {
              engine: IF,
              bB: KF,
              camera: BF,
              cells: VF,
              translucentCells: RF,
              translucent: {
                pB: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: fF,
              targetOutline: MF,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: cF,
              needsRender: !0
            }
          }(FF, Hc.current.fieldOfView)
        } catch (IF) {
          return console.error("Failed to start the 3D heatmap", IF), void Qc(!0)
        }
        return rc.current = cF, cF.engine.runRenderLoop((() => {
          const FF = cF.camera;
          FF.fov !== cF.targetFieldOfView && (FF.fov += (cF.targetFieldOfView - FF.fov) * (FF.fov > cF.targetFieldOfView ? .3 : .2), Math.abs(cF.targetFieldOfView - FF.fov) < 5e-4 && (FF.fov = cF.targetFieldOfView), cF.needsRender = !0), cF.needsRender && (cF.bB.render(), cF.needsRender = !cF.bB.isReady() || !cF.engine.areAllEffectsReady())
        })), () => {
          rc.current = null, cF.engine.dispose()
        }
      }), []), (0, KF.useEffect)((() => {
        const FF = oc.current;
        if (!FF) return;
        const cF = () => {
            Sc.current = !1, zc(document.pointerLockElement === FF)
          },
          IF = () => {
            Sc.current && (Sc.current = !1, Jc(!1))
          },
          KF = cF => {
            const IF = !Hc.current.canLock && document.activeElement === FF && 0 !== (1 & cF.buttons);
            if (document.pointerLockElement !== FF && !IF) return;
            const KF = Hc.current.mouseSensitivity * DF;
            Lc((FF => function(FF, cF, IF) {
              const KF = 2 * Math.PI;
              return {
                ...FF,
                heading: ((FF.heading + cF) % KF + KF) % KF,
                pitch: Math.max(-yF, Math.min(yF, FF.pitch + IF))
              }
            }(null !== FF && void 0 !== FF ? FF : Hc.current.fittedView, cF.movementX * KF, cF.movementY * KF)))
          };
        return document.addEventListener("pointerlockchange", cF), document.addEventListener("pointerlockerror", IF), document.addEventListener("pointermove", KF), () => {
          document.removeEventListener("pointerlockchange", cF), document.removeEventListener("pointerlockerror", IF), document.removeEventListener("pointermove", KF), document.pointerLockElement === FF && (0, pF.e)()
        }
      }), []), (0, KF.useEffect)((() => {
        const FF = rc.current;
        null !== FF && 0 !== Gc.width && 0 !== Gc.height && (FF.engine.resize(), FF.needsRender = !0)
      }), [Gc.width, Gc.height]), (0, KF.useEffect)((() => {
        const FF = rc.current;
        null !== FF && (FF.targetFieldOfView = Tc * (pc ? eF : 1))
      }), [Tc, pc]), (0, KF.useEffect)((() => {
        const FF = rc.current;
        null !== FF && function(FF, cF, IF, KF) {
          const sF = [],
            AF = [],
            uF = [],
            iF = [];
          for (let bF = 0; bF < cF.count; bF++) {
            const FF = cF.values[bF],
              oF = (0, tF.v)(FF, IF, KF);
            if (oF <= 0) continue;
            const [rF, GF, kF] = (0, tF.o)((0, tF.H)(FF, IF)), QF = oF >= 1;
            (QF ? sF : uF).push(cF.positions[3 * bF] + .5, cF.positions[3 * bF + 1] + .5, cF.positions[3 * bF + 2] + .5), (QF ? AF : iF).push(rF / 255, GF / 255, kF / 255, oF)
          }
          gF(FF.cells, Float32Array.from(sF), Float32Array.from(AF), AF.length / 4), FF.translucent = {
            pB: Float32Array.from(uF),
            colours: Float32Array.from(iF),
            count: iF.length / 4
          }, FF.translucentSortedFrom = null, WF(FF), FF.needsRender = !0
        }(FF, Pc, IF, PF)
      }), [Pc, IF, PF]), (0, KF.useEffect)((() => {
        const FF = rc.current;
        null !== FF && function(FF, cF) {
          FF.chunkGridOrigin = cF, FF.chunkGridCentre = null, EF(FF)
        }(FF, lF.min)
      }), [lF]), (0, KF.useEffect)((() => {
        const FF = rc.current;
        null !== FF && function(FF, cF, IF) {
          const KF = [],
            sF = [];
          if (null !== cF) {
            const {
              positions: FF,
              colours: AF,
              count: uF
            } = cF.surface;
            for (let cF = 0; cF < uF; cF++) {
              const uF = [FF[3 * cF], FF[3 * cF + 1], FF[3 * cF + 2]];
              [0, 1, 2].every((FF => uF[FF] >= IF.min[FF] - qF && uF[FF] <= IF.max[FF] + qF)) && (KF.push(uF[0] - IF.min[0] + .5, uF[1] - IF.min[1] + .5, uF[2] - IF.min[2] + .5), sF.push(AF[3 * cF] / 255, AF[3 * cF + 1] / 255, AF[3 * cF + 2] / 255, 1))
            }
          }
          gF(FF.schematicBlocks, Float32Array.from(KF), Float32Array.from(sF), sF.length / 4), FF.needsRender = !0
        }(FF, OF, lF)
      }), [OF, lF]), (0, KF.useEffect)((() => {
        const FF = rc.current;
        null !== FF && null !== FF.chunkGrid && (FF.chunkGrid.isVisible = Mc, FF.needsRender = !0)
      }), [Mc, lF]), (0, KF.useEffect)((() => {
        const FF = rc.current;
        null !== FF && function(FF, cF, IF) {
          const {
            camera: KF
          } = FF;
          KF.position.set(cF.position[0], cF.position[1], cF.position[2]), KF.rotation.set(cF.pitch, cF.heading, 0);
          const sF = (TF + 1) * YF.g.qG * Math.sqrt(3);
          KF.maxZ = Math.max(sF, Math.hypot(...uc(cF.position, ic(sc({
            min: [0, 0, 0],
            max: IF
          }), -1))) + 2 * Math.hypot(...IF)), EF(FF), WF(FF), FF.needsRender = !0
        }(FF, lc, qc)
      }), [lc, qc]), (0, KF.useEffect)((() => {
        const FF = rc.current;
        null !== FF && (FF.targetOutline.isVisible = null !== Oc, null !== Oc && FF.targetOutline.position.set(Oc.x - Cc[0] + .5, Oc.y - Cc[1] + .5, Oc.z - Cc[2] + .5), FF.needsRender = !0)
      }), [Oc, Cc]);
      return (0, fF.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: bc,
        children: [(0, fF.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: oc,
          style: {
            width: `${Gc.width}px`,
            height: `${Gc.height}px`
          },
          tabIndex: 0,
          "aria-label": NF("3D heatmap"),
          onClick: () => {
            const FF = oc.current;
            if (null === FF) return;
            if (FF.focus({
                preventScroll: !0
              }), Yc || !Bc) return;
            const cF = FF.requestPointerLock();
            cF instanceof Promise ? cF.catch((FF => {
              FF instanceof DOMException && ("WrongDocumentError" === FF.name || "NotSupportedError" === FF.name) && Jc(!1)
            })) : Sc.current = !0
          },
          ...Uc,
          onKeyDown: FF => {
            if (Rc && LF.has(FF.code)) return FF.preventDefault(), void(() => {
              const FF = oc.current;
              null !== FF && document.pointerLockElement === FF ? (0, pF.e)() : null === FF || void 0 === FF || FF.blur()
            })();
            const cF = CF[FF.code];
            return Rc && void 0 !== cF ? (FF.preventDefault(), void hF(cF)) : Rc && (0, RF.d)("replayPlayPause", FF.code) && !(0, RF.d)("Zoom", FF.code) ? (FF.preventDefault(), void(FF.repeat || nF())) : Rc && FF.code === xF ? (FF.preventDefault(), void mF()) : Rc && FF.code === XF ? (FF.preventDefault(), void Lc(null)) : Rc && FF.code === dF ? (FF.preventDefault(), void ec((FF => !FF))) : void Uc.onKeyDown(FF)
          },
          onFocus: () => {
            tc(!0)
          },
          onBlur: () => {
            tc(!1), Uc.onBlur()
          }
        }), kc && (0, fF.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: NF("3D view isn't available in this browser.")
        }), Rc && (0, fF.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, fF.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: lc.position.map(((FF, cF) => (FF + Cc[cF]).toFixed(2))).join(" ")
        }), Mc && (0, fF.jsx)(wF, {
          heading: lc.heading,
          pitch: lc.pitch,
          onViewFrom: FF => {
            const cF = ic(FF, -1),
              IF = 0 === cF[1] ? {
                heading: Math.atan2(cF[0], cF[2]),
                pitch: 0
              } : {
                heading: lc.heading,
                pitch: cF[1] < 0 ? yF : -yF
              };
            Lc(Ic(Xc, dc, Tc, IF))
          },
          onTurn: (FF, cF) => {
            Lc((IF => function(FF, cF, IF, KF) {
              return Kc(FF, cF, {
                heading: FF.heading + IF * ZF,
                pitch: Math.max(-yF, Math.min(yF, FF.pitch + KF * ZF))
              })
            }(null !== IF && void 0 !== IF ? IF : Hc.current.fittedView, sc(Xc), FF, cF)))
          },
          onFlip: () => {
            Lc((FF => function(FF, cF) {
              return Kc(FF, cF, {
                heading: FF.heading + Math.PI,
                pitch: -FF.pitch
              })
            }(null !== FF && void 0 !== FF ? FF : Hc.current.fittedView, sc(Xc))))
          }
        }), null !== Oc && (0, fF.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === jF ? NF("studio:heatmapBlockReadout", {
            x: Oc.x,
            y: Oc.y,
            z: Oc.z,
            count: (0, QF.N)(Oc.value)
          }) : jF(Oc.x, Oc.y, Oc.z, Oc.value)
        }), (0, fF.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [UF, (0, fF.jsx)(SF.T, {
            active: null === Dc,
            onClick: () => {
              Lc(null)
            },
            children: (0, fF.jsx)(VF.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function wF(FF) {
      let {
        heading: cF,
        pitch: IF,
        onViewFrom: sF,
        onTurn: AF,
        onFlip: uF
      } = FF;
      const {
        t: iF
      } = (0, zF.F)(), bF = (0, KF.useRef)(null), oF = Fc({
        heading: cF,
        pitch: IF
      }), rF = cc(cF), GF = oc(oF, rF), kF = hF + mF + 2, QF = UF.flatMap((FF => [1, -1].map((cF => {
        const IF = ic(FF.direction, cF);
        return {
          ...FF,
          sign: cF,
          direction: IF,
          endX: kF + bc(IF, rF) * hF,
          endY: kF - bc(IF, GF) * hF,
          depth: bc(IF, oF)
        }
      })))).sort(((FF, cF) => cF.depth - FF.depth));
      return (0, fF.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * kF,
        height: 2 * kF,
        "aria-hidden": !0,
        onPointerDown: FF => {
          var cF, IF;
          FF.currentTarget.setPointerCapture(FF.pointerId);
          const KF = FF.target,
            sF = KF.getAttribute("data-end");
          bF.current = {
            pointerId: FF.pointerId,
            x: FF.clientX,
            y: FF.clientY,
            travel: 0,
            side: null === sF ? null : null !== (cF = null === (IF = QF[Number(sF)]) || void 0 === IF ? void 0 : IF.direction) && void 0 !== cF ? cF : null,
            isOnMiddle: KF.hasAttribute("data-middle")
          }
        },
        onPointerMove: FF => {
          const cF = bF.current;
          if (null === cF || cF.pointerId !== FF.pointerId) return;
          const IF = FF.clientX - cF.x,
            KF = FF.clientY - cF.y;
          cF.x = FF.clientX, cF.y = FF.clientY, cF.travel += Math.abs(IF) + Math.abs(KF), cF.travel >= jF && AF(IF, KF)
        },
        onPointerUp: FF => {
          const cF = bF.current;
          bF.current = null, null === cF || cF.pointerId !== FF.pointerId || cF.travel >= jF || (null !== cF.side ? sF(cF.side) : cF.isOnMiddle && uF())
        },
        onPointerCancel: () => {
          bF.current = null
        },
        children: [QF.map(((FF, cF) => {
          const IF = FF.sign > 0;
          return (0, fF.jsxs)("g", {
            children: [(0, fF.jsx)("line", {
              x1: kF,
              y1: kF,
              x2: FF.endX,
              y2: FF.endY,
              stroke: FF.colour,
              strokeOpacity: IF ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, fF.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": cF,
              cx: FF.endX,
              cy: FF.endY,
              r: IF ? mF : mF - 1,
              fill: FF.colour,
              fillOpacity: IF ? 1 : .3,
              stroke: FF.colour,
              strokeWidth: IF ? 0 : 1.5,
              children: (0, fF.jsx)("title", {
                children: `${iF("View from")} ${IF?"+":"\u2212"}${FF.name}`
              })
            }), IF && (0, fF.jsx)("text", {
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
          }, `${IF?"+":"-"}${FF.name}`)
        })), (0, fF.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: kF,
          cy: kF,
          r: nF,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, fF.jsx)("title", {
            children: iF("View from the opposite side")
          })
        })]
      })
    }

    function EF(FF) {
      var cF, IF, KF;
      const {
        chunkGridOrigin: sF,
        camera: AF
      } = FF;
      if (null === sF) return;
      const uF = [AF.position.x, AF.position.y, AF.position.z],
        iF = [0, 2].map((FF => Math.floor((uF[FF] + sF[FF]) / YF.g.qG))),
        bF = FF.chunkGridCentre;
      if (null !== bF && bF.every(((FF, cF) => FF === iF[cF]))) return;
      const GF = null === (cF = null === (IF = FF.chunkGrid) || void 0 === IF ? void 0 : IF.isVisible) || void 0 === cF || cF;
      null === (KF = FF.chunkGrid) || void 0 === KF || KF.dispose();
      const [QF, zF] = [0, 2].map(((FF, cF) => {
        const IF = [];
        for (let KF = iF[cF] - TF; KF <= iF[cF] + TF + 1; KF++) IF.push(KF * YF.g.qG - sF[FF]);
        return IF
      })), BF = -sF[1], JF = [];
      for (const oF of zF) JF.push([new rF.vY(QF[0], BF, oF), new rF.vY(QF[QF.length - 1], BF, oF)]);
      for (const oF of QF) JF.push([new rF.vY(oF, BF, zF[0]), new rF.vY(oF, BF, zF[zF.length - 1])]);
      const SF = (0, kF.b)("Heatmap3DChunkGrid", {
        lines: JF
      }, FF.bB);
      SF.color = new oF.Color3(.45, .6, .78), SF.rB = !1, SF.isVisible = GF, FF.chunkGrid = SF, FF.chunkGridCentre = iF, FF.needsRender = !0
    }

    function gF(FF, cF, IF, KF) {
      FF.mIF("matrix", function(FF, cF) {
        const IF = new Float32Array(16 * cF);
        for (let KF = 0; KF < cF; KF++) {
          const cF = 16 * KF;
          IF[cF] = 1, IF[cF + 5] = 1, IF[cF + 10] = 1, IF[cF + 12] = FF[3 * KF], IF[cF + 13] = FF[3 * KF + 1], IF[cF + 14] = FF[3 * KF + 2], IF[cF + 15] = 1
        }
        return IF
      }(cF, KF), 16, !0), FF.mIF("color", IF, 4, !0), FF.isVisible = KF > 0
    }

    function WF(FF) {
      const {
        camera: cF,
        translucent: IF
      } = FF, KF = [cF.position.x, cF.position.y, cF.position.z], sF = FF.translucentSortedFrom;
      if (null !== sF && Math.hypot(KF[0] - sF[0], KF[1] - sF[1], KF[2] - sF[2]) < PF) return;
      FF.translucentSortedFrom = KF;
      const AF = new Float64Array(IF.count),
        uF = new Uint32Array(IF.count);
      for (let oF = 0; oF < IF.count; oF++) {
        const FF = IF.pB[3 * oF] - KF[0],
          cF = IF.pB[3 * oF + 1] - KF[1],
          sF = IF.pB[3 * oF + 2] - KF[2];
        AF[oF] = FF * FF + cF * cF + sF * sF, uF[oF] = oF
      }
      uF.sort(((FF, cF) => AF[cF] - AF[FF]));
      const iF = new Float32Array(3 * IF.count),
        bF = new Float32Array(4 * IF.count);
      uF.forEach(((FF, cF) => {
        iF.set(IF.pB.subarray(3 * FF, 3 * FF + 3), 3 * cF), bF.set(IF.colours.subarray(4 * FF, 4 * FF + 4), 4 * cF)
      })), gF(FF.translucentCells, iF, bF, IF.count), FF.needsRender = !0
    }

    function vF(FF, cF) {
      const IF = (IF, KF, sF) => new rF.vY(0 === IF ? FF[0] : cF[0], 0 === KF ? FF[1] : cF[1], 0 === sF ? FF[2] : cF[2]),
        KF = [];
      for (const sF of [0, 1])
        for (const FF of [0, 1]) KF.push([IF(0, sF, FF), IF(1, sF, FF)], [IF(sF, 0, FF), IF(sF, 1, FF)], [IF(sF, FF, 0), IF(sF, FF, 1)]);
      return KF
    }

    function Fc(FF) {
      return [Math.sin(FF.heading) * Math.cos(FF.pitch), -Math.sin(FF.pitch), Math.cos(FF.heading) * Math.cos(FF.pitch)]
    }

    function cc(FF) {
      return [Math.cos(FF), 0, -Math.sin(FF)]
    }

    function Ic(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: lF,
        pitch: HF
      };
      const sF = [FF.max[0] - FF.min[0], FF.max[1] - FF.min[1], FF.max[2] - FF.min[2]],
        AF = Fc(KF),
        uF = cc(KF.heading),
        iF = oc(AF, uF),
        bF = Math.tan(IF / 2),
        oF = bF * cF;
      let rF = 1;
      for (const GF of [-sF[0] / 2, sF[0] / 2])
        for (const FF of [-sF[1] / 2, sF[1] / 2])
          for (const cF of [-sF[2] / 2, sF[2] / 2]) {
            const IF = [GF, FF, cF],
              KF = bc(IF, AF);
            rF = Math.max(rF, Math.abs(bc(IF, uF)) / oF - KF, Math.abs(bc(IF, iF)) / bF - KF)
          }
      return {
        position: uc([FF.min[0] + sF[0] / 2, FF.min[1] + sF[1] / 2, FF.min[2] + sF[2] / 2], ic(AF, -rF * OF)),
        heading: KF.heading,
        pitch: KF.pitch
      }
    }

    function Kc(FF, cF, IF) {
      const KF = Ac(FF),
        sF = Ac(IF),
        AF = uc(FF.position, ic(cF, -1)),
        uF = [0, 1, 2].reduce(((FF, cF) => uc(FF, ic(sF[cF], bc(AF, KF[cF])))), [0, 0, 0]);
      return {
        position: uc(cF, uF),
        heading: IF.heading,
        pitch: IF.pitch
      }
    }

    function sc(FF) {
      return ic(uc(FF.min, FF.max), .5)
    }

    function Ac(FF) {
      const cF = Fc(FF),
        IF = cc(FF.heading);
      return [cF, IF, oc(cF, IF)]
    }

    function uc(FF, cF) {
      return [FF[0] + cF[0], FF[1] + cF[1], FF[2] + cF[2]]
    }

    function ic(FF, cF) {
      return [FF[0] * cF, FF[1] * cF, FF[2] * cF]
    }

    function bc(FF, cF) {
      return FF[0] * cF[0] + FF[1] * cF[1] + FF[2] * cF[2]
    }

    function oc(FF, cF) {
      return [FF[1] * cF[2] - FF[2] * cF[1], FF[2] * cF[0] - FF[0] * cF[2], FF[0] * cF[1] - FF[1] * cF[0]]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);