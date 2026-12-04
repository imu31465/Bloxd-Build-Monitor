export const id = 311;
export const ids = [311];
export const modules = {
  43346: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Vs
    });
    qs(8151);
    var Ps = qs(60),
      as = qs(43349),
      Ys = qs(43624),
      bs = qs(43739),
      gs = qs(43774),
      vs = qs(43793),
      Fs = qs(40192),
      zs = qs(40063),
      Xs = qs(43941),
      ds = qs(43982),
      os = (qs(44018), qs(422)),
      Bs = qs(902),
      Os = qs(1467),
      is = qs(25),
      Ds = qs(4409),
      ts = qs(1785),
      Gs = qs(1713),
      Zs = qs(8145),
      Us = qs(8153),
      Qs = qs(5793),
      Ws = qs(1552);
    const Es = 1.2,
      cs = .2,
      Ss = .0066 * Math.PI / 180,
      ps = new Set(["Escape", "KeyG"]),
      Hs = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Ks = "ArrowUp",
      ns = new Set([...Object.keys(Hs), Ks, "ArrowDown"]),
      Is = 32,
      ks = 1,
      xs = 10,
      Ls = "F4",
      Ts = "Period",
      ls = Math.PI / 2 - .001,
      As = Math.PI / 6,
      fs = Math.PI / 6,
      Rs = 1.08,
      ys = [{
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
      Cs = 24,
      es = 7,
      hs = 4,
      Ns = .01,
      us = 4;

    function Vs(ss) {
      let {
        heatmap: Ms,
        scale: qs,
        fullyOpaqueFrom: ks,
        bounds: As,
        fitBounds: fs,
        schematic: Rs,
        controls: ys,
        onStepTime: Cs,
        onShowAllTime: es,
        onTogglePlaying: hs,
        getReadout: us = null
      } = ss;
      const {
        t: Vs
      } = (0, Os.H)(), {
        clientEscMenuOptions: gM
      } = (0, is.p)(["clientEscMenuOptions"]), zM = (0, Ps.useRef)(null), XM = (0, Ps.useRef)(null), dM = (0, Ps.useRef)(null), oM = (0, Ds.d)(zM), [BM, OM] = (0, Ps.useState)(!1), [JM, iM] = (0, Ps.useState)(!1), [DM, tM] = (0, Ps.useState)(!0), GM = (0, Ps.useRef)(!1), [ZM, UM] = (0, Ps.useState)(!1), QM = JM || !DM && ZM, [WM, EM] = (0, Ps.useState)(!1), [cM, SM] = (0, Ps.useState)(!0), [pM, HM] = (0, Ps.useState)(null), KM = As.min, [nM, IM] = (0, Ps.useState)(KM);
      nM[0] === KM[0] && nM[1] === KM[1] && nM[2] === KM[2] || (IM(KM), null !== pM && HM({
        ...pM,
        position: vM(pM.position, vM(nM, FM(KM, -1)))
      }));
      const kM = (0, Ps.useMemo)((() => function(ss) {
          return [ss.max[0] - ss.min[0] + 1, ss.max[1] - ss.min[1] + 1, ss.max[2] - ss.min[2] + 1]
        }(As)), [As]),
        xM = (0, Ps.useMemo)((() => function(ss, Ms) {
          const qs = [],
            Ps = [];
          for (const [as, Ys] of Object.entries(ss.frequencies)) {
            const ss = Number(as);
            for (const [as, bs] of Object.entries(Ys)) {
              const Ys = Number(as);
              for (const [as, gs] of Object.entries(bs)) gs <= 0 || (qs.push(ss - Ms[0], Ys - Ms[1], Number(as) - Ms[2]), Ps.push(gs))
            }
          }
          return {
            positions: Int32Array.from(qs),
            values: Float64Array.from(Ps),
            count: Ps.length
          }
        }(Ms, KM)), [Ms, KM]),
        LM = Es * gM.cameraFOV / 100,
        TM = oM.height > 0 ? oM.width / oM.height : 1,
        lM = (0, Ps.useMemo)((() => function(ss, Ms) {
          return {
            min: [ss.min[0] - Ms[0], ss.min[1] - Ms[1], ss.min[2] - Ms[2]],
            max: [ss.max[0] - Ms[0] + 1, ss.max[1] - Ms[1] + 1, ss.max[2] - Ms[2] + 1]
          }
        }(fs, KM)), [fs, KM]),
        AM = aM(lM, TM, LM),
        fM = null !== pM && void 0 !== pM ? pM : AM,
        RM = (0, Ps.useRef)({
          fittedView: AM,
          fieldOfView: LM,
          mouseSensitivity: gM.mouseSensitivity,
          canLock: DM
        });
      RM.current = {
        fittedView: AM,
        fieldOfView: LM,
        mouseSensitivity: gM.mouseSensitivity,
        canLock: DM
      };
      const yM = (0, Ps.useMemo)((() => {
          if (!QM) return null;
          const ss = (ss, qs, Ps) => {
              var as, Ys, bs;
              return null !== (as = null === (Ys = Ms.frequencies[ss + KM[0]]) || void 0 === Ys || null === (bs = Ys[qs + KM[1]]) || void 0 === bs ? void 0 : bs[Ps + KM[2]]) && void 0 !== as ? as : 0
            },
            Ps = function(ss, Ms, qs, Ps) {
              let as = 0,
                Ys = 1 / 0;
              for (const Xs of [0, 1, 2]) {
                if (0 === Ms[Xs]) {
                  if (ss[Xs] < 0 || ss[Xs] > qs[Xs]) return null;
                  continue
                }
                const Ps = (0 - ss[Xs]) / Ms[Xs],
                  bs = (qs[Xs] - ss[Xs]) / Ms[Xs];
                as = Math.max(as, Math.min(Ps, bs)), Ys = Math.min(Ys, Math.max(Ps, bs))
              }
              if (as > Ys) return null;
              const bs = [0, 1, 2].map((Ps => Math.min(qs[Ps] - 1, Math.max(0, Math.floor(ss[Ps] + Ms[Ps] * as))))),
                gs = [0, 1, 2].map((ss => Math.sign(Ms[ss]))),
                vs = [0, 1, 2].map((qs => {
                  if (0 === gs[qs]) return 1 / 0;
                  return ((gs[qs] > 0 ? bs[qs] + 1 : bs[qs]) - ss[qs]) / Ms[qs]
                })),
                Fs = [0, 1, 2].map((ss => 0 === gs[ss] ? 1 / 0 : Math.abs(1 / Ms[ss])));
              let zs = null;
              for (;;) {
                const ss = Ps(bs[0], bs[1], bs[2]);
                if (ss >= 1) return bs;
                ss > 0 && (zs = [bs[0], bs[1], bs[2]]);
                const Ms = vs[0] < vs[1] ? vs[0] < vs[2] ? 0 : 2 : vs[1] < vs[2] ? 1 : 2;
                if (vs[Ms] > Ys) return zs;
                if (bs[Ms] += gs[Ms], vs[Ms] += Fs[Ms], bs[Ms] < 0 || bs[Ms] >= qs[Ms]) return zs
              }
            }(fM.position, qM(fM), kM, ((Ms, Ps, as) => (0, Zs.z)(ss(Ms, Ps, as), qs, ks)));
          return null === Ps ? null : {
            x: Ps[0] + KM[0],
            y: Ps[1] + KM[1],
            z: Ps[2] + KM[2],
            value: ss(Ps[0], Ps[1], Ps[2])
          }
        }), [QM, Ms, KM, fM, kM, qs, ks]),
        {
          keyHandlers: CM
        } = (0, Us.f)({
          isEnabled: QM,
          claimedKeyCodes: ns,
          kd: ss => {
            HM((Ms => function(ss, Ms) {
              const qs = [Math.sin(ss.heading), 0, Math.cos(ss.heading)],
                Ps = vM(vM(FM(qs, Ms.forward), FM(PM(ss.heading), Ms.right)), [0, Ms.up, 0]);
              return {
                ...ss,
                position: vM(ss.position, Ps)
              }
            }(null !== Ms && void 0 !== Ms ? Ms : RM.current.fittedView, ss)))
          },
          onZoomChange: EM
        });
      (0, Ps.useEffect)((() => {
        const ss = XM.current;
        if (!ss) return;
        let Ms;
        try {
          Ms = function(ss, Ms) {
            const qs = new as.b(ss, !0, {
                stencil: !1
              }, !0),
              Ps = new Ys.e(qs),
              [os, Bs, Os] = Zs.S;
            Ps.clearColor = new Fs.c(os / 255, Bs / 255, Os / 255, 1);
            const is = new bs.d("Heatmap3DCamera", zs.uB.Zero(), Ps);
            is.fov = Ms, is.minZ = .05;
            const Ds = new gs.c("Heatmap3DLight", new zs.uB(.4, 1, -.6), Ps);
            Ds.diffuse = Fs.Color3.White(), Ds.groundColor = Fs.Color3.Black(), Ds.specular = Fs.Color3.Black();
            const ts = new vs.StandardMaterial("Heatmap3DCellMaterial", Ps);
            ts.diffuseColor = new Fs.Color3(.4, .4, .4), ts.emissiveColor = new Fs.Color3(.62, .62, .62), ts.specularColor = Fs.Color3.Black();
            const Gs = (0, Xs.e)("Heatmap3DCells", {
              size: 1
            }, Ps);
            Gs.material = ts, Gs.MJ = !1, Gs.NB = !0, Gs.isVisible = !1;
            const Us = (0, Xs.e)("Heatmap3DTranslucentCells", {
              size: 1
            }, Ps);
            Us.material = ts, Us.hasVertexAlpha = !0, Us.MJ = !1, Us.NB = !0, Us.isVisible = !1;
            const Qs = new vs.StandardMaterial("Heatmap3DSchematicMaterial", Ps);
            Qs.diffuseColor = new Fs.Color3(.6, .6, .6), Qs.emissiveColor = new Fs.Color3(.4, .4, .4), Qs.specularColor = Fs.Color3.Black();
            const Ws = (0, Xs.e)("Heatmap3DSchematicBlocks", {
              size: 1
            }, Ps);
            Ws.material = Qs, Ws.MJ = !1, Ws.NB = !0, Ws.isVisible = !1;
            const Es = (0, ds.b)("Heatmap3DTarget", {
              lines: MM([-.52, -.52, -.52], [.52, .52, .52])
            }, Ps);
            return Es.color = new Fs.Color3(.06, .14, .23), Es.renderingGroupId = 1, Es.MJ = !1, Es.isVisible = !1, {
              engine: qs,
              mO: Ps,
              camera: is,
              cells: Gs,
              translucentCells: Us,
              translucent: {
                BJ: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Ws,
              targetOutline: Es,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Ms,
              needsRender: !0
            }
          }(ss, RM.current.fieldOfView)
        } catch (qs) {
          return console.error("Failed to start the 3D heatmap", qs), void OM(!0)
        }
        return dM.current = Ms, Ms.engine.runRenderLoop((() => {
          const ss = Ms.camera;
          ss.fov !== Ms.targetFieldOfView && (ss.fov += (Ms.targetFieldOfView - ss.fov) * (ss.fov > Ms.targetFieldOfView ? .3 : .2), Math.abs(Ms.targetFieldOfView - ss.fov) < 5e-4 && (ss.fov = Ms.targetFieldOfView), Ms.needsRender = !0), Ms.needsRender && (Ms.mO.render(), Ms.needsRender = !Ms.mO.isReady() || !Ms.engine.areAllEffectsReady())
        })), () => {
          dM.current = null, Ms.engine.dispose()
        }
      }), []), (0, Ps.useEffect)((() => {
        const ss = XM.current;
        if (!ss) return;
        const Ms = () => {
            GM.current = !1, iM(document.pointerLockElement === ss)
          },
          qs = () => {
            GM.current && (GM.current = !1, tM(!1))
          },
          Ps = Ms => {
            const qs = !RM.current.canLock && document.activeElement === ss && 0 !== (1 & Ms.buttons);
            if (document.pointerLockElement !== ss && !qs) return;
            const Ps = RM.current.mouseSensitivity * Ss;
            HM((ss => function(ss, Ms, qs) {
              const Ps = 2 * Math.PI;
              return {
                ...ss,
                heading: ((ss.heading + Ms) % Ps + Ps) % Ps,
                pitch: Math.max(-ls, Math.min(ls, ss.pitch + qs))
              }
            }(null !== ss && void 0 !== ss ? ss : RM.current.fittedView, Ms.movementX * Ps, Ms.movementY * Ps)))
          };
        return document.addEventListener("pointerlockchange", Ms), document.addEventListener("pointerlockerror", qs), document.addEventListener("pointermove", Ps), () => {
          document.removeEventListener("pointerlockchange", Ms), document.removeEventListener("pointerlockerror", qs), document.removeEventListener("pointermove", Ps), document.pointerLockElement === ss && (0, Qs.d)()
        }
      }), []), (0, Ps.useEffect)((() => {
        const ss = dM.current;
        null !== ss && 0 !== oM.width && 0 !== oM.height && (ss.engine.resize(), ss.needsRender = !0)
      }), [oM.width, oM.height]), (0, Ps.useEffect)((() => {
        const ss = dM.current;
        null !== ss && (ss.targetFieldOfView = LM * (WM ? cs : 1))
      }), [LM, WM]), (0, Ps.useEffect)((() => {
        const ss = dM.current;
        null !== ss && function(ss, Ms, qs, Ps) {
          const as = [],
            Ys = [],
            bs = [],
            gs = [];
          for (let vs = 0; vs < Ms.count; vs++) {
            const ss = Ms.values[vs],
              Fs = (0, Zs.z)(ss, qs, Ps);
            if (Fs <= 0) continue;
            const [zs, Xs, ds] = (0, Zs.s)((0, Zs.J)(ss, qs)), os = Fs >= 1;
            (os ? as : bs).push(Ms.positions[3 * vs] + .5, Ms.positions[3 * vs + 1] + .5, Ms.positions[3 * vs + 2] + .5), (os ? Ys : gs).push(zs / 255, Xs / 255, ds / 255, Fs)
          }
          ms(ss.cells, Float32Array.from(as), Float32Array.from(Ys), Ys.length / 4), ss.translucent = {
            BJ: Float32Array.from(bs),
            colours: Float32Array.from(gs),
            count: gs.length / 4
          }, ss.translucentSortedFrom = null, sM(ss), ss.needsRender = !0
        }(ss, xM, qs, ks)
      }), [xM, qs, ks]), (0, Ps.useEffect)((() => {
        const ss = dM.current;
        null !== ss && function(ss, Ms) {
          ss.chunkGridOrigin = Ms, ss.chunkGridCentre = null, rs(ss)
        }(ss, As.min)
      }), [As]), (0, Ps.useEffect)((() => {
        const ss = dM.current;
        null !== ss && function(ss, Ms, qs) {
          const Ps = [],
            as = [];
          if (null !== Ms) {
            const {
              positions: ss,
              colours: Ys,
              count: bs
            } = Ms.surface;
            for (let Ms = 0; Ms < bs; Ms++) {
              const bs = [ss[3 * Ms], ss[3 * Ms + 1], ss[3 * Ms + 2]];
              [0, 1, 2].every((ss => bs[ss] >= qs.min[ss] - Is && bs[ss] <= qs.max[ss] + Is)) && (Ps.push(bs[0] - qs.min[0] + .5, bs[1] - qs.min[1] + .5, bs[2] - qs.min[2] + .5), as.push(Ys[3 * Ms] / 255, Ys[3 * Ms + 1] / 255, Ys[3 * Ms + 2] / 255, 1))
            }
          }
          ms(ss.schematicBlocks, Float32Array.from(Ps), Float32Array.from(as), as.length / 4), ss.needsRender = !0
        }(ss, Rs, As)
      }), [Rs, As]), (0, Ps.useEffect)((() => {
        const ss = dM.current;
        null !== ss && null !== ss.chunkGrid && (ss.chunkGrid.isVisible = cM, ss.needsRender = !0)
      }), [cM, As]), (0, Ps.useEffect)((() => {
        const ss = dM.current;
        null !== ss && function(ss, Ms, qs) {
          const {
            camera: Ps
          } = ss;
          Ps.position.set(Ms.position[0], Ms.position[1], Ms.position[2]), Ps.rotation.set(Ms.pitch, Ms.heading, 0);
          const as = (xs + 1) * Bs.f.bX * Math.sqrt(3);
          Ps.maxZ = Math.max(as, Math.hypot(...vM(Ms.position, FM(bM({
            min: [0, 0, 0],
            max: qs
          }), -1))) + 2 * Math.hypot(...qs)), rs(ss), sM(ss), ss.needsRender = !0
        }(ss, fM, kM)
      }), [fM, kM]), (0, Ps.useEffect)((() => {
        const ss = dM.current;
        null !== ss && (ss.targetOutline.isVisible = null !== yM, null !== yM && ss.targetOutline.position.set(yM.x - KM[0] + .5, yM.y - KM[1] + .5, yM.z - KM[2] + .5), ss.needsRender = !0)
      }), [yM, KM]);
      return (0, Ws.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: zM,
        children: [(0, Ws.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: XM,
          style: {
            width: `${oM.width}px`,
            height: `${oM.height}px`
          },
          tabIndex: 0,
          "aria-label": Vs("3D heatmap"),
          onClick: () => {
            const ss = XM.current;
            if (null === ss) return;
            if (ss.focus({
                preventScroll: !0
              }), JM || !DM) return;
            const Ms = ss.requestPointerLock();
            Ms instanceof Promise ? Ms.catch((ss => {
              ss instanceof DOMException && ("WrongDocumentError" === ss.name || "NotSupportedError" === ss.name) && tM(!1)
            })) : GM.current = !0
          },
          ...CM,
          onKeyDown: ss => {
            if (QM && ps.has(ss.code)) return ss.preventDefault(), void(() => {
              const ss = XM.current;
              null !== ss && document.pointerLockElement === ss ? (0, Qs.d)() : null === ss || void 0 === ss || ss.blur()
            })();
            const Ms = Hs[ss.code];
            return QM && void 0 !== Ms ? (ss.preventDefault(), void Cs(Ms)) : QM && (0, Us.e)("replayPlayPause", ss.code) && !(0, Us.e)("Zoom", ss.code) ? (ss.preventDefault(), void(ss.repeat || hs())) : QM && ss.code === Ks ? (ss.preventDefault(), void es()) : QM && ss.code === Ts ? (ss.preventDefault(), void HM(null)) : QM && ss.code === Ls ? (ss.preventDefault(), void SM((ss => !ss))) : void CM.onKeyDown(ss)
          },
          onFocus: () => {
            UM(!0)
          },
          onBlur: () => {
            UM(!1), CM.onBlur()
          }
        }), BM && (0, Ws.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Vs("3D view isn't available in this browser.")
        }), QM && (0, Ws.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Ws.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: fM.position.map(((ss, Ms) => (ss + KM[Ms]).toFixed(2))).join(" ")
        }), cM && (0, Ws.jsx)(ws, {
          heading: fM.heading,
          pitch: fM.pitch,
          onViewFrom: ss => {
            const Ms = FM(ss, -1),
              qs = 0 === Ms[1] ? {
                heading: Math.atan2(Ms[0], Ms[2]),
                pitch: 0
              } : {
                heading: fM.heading,
                pitch: Ms[1] < 0 ? ls : -ls
              };
            HM(aM(lM, TM, LM, qs))
          },
          onTurn: (ss, Ms) => {
            HM((qs => function(ss, Ms, qs, Ps) {
              return YM(ss, Ms, {
                heading: ss.heading + qs * Ns,
                pitch: Math.max(-ls, Math.min(ls, ss.pitch + Ps * Ns))
              })
            }(null !== qs && void 0 !== qs ? qs : RM.current.fittedView, bM(lM), ss, Ms)))
          },
          onFlip: () => {
            HM((ss => function(ss, Ms) {
              return YM(ss, Ms, {
                heading: ss.heading + Math.PI,
                pitch: -ss.pitch
              })
            }(null !== ss && void 0 !== ss ? ss : RM.current.fittedView, bM(lM))))
          }
        }), null !== yM && (0, Ws.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === us ? Vs("studio:heatmapBlockReadout", {
            x: yM.x,
            y: yM.y,
            z: yM.z,
            count: (0, os.T)(yM.value)
          }) : us(yM.x, yM.y, yM.z, yM.value)
        }), (0, Ws.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [ys, (0, Ws.jsx)(ts.P, {
            active: null === pM,
            onClick: () => {
              HM(null)
            },
            children: (0, Ws.jsx)(Gs.c, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function ws(ss) {
      let {
        heading: Ms,
        pitch: qs,
        onViewFrom: as,
        onTurn: Ys,
        onFlip: bs
      } = ss;
      const {
        t: gs
      } = (0, Os.H)(), vs = (0, Ps.useRef)(null), Fs = qM({
        heading: Ms,
        pitch: qs
      }), zs = PM(Ms), Xs = XM(Fs, zs), ds = Cs + es + 2, os = ys.flatMap((ss => [1, -1].map((Ms => {
        const qs = FM(ss.direction, Ms);
        return {
          ...ss,
          sign: Ms,
          direction: qs,
          endX: ds + zM(qs, zs) * Cs,
          endY: ds - zM(qs, Xs) * Cs,
          depth: zM(qs, Fs)
        }
      })))).sort(((ss, Ms) => Ms.depth - ss.depth));
      return (0, Ws.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * ds,
        height: 2 * ds,
        "aria-hidden": !0,
        onPointerDown: ss => {
          var Ms, qs;
          ss.currentTarget.setPointerCapture(ss.pointerId);
          const Ps = ss.target,
            as = Ps.getAttribute("data-end");
          vs.current = {
            pointerId: ss.pointerId,
            x: ss.clientX,
            y: ss.clientY,
            travel: 0,
            side: null === as ? null : null !== (Ms = null === (qs = os[Number(as)]) || void 0 === qs ? void 0 : qs.direction) && void 0 !== Ms ? Ms : null,
            isOnMiddle: Ps.hasAttribute("data-middle")
          }
        },
        onPointerMove: ss => {
          const Ms = vs.current;
          if (null === Ms || Ms.pointerId !== ss.pointerId) return;
          const qs = ss.clientX - Ms.x,
            Ps = ss.clientY - Ms.y;
          Ms.x = ss.clientX, Ms.y = ss.clientY, Ms.travel += Math.abs(qs) + Math.abs(Ps), Ms.travel >= us && Ys(qs, Ps)
        },
        onPointerUp: ss => {
          const Ms = vs.current;
          vs.current = null, null === Ms || Ms.pointerId !== ss.pointerId || Ms.travel >= us || (null !== Ms.side ? as(Ms.side) : Ms.isOnMiddle && bs())
        },
        onPointerCancel: () => {
          vs.current = null
        },
        children: [os.map(((ss, Ms) => {
          const qs = ss.sign > 0;
          return (0, Ws.jsxs)("g", {
            children: [(0, Ws.jsx)("line", {
              x1: ds,
              y1: ds,
              x2: ss.endX,
              y2: ss.endY,
              stroke: ss.colour,
              strokeOpacity: qs ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Ws.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Ms,
              cx: ss.endX,
              cy: ss.endY,
              r: qs ? es : es - 1,
              fill: ss.colour,
              fillOpacity: qs ? 1 : .3,
              stroke: ss.colour,
              strokeWidth: qs ? 0 : 1.5,
              children: (0, Ws.jsx)("title", {
                children: `${gs("View from")} ${qs?"+":"\u2212"}${ss.name}`
              })
            }), qs && (0, Ws.jsx)("text", {
              pointerEvents: "none",
              x: ss.endX,
              y: ss.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: ss.name
            })]
          }, `${qs?"+":"-"}${ss.name}`)
        })), (0, Ws.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: ds,
          cy: ds,
          r: hs,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Ws.jsx)("title", {
            children: gs("View from the opposite side")
          })
        })]
      })
    }

    function rs(ss) {
      var Ms, qs, Ps;
      const {
        chunkGridOrigin: as,
        camera: Ys
      } = ss;
      if (null === as) return;
      const bs = [Ys.position.x, Ys.position.y, Ys.position.z],
        gs = [0, 2].map((ss => Math.floor((bs[ss] + as[ss]) / Bs.f.bX))),
        vs = ss.chunkGridCentre;
      if (null !== vs && vs.every(((ss, Ms) => ss === gs[Ms]))) return;
      const Xs = null === (Ms = null === (qs = ss.chunkGrid) || void 0 === qs ? void 0 : qs.isVisible) || void 0 === Ms || Ms;
      null === (Ps = ss.chunkGrid) || void 0 === Ps || Ps.dispose();
      const [os, Os] = [0, 2].map(((ss, Ms) => {
        const qs = [];
        for (let Ps = gs[Ms] - xs; Ps <= gs[Ms] + xs + 1; Ps++) qs.push(Ps * Bs.f.bX - as[ss]);
        return qs
      })), is = -as[1], Ds = [];
      for (const Fs of Os) Ds.push([new zs.uB(os[0], is, Fs), new zs.uB(os[os.length - 1], is, Fs)]);
      for (const Fs of os) Ds.push([new zs.uB(Fs, is, Os[0]), new zs.uB(Fs, is, Os[Os.length - 1])]);
      const ts = (0, ds.b)("Heatmap3DChunkGrid", {
        lines: Ds
      }, ss.mO);
      ts.color = new Fs.Color3(.45, .6, .78), ts.MJ = !1, ts.isVisible = Xs, ss.chunkGrid = ts, ss.chunkGridCentre = gs, ss.needsRender = !0
    }

    function ms(ss, Ms, qs, Ps) {
      ss.bPs("matrix", function(ss, Ms) {
        const qs = new Float32Array(16 * Ms);
        for (let Ps = 0; Ps < Ms; Ps++) {
          const Ms = 16 * Ps;
          qs[Ms] = 1, qs[Ms + 5] = 1, qs[Ms + 10] = 1, qs[Ms + 12] = ss[3 * Ps], qs[Ms + 13] = ss[3 * Ps + 1], qs[Ms + 14] = ss[3 * Ps + 2], qs[Ms + 15] = 1
        }
        return qs
      }(Ms, Ps), 16, !0), ss.bPs("color", qs, 4, !0), ss.isVisible = Ps > 0
    }

    function sM(ss) {
      const {
        camera: Ms,
        translucent: qs
      } = ss, Ps = [Ms.position.x, Ms.position.y, Ms.position.z], as = ss.translucentSortedFrom;
      if (null !== as && Math.hypot(Ps[0] - as[0], Ps[1] - as[1], Ps[2] - as[2]) < ks) return;
      ss.translucentSortedFrom = Ps;
      const Ys = new Float64Array(qs.count),
        bs = new Uint32Array(qs.count);
      for (let Fs = 0; Fs < qs.count; Fs++) {
        const ss = qs.BJ[3 * Fs] - Ps[0],
          Ms = qs.BJ[3 * Fs + 1] - Ps[1],
          as = qs.BJ[3 * Fs + 2] - Ps[2];
        Ys[Fs] = ss * ss + Ms * Ms + as * as, bs[Fs] = Fs
      }
      bs.sort(((ss, Ms) => Ys[Ms] - Ys[ss]));
      const gs = new Float32Array(3 * qs.count),
        vs = new Float32Array(4 * qs.count);
      bs.forEach(((ss, Ms) => {
        gs.set(qs.BJ.subarray(3 * ss, 3 * ss + 3), 3 * Ms), vs.set(qs.colours.subarray(4 * ss, 4 * ss + 4), 4 * Ms)
      })), ms(ss.translucentCells, gs, vs, qs.count), ss.needsRender = !0
    }

    function MM(ss, Ms) {
      const qs = (qs, Ps, as) => new zs.uB(0 === qs ? ss[0] : Ms[0], 0 === Ps ? ss[1] : Ms[1], 0 === as ? ss[2] : Ms[2]),
        Ps = [];
      for (const as of [0, 1])
        for (const ss of [0, 1]) Ps.push([qs(0, as, ss), qs(1, as, ss)], [qs(as, 0, ss), qs(as, 1, ss)], [qs(as, ss, 0), qs(as, ss, 1)]);
      return Ps
    }

    function qM(ss) {
      return [Math.sin(ss.heading) * Math.cos(ss.pitch), -Math.sin(ss.pitch), Math.cos(ss.heading) * Math.cos(ss.pitch)]
    }

    function PM(ss) {
      return [Math.cos(ss), 0, -Math.sin(ss)]
    }

    function aM(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: As,
        pitch: fs
      };
      const as = [ss.max[0] - ss.min[0], ss.max[1] - ss.min[1], ss.max[2] - ss.min[2]],
        Ys = qM(Ps),
        bs = PM(Ps.heading),
        gs = XM(Ys, bs),
        vs = Math.tan(qs / 2),
        Fs = vs * Ms;
      let zs = 1;
      for (const Xs of [-as[0] / 2, as[0] / 2])
        for (const ss of [-as[1] / 2, as[1] / 2])
          for (const Ms of [-as[2] / 2, as[2] / 2]) {
            const qs = [Xs, ss, Ms],
              Ps = zM(qs, Ys);
            zs = Math.max(zs, Math.abs(zM(qs, bs)) / Fs - Ps, Math.abs(zM(qs, gs)) / vs - Ps)
          }
      return {
        position: vM([ss.min[0] + as[0] / 2, ss.min[1] + as[1] / 2, ss.min[2] + as[2] / 2], FM(Ys, -zs * Rs)),
        heading: Ps.heading,
        pitch: Ps.pitch
      }
    }

    function YM(ss, Ms, qs) {
      const Ps = gM(ss),
        as = gM(qs),
        Ys = vM(ss.position, FM(Ms, -1)),
        bs = [0, 1, 2].reduce(((ss, Ms) => vM(ss, FM(as[Ms], zM(Ys, Ps[Ms])))), [0, 0, 0]);
      return {
        position: vM(Ms, bs),
        heading: qs.heading,
        pitch: qs.pitch
      }
    }

    function bM(ss) {
      return FM(vM(ss.min, ss.max), .5)
    }

    function gM(ss) {
      const Ms = qM(ss),
        qs = PM(ss.heading);
      return [Ms, qs, XM(Ms, qs)]
    }

    function vM(ss, Ms) {
      return [ss[0] + Ms[0], ss[1] + Ms[1], ss[2] + Ms[2]]
    }

    function FM(ss, Ms) {
      return [ss[0] * Ms, ss[1] * Ms, ss[2] * Ms]
    }

    function zM(ss, Ms) {
      return ss[0] * Ms[0] + ss[1] * Ms[1] + ss[2] * Ms[2]
    }

    function XM(ss, Ms) {
      return [ss[1] * Ms[2] - ss[2] * Ms[1], ss[2] * Ms[0] - ss[0] * Ms[2], ss[0] * Ms[1] - ss[1] * Ms[0]]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);