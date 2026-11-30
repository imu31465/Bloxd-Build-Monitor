export const id = 292;
export const ids = [292];
export const modules = {
  42219: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Rs
    });
    fs(7603);
    var Ts = fs(53),
      ws = fs(42227),
      Ds = fs(42484),
      Ks = fs(42585),
      ls = fs(42632),
      Fs = fs(42650),
      vs = fs(39164),
      Us = fs(39044),
      Hs = fs(42783),
      as = fs(42845),
      Bs = (fs(42871), fs(1303)),
      Os = fs(192),
      As = fs(1260),
      Ms = fs(20),
      ys = fs(4012),
      es = fs(1602),
      ns = fs(1500),
      Ns = fs(7599),
      cs = fs(7612),
      Gs = fs(5491),
      Cs = fs(1357);
    const ks = 1.2,
      hs = .2,
      Zs = .0066 * Math.PI / 180,
      Ls = new Set(["Escape", "KeyG"]),
      ds = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      ts = "ArrowUp",
      rs = new Set([...Object.keys(ds), ts, "ArrowDown"]),
      us = 32,
      Is = 1,
      ps = 10,
      xs = "F4",
      qs = "Period",
      ms = Math.PI / 2 - .001,
      is = Math.PI / 6,
      Vs = Math.PI / 6,
      Es = 1.08,
      zs = [{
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
      Ys = 24,
      gs = 7,
      bs = 4,
      Ws = .01,
      Xs = 4;

    function Rs(ss) {
      let {
        heatmap: Qs,
        scale: fs,
        fullyOpaqueFrom: Is,
        bounds: is,
        fitBounds: Vs,
        schematic: Es,
        controls: zs,
        onStepTime: Ys,
        onShowAllTime: gs,
        onTogglePlaying: bs,
        getReadout: Xs = null
      } = ss;
      const {
        t: Rs
      } = (0, As.D)(), {
        clientEscMenuOptions: lQ
      } = (0, Ms.o)(["clientEscMenuOptions"]), UQ = (0, Ts.useRef)(null), HQ = (0, Ts.useRef)(null), aQ = (0, Ts.useRef)(null), BQ = (0, ys.d)(UQ), [OQ, AQ] = (0, Ts.useState)(!1), [MQ, yQ] = (0, Ts.useState)(!1), [eQ, nQ] = (0, Ts.useState)(!0), NQ = (0, Ts.useRef)(!1), [cQ, GQ] = (0, Ts.useState)(!1), jQ = MQ || !eQ && cQ, [CQ, kQ] = (0, Ts.useState)(!1), [hQ, ZQ] = (0, Ts.useState)(!0), [LQ, dQ] = (0, Ts.useState)(null), tQ = is.min, [JQ, rQ] = (0, Ts.useState)(tQ);
      JQ[0] === tQ[0] && JQ[1] === tQ[1] && JQ[2] === tQ[2] || (rQ(tQ), null !== LQ && dQ({
        ...LQ,
        position: FQ(LQ.position, FQ(JQ, vQ(tQ, -1)))
      }));
      const uQ = (0, Ts.useMemo)((() => function(ss) {
          return [ss.max[0] - ss.min[0] + 1, ss.max[1] - ss.min[1] + 1, ss.max[2] - ss.min[2] + 1]
        }(is)), [is]),
        IQ = (0, Ts.useMemo)((() => function(ss, Qs) {
          const fs = [],
            Ts = [];
          for (const [ws, Ds] of Object.entries(ss.frequencies)) {
            const ss = Number(ws);
            for (const [ws, Ks] of Object.entries(Ds)) {
              const Ds = Number(ws);
              for (const [ws, ls] of Object.entries(Ks)) ls <= 0 || (fs.push(ss - Qs[0], Ds - Qs[1], Number(ws) - Qs[2]), Ts.push(ls))
            }
          }
          return {
            positions: Int32Array.from(fs),
            values: Float64Array.from(Ts),
            count: Ts.length
          }
        }(Qs, tQ)), [Qs, tQ]),
        pQ = ks * lQ.cameraFOV / 100,
        xQ = BQ.height > 0 ? BQ.width / BQ.height : 1,
        qQ = (0, Ts.useMemo)((() => function(ss, Qs) {
          return {
            min: [ss.min[0] - Qs[0], ss.min[1] - Qs[1], ss.min[2] - Qs[2]],
            max: [ss.max[0] - Qs[0] + 1, ss.max[1] - Qs[1] + 1, ss.max[2] - Qs[2] + 1]
          }
        }(Vs, tQ)), [Vs, tQ]),
        mQ = wQ(qQ, xQ, pQ),
        iQ = null !== LQ && void 0 !== LQ ? LQ : mQ,
        VQ = (0, Ts.useRef)({
          fittedView: mQ,
          fieldOfView: pQ,
          mouseSensitivity: lQ.mouseSensitivity,
          canLock: eQ
        });
      VQ.current = {
        fittedView: mQ,
        fieldOfView: pQ,
        mouseSensitivity: lQ.mouseSensitivity,
        canLock: eQ
      };
      const EQ = (0, Ts.useMemo)((() => {
          if (!jQ) return null;
          const ss = (ss, fs, Ts) => {
              var ws, Ds, Ks;
              return null !== (ws = null === (Ds = Qs.frequencies[ss + tQ[0]]) || void 0 === Ds || null === (Ks = Ds[fs + tQ[1]]) || void 0 === Ks ? void 0 : Ks[Ts + tQ[2]]) && void 0 !== ws ? ws : 0
            },
            Ts = function(ss, Qs, fs, Ts) {
              let ws = 0,
                Ds = 1 / 0;
              for (const Hs of [0, 1, 2]) {
                if (0 === Qs[Hs]) {
                  if (ss[Hs] < 0 || ss[Hs] > fs[Hs]) return null;
                  continue
                }
                const Ts = (0 - ss[Hs]) / Qs[Hs],
                  Ks = (fs[Hs] - ss[Hs]) / Qs[Hs];
                ws = Math.max(ws, Math.min(Ts, Ks)), Ds = Math.min(Ds, Math.max(Ts, Ks))
              }
              if (ws > Ds) return null;
              const Ks = [0, 1, 2].map((Ts => Math.min(fs[Ts] - 1, Math.max(0, Math.floor(ss[Ts] + Qs[Ts] * ws))))),
                ls = [0, 1, 2].map((ss => Math.sign(Qs[ss]))),
                Fs = [0, 1, 2].map((fs => {
                  if (0 === ls[fs]) return 1 / 0;
                  return ((ls[fs] > 0 ? Ks[fs] + 1 : Ks[fs]) - ss[fs]) / Qs[fs]
                })),
                vs = [0, 1, 2].map((ss => 0 === ls[ss] ? 1 / 0 : Math.abs(1 / Qs[ss])));
              let Us = null;
              for (;;) {
                const ss = Ts(Ks[0], Ks[1], Ks[2]);
                if (ss >= 1) return Ks;
                ss > 0 && (Us = [Ks[0], Ks[1], Ks[2]]);
                const Qs = Fs[0] < Fs[1] ? Fs[0] < Fs[2] ? 0 : 2 : Fs[1] < Fs[2] ? 1 : 2;
                if (Fs[Qs] > Ds) return Us;
                if (Ks[Qs] += ls[Qs], Fs[Qs] += vs[Qs], Ks[Qs] < 0 || Ks[Qs] >= fs[Qs]) return Us
              }
            }(iQ.position, fQ(iQ), uQ, ((Qs, Ts, ws) => (0, Ns.x)(ss(Qs, Ts, ws), fs, Is)));
          return null === Ts ? null : {
            x: Ts[0] + tQ[0],
            y: Ts[1] + tQ[1],
            z: Ts[2] + tQ[2],
            value: ss(Ts[0], Ts[1], Ts[2])
          }
        }), [jQ, Qs, tQ, iQ, uQ, fs, Is]),
        {
          keyHandlers: zQ
        } = (0, cs.g)({
          isEnabled: jQ,
          claimedKeyCodes: rs,
          ra: ss => {
            dQ((Qs => function(ss, Qs) {
              const fs = [Math.sin(ss.heading), 0, Math.cos(ss.heading)],
                Ts = FQ(FQ(vQ(fs, Qs.forward), vQ(TQ(ss.heading), Qs.right)), [0, Qs.up, 0]);
              return {
                ...ss,
                position: FQ(ss.position, Ts)
              }
            }(null !== Qs && void 0 !== Qs ? Qs : VQ.current.fittedView, ss)))
          },
          onZoomChange: kQ
        });
      (0, Ts.useEffect)((() => {
        const ss = HQ.current;
        if (!ss) return;
        let Qs;
        try {
          Qs = function(ss, Qs) {
            const fs = new ws.e(ss, !0, {
                stencil: !1
              }, !0),
              Ts = new Ds.d(fs),
              [Bs, Os, As] = Ns.O;
            Ts.clearColor = new vs.e(Bs / 255, Os / 255, As / 255, 1);
            const Ms = new Ks.e("Heatmap3DCamera", Us.rO.Zero(), Ts);
            Ms.fov = Qs, Ms.minZ = .05;
            const ys = new ls.b("Heatmap3DLight", new Us.rO(.4, 1, -.6), Ts);
            ys.diffuse = vs.Color3.White(), ys.groundColor = vs.Color3.Black(), ys.specular = vs.Color3.Black();
            const es = new Fs.StandardMaterial("Heatmap3DCellMaterial", Ts);
            es.diffuseColor = new vs.Color3(.4, .4, .4), es.emissiveColor = new vs.Color3(.62, .62, .62), es.specularColor = vs.Color3.Black();
            const ns = (0, Hs.b)("Heatmap3DCells", {
              size: 1
            }, Ts);
            ns.material = es, ns.iA = !1, ns.JO = !0, ns.isVisible = !1;
            const cs = (0, Hs.b)("Heatmap3DTranslucentCells", {
              size: 1
            }, Ts);
            cs.material = es, cs.hasVertexAlpha = !0, cs.iA = !1, cs.JO = !0, cs.isVisible = !1;
            const Gs = new Fs.StandardMaterial("Heatmap3DSchematicMaterial", Ts);
            Gs.diffuseColor = new vs.Color3(.6, .6, .6), Gs.emissiveColor = new vs.Color3(.4, .4, .4), Gs.specularColor = vs.Color3.Black();
            const Cs = (0, Hs.b)("Heatmap3DSchematicBlocks", {
              size: 1
            }, Ts);
            Cs.material = Gs, Cs.iA = !1, Cs.JO = !0, Cs.isVisible = !1;
            const ks = (0, as.b)("Heatmap3DTarget", {
              lines: QQ([-.52, -.52, -.52], [.52, .52, .52])
            }, Ts);
            return ks.color = new vs.Color3(.06, .14, .23), ks.renderingGroupId = 1, ks.iA = !1, ks.isVisible = !1, {
              engine: fs,
              qA: Ts,
              camera: Ms,
              cells: ns,
              translucentCells: cs,
              translucent: {
                SA: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Cs,
              targetOutline: ks,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Qs,
              needsRender: !0
            }
          }(ss, VQ.current.fieldOfView)
        } catch (fs) {
          return console.error("Failed to start the 3D heatmap", fs), void AQ(!0)
        }
        return aQ.current = Qs, Qs.engine.runRenderLoop((() => {
          const ss = Qs.camera;
          ss.fov !== Qs.targetFieldOfView && (ss.fov += (Qs.targetFieldOfView - ss.fov) * (ss.fov > Qs.targetFieldOfView ? .3 : .2), Math.abs(Qs.targetFieldOfView - ss.fov) < 5e-4 && (ss.fov = Qs.targetFieldOfView), Qs.needsRender = !0), Qs.needsRender && (Qs.qA.render(), Qs.needsRender = !Qs.qA.isReady() || !Qs.engine.areAllEffectsReady())
        })), () => {
          aQ.current = null, Qs.engine.dispose()
        }
      }), []), (0, Ts.useEffect)((() => {
        const ss = HQ.current;
        if (!ss) return;
        const Qs = () => {
            NQ.current = !1, yQ(document.pointerLockElement === ss)
          },
          fs = () => {
            NQ.current && (NQ.current = !1, nQ(!1))
          },
          Ts = Qs => {
            const fs = !VQ.current.canLock && document.activeElement === ss && 0 !== (1 & Qs.buttons);
            if (document.pointerLockElement !== ss && !fs) return;
            const Ts = VQ.current.mouseSensitivity * Zs;
            dQ((ss => function(ss, Qs, fs) {
              const Ts = 2 * Math.PI;
              return {
                ...ss,
                heading: ((ss.heading + Qs) % Ts + Ts) % Ts,
                pitch: Math.max(-ms, Math.min(ms, ss.pitch + fs))
              }
            }(null !== ss && void 0 !== ss ? ss : VQ.current.fittedView, Qs.movementX * Ts, Qs.movementY * Ts)))
          };
        return document.addEventListener("pointerlockchange", Qs), document.addEventListener("pointerlockerror", fs), document.addEventListener("pointermove", Ts), () => {
          document.removeEventListener("pointerlockchange", Qs), document.removeEventListener("pointerlockerror", fs), document.removeEventListener("pointermove", Ts), document.pointerLockElement === ss && (0, Gs.d)()
        }
      }), []), (0, Ts.useEffect)((() => {
        const ss = aQ.current;
        null !== ss && 0 !== BQ.width && 0 !== BQ.height && (ss.engine.resize(), ss.needsRender = !0)
      }), [BQ.width, BQ.height]), (0, Ts.useEffect)((() => {
        const ss = aQ.current;
        null !== ss && (ss.targetFieldOfView = pQ * (CQ ? hs : 1))
      }), [pQ, CQ]), (0, Ts.useEffect)((() => {
        const ss = aQ.current;
        null !== ss && function(ss, Qs, fs, Ts) {
          const ws = [],
            Ds = [],
            Ks = [],
            ls = [];
          for (let Fs = 0; Fs < Qs.count; Fs++) {
            const ss = Qs.values[Fs],
              vs = (0, Ns.x)(ss, fs, Ts);
            if (vs <= 0) continue;
            const [Us, Hs, as] = (0, Ns.q)((0, Ns.H)(ss, fs)), Bs = vs >= 1;
            (Bs ? ws : Ks).push(Qs.positions[3 * Fs] + .5, Qs.positions[3 * Fs + 1] + .5, Qs.positions[3 * Fs + 2] + .5), (Bs ? Ds : ls).push(Us / 255, Hs / 255, as / 255, vs)
          }
          Ss(ss.cells, Float32Array.from(ws), Float32Array.from(Ds), Ds.length / 4), ss.translucent = {
            SA: Float32Array.from(Ks),
            colours: Float32Array.from(ls),
            count: ls.length / 4
          }, ss.translucentSortedFrom = null, sQ(ss), ss.needsRender = !0
        }(ss, IQ, fs, Is)
      }), [IQ, fs, Is]), (0, Ts.useEffect)((() => {
        const ss = aQ.current;
        null !== ss && function(ss, Qs) {
          ss.chunkGridOrigin = Qs, ss.chunkGridCentre = null, os(ss)
        }(ss, is.min)
      }), [is]), (0, Ts.useEffect)((() => {
        const ss = aQ.current;
        null !== ss && function(ss, Qs, fs) {
          const Ts = [],
            ws = [];
          if (null !== Qs) {
            const {
              positions: ss,
              colours: Ds,
              count: Ks
            } = Qs.surface;
            for (let Qs = 0; Qs < Ks; Qs++) {
              const Ks = [ss[3 * Qs], ss[3 * Qs + 1], ss[3 * Qs + 2]];
              [0, 1, 2].every((ss => Ks[ss] >= fs.min[ss] - us && Ks[ss] <= fs.max[ss] + us)) && (Ts.push(Ks[0] - fs.min[0] + .5, Ks[1] - fs.min[1] + .5, Ks[2] - fs.min[2] + .5), ws.push(Ds[3 * Qs] / 255, Ds[3 * Qs + 1] / 255, Ds[3 * Qs + 2] / 255, 1))
            }
          }
          Ss(ss.schematicBlocks, Float32Array.from(Ts), Float32Array.from(ws), ws.length / 4), ss.needsRender = !0
        }(ss, Es, is)
      }), [Es, is]), (0, Ts.useEffect)((() => {
        const ss = aQ.current;
        null !== ss && null !== ss.chunkGrid && (ss.chunkGrid.isVisible = hQ, ss.needsRender = !0)
      }), [hQ, is]), (0, Ts.useEffect)((() => {
        const ss = aQ.current;
        null !== ss && function(ss, Qs, fs) {
          const {
            camera: Ts
          } = ss;
          Ts.position.set(Qs.position[0], Qs.position[1], Qs.position[2]), Ts.rotation.set(Qs.pitch, Qs.heading, 0);
          const ws = (ps + 1) * Os.i.BH * Math.sqrt(3);
          Ts.maxZ = Math.max(ws, Math.hypot(...FQ(Qs.position, vQ(KQ({
            min: [0, 0, 0],
            max: fs
          }), -1))) + 2 * Math.hypot(...fs)), os(ss), sQ(ss), ss.needsRender = !0
        }(ss, iQ, uQ)
      }), [iQ, uQ]), (0, Ts.useEffect)((() => {
        const ss = aQ.current;
        null !== ss && (ss.targetOutline.isVisible = null !== EQ, null !== EQ && ss.targetOutline.position.set(EQ.x - tQ[0] + .5, EQ.y - tQ[1] + .5, EQ.z - tQ[2] + .5), ss.needsRender = !0)
      }), [EQ, tQ]);
      return (0, Cs.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: UQ,
        children: [(0, Cs.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: HQ,
          style: {
            width: `${BQ.width}px`,
            height: `${BQ.height}px`
          },
          tabIndex: 0,
          "aria-label": Rs("3D heatmap"),
          onClick: () => {
            const ss = HQ.current;
            if (null === ss) return;
            if (ss.focus({
                preventScroll: !0
              }), MQ || !eQ) return;
            const Qs = ss.requestPointerLock();
            Qs instanceof Promise ? Qs.catch((ss => {
              ss instanceof DOMException && ("WrongDocumentError" === ss.name || "NotSupportedError" === ss.name) && nQ(!1)
            })) : NQ.current = !0
          },
          ...zQ,
          onKeyDown: ss => {
            if (jQ && Ls.has(ss.code)) return ss.preventDefault(), void(() => {
              const ss = HQ.current;
              null !== ss && document.pointerLockElement === ss ? (0, Gs.d)() : null === ss || void 0 === ss || ss.blur()
            })();
            const Qs = ds[ss.code];
            return jQ && void 0 !== Qs ? (ss.preventDefault(), void Ys(Qs)) : jQ && (0, cs.d)("replayPlayPause", ss.code) && !(0, cs.d)("Zoom", ss.code) ? (ss.preventDefault(), void(ss.repeat || bs())) : jQ && ss.code === ts ? (ss.preventDefault(), void gs()) : jQ && ss.code === qs ? (ss.preventDefault(), void dQ(null)) : jQ && ss.code === xs ? (ss.preventDefault(), void ZQ((ss => !ss))) : void zQ.onKeyDown(ss)
          },
          onFocus: () => {
            GQ(!0)
          },
          onBlur: () => {
            GQ(!1), zQ.onBlur()
          }
        }), OQ && (0, Cs.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Rs("3D view isn't available in this browser.")
        }), jQ && (0, Cs.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Cs.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: iQ.position.map(((ss, Qs) => (ss + tQ[Qs]).toFixed(2))).join(" ")
        }), hQ && (0, Cs.jsx)(Ps, {
          heading: iQ.heading,
          pitch: iQ.pitch,
          onViewFrom: ss => {
            const Qs = vQ(ss, -1),
              fs = 0 === Qs[1] ? {
                heading: Math.atan2(Qs[0], Qs[2]),
                pitch: 0
              } : {
                heading: iQ.heading,
                pitch: Qs[1] < 0 ? ms : -ms
              };
            dQ(wQ(qQ, xQ, pQ, fs))
          },
          onTurn: (ss, Qs) => {
            dQ((fs => function(ss, Qs, fs, Ts) {
              return DQ(ss, Qs, {
                heading: ss.heading + fs * Ws,
                pitch: Math.max(-ms, Math.min(ms, ss.pitch + Ts * Ws))
              })
            }(null !== fs && void 0 !== fs ? fs : VQ.current.fittedView, KQ(qQ), ss, Qs)))
          },
          onFlip: () => {
            dQ((ss => function(ss, Qs) {
              return DQ(ss, Qs, {
                heading: ss.heading + Math.PI,
                pitch: -ss.pitch
              })
            }(null !== ss && void 0 !== ss ? ss : VQ.current.fittedView, KQ(qQ))))
          }
        }), null !== EQ && (0, Cs.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Xs ? Rs("studio:heatmapBlockReadout", {
            x: EQ.x,
            y: EQ.y,
            z: EQ.z,
            count: (0, Bs.R)(EQ.value)
          }) : Xs(EQ.x, EQ.y, EQ.z, EQ.value)
        }), (0, Cs.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [zs, (0, Cs.jsx)(es.P, {
            active: null === LQ,
            onClick: () => {
              dQ(null)
            },
            children: (0, Cs.jsx)(ns.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Ps(ss) {
      let {
        heading: Qs,
        pitch: fs,
        onViewFrom: ws,
        onTurn: Ds,
        onFlip: Ks
      } = ss;
      const {
        t: ls
      } = (0, As.D)(), Fs = (0, Ts.useRef)(null), vs = fQ({
        heading: Qs,
        pitch: fs
      }), Us = TQ(Qs), Hs = HQ(vs, Us), as = Ys + gs + 2, Bs = zs.flatMap((ss => [1, -1].map((Qs => {
        const fs = vQ(ss.direction, Qs);
        return {
          ...ss,
          sign: Qs,
          direction: fs,
          endX: as + UQ(fs, Us) * Ys,
          endY: as - UQ(fs, Hs) * Ys,
          depth: UQ(fs, vs)
        }
      })))).sort(((ss, Qs) => Qs.depth - ss.depth));
      return (0, Cs.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * as,
        height: 2 * as,
        "aria-hidden": !0,
        onPointerDown: ss => {
          var Qs, fs;
          ss.currentTarget.setPointerCapture(ss.pointerId);
          const Ts = ss.target,
            ws = Ts.getAttribute("data-end");
          Fs.current = {
            pointerId: ss.pointerId,
            x: ss.clientX,
            y: ss.clientY,
            travel: 0,
            side: null === ws ? null : null !== (Qs = null === (fs = Bs[Number(ws)]) || void 0 === fs ? void 0 : fs.direction) && void 0 !== Qs ? Qs : null,
            isOnMiddle: Ts.hasAttribute("data-middle")
          }
        },
        onPointerMove: ss => {
          const Qs = Fs.current;
          if (null === Qs || Qs.pointerId !== ss.pointerId) return;
          const fs = ss.clientX - Qs.x,
            Ts = ss.clientY - Qs.y;
          Qs.x = ss.clientX, Qs.y = ss.clientY, Qs.travel += Math.abs(fs) + Math.abs(Ts), Qs.travel >= Xs && Ds(fs, Ts)
        },
        onPointerUp: ss => {
          const Qs = Fs.current;
          Fs.current = null, null === Qs || Qs.pointerId !== ss.pointerId || Qs.travel >= Xs || (null !== Qs.side ? ws(Qs.side) : Qs.isOnMiddle && Ks())
        },
        onPointerCancel: () => {
          Fs.current = null
        },
        children: [Bs.map(((ss, Qs) => {
          const fs = ss.sign > 0;
          return (0, Cs.jsxs)("g", {
            children: [(0, Cs.jsx)("line", {
              x1: as,
              y1: as,
              x2: ss.endX,
              y2: ss.endY,
              stroke: ss.colour,
              strokeOpacity: fs ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Cs.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Qs,
              cx: ss.endX,
              cy: ss.endY,
              r: fs ? gs : gs - 1,
              fill: ss.colour,
              fillOpacity: fs ? 1 : .3,
              stroke: ss.colour,
              strokeWidth: fs ? 0 : 1.5,
              children: (0, Cs.jsx)("title", {
                children: `${ls("View from")} ${fs?"+":"\u2212"}${ss.name}`
              })
            }), fs && (0, Cs.jsx)("text", {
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
          }, `${fs?"+":"-"}${ss.name}`)
        })), (0, Cs.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: as,
          cy: as,
          r: bs,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Cs.jsx)("title", {
            children: ls("View from the opposite side")
          })
        })]
      })
    }

    function os(ss) {
      var Qs, fs, Ts;
      const {
        chunkGridOrigin: ws,
        camera: Ds
      } = ss;
      if (null === ws) return;
      const Ks = [Ds.position.x, Ds.position.y, Ds.position.z],
        ls = [0, 2].map((ss => Math.floor((Ks[ss] + ws[ss]) / Os.i.BH))),
        Fs = ss.chunkGridCentre;
      if (null !== Fs && Fs.every(((ss, Qs) => ss === ls[Qs]))) return;
      const Hs = null === (Qs = null === (fs = ss.chunkGrid) || void 0 === fs ? void 0 : fs.isVisible) || void 0 === Qs || Qs;
      null === (Ts = ss.chunkGrid) || void 0 === Ts || Ts.dispose();
      const [Bs, As] = [0, 2].map(((ss, Qs) => {
        const fs = [];
        for (let Ts = ls[Qs] - ps; Ts <= ls[Qs] + ps + 1; Ts++) fs.push(Ts * Os.i.BH - ws[ss]);
        return fs
      })), Ms = -ws[1], ys = [];
      for (const vs of As) ys.push([new Us.rO(Bs[0], Ms, vs), new Us.rO(Bs[Bs.length - 1], Ms, vs)]);
      for (const vs of Bs) ys.push([new Us.rO(vs, Ms, As[0]), new Us.rO(vs, Ms, As[As.length - 1])]);
      const es = (0, as.b)("Heatmap3DChunkGrid", {
        lines: ys
      }, ss.qA);
      es.color = new vs.Color3(.45, .6, .78), es.iA = !1, es.isVisible = Hs, ss.chunkGrid = es, ss.chunkGridCentre = ls, ss.needsRender = !0
    }

    function Ss(ss, Qs, fs, Ts) {
      ss.VQs("matrix", function(ss, Qs) {
        const fs = new Float32Array(16 * Qs);
        for (let Ts = 0; Ts < Qs; Ts++) {
          const Qs = 16 * Ts;
          fs[Qs] = 1, fs[Qs + 5] = 1, fs[Qs + 10] = 1, fs[Qs + 12] = ss[3 * Ts], fs[Qs + 13] = ss[3 * Ts + 1], fs[Qs + 14] = ss[3 * Ts + 2], fs[Qs + 15] = 1
        }
        return fs
      }(Qs, Ts), 16, !0), ss.VQs("color", fs, 4, !0), ss.isVisible = Ts > 0
    }

    function sQ(ss) {
      const {
        camera: Qs,
        translucent: fs
      } = ss, Ts = [Qs.position.x, Qs.position.y, Qs.position.z], ws = ss.translucentSortedFrom;
      if (null !== ws && Math.hypot(Ts[0] - ws[0], Ts[1] - ws[1], Ts[2] - ws[2]) < Is) return;
      ss.translucentSortedFrom = Ts;
      const Ds = new Float64Array(fs.count),
        Ks = new Uint32Array(fs.count);
      for (let vs = 0; vs < fs.count; vs++) {
        const ss = fs.SA[3 * vs] - Ts[0],
          Qs = fs.SA[3 * vs + 1] - Ts[1],
          ws = fs.SA[3 * vs + 2] - Ts[2];
        Ds[vs] = ss * ss + Qs * Qs + ws * ws, Ks[vs] = vs
      }
      Ks.sort(((ss, Qs) => Ds[Qs] - Ds[ss]));
      const ls = new Float32Array(3 * fs.count),
        Fs = new Float32Array(4 * fs.count);
      Ks.forEach(((ss, Qs) => {
        ls.set(fs.SA.subarray(3 * ss, 3 * ss + 3), 3 * Qs), Fs.set(fs.colours.subarray(4 * ss, 4 * ss + 4), 4 * Qs)
      })), Ss(ss.translucentCells, ls, Fs, fs.count), ss.needsRender = !0
    }

    function QQ(ss, Qs) {
      const fs = (fs, Ts, ws) => new Us.rO(0 === fs ? ss[0] : Qs[0], 0 === Ts ? ss[1] : Qs[1], 0 === ws ? ss[2] : Qs[2]),
        Ts = [];
      for (const ws of [0, 1])
        for (const ss of [0, 1]) Ts.push([fs(0, ws, ss), fs(1, ws, ss)], [fs(ws, 0, ss), fs(ws, 1, ss)], [fs(ws, ss, 0), fs(ws, ss, 1)]);
      return Ts
    }

    function fQ(ss) {
      return [Math.sin(ss.heading) * Math.cos(ss.pitch), -Math.sin(ss.pitch), Math.cos(ss.heading) * Math.cos(ss.pitch)]
    }

    function TQ(ss) {
      return [Math.cos(ss), 0, -Math.sin(ss)]
    }

    function wQ(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: is,
        pitch: Vs
      };
      const ws = [ss.max[0] - ss.min[0], ss.max[1] - ss.min[1], ss.max[2] - ss.min[2]],
        Ds = fQ(Ts),
        Ks = TQ(Ts.heading),
        ls = HQ(Ds, Ks),
        Fs = Math.tan(fs / 2),
        vs = Fs * Qs;
      let Us = 1;
      for (const Hs of [-ws[0] / 2, ws[0] / 2])
        for (const ss of [-ws[1] / 2, ws[1] / 2])
          for (const Qs of [-ws[2] / 2, ws[2] / 2]) {
            const fs = [Hs, ss, Qs],
              Ts = UQ(fs, Ds);
            Us = Math.max(Us, Math.abs(UQ(fs, Ks)) / vs - Ts, Math.abs(UQ(fs, ls)) / Fs - Ts)
          }
      return {
        position: FQ([ss.min[0] + ws[0] / 2, ss.min[1] + ws[1] / 2, ss.min[2] + ws[2] / 2], vQ(Ds, -Us * Es)),
        heading: Ts.heading,
        pitch: Ts.pitch
      }
    }

    function DQ(ss, Qs, fs) {
      const Ts = lQ(ss),
        ws = lQ(fs),
        Ds = FQ(ss.position, vQ(Qs, -1)),
        Ks = [0, 1, 2].reduce(((ss, Qs) => FQ(ss, vQ(ws[Qs], UQ(Ds, Ts[Qs])))), [0, 0, 0]);
      return {
        position: FQ(Qs, Ks),
        heading: fs.heading,
        pitch: fs.pitch
      }
    }

    function KQ(ss) {
      return vQ(FQ(ss.min, ss.max), .5)
    }

    function lQ(ss) {
      const Qs = fQ(ss),
        fs = TQ(ss.heading);
      return [Qs, fs, HQ(Qs, fs)]
    }

    function FQ(ss, Qs) {
      return [ss[0] + Qs[0], ss[1] + Qs[1], ss[2] + Qs[2]]
    }

    function vQ(ss, Qs) {
      return [ss[0] * Qs, ss[1] * Qs, ss[2] * Qs]
    }

    function UQ(ss, Qs) {
      return ss[0] * Qs[0] + ss[1] * Qs[1] + ss[2] * Qs[2]
    }

    function HQ(ss, Qs) {
      return [ss[1] * Qs[2] - ss[2] * Qs[1], ss[2] * Qs[0] - ss[0] * Qs[2], ss[0] * Qs[1] - ss[1] * Qs[0]]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);