export const id = 289;
export const ids = [289];
export const modules = {
  43986: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Ub
    });
    Qb(8447);
    var Yb = Qb(73),
      Vb = Qb(43994),
      Hb = Qb(44275),
      Sb = Qb(44397),
      rb = Qb(44442),
      fb = Qb(44453),
      mb = Qb(40741),
      Ab = Qb(40620),
      Fb = Qb(44596),
      wb = Qb(44650),
      Xb = (Qb(44679), Qb(424)),
      Gb = Qb(901),
      Tb = Qb(1477),
      kb = Qb(23),
      ib = Qb(4805),
      ab = Qb(1811),
      lb = Qb(1729),
      Nb = Qb(8442),
      sb = Qb(8451),
      xb = Qb(6003),
      zb = Qb(40235),
      Pb = Qb(1569);
    const gb = 1.2,
      Jb = .2,
      eb = new Set(["Escape", "KeyG"]),
      Kb = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      pb = "ArrowUp",
      Mb = new Set([...Object.keys(Kb), pb, "ArrowDown"]),
      ob = 32,
      jb = 1,
      Ib = 10,
      Eb = "F4",
      Ob = "Period",
      Bb = Math.PI / 2 - .001,
      hb = Math.PI / 6,
      tb = Math.PI / 6,
      Cb = 1.08,
      qb = [{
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
      ub = 24,
      cb = 7,
      yb = 4,
      Wb = .01,
      Db = 4;

    function Ub(bb) {
      let {
        heatmap: Lb,
        scale: Qb,
        fullyOpaqueFrom: jb,
        bounds: hb,
        fitBounds: tb,
        schematic: Cb,
        controls: qb,
        onStepTime: ub,
        onShowAllTime: cb,
        onTogglePlaying: yb,
        getReadout: Db = null
      } = bb;
      const {
        t: Ub
      } = (0, Tb.F)(), {
        clientEscMenuOptions: HL
      } = (0, kb.m)(["clientEscMenuOptions"]), fL = (0, Yb.useRef)(null), mL = (0, Yb.useRef)(null), AL = (0, Yb.useRef)(null), FL = (0, ib.c)(fL), [wL, XL] = (0, Yb.useState)(!1), [GL, TL] = (0, Yb.useState)(!1), [kL, iL] = (0, Yb.useState)(!0), aL = (0, Yb.useRef)(!1), [lL, NL] = (0, Yb.useState)(!1), sL = GL || !kL && lL, [xL, zL] = (0, Yb.useState)(!1), [PL, gL] = (0, Yb.useState)(!0), [JL, eL] = (0, Yb.useState)(null), KL = hb.min, [pL, ML] = (0, Yb.useState)(KL);
      pL[0] === KL[0] && pL[1] === KL[1] && pL[2] === KL[2] || (ML(KL), null !== JL && eL({
        ...JL,
        position: SL(JL.position, SL(pL, rL(KL, -1)))
      }));
      const oL = (0, Yb.useMemo)((() => function(bb) {
          return [bb.max[0] - bb.min[0] + 1, bb.max[1] - bb.min[1] + 1, bb.max[2] - bb.min[2] + 1]
        }(hb)), [hb]),
        jL = (0, Yb.useMemo)((() => function(bb, Lb) {
          const Qb = [],
            Yb = [];
          for (const [Vb, Hb] of Object.entries(bb.frequencies)) {
            const bb = Number(Vb);
            for (const [Vb, Sb] of Object.entries(Hb)) {
              const Hb = Number(Vb);
              for (const [Vb, rb] of Object.entries(Sb)) rb <= 0 || (Qb.push(bb - Lb[0], Hb - Lb[1], Number(Vb) - Lb[2]), Yb.push(rb))
            }
          }
          return {
            positions: Int32Array.from(Qb),
            values: Float64Array.from(Yb),
            count: Yb.length
          }
        }(Lb, KL)), [Lb, KL]),
        IL = gb * HL.cameraFOV / 100,
        EL = FL.height > 0 ? FL.width / FL.height : 1,
        OL = (0, Yb.useMemo)((() => function(bb, Lb) {
          return {
            min: [bb.min[0] - Lb[0], bb.min[1] - Lb[1], bb.min[2] - Lb[2]],
            max: [bb.max[0] - Lb[0] + 1, bb.max[1] - Lb[1] + 1, bb.max[2] - Lb[2] + 1]
          }
        }(tb, KL)), [tb, KL]),
        BL = QL(OL, EL, IL),
        hL = null !== JL && void 0 !== JL ? JL : BL,
        tL = (0, Yb.useRef)({
          fittedView: BL,
          fieldOfView: IL,
          mouseSensitivity: HL.mouseSensitivity,
          canLock: kL
        });
      tL.current = {
        fittedView: BL,
        fieldOfView: IL,
        mouseSensitivity: HL.mouseSensitivity,
        canLock: kL
      };
      const CL = (0, Yb.useMemo)((() => {
          if (!sL) return null;
          const bb = (bb, Qb, Yb) => {
              var Vb, Hb, Sb;
              return null !== (Vb = null === (Hb = Lb.frequencies[bb + KL[0]]) || void 0 === Hb || null === (Sb = Hb[Qb + KL[1]]) || void 0 === Sb ? void 0 : Sb[Yb + KL[2]]) && void 0 !== Vb ? Vb : 0
            },
            Yb = function(bb, Lb, Qb, Yb) {
              let Vb = 0,
                Hb = 1 / 0;
              for (const Fb of [0, 1, 2]) {
                if (0 === Lb[Fb]) {
                  if (bb[Fb] < 0 || bb[Fb] > Qb[Fb]) return null;
                  continue
                }
                const Yb = (0 - bb[Fb]) / Lb[Fb],
                  Sb = (Qb[Fb] - bb[Fb]) / Lb[Fb];
                Vb = Math.max(Vb, Math.min(Yb, Sb)), Hb = Math.min(Hb, Math.max(Yb, Sb))
              }
              if (Vb > Hb) return null;
              const Sb = [0, 1, 2].map((Yb => Math.min(Qb[Yb] - 1, Math.max(0, Math.floor(bb[Yb] + Lb[Yb] * Vb))))),
                rb = [0, 1, 2].map((bb => Math.sign(Lb[bb]))),
                fb = [0, 1, 2].map((Qb => {
                  if (0 === rb[Qb]) return 1 / 0;
                  return ((rb[Qb] > 0 ? Sb[Qb] + 1 : Sb[Qb]) - bb[Qb]) / Lb[Qb]
                })),
                mb = [0, 1, 2].map((bb => 0 === rb[bb] ? 1 / 0 : Math.abs(1 / Lb[bb])));
              let Ab = null;
              for (;;) {
                const bb = Yb(Sb[0], Sb[1], Sb[2]);
                if (bb >= 1) return Sb;
                bb > 0 && (Ab = [Sb[0], Sb[1], Sb[2]]);
                const Lb = fb[0] < fb[1] ? fb[0] < fb[2] ? 0 : 2 : fb[1] < fb[2] ? 1 : 2;
                if (fb[Lb] > Hb) return Ab;
                if (Sb[Lb] += rb[Lb], fb[Lb] += mb[Lb], Sb[Lb] < 0 || Sb[Lb] >= Qb[Lb]) return Ab
              }
            }(hL.position, bL(hL), oL, ((Lb, Yb, Vb) => (0, Nb.s)(bb(Lb, Yb, Vb), Qb, jb)));
          return null === Yb ? null : {
            x: Yb[0] + KL[0],
            y: Yb[1] + KL[1],
            z: Yb[2] + KL[2],
            value: bb(Yb[0], Yb[1], Yb[2])
          }
        }), [sL, Lb, KL, hL, oL, Qb, jb]),
        {
          keyHandlers: qL
        } = (0, sb.f)({
          isEnabled: sL,
          claimedKeyCodes: Mb,
          jw: bb => {
            eL((Lb => function(bb, Lb) {
              const Qb = [Math.sin(bb.heading), 0, Math.cos(bb.heading)],
                Yb = SL(SL(rL(Qb, Lb.forward), rL(LL(bb.heading), Lb.right)), [0, Lb.up, 0]);
              return {
                ...bb,
                position: SL(bb.position, Yb)
              }
            }(null !== Lb && void 0 !== Lb ? Lb : tL.current.fittedView, bb)))
          },
          onZoomChange: zL
        });
      (0, Yb.useEffect)((() => {
        const bb = mL.current;
        if (!bb) return;
        let Lb;
        try {
          Lb = function(bb, Lb) {
            const Qb = new Vb.e(bb, !0, {
                stencil: !1
              }, !0),
              Yb = new Hb.c(Qb),
              [Xb, Gb, Tb] = Nb.N;
            Yb.clearColor = new mb.c(Xb / 255, Gb / 255, Tb / 255, 1);
            const kb = new Sb.e("Heatmap3DCamera", Ab.jG.Zero(), Yb);
            kb.fov = Lb, kb.minZ = .05;
            const ib = new rb.e("Heatmap3DLight", new Ab.jG(.4, 1, -.6), Yb);
            ib.diffuse = mb.Color3.White(), ib.groundColor = mb.Color3.Black(), ib.specular = mb.Color3.Black();
            const ab = new fb.StandardMaterial("Heatmap3DCellMaterial", Yb);
            ab.diffuseColor = new mb.Color3(.4, .4, .4), ab.emissiveColor = new mb.Color3(.62, .62, .62), ab.specularColor = mb.Color3.Black();
            const lb = (0, Fb.e)("Heatmap3DCells", {
              size: 1
            }, Yb);
            lb.material = ab, lb.CT = !1, lb.oG = !0, lb.isVisible = !1;
            const sb = (0, Fb.e)("Heatmap3DTranslucentCells", {
              size: 1
            }, Yb);
            sb.material = ab, sb.hasVertexAlpha = !0, sb.CT = !1, sb.oG = !0, sb.isVisible = !1;
            const xb = new fb.StandardMaterial("Heatmap3DSchematicMaterial", Yb);
            xb.diffuseColor = new mb.Color3(.6, .6, .6), xb.emissiveColor = new mb.Color3(.4, .4, .4), xb.specularColor = mb.Color3.Black();
            const zb = (0, Fb.e)("Heatmap3DSchematicBlocks", {
              size: 1
            }, Yb);
            zb.material = xb, zb.CT = !1, zb.oG = !0, zb.isVisible = !1;
            const Pb = (0, wb.d)("Heatmap3DTarget", {
              lines: db([-.52, -.52, -.52], [.52, .52, .52])
            }, Yb);
            return Pb.color = new mb.Color3(.06, .14, .23), Pb.renderingGroupId = 1, Pb.CT = !1, Pb.isVisible = !1, {
              engine: Qb,
              hT: Yb,
              camera: kb,
              cells: lb,
              translucentCells: sb,
              translucent: {
                Yk: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: zb,
              targetOutline: Pb,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Lb,
              needsRender: !0
            }
          }(bb, tL.current.fieldOfView)
        } catch (Qb) {
          return console.error("Failed to start the 3D heatmap", Qb), void XL(!0)
        }
        return AL.current = Lb, Lb.engine.runRenderLoop((() => {
          const bb = Lb.camera;
          bb.fov !== Lb.targetFieldOfView && (bb.fov += (Lb.targetFieldOfView - bb.fov) * (bb.fov > Lb.targetFieldOfView ? .3 : .2), Math.abs(Lb.targetFieldOfView - bb.fov) < 5e-4 && (bb.fov = Lb.targetFieldOfView), Lb.needsRender = !0), Lb.needsRender && (Lb.hT.render(), Lb.needsRender = !Lb.hT.isReady() || !Lb.engine.areAllEffectsReady())
        })), () => {
          AL.current = null, Lb.engine.dispose()
        }
      }), []), (0, Yb.useEffect)((() => {
        const bb = mL.current;
        if (!bb) return;
        const Lb = () => {
            aL.current = !1, TL(document.pointerLockElement === bb)
          },
          Qb = () => {
            aL.current && (aL.current = !1, iL(!1))
          },
          Yb = Lb => {
            const Qb = !tL.current.canLock && document.activeElement === bb && 0 !== (1 & Lb.buttons);
            if (document.pointerLockElement !== bb && !Qb) return;
            const Yb = tL.current.mouseSensitivity * zb.d;
            eL((bb => function(bb, Lb, Qb) {
              const Yb = 2 * Math.PI;
              return {
                ...bb,
                heading: ((bb.heading + Lb) % Yb + Yb) % Yb,
                pitch: Math.max(-Bb, Math.min(Bb, bb.pitch + Qb))
              }
            }(null !== bb && void 0 !== bb ? bb : tL.current.fittedView, Lb.movementX * Yb, Lb.movementY * Yb)))
          };
        return document.addEventListener("pointerlockchange", Lb), document.addEventListener("pointerlockerror", Qb), document.addEventListener("pointermove", Yb), () => {
          document.removeEventListener("pointerlockchange", Lb), document.removeEventListener("pointerlockerror", Qb), document.removeEventListener("pointermove", Yb), document.pointerLockElement === bb && (0, xb.d)()
        }
      }), []), (0, Yb.useEffect)((() => {
        const bb = AL.current;
        null !== bb && 0 !== FL.width && 0 !== FL.height && (bb.engine.resize(), bb.needsRender = !0)
      }), [FL.width, FL.height]), (0, Yb.useEffect)((() => {
        const bb = AL.current;
        null !== bb && (bb.targetFieldOfView = IL * (xL ? Jb : 1))
      }), [IL, xL]), (0, Yb.useEffect)((() => {
        const bb = AL.current;
        null !== bb && function(bb, Lb, Qb, Yb) {
          const Vb = [],
            Hb = [],
            Sb = [],
            rb = [];
          for (let fb = 0; fb < Lb.count; fb++) {
            const bb = Lb.values[fb],
              mb = (0, Nb.s)(bb, Qb, Yb);
            if (mb <= 0) continue;
            const [Ab, Fb, wb] = (0, Nb.n)((0, Nb.H)(bb, Qb)), Xb = mb >= 1;
            (Xb ? Vb : Sb).push(Lb.positions[3 * fb] + .5, Lb.positions[3 * fb + 1] + .5, Lb.positions[3 * fb + 2] + .5), (Xb ? Hb : rb).push(Ab / 255, Fb / 255, wb / 255, mb)
          }
          vb(bb.cells, Float32Array.from(Vb), Float32Array.from(Hb), Hb.length / 4), bb.translucent = {
            Yk: Float32Array.from(Sb),
            colours: Float32Array.from(rb),
            count: rb.length / 4
          }, bb.translucentSortedFrom = null, Rb(bb), bb.needsRender = !0
        }(bb, jL, Qb, jb)
      }), [jL, Qb, jb]), (0, Yb.useEffect)((() => {
        const bb = AL.current;
        null !== bb && function(bb, Lb) {
          bb.chunkGridOrigin = Lb, bb.chunkGridCentre = null, nb(bb)
        }(bb, hb.min)
      }), [hb]), (0, Yb.useEffect)((() => {
        const bb = AL.current;
        null !== bb && function(bb, Lb, Qb) {
          const Yb = [],
            Vb = [];
          if (null !== Lb) {
            const {
              positions: bb,
              colours: Hb,
              count: Sb
            } = Lb.surface;
            for (let Lb = 0; Lb < Sb; Lb++) {
              const Sb = [bb[3 * Lb], bb[3 * Lb + 1], bb[3 * Lb + 2]];
              [0, 1, 2].every((bb => Sb[bb] >= Qb.min[bb] - ob && Sb[bb] <= Qb.max[bb] + ob)) && (Yb.push(Sb[0] - Qb.min[0] + .5, Sb[1] - Qb.min[1] + .5, Sb[2] - Qb.min[2] + .5), Vb.push(Hb[3 * Lb] / 255, Hb[3 * Lb + 1] / 255, Hb[3 * Lb + 2] / 255, 1))
            }
          }
          vb(bb.schematicBlocks, Float32Array.from(Yb), Float32Array.from(Vb), Vb.length / 4), bb.needsRender = !0
        }(bb, Cb, hb)
      }), [Cb, hb]), (0, Yb.useEffect)((() => {
        const bb = AL.current;
        null !== bb && null !== bb.chunkGrid && (bb.chunkGrid.isVisible = PL, bb.needsRender = !0)
      }), [PL, hb]), (0, Yb.useEffect)((() => {
        const bb = AL.current;
        null !== bb && function(bb, Lb, Qb) {
          const {
            camera: Yb
          } = bb;
          Yb.position.set(Lb.position[0], Lb.position[1], Lb.position[2]), Yb.rotation.set(Lb.pitch, Lb.heading, 0);
          const Vb = (Ib + 1) * Gb.f.aF * Math.sqrt(3);
          Yb.maxZ = Math.max(Vb, Math.hypot(...SL(Lb.position, rL(VL({
            min: [0, 0, 0],
            max: Qb
          }), -1))) + 2 * Math.hypot(...Qb)), nb(bb), Rb(bb), bb.needsRender = !0
        }(bb, hL, oL)
      }), [hL, oL]), (0, Yb.useEffect)((() => {
        const bb = AL.current;
        null !== bb && (bb.targetOutline.isVisible = null !== CL, null !== CL && bb.targetOutline.position.set(CL.x - KL[0] + .5, CL.y - KL[1] + .5, CL.z - KL[2] + .5), bb.needsRender = !0)
      }), [CL, KL]);
      return (0, Pb.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: fL,
        children: [(0, Pb.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: mL,
          style: {
            width: `${FL.width}px`,
            height: `${FL.height}px`
          },
          tabIndex: 0,
          "aria-label": Ub("3D heatmap"),
          onClick: () => {
            const bb = mL.current;
            if (null === bb) return;
            if (bb.focus({
                preventScroll: !0
              }), GL || !kL) return;
            const Lb = bb.requestPointerLock();
            Lb instanceof Promise ? Lb.catch((bb => {
              bb instanceof DOMException && ("WrongDocumentError" === bb.name || "NotSupportedError" === bb.name) && iL(!1)
            })) : aL.current = !0
          },
          ...qL,
          onKeyDown: bb => {
            if (sL && eb.has(bb.code)) return bb.preventDefault(), void(() => {
              const bb = mL.current;
              null !== bb && document.pointerLockElement === bb ? (0, xb.d)() : null === bb || void 0 === bb || bb.blur()
            })();
            const Lb = Kb[bb.code];
            return sL && void 0 !== Lb ? (bb.preventDefault(), void ub(Lb)) : sL && (0, sb.b)("replayPlayPause", bb.code) && !(0, sb.b)("Zoom", bb.code) ? (bb.preventDefault(), void(bb.repeat || yb())) : sL && bb.code === pb ? (bb.preventDefault(), void cb()) : sL && bb.code === Ob ? (bb.preventDefault(), void eL(null)) : sL && bb.code === Eb ? (bb.preventDefault(), void gL((bb => !bb))) : void qL.onKeyDown(bb)
          },
          onFocus: () => {
            NL(!0)
          },
          onBlur: () => {
            NL(!1), qL.onBlur()
          }
        }), wL && (0, Pb.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Ub("3D view isn't available in this browser.")
        }), sL && (0, Pb.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Pb.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: hL.position.map(((bb, Lb) => (bb + KL[Lb]).toFixed(2))).join(" ")
        }), PL && (0, Pb.jsx)(Zb, {
          heading: hL.heading,
          pitch: hL.pitch,
          onViewFrom: bb => {
            const Lb = rL(bb, -1),
              Qb = 0 === Lb[1] ? {
                heading: Math.atan2(Lb[0], Lb[2]),
                pitch: 0
              } : {
                heading: hL.heading,
                pitch: Lb[1] < 0 ? Bb : -Bb
              };
            eL(QL(OL, EL, IL, Qb))
          },
          onTurn: (bb, Lb) => {
            eL((Qb => function(bb, Lb, Qb, Yb) {
              return YL(bb, Lb, {
                heading: bb.heading + Qb * Wb,
                pitch: Math.max(-Bb, Math.min(Bb, bb.pitch + Yb * Wb))
              })
            }(null !== Qb && void 0 !== Qb ? Qb : tL.current.fittedView, VL(OL), bb, Lb)))
          },
          onFlip: () => {
            eL((bb => function(bb, Lb) {
              return YL(bb, Lb, {
                heading: bb.heading + Math.PI,
                pitch: -bb.pitch
              })
            }(null !== bb && void 0 !== bb ? bb : tL.current.fittedView, VL(OL))))
          }
        }), null !== CL && (0, Pb.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Db ? Ub("studio:heatmapBlockReadout", {
            x: CL.x,
            y: CL.y,
            z: CL.z,
            count: (0, Xb.N)(CL.value)
          }) : Db(CL.x, CL.y, CL.z, CL.value)
        }), (0, Pb.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [qb, (0, Pb.jsx)(ab.ab, {
            active: null === JL,
            onClick: () => {
              eL(null)
            },
            children: (0, Pb.jsx)(lb.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Zb(bb) {
      let {
        heading: Lb,
        pitch: Qb,
        onViewFrom: Vb,
        onTurn: Hb,
        onFlip: Sb
      } = bb;
      const {
        t: rb
      } = (0, Tb.F)(), fb = (0, Yb.useRef)(null), mb = bL({
        heading: Lb,
        pitch: Qb
      }), Ab = LL(Lb), Fb = mL(mb, Ab), wb = ub + cb + 2, Xb = qb.flatMap((bb => [1, -1].map((Lb => {
        const Qb = rL(bb.direction, Lb);
        return {
          ...bb,
          sign: Lb,
          direction: Qb,
          endX: wb + fL(Qb, Ab) * ub,
          endY: wb - fL(Qb, Fb) * ub,
          depth: fL(Qb, mb)
        }
      })))).sort(((bb, Lb) => Lb.depth - bb.depth));
      return (0, Pb.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * wb,
        height: 2 * wb,
        "aria-hidden": !0,
        onPointerDown: bb => {
          var Lb, Qb;
          bb.currentTarget.setPointerCapture(bb.pointerId);
          const Yb = bb.target,
            Vb = Yb.getAttribute("data-end");
          fb.current = {
            pointerId: bb.pointerId,
            x: bb.clientX,
            y: bb.clientY,
            travel: 0,
            side: null === Vb ? null : null !== (Lb = null === (Qb = Xb[Number(Vb)]) || void 0 === Qb ? void 0 : Qb.direction) && void 0 !== Lb ? Lb : null,
            isOnMiddle: Yb.hasAttribute("data-middle")
          }
        },
        onPointerMove: bb => {
          const Lb = fb.current;
          if (null === Lb || Lb.pointerId !== bb.pointerId) return;
          const Qb = bb.clientX - Lb.x,
            Yb = bb.clientY - Lb.y;
          Lb.x = bb.clientX, Lb.y = bb.clientY, Lb.travel += Math.abs(Qb) + Math.abs(Yb), Lb.travel >= Db && Hb(Qb, Yb)
        },
        onPointerUp: bb => {
          const Lb = fb.current;
          fb.current = null, null === Lb || Lb.pointerId !== bb.pointerId || Lb.travel >= Db || (null !== Lb.side ? Vb(Lb.side) : Lb.isOnMiddle && Sb())
        },
        onPointerCancel: () => {
          fb.current = null
        },
        children: [Xb.map(((bb, Lb) => {
          const Qb = bb.sign > 0;
          return (0, Pb.jsxs)("g", {
            children: [(0, Pb.jsx)("line", {
              x1: wb,
              y1: wb,
              x2: bb.endX,
              y2: bb.endY,
              stroke: bb.colour,
              strokeOpacity: Qb ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Pb.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Lb,
              cx: bb.endX,
              cy: bb.endY,
              r: Qb ? cb : cb - 1,
              fill: bb.colour,
              fillOpacity: Qb ? 1 : .3,
              stroke: bb.colour,
              strokeWidth: Qb ? 0 : 1.5,
              children: (0, Pb.jsx)("title", {
                children: `${rb("View from")} ${Qb?"+":"\u2212"}${bb.name}`
              })
            }), Qb && (0, Pb.jsx)("text", {
              pointerEvents: "none",
              x: bb.endX,
              y: bb.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: bb.name
            })]
          }, `${Qb?"+":"-"}${bb.name}`)
        })), (0, Pb.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: wb,
          cy: wb,
          r: yb,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Pb.jsx)("title", {
            children: rb("View from the opposite side")
          })
        })]
      })
    }

    function nb(bb) {
      var Lb, Qb, Yb;
      const {
        chunkGridOrigin: Vb,
        camera: Hb
      } = bb;
      if (null === Vb) return;
      const Sb = [Hb.position.x, Hb.position.y, Hb.position.z],
        rb = [0, 2].map((bb => Math.floor((Sb[bb] + Vb[bb]) / Gb.f.aF))),
        fb = bb.chunkGridCentre;
      if (null !== fb && fb.every(((bb, Lb) => bb === rb[Lb]))) return;
      const Fb = null === (Lb = null === (Qb = bb.chunkGrid) || void 0 === Qb ? void 0 : Qb.isVisible) || void 0 === Lb || Lb;
      null === (Yb = bb.chunkGrid) || void 0 === Yb || Yb.dispose();
      const [Xb, Tb] = [0, 2].map(((bb, Lb) => {
        const Qb = [];
        for (let Yb = rb[Lb] - Ib; Yb <= rb[Lb] + Ib + 1; Yb++) Qb.push(Yb * Gb.f.aF - Vb[bb]);
        return Qb
      })), kb = -Vb[1], ib = [];
      for (const mb of Tb) ib.push([new Ab.jG(Xb[0], kb, mb), new Ab.jG(Xb[Xb.length - 1], kb, mb)]);
      for (const mb of Xb) ib.push([new Ab.jG(mb, kb, Tb[0]), new Ab.jG(mb, kb, Tb[Tb.length - 1])]);
      const ab = (0, wb.d)("Heatmap3DChunkGrid", {
        lines: ib
      }, bb.hT);
      ab.color = new mb.Color3(.45, .6, .78), ab.CT = !1, ab.isVisible = Fb, bb.chunkGrid = ab, bb.chunkGridCentre = rb, bb.needsRender = !0
    }

    function vb(bb, Lb, Qb, Yb) {
      bb.yYb("matrix", function(bb, Lb) {
        const Qb = new Float32Array(16 * Lb);
        for (let Yb = 0; Yb < Lb; Yb++) {
          const Lb = 16 * Yb;
          Qb[Lb] = 1, Qb[Lb + 5] = 1, Qb[Lb + 10] = 1, Qb[Lb + 12] = bb[3 * Yb], Qb[Lb + 13] = bb[3 * Yb + 1], Qb[Lb + 14] = bb[3 * Yb + 2], Qb[Lb + 15] = 1
        }
        return Qb
      }(Lb, Yb), 16, !0), bb.yYb("color", Qb, 4, !0), bb.isVisible = Yb > 0
    }

    function Rb(bb) {
      const {
        camera: Lb,
        translucent: Qb
      } = bb, Yb = [Lb.position.x, Lb.position.y, Lb.position.z], Vb = bb.translucentSortedFrom;
      if (null !== Vb && Math.hypot(Yb[0] - Vb[0], Yb[1] - Vb[1], Yb[2] - Vb[2]) < jb) return;
      bb.translucentSortedFrom = Yb;
      const Hb = new Float64Array(Qb.count),
        Sb = new Uint32Array(Qb.count);
      for (let mb = 0; mb < Qb.count; mb++) {
        const bb = Qb.Yk[3 * mb] - Yb[0],
          Lb = Qb.Yk[3 * mb + 1] - Yb[1],
          Vb = Qb.Yk[3 * mb + 2] - Yb[2];
        Hb[mb] = bb * bb + Lb * Lb + Vb * Vb, Sb[mb] = mb
      }
      Sb.sort(((bb, Lb) => Hb[Lb] - Hb[bb]));
      const rb = new Float32Array(3 * Qb.count),
        fb = new Float32Array(4 * Qb.count);
      Sb.forEach(((bb, Lb) => {
        rb.set(Qb.Yk.subarray(3 * bb, 3 * bb + 3), 3 * Lb), fb.set(Qb.colours.subarray(4 * bb, 4 * bb + 4), 4 * Lb)
      })), vb(bb.translucentCells, rb, fb, Qb.count), bb.needsRender = !0
    }

    function db(bb, Lb) {
      const Qb = (Qb, Yb, Vb) => new Ab.jG(0 === Qb ? bb[0] : Lb[0], 0 === Yb ? bb[1] : Lb[1], 0 === Vb ? bb[2] : Lb[2]),
        Yb = [];
      for (const Vb of [0, 1])
        for (const bb of [0, 1]) Yb.push([Qb(0, Vb, bb), Qb(1, Vb, bb)], [Qb(Vb, 0, bb), Qb(Vb, 1, bb)], [Qb(Vb, bb, 0), Qb(Vb, bb, 1)]);
      return Yb
    }

    function bL(bb) {
      return [Math.sin(bb.heading) * Math.cos(bb.pitch), -Math.sin(bb.pitch), Math.cos(bb.heading) * Math.cos(bb.pitch)]
    }

    function LL(bb) {
      return [Math.cos(bb), 0, -Math.sin(bb)]
    }

    function QL(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: hb,
        pitch: tb
      };
      const Vb = [bb.max[0] - bb.min[0], bb.max[1] - bb.min[1], bb.max[2] - bb.min[2]],
        Hb = bL(Yb),
        Sb = LL(Yb.heading),
        rb = mL(Hb, Sb),
        fb = Math.tan(Qb / 2),
        mb = fb * Lb;
      let Ab = 1;
      for (const Fb of [-Vb[0] / 2, Vb[0] / 2])
        for (const bb of [-Vb[1] / 2, Vb[1] / 2])
          for (const Lb of [-Vb[2] / 2, Vb[2] / 2]) {
            const Qb = [Fb, bb, Lb],
              Yb = fL(Qb, Hb);
            Ab = Math.max(Ab, Math.abs(fL(Qb, Sb)) / mb - Yb, Math.abs(fL(Qb, rb)) / fb - Yb)
          }
      return {
        position: SL([bb.min[0] + Vb[0] / 2, bb.min[1] + Vb[1] / 2, bb.min[2] + Vb[2] / 2], rL(Hb, -Ab * Cb)),
        heading: Yb.heading,
        pitch: Yb.pitch
      }
    }

    function YL(bb, Lb, Qb) {
      const Yb = HL(bb),
        Vb = HL(Qb),
        Hb = SL(bb.position, rL(Lb, -1)),
        Sb = [0, 1, 2].reduce(((bb, Lb) => SL(bb, rL(Vb[Lb], fL(Hb, Yb[Lb])))), [0, 0, 0]);
      return {
        position: SL(Lb, Sb),
        heading: Qb.heading,
        pitch: Qb.pitch
      }
    }

    function VL(bb) {
      return rL(SL(bb.min, bb.max), .5)
    }

    function HL(bb) {
      const Lb = bL(bb),
        Qb = LL(bb.heading);
      return [Lb, Qb, mL(Lb, Qb)]
    }

    function SL(bb, Lb) {
      return [bb[0] + Lb[0], bb[1] + Lb[1], bb[2] + Lb[2]]
    }

    function rL(bb, Lb) {
      return [bb[0] * Lb, bb[1] * Lb, bb[2] * Lb]
    }

    function fL(bb, Lb) {
      return bb[0] * Lb[0] + bb[1] * Lb[1] + bb[2] * Lb[2]
    }

    function mL(bb, Lb) {
      return [bb[1] * Lb[2] - bb[2] * Lb[1], bb[2] * Lb[0] - bb[0] * Lb[2], bb[0] * Lb[1] - bb[1] * Lb[0]]
    }
  },
  40235: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Vb,
      h: () => Gb,
      i: () => Xb,
      l: () => rb,
      n: () => kb,
      o: () => wb,
      q: () => mb,
      r: () => ib,
      s: () => Ab,
      w: () => fb,
      x: () => Fb
    });
    const Yb = Math.PI / 2 - .001,
      Vb = .0066 * Math.PI / 180,
      Hb = 2 * Math.PI,
      Sb = 1e-9;

    function rb(bb, Lb) {
      Lb.heading = bb.heading, Lb.pitch = bb.pitch
    }

    function fb(bb, Lb) {
      const Qb = Lb - bb;
      return Qb - Hb * Math.floor((Qb + Math.PI) / Hb)
    }

    function mb(bb, Lb, Qb) {
      return bb + fb(bb, Lb) * Qb
    }

    function Ab(bb) {
      if (!Number.isFinite(bb)) return bb;
      const Lb = bb - Hb * Math.floor(bb / Hb);
      return Lb < Hb ? Lb : 0
    }

    function Fb(bb, Lb) {
      return bb + fb(bb, Lb)
    }

    function wb(bb) {
      return bb < .5 ? 4 * bb * bb * bb : 1 - (-2 * bb + 2) ** 3 / 2
    }

    function Xb(bb) {
      return Math.max(-Yb, Math.min(Yb, bb))
    }

    function Gb(bb, Lb, Qb) {
      const Yb = Math.cos(Lb);
      return Qb[0] = Yb * Math.sin(bb), Qb[1] = -Math.sin(Lb), Qb[2] = Yb * Math.cos(bb), Qb
    }

    function Tb(bb, Lb, Qb, Yb) {
      const Vb = Math.sqrt(bb * bb + Qb * Qb);
      return Vb < Sb && Math.abs(Lb) < Sb || (Vb >= Sb && (Yb.heading = Math.atan2(bb, Qb)), Yb.pitch = Xb(Math.atan2(-Lb, Vb) + 0)), Yb
    }

    function kb(bb, Lb) {
      return Tb(bb[0], bb[1], bb[2], Lb)
    }

    function ib(bb, Lb, Qb) {
      return Tb(Lb[0] - bb[0], Lb[1] - bb[1], Lb[2] - bb[2], Qb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);