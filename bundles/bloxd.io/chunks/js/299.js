export const id = 299;
export const ids = [299];
export const modules = {
  42593: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => mr
    });
    tr(7717);
    var pr = tr(72),
      sr = tr(42601),
      Kr = tr(42860),
      Cr = tr(42970),
      br = tr(43027),
      kr = tr(43050),
      Sr = tr(39402),
      Rr = tr(39277),
      Nr = tr(43183),
      yr = tr(43233),
      qr = (tr(43258), tr(1362)),
      Br = tr(192),
      ar = tr(1317),
      er = tr(26),
      Zr = tr(4122),
      vr = tr(1678),
      wr = tr(1554),
      xr = tr(7709),
      jr = tr(7721),
      gr = tr(5573),
      cr = tr(1423);
    const lr = 1.2,
      fr = .2,
      ur = .0066 * Math.PI / 180,
      Hr = new Set(["Escape", "KeyG"]),
      Er = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Yr = "ArrowUp",
      Fr = new Set([...Object.keys(Er), Yr, "ArrowDown"]),
      ir = 32,
      nr = 1,
      Dr = 10,
      Tr = "F4",
      Jr = "Period",
      Wr = Math.PI / 2 - .001,
      Pr = Math.PI / 6,
      or = Math.PI / 6,
      Or = 1.08,
      Ar = [{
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
      dr = 24,
      Ir = 7,
      Xr = 4,
      Mr = .01,
      hr = 4;

    function mr(rr) {
      let {
        heatmap: Lr,
        scale: tr,
        fullyOpaqueFrom: nr,
        bounds: Pr,
        fitBounds: or,
        schematic: Or,
        controls: Ar,
        onStepTime: dr,
        onShowAllTime: Ir,
        onTogglePlaying: Xr,
        getReadout: hr = null
      } = rr;
      const {
        t: mr
      } = (0, ar.z)(), {
        clientEscMenuOptions: KL
      } = (0, er.q)(["clientEscMenuOptions"]), kL = (0, pr.useRef)(null), SL = (0, pr.useRef)(null), RL = (0, pr.useRef)(null), NL = (0, Zr.c)(kL), [yL, qL] = (0, pr.useState)(!1), [BL, aL] = (0, pr.useState)(!1), [eL, ZL] = (0, pr.useState)(!0), vL = (0, pr.useRef)(!1), [wL, xL] = (0, pr.useState)(!1), jL = BL || !eL && wL, [gL, cL] = (0, pr.useState)(!1), [lL, fL] = (0, pr.useState)(!0), [uL, HL] = (0, pr.useState)(null), EL = Pr.min, [YL, FL] = (0, pr.useState)(EL);
      YL[0] === EL[0] && YL[1] === EL[1] && YL[2] === EL[2] || (FL(EL), null !== uL && HL({
        ...uL,
        position: CL(uL.position, CL(YL, bL(EL, -1)))
      }));
      const iL = (0, pr.useMemo)((() => function(rr) {
          return [rr.max[0] - rr.min[0] + 1, rr.max[1] - rr.min[1] + 1, rr.max[2] - rr.min[2] + 1]
        }(Pr)), [Pr]),
        nL = (0, pr.useMemo)((() => function(rr, Lr) {
          const tr = [],
            pr = [];
          for (const [sr, Kr] of Object.entries(rr.frequencies)) {
            const rr = Number(sr);
            for (const [sr, Cr] of Object.entries(Kr)) {
              const Kr = Number(sr);
              for (const [sr, br] of Object.entries(Cr)) br <= 0 || (tr.push(rr - Lr[0], Kr - Lr[1], Number(sr) - Lr[2]), pr.push(br))
            }
          }
          return {
            positions: Int32Array.from(tr),
            values: Float64Array.from(pr),
            count: pr.length
          }
        }(Lr, EL)), [Lr, EL]),
        DL = lr * KL.cameraFOV / 100,
        TL = NL.height > 0 ? NL.width / NL.height : 1,
        JL = (0, pr.useMemo)((() => function(rr, Lr) {
          return {
            min: [rr.min[0] - Lr[0], rr.min[1] - Lr[1], rr.min[2] - Lr[2]],
            max: [rr.max[0] - Lr[0] + 1, rr.max[1] - Lr[1] + 1, rr.max[2] - Lr[2] + 1]
          }
        }(or, EL)), [or, EL]),
        WL = tL(JL, TL, DL),
        PL = null !== uL && void 0 !== uL ? uL : WL,
        oL = (0, pr.useRef)({
          fittedView: WL,
          fieldOfView: DL,
          mouseSensitivity: KL.mouseSensitivity,
          canLock: eL
        });
      oL.current = {
        fittedView: WL,
        fieldOfView: DL,
        mouseSensitivity: KL.mouseSensitivity,
        canLock: eL
      };
      const OL = (0, pr.useMemo)((() => {
          if (!jL) return null;
          const rr = (rr, tr, pr) => {
              var sr, Kr, Cr;
              return null !== (sr = null === (Kr = Lr.frequencies[rr + EL[0]]) || void 0 === Kr || null === (Cr = Kr[tr + EL[1]]) || void 0 === Cr ? void 0 : Cr[pr + EL[2]]) && void 0 !== sr ? sr : 0
            },
            pr = function(rr, Lr, tr, pr) {
              let sr = 0,
                Kr = 1 / 0;
              for (const Nr of [0, 1, 2]) {
                if (0 === Lr[Nr]) {
                  if (rr[Nr] < 0 || rr[Nr] > tr[Nr]) return null;
                  continue
                }
                const pr = (0 - rr[Nr]) / Lr[Nr],
                  Cr = (tr[Nr] - rr[Nr]) / Lr[Nr];
                sr = Math.max(sr, Math.min(pr, Cr)), Kr = Math.min(Kr, Math.max(pr, Cr))
              }
              if (sr > Kr) return null;
              const Cr = [0, 1, 2].map((pr => Math.min(tr[pr] - 1, Math.max(0, Math.floor(rr[pr] + Lr[pr] * sr))))),
                br = [0, 1, 2].map((rr => Math.sign(Lr[rr]))),
                kr = [0, 1, 2].map((tr => {
                  if (0 === br[tr]) return 1 / 0;
                  return ((br[tr] > 0 ? Cr[tr] + 1 : Cr[tr]) - rr[tr]) / Lr[tr]
                })),
                Sr = [0, 1, 2].map((rr => 0 === br[rr] ? 1 / 0 : Math.abs(1 / Lr[rr])));
              let Rr = null;
              for (;;) {
                const rr = pr(Cr[0], Cr[1], Cr[2]);
                if (rr >= 1) return Cr;
                rr > 0 && (Rr = [Cr[0], Cr[1], Cr[2]]);
                const Lr = kr[0] < kr[1] ? kr[0] < kr[2] ? 0 : 2 : kr[1] < kr[2] ? 1 : 2;
                if (kr[Lr] > Kr) return Rr;
                if (Cr[Lr] += br[Lr], kr[Lr] += Sr[Lr], Cr[Lr] < 0 || Cr[Lr] >= tr[Lr]) return Rr
              }
            }(PL.position, rL(PL), iL, ((Lr, pr, sr) => (0, xr.w)(rr(Lr, pr, sr), tr, nr)));
          return null === pr ? null : {
            x: pr[0] + EL[0],
            y: pr[1] + EL[1],
            z: pr[2] + EL[2],
            value: rr(pr[0], pr[1], pr[2])
          }
        }), [jL, Lr, EL, PL, iL, tr, nr]),
        {
          keyHandlers: AL
        } = (0, jr.g)({
          isEnabled: jL,
          claimedKeyCodes: Fr,
          Uy: rr => {
            HL((Lr => function(rr, Lr) {
              const tr = [Math.sin(rr.heading), 0, Math.cos(rr.heading)],
                pr = CL(CL(bL(tr, Lr.forward), bL(LL(rr.heading), Lr.right)), [0, Lr.up, 0]);
              return {
                ...rr,
                position: CL(rr.position, pr)
              }
            }(null !== Lr && void 0 !== Lr ? Lr : oL.current.fittedView, rr)))
          },
          onZoomChange: cL
        });
      (0, pr.useEffect)((() => {
        const rr = SL.current;
        if (!rr) return;
        let Lr;
        try {
          Lr = function(rr, Lr) {
            const tr = new sr.e(rr, !0, {
                stencil: !1
              }, !0),
              pr = new Kr.d(tr),
              [qr, Br, ar] = xr.Q;
            pr.clearColor = new Sr.d(qr / 255, Br / 255, ar / 255, 1);
            const er = new Cr.d("Heatmap3DCamera", Rr.ra.Zero(), pr);
            er.fov = Lr, er.minZ = .05;
            const Zr = new br.e("Heatmap3DLight", new Rr.ra(.4, 1, -.6), pr);
            Zr.diffuse = Sr.Color3.White(), Zr.groundColor = Sr.Color3.Black(), Zr.specular = Sr.Color3.Black();
            const vr = new kr.StandardMaterial("Heatmap3DCellMaterial", pr);
            vr.diffuseColor = new Sr.Color3(.4, .4, .4), vr.emissiveColor = new Sr.Color3(.62, .62, .62), vr.specularColor = Sr.Color3.Black();
            const wr = (0, Nr.b)("Heatmap3DCells", {
              size: 1
            }, pr);
            wr.material = vr, wr.ye = !1, wr.UB = !0, wr.isVisible = !1;
            const jr = (0, Nr.b)("Heatmap3DTranslucentCells", {
              size: 1
            }, pr);
            jr.material = vr, jr.hasVertexAlpha = !0, jr.ye = !1, jr.UB = !0, jr.isVisible = !1;
            const gr = new kr.StandardMaterial("Heatmap3DSchematicMaterial", pr);
            gr.diffuseColor = new Sr.Color3(.6, .6, .6), gr.emissiveColor = new Sr.Color3(.4, .4, .4), gr.specularColor = Sr.Color3.Black();
            const cr = (0, Nr.b)("Heatmap3DSchematicBlocks", {
              size: 1
            }, pr);
            cr.material = gr, cr.ye = !1, cr.UB = !0, cr.isVisible = !1;
            const lr = (0, yr.b)("Heatmap3DTarget", {
              lines: Ur([-.52, -.52, -.52], [.52, .52, .52])
            }, pr);
            return lr.color = new Sr.Color3(.06, .14, .23), lr.renderingGroupId = 1, lr.ye = !1, lr.isVisible = !1, {
              engine: tr,
              Se: pr,
              camera: er,
              cells: wr,
              translucentCells: jr,
              translucent: {
                ge: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: cr,
              targetOutline: lr,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Lr,
              needsRender: !0
            }
          }(rr, oL.current.fieldOfView)
        } catch (tr) {
          return console.error("Failed to start the 3D heatmap", tr), void qL(!0)
        }
        return RL.current = Lr, Lr.engine.runRenderLoop((() => {
          const rr = Lr.camera;
          rr.fov !== Lr.targetFieldOfView && (rr.fov += (Lr.targetFieldOfView - rr.fov) * (rr.fov > Lr.targetFieldOfView ? .3 : .2), Math.abs(Lr.targetFieldOfView - rr.fov) < 5e-4 && (rr.fov = Lr.targetFieldOfView), Lr.needsRender = !0), Lr.needsRender && (Lr.Se.render(), Lr.needsRender = !Lr.Se.isReady() || !Lr.engine.areAllEffectsReady())
        })), () => {
          RL.current = null, Lr.engine.dispose()
        }
      }), []), (0, pr.useEffect)((() => {
        const rr = SL.current;
        if (!rr) return;
        const Lr = () => {
            vL.current = !1, aL(document.pointerLockElement === rr)
          },
          tr = () => {
            vL.current && (vL.current = !1, ZL(!1))
          },
          pr = Lr => {
            const tr = !oL.current.canLock && document.activeElement === rr && 0 !== (1 & Lr.buttons);
            if (document.pointerLockElement !== rr && !tr) return;
            const pr = oL.current.mouseSensitivity * ur;
            HL((rr => function(rr, Lr, tr) {
              const pr = 2 * Math.PI;
              return {
                ...rr,
                heading: ((rr.heading + Lr) % pr + pr) % pr,
                pitch: Math.max(-Wr, Math.min(Wr, rr.pitch + tr))
              }
            }(null !== rr && void 0 !== rr ? rr : oL.current.fittedView, Lr.movementX * pr, Lr.movementY * pr)))
          };
        return document.addEventListener("pointerlockchange", Lr), document.addEventListener("pointerlockerror", tr), document.addEventListener("pointermove", pr), () => {
          document.removeEventListener("pointerlockchange", Lr), document.removeEventListener("pointerlockerror", tr), document.removeEventListener("pointermove", pr), document.pointerLockElement === rr && (0, gr.e)()
        }
      }), []), (0, pr.useEffect)((() => {
        const rr = RL.current;
        null !== rr && 0 !== NL.width && 0 !== NL.height && (rr.engine.resize(), rr.needsRender = !0)
      }), [NL.width, NL.height]), (0, pr.useEffect)((() => {
        const rr = RL.current;
        null !== rr && (rr.targetFieldOfView = DL * (gL ? fr : 1))
      }), [DL, gL]), (0, pr.useEffect)((() => {
        const rr = RL.current;
        null !== rr && function(rr, Lr, tr, pr) {
          const sr = [],
            Kr = [],
            Cr = [],
            br = [];
          for (let kr = 0; kr < Lr.count; kr++) {
            const rr = Lr.values[kr],
              Sr = (0, xr.w)(rr, tr, pr);
            if (Sr <= 0) continue;
            const [Rr, Nr, yr] = (0, xr.n)((0, xr.I)(rr, tr)), qr = Sr >= 1;
            (qr ? sr : Cr).push(Lr.positions[3 * kr] + .5, Lr.positions[3 * kr + 1] + .5, Lr.positions[3 * kr + 2] + .5), (qr ? Kr : br).push(Rr / 255, Nr / 255, yr / 255, Sr)
          }
          Vr(rr.cells, Float32Array.from(sr), Float32Array.from(Kr), Kr.length / 4), rr.translucent = {
            ge: Float32Array.from(Cr),
            colours: Float32Array.from(br),
            count: br.length / 4
          }, rr.translucentSortedFrom = null, zr(rr), rr.needsRender = !0
        }(rr, nL, tr, nr)
      }), [nL, tr, nr]), (0, pr.useEffect)((() => {
        const rr = RL.current;
        null !== rr && function(rr, Lr) {
          rr.chunkGridOrigin = Lr, rr.chunkGridCentre = null, Qr(rr)
        }(rr, Pr.min)
      }), [Pr]), (0, pr.useEffect)((() => {
        const rr = RL.current;
        null !== rr && function(rr, Lr, tr) {
          const pr = [],
            sr = [];
          if (null !== Lr) {
            const {
              positions: rr,
              colours: Kr,
              count: Cr
            } = Lr.surface;
            for (let Lr = 0; Lr < Cr; Lr++) {
              const Cr = [rr[3 * Lr], rr[3 * Lr + 1], rr[3 * Lr + 2]];
              [0, 1, 2].every((rr => Cr[rr] >= tr.min[rr] - ir && Cr[rr] <= tr.max[rr] + ir)) && (pr.push(Cr[0] - tr.min[0] + .5, Cr[1] - tr.min[1] + .5, Cr[2] - tr.min[2] + .5), sr.push(Kr[3 * Lr] / 255, Kr[3 * Lr + 1] / 255, Kr[3 * Lr + 2] / 255, 1))
            }
          }
          Vr(rr.schematicBlocks, Float32Array.from(pr), Float32Array.from(sr), sr.length / 4), rr.needsRender = !0
        }(rr, Or, Pr)
      }), [Or, Pr]), (0, pr.useEffect)((() => {
        const rr = RL.current;
        null !== rr && null !== rr.chunkGrid && (rr.chunkGrid.isVisible = lL, rr.needsRender = !0)
      }), [lL, Pr]), (0, pr.useEffect)((() => {
        const rr = RL.current;
        null !== rr && function(rr, Lr, tr) {
          const {
            camera: pr
          } = rr;
          pr.position.set(Lr.position[0], Lr.position[1], Lr.position[2]), pr.rotation.set(Lr.pitch, Lr.heading, 0);
          const sr = (Dr + 1) * Br.i.EN * Math.sqrt(3);
          pr.maxZ = Math.max(sr, Math.hypot(...CL(Lr.position, bL(sL({
            min: [0, 0, 0],
            max: tr
          }), -1))) + 2 * Math.hypot(...tr)), Qr(rr), zr(rr), rr.needsRender = !0
        }(rr, PL, iL)
      }), [PL, iL]), (0, pr.useEffect)((() => {
        const rr = RL.current;
        null !== rr && (rr.targetOutline.isVisible = null !== OL, null !== OL && rr.targetOutline.position.set(OL.x - EL[0] + .5, OL.y - EL[1] + .5, OL.z - EL[2] + .5), rr.needsRender = !0)
      }), [OL, EL]);
      return (0, cr.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: kL,
        children: [(0, cr.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: SL,
          style: {
            width: `${NL.width}px`,
            height: `${NL.height}px`
          },
          tabIndex: 0,
          "aria-label": mr("3D heatmap"),
          onClick: () => {
            const rr = SL.current;
            if (null === rr) return;
            if (rr.focus({
                preventScroll: !0
              }), BL || !eL) return;
            const Lr = rr.requestPointerLock();
            Lr instanceof Promise ? Lr.catch((rr => {
              rr instanceof DOMException && ("WrongDocumentError" === rr.name || "NotSupportedError" === rr.name) && ZL(!1)
            })) : vL.current = !0
          },
          ...AL,
          onKeyDown: rr => {
            if (jL && Hr.has(rr.code)) return rr.preventDefault(), void(() => {
              const rr = SL.current;
              null !== rr && document.pointerLockElement === rr ? (0, gr.e)() : null === rr || void 0 === rr || rr.blur()
            })();
            const Lr = Er[rr.code];
            return jL && void 0 !== Lr ? (rr.preventDefault(), void dr(Lr)) : jL && (0, jr.e)("replayPlayPause", rr.code) && !(0, jr.e)("Zoom", rr.code) ? (rr.preventDefault(), void(rr.repeat || Xr())) : jL && rr.code === Yr ? (rr.preventDefault(), void Ir()) : jL && rr.code === Jr ? (rr.preventDefault(), void HL(null)) : jL && rr.code === Tr ? (rr.preventDefault(), void fL((rr => !rr))) : void AL.onKeyDown(rr)
          },
          onFocus: () => {
            xL(!0)
          },
          onBlur: () => {
            xL(!1), AL.onBlur()
          }
        }), yL && (0, cr.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: mr("3D view isn't available in this browser.")
        }), jL && (0, cr.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, cr.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: PL.position.map(((rr, Lr) => (rr + EL[Lr]).toFixed(2))).join(" ")
        }), lL && (0, cr.jsx)(Gr, {
          heading: PL.heading,
          pitch: PL.pitch,
          onViewFrom: rr => {
            const Lr = bL(rr, -1),
              tr = 0 === Lr[1] ? {
                heading: Math.atan2(Lr[0], Lr[2]),
                pitch: 0
              } : {
                heading: PL.heading,
                pitch: Lr[1] < 0 ? Wr : -Wr
              };
            HL(tL(JL, TL, DL, tr))
          },
          onTurn: (rr, Lr) => {
            HL((tr => function(rr, Lr, tr, pr) {
              return pL(rr, Lr, {
                heading: rr.heading + tr * Mr,
                pitch: Math.max(-Wr, Math.min(Wr, rr.pitch + pr * Mr))
              })
            }(null !== tr && void 0 !== tr ? tr : oL.current.fittedView, sL(JL), rr, Lr)))
          },
          onFlip: () => {
            HL((rr => function(rr, Lr) {
              return pL(rr, Lr, {
                heading: rr.heading + Math.PI,
                pitch: -rr.pitch
              })
            }(null !== rr && void 0 !== rr ? rr : oL.current.fittedView, sL(JL))))
          }
        }), null !== OL && (0, cr.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === hr ? mr("studio:heatmapBlockReadout", {
            x: OL.x,
            y: OL.y,
            z: OL.z,
            count: (0, qr.M)(OL.value)
          }) : hr(OL.x, OL.y, OL.z, OL.value)
        }), (0, cr.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Ar, (0, cr.jsx)(vr.I, {
            active: null === uL,
            onClick: () => {
              HL(null)
            },
            children: (0, cr.jsx)(wr.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Gr(rr) {
      let {
        heading: Lr,
        pitch: tr,
        onViewFrom: sr,
        onTurn: Kr,
        onFlip: Cr
      } = rr;
      const {
        t: br
      } = (0, ar.z)(), kr = (0, pr.useRef)(null), Sr = rL({
        heading: Lr,
        pitch: tr
      }), Rr = LL(Lr), Nr = SL(Sr, Rr), yr = dr + Ir + 2, qr = Ar.flatMap((rr => [1, -1].map((Lr => {
        const tr = bL(rr.direction, Lr);
        return {
          ...rr,
          sign: Lr,
          direction: tr,
          endX: yr + kL(tr, Rr) * dr,
          endY: yr - kL(tr, Nr) * dr,
          depth: kL(tr, Sr)
        }
      })))).sort(((rr, Lr) => Lr.depth - rr.depth));
      return (0, cr.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * yr,
        height: 2 * yr,
        "aria-hidden": !0,
        onPointerDown: rr => {
          var Lr, tr;
          rr.currentTarget.setPointerCapture(rr.pointerId);
          const pr = rr.target,
            sr = pr.getAttribute("data-end");
          kr.current = {
            pointerId: rr.pointerId,
            x: rr.clientX,
            y: rr.clientY,
            travel: 0,
            side: null === sr ? null : null !== (Lr = null === (tr = qr[Number(sr)]) || void 0 === tr ? void 0 : tr.direction) && void 0 !== Lr ? Lr : null,
            isOnMiddle: pr.hasAttribute("data-middle")
          }
        },
        onPointerMove: rr => {
          const Lr = kr.current;
          if (null === Lr || Lr.pointerId !== rr.pointerId) return;
          const tr = rr.clientX - Lr.x,
            pr = rr.clientY - Lr.y;
          Lr.x = rr.clientX, Lr.y = rr.clientY, Lr.travel += Math.abs(tr) + Math.abs(pr), Lr.travel >= hr && Kr(tr, pr)
        },
        onPointerUp: rr => {
          const Lr = kr.current;
          kr.current = null, null === Lr || Lr.pointerId !== rr.pointerId || Lr.travel >= hr || (null !== Lr.side ? sr(Lr.side) : Lr.isOnMiddle && Cr())
        },
        onPointerCancel: () => {
          kr.current = null
        },
        children: [qr.map(((rr, Lr) => {
          const tr = rr.sign > 0;
          return (0, cr.jsxs)("g", {
            children: [(0, cr.jsx)("line", {
              x1: yr,
              y1: yr,
              x2: rr.endX,
              y2: rr.endY,
              stroke: rr.colour,
              strokeOpacity: tr ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, cr.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Lr,
              cx: rr.endX,
              cy: rr.endY,
              r: tr ? Ir : Ir - 1,
              fill: rr.colour,
              fillOpacity: tr ? 1 : .3,
              stroke: rr.colour,
              strokeWidth: tr ? 0 : 1.5,
              children: (0, cr.jsx)("title", {
                children: `${br("View from")} ${tr?"+":"\u2212"}${rr.name}`
              })
            }), tr && (0, cr.jsx)("text", {
              pointerEvents: "none",
              x: rr.endX,
              y: rr.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: rr.name
            })]
          }, `${tr?"+":"-"}${rr.name}`)
        })), (0, cr.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: yr,
          cy: yr,
          r: Xr,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, cr.jsx)("title", {
            children: br("View from the opposite side")
          })
        })]
      })
    }

    function Qr(rr) {
      var Lr, tr, pr;
      const {
        chunkGridOrigin: sr,
        camera: Kr
      } = rr;
      if (null === sr) return;
      const Cr = [Kr.position.x, Kr.position.y, Kr.position.z],
        br = [0, 2].map((rr => Math.floor((Cr[rr] + sr[rr]) / Br.i.EN))),
        kr = rr.chunkGridCentre;
      if (null !== kr && kr.every(((rr, Lr) => rr === br[Lr]))) return;
      const Nr = null === (Lr = null === (tr = rr.chunkGrid) || void 0 === tr ? void 0 : tr.isVisible) || void 0 === Lr || Lr;
      null === (pr = rr.chunkGrid) || void 0 === pr || pr.dispose();
      const [qr, ar] = [0, 2].map(((rr, Lr) => {
        const tr = [];
        for (let pr = br[Lr] - Dr; pr <= br[Lr] + Dr + 1; pr++) tr.push(pr * Br.i.EN - sr[rr]);
        return tr
      })), er = -sr[1], Zr = [];
      for (const Sr of ar) Zr.push([new Rr.ra(qr[0], er, Sr), new Rr.ra(qr[qr.length - 1], er, Sr)]);
      for (const Sr of qr) Zr.push([new Rr.ra(Sr, er, ar[0]), new Rr.ra(Sr, er, ar[ar.length - 1])]);
      const vr = (0, yr.b)("Heatmap3DChunkGrid", {
        lines: Zr
      }, rr.Se);
      vr.color = new Sr.Color3(.45, .6, .78), vr.ye = !1, vr.isVisible = Nr, rr.chunkGrid = vr, rr.chunkGridCentre = br, rr.needsRender = !0
    }

    function Vr(rr, Lr, tr, pr) {
      rr.atr("matrix", function(rr, Lr) {
        const tr = new Float32Array(16 * Lr);
        for (let pr = 0; pr < Lr; pr++) {
          const Lr = 16 * pr;
          tr[Lr] = 1, tr[Lr + 5] = 1, tr[Lr + 10] = 1, tr[Lr + 12] = rr[3 * pr], tr[Lr + 13] = rr[3 * pr + 1], tr[Lr + 14] = rr[3 * pr + 2], tr[Lr + 15] = 1
        }
        return tr
      }(Lr, pr), 16, !0), rr.atr("color", tr, 4, !0), rr.isVisible = pr > 0
    }

    function zr(rr) {
      const {
        camera: Lr,
        translucent: tr
      } = rr, pr = [Lr.position.x, Lr.position.y, Lr.position.z], sr = rr.translucentSortedFrom;
      if (null !== sr && Math.hypot(pr[0] - sr[0], pr[1] - sr[1], pr[2] - sr[2]) < nr) return;
      rr.translucentSortedFrom = pr;
      const Kr = new Float64Array(tr.count),
        Cr = new Uint32Array(tr.count);
      for (let Sr = 0; Sr < tr.count; Sr++) {
        const rr = tr.ge[3 * Sr] - pr[0],
          Lr = tr.ge[3 * Sr + 1] - pr[1],
          sr = tr.ge[3 * Sr + 2] - pr[2];
        Kr[Sr] = rr * rr + Lr * Lr + sr * sr, Cr[Sr] = Sr
      }
      Cr.sort(((rr, Lr) => Kr[Lr] - Kr[rr]));
      const br = new Float32Array(3 * tr.count),
        kr = new Float32Array(4 * tr.count);
      Cr.forEach(((rr, Lr) => {
        br.set(tr.ge.subarray(3 * rr, 3 * rr + 3), 3 * Lr), kr.set(tr.colours.subarray(4 * rr, 4 * rr + 4), 4 * Lr)
      })), Vr(rr.translucentCells, br, kr, tr.count), rr.needsRender = !0
    }

    function Ur(rr, Lr) {
      const tr = (tr, pr, sr) => new Rr.ra(0 === tr ? rr[0] : Lr[0], 0 === pr ? rr[1] : Lr[1], 0 === sr ? rr[2] : Lr[2]),
        pr = [];
      for (const sr of [0, 1])
        for (const rr of [0, 1]) pr.push([tr(0, sr, rr), tr(1, sr, rr)], [tr(sr, 0, rr), tr(sr, 1, rr)], [tr(sr, rr, 0), tr(sr, rr, 1)]);
      return pr
    }

    function rL(rr) {
      return [Math.sin(rr.heading) * Math.cos(rr.pitch), -Math.sin(rr.pitch), Math.cos(rr.heading) * Math.cos(rr.pitch)]
    }

    function LL(rr) {
      return [Math.cos(rr), 0, -Math.sin(rr)]
    }

    function tL(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: Pr,
        pitch: or
      };
      const sr = [rr.max[0] - rr.min[0], rr.max[1] - rr.min[1], rr.max[2] - rr.min[2]],
        Kr = rL(pr),
        Cr = LL(pr.heading),
        br = SL(Kr, Cr),
        kr = Math.tan(tr / 2),
        Sr = kr * Lr;
      let Rr = 1;
      for (const Nr of [-sr[0] / 2, sr[0] / 2])
        for (const rr of [-sr[1] / 2, sr[1] / 2])
          for (const Lr of [-sr[2] / 2, sr[2] / 2]) {
            const tr = [Nr, rr, Lr],
              pr = kL(tr, Kr);
            Rr = Math.max(Rr, Math.abs(kL(tr, Cr)) / Sr - pr, Math.abs(kL(tr, br)) / kr - pr)
          }
      return {
        position: CL([rr.min[0] + sr[0] / 2, rr.min[1] + sr[1] / 2, rr.min[2] + sr[2] / 2], bL(Kr, -Rr * Or)),
        heading: pr.heading,
        pitch: pr.pitch
      }
    }

    function pL(rr, Lr, tr) {
      const pr = KL(rr),
        sr = KL(tr),
        Kr = CL(rr.position, bL(Lr, -1)),
        Cr = [0, 1, 2].reduce(((rr, Lr) => CL(rr, bL(sr[Lr], kL(Kr, pr[Lr])))), [0, 0, 0]);
      return {
        position: CL(Lr, Cr),
        heading: tr.heading,
        pitch: tr.pitch
      }
    }

    function sL(rr) {
      return bL(CL(rr.min, rr.max), .5)
    }

    function KL(rr) {
      const Lr = rL(rr),
        tr = LL(rr.heading);
      return [Lr, tr, SL(Lr, tr)]
    }

    function CL(rr, Lr) {
      return [rr[0] + Lr[0], rr[1] + Lr[1], rr[2] + Lr[2]]
    }

    function bL(rr, Lr) {
      return [rr[0] * Lr, rr[1] * Lr, rr[2] * Lr]
    }

    function kL(rr, Lr) {
      return rr[0] * Lr[0] + rr[1] * Lr[1] + rr[2] * Lr[2]
    }

    function SL(rr, Lr) {
      return [rr[1] * Lr[2] - rr[2] * Lr[1], rr[2] * Lr[0] - rr[0] * Lr[2], rr[0] * Lr[1] - rr[1] * Lr[0]]
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);