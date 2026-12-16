export const id = 332;
export const ids = [332];
export const modules = {
  42893: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => KP
    });
    Uw(9353);
    var Fw = Uw(76),
      Dw = Uw(42901),
      uw = Uw(43190),
      jw = Uw(43328),
      pw = Uw(43383),
      ow = Uw(43395),
      Lw = Uw(43503),
      Kw = Uw(43508),
      tw = Uw(43082),
      ew = Uw(43146),
      Qw = Uw(43517),
      hw = Uw(43528),
      Ew = Uw(43547);

    function Zw(ww) {
      let Pw = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const Uw = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Fw = [],
        Dw = ww.width || ww.size || 1,
        uw = ww.height || ww.size || 1,
        jw = ww.depth || ww.size || 1,
        pw = ww.wrap || !1;
      let ow = void 0 === ww.topBaseAt ? 1 : ww.topBaseAt,
        Lw = void 0 === ww.bottomBaseAt ? 0 : ww.bottomBaseAt;
      ow = (ow + 4) % 4, Lw = (Lw + 4) % 4;
      let Kw = [2, 0, 3, 1][ow],
        Qw = [2, 0, 1, 3][Lw],
        Zw = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (pw) {
        Pw = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Zw = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let ww = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          Uw = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const Fw = [17, 18, 19, 16],
          Dw = [22, 23, 20, 21];
        for (; Kw > 0;) ww.unshift(ww.pop()), Fw.unshift(Fw.pop()), Kw--;
        for (; Qw > 0;) Uw.unshift(Uw.pop()), Dw.unshift(Dw.pop()), Qw--;
        ww = ww.flat(), Uw = Uw.flat(), Zw = Zw.concat(ww).concat(Uw), Pw.push(Fw[0], Fw[2], Fw[3], Fw[0], Fw[1], Fw[2]), Pw.push(Dw[0], Dw[2], Dw[3], Dw[0], Dw[1], Dw[2])
      }
      const gw = [Dw / 2, uw / 2, jw / 2],
        Ww = Zw.reduce(((ww, Pw, Uw) => ww.concat(Pw * gw[Uw % 3])), []),
        nw = 0 === ww.sideOrientation ? 0 : ww.sideOrientation || hw.b.DEFAULTSIDE,
        sw = ww.faceUV || new Array(6),
        aw = ww.faceColors,
        Aw = [];
      for (let hw = 0; hw < 6; hw++) void 0 === sw[hw] && (sw[hw] = new tw.s(0, 0, 1, 1)), aw && void 0 === aw[hw] && (aw[hw] = new ew.h(1, 1, 1, 1));
      for (let tw = 0; tw < 6; tw++)
        if (Fw.push(sw[tw].z, Ew.d ? 1 - sw[tw].w : sw[tw].w), Fw.push(sw[tw].x, Ew.d ? 1 - sw[tw].w : sw[tw].w), Fw.push(sw[tw].x, Ew.d ? 1 - sw[tw].y : sw[tw].y), Fw.push(sw[tw].z, Ew.d ? 1 - sw[tw].y : sw[tw].y), aw)
          for (let ww = 0; ww < 4; ww++) Aw.push(aw[tw].r, aw[tw].g, aw[tw].b, aw[tw].a);
      hw.b._ComputeSides(nw, Ww, Pw, Uw, Fw, ww.frontUVs, ww.backUVs);
      const lw = new hw.b;
      if (lw.indices = Pw, lw.positions = Ww, lw.normals = Uw, lw.uvs = Fw, aw) {
        const ww = nw === hw.b.DOUBLESIDE ? Aw.concat(Aw) : Aw;
        lw.colors = ww
      }
      return lw
    }

    function gw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Fw = new Qw.c(ww, Uw);
      Pw.sideOrientation = Qw.c._GetDefaultSideOrientation(Pw.sideOrientation), Fw._originalBuilderSideOrientation = Pw.sideOrientation;
      return Zw(Pw).applyToMesh(Fw, Pw.updatable), Fw
    }
    let Ww = !1;
    Ww || (Ww = !0, hw.b.CreateBox = Zw, Qw.c.CreateBox = function(ww, Pw) {
      return gw(ww, {
        size: Pw,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var nw = Uw(43568),
      sw = Uw(43259),
      aw = Uw(42929);

    function Aw(ww) {
      const Pw = [],
        Uw = [],
        Fw = ww.lines,
        Dw = ww.colors,
        uw = [];
      let jw = 0;
      for (let ow = 0; ow < Fw.length; ow++) {
        const ww = Fw[ow];
        for (let Fw = 0; Fw < ww.length; Fw++) {
          const {
            x: pw,
            y: Lw,
            z: Kw
          } = ww[Fw];
          if (Uw.push(pw, Lw, Kw), Dw) {
            const ww = Dw[ow],
              {
                r: Pw,
                g: Uw,
                b: jw,
                a: pw
              } = ww[Fw];
            uw.push(Pw, Uw, jw, pw)
          }
          Fw > 0 && (Pw.push(jw - 1), Pw.push(jw)), jw++
        }
      }
      const pw = new hw.b;
      return pw.indices = Pw, pw.positions = Uw, Dw && (pw.colors = uw), pw
    }

    function lw(ww) {
      const Pw = ww.dashSize || 3,
        Uw = ww.gapSize || 1,
        Fw = ww.dashNb || 200,
        Dw = ww.points,
        uw = [],
        jw = [],
        pw = tw.o.Zero();
      let ow, Lw, Kw, ew = 0,
        Qw = 0;
      for (Kw = 0; Kw < Dw.length - 1; Kw++) Dw[Kw + 1].subtractToRef(Dw[Kw], pw), ew += pw.length();
      const Ew = ew / Fw,
        Zw = Pw * Ew / (Pw + Uw);
      for (Kw = 0; Kw < Dw.length - 1; Kw++) {
        Dw[Kw + 1].subtractToRef(Dw[Kw], pw), ow = Math.floor(pw.length() / Ew), pw.normalize();
        for (let ww = 0; ww < ow; ww++) Lw = Ew * ww, uw.push(Dw[Kw].x + Lw * pw.x, Dw[Kw].y + Lw * pw.y, Dw[Kw].z + Lw * pw.z), uw.push(Dw[Kw].x + (Lw + Zw) * pw.x, Dw[Kw].y + (Lw + Zw) * pw.y, Dw[Kw].z + (Lw + Zw) * pw.z), jw.push(Qw, Qw + 1), Qw += 2
      }
      const gw = new hw.b;
      return gw.positions = uw, gw.indices = jw, gw
    }

    function dw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Fw = Pw.instance,
        Dw = Pw.lines,
        uw = Pw.colors;
      if (Fw) {
        const ww = Fw.getVerticesData(sw.l.PositionKind);
        let Pw, Uw;
        uw && (Pw = Fw.getVerticesData(sw.l.ColorKind));
        let jw = 0,
          pw = 0;
        for (let Fw = 0; Fw < Dw.length; Fw++) {
          const ow = Dw[Fw];
          for (let Dw = 0; Dw < ow.length; Dw++) ww[jw] = ow[Dw].x, ww[jw + 1] = ow[Dw].y, ww[jw + 2] = ow[Dw].z, uw && Pw && (Uw = uw[Fw], Pw[pw] = Uw[Dw].r, Pw[pw + 1] = Uw[Dw].g, Pw[pw + 2] = Uw[Dw].b, Pw[pw + 3] = Uw[Dw].a, pw += 4), jw += 3
        }
        return Fw.updateVerticesData(sw.l.PositionKind, ww, !1, !1), uw && Pw && Fw.updateVerticesData(sw.l.ColorKind, Pw, !1, !1), Fw.refreshBoundingInfo(), Fw
      }
      const jw = !!uw,
        pw = new nw.d(ww, Uw, null, void 0, void 0, jw, Pw.useVertexAlpha, Pw.material);
      return Aw(Pw).applyToMesh(pw, Pw.updatable), pw
    }

    function Hw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Fw = Pw.colors ? [Pw.colors] : null;
      return dw(ww, {
        lines: [Pw.points],
        updatable: Pw.updatable,
        instance: Pw.instance,
        colors: Fw,
        useVertexAlpha: Pw.useVertexAlpha,
        material: Pw.material
      }, Uw)
    }

    function qw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Fw = Pw.points,
        Dw = Pw.instance,
        uw = Pw.gapSize || 1,
        jw = Pw.dashSize || 3;
      if (Dw) {
        const ww = ww => {
          const Pw = tw.o.Zero(),
            Uw = ww.length / 6;
          let uw, jw, pw, ow, Lw = 0,
            Kw = 0;
          for (pw = 0; pw < Fw.length - 1; pw++) Fw[pw + 1].subtractToRef(Fw[pw], Pw), Lw += Pw.length();
          const ew = Lw / Uw,
            Qw = Dw._creationDataStorage.dashSize,
            hw = Qw * ew / (Qw + Dw._creationDataStorage.gapSize);
          for (pw = 0; pw < Fw.length - 1; pw++)
            for (Fw[pw + 1].subtractToRef(Fw[pw], Pw), uw = Math.floor(Pw.length() / ew), Pw.normalize(), ow = 0; ow < uw && Kw < ww.length;) jw = ew * ow, ww[Kw] = Fw[pw].x + jw * Pw.x, ww[Kw + 1] = Fw[pw].y + jw * Pw.y, ww[Kw + 2] = Fw[pw].z + jw * Pw.z, ww[Kw + 3] = Fw[pw].x + (jw + hw) * Pw.x, ww[Kw + 4] = Fw[pw].y + (jw + hw) * Pw.y, ww[Kw + 5] = Fw[pw].z + (jw + hw) * Pw.z, Kw += 6, ow++;
          for (; Kw < ww.length;) ww[Kw] = Fw[pw].x, ww[Kw + 1] = Fw[pw].y, ww[Kw + 2] = Fw[pw].z, Kw += 3
        };
        return (Pw.dashNb || Pw.dashSize || Pw.gapSize || Pw.useVertexAlpha || Pw.material) && aw.b.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), Dw.updateMeshPositions(ww, !1), Dw
      }
      const pw = new nw.d(ww, Uw, null, void 0, void 0, void 0, Pw.useVertexAlpha, Pw.material);
      return lw(Pw).applyToMesh(pw, Pw.updatable), pw._creationDataStorage = new Qw.f, pw._creationDataStorage.dashSize = jw, pw._creationDataStorage.gapSize = uw, pw
    }
    let Mw = !1;
    Mw || (Mw = !0, hw.b.CreateLineSystem = Aw, hw.b.CreateDashedLines = lw, Qw.c.CreateLines = function(ww, Pw) {
      return Hw(ww, {
        points: Pw,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, Qw.c.CreateDashedLines = function(ww, Pw, Uw, Fw, Dw) {
      return qw(ww, {
        points: Pw,
        dashSize: Uw,
        gapSize: Fw,
        dashNb: Dw,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    Uw(43580);
    var mw = Uw(448),
      fw = Uw(958),
      Bw = Uw(1527),
      zw = Uw(18),
      Yw = Uw(5645),
      Sw = Uw(1943),
      iw = Uw(1853),
      kw = Uw(9351),
      xw = Uw(9360),
      Gw = Uw(43583),
      vw = Uw(42044),
      Cw = Uw(1428);
    const yw = 1.2,
      Rw = .2,
      Ow = new Set(["Escape", "KeyG"]),
      Tw = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Jw = "ArrowUp",
      Vw = new Set([...Object.keys(Tw), Jw, "ArrowDown"]),
      rw = 32,
      Iw = 1,
      Xw = 10,
      Nw = "F4",
      bw = "Period",
      wP = Math.PI / 2 - .001,
      PP = Math.PI / 6,
      UP = Math.PI / 6,
      FP = 1.08,
      DP = [{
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
      uP = 24,
      jP = 7,
      pP = 4,
      oP = .01,
      LP = 4;

    function KP(ww) {
      let {
        heatmap: Pw,
        scale: Uw,
        fullyOpaqueFrom: tw,
        bounds: ew,
        fitBounds: Qw,
        schematic: hw,
        controls: Ew,
        onStepTime: Zw,
        onShowAllTime: Ww,
        onTogglePlaying: nw,
        getReadout: sw = null
      } = ww;
      const {
        t: aw
      } = (0, Bw.F)(), {
        clientEscMenuOptions: Aw
      } = (0, zw.p)(["clientEscMenuOptions"]), lw = (0, Fw.useRef)(null), Hw = (0, Fw.useRef)(null), qw = (0, Fw.useRef)(null), Mw = (0, Yw.b)(lw), [Iw, PP] = (0, Fw.useState)(!1), [UP, FP] = (0, Fw.useState)(!1), [DP, uP] = (0, Fw.useState)(!0), jP = (0, Fw.useRef)(!1), [pP, LP] = (0, Fw.useState)(!1), KP = UP || !DP && pP, [aP, dP] = (0, Fw.useState)(!1), [HP, qP] = (0, Fw.useState)(!0), [MP, mP] = (0, Fw.useState)(null), fP = ew.min, [BP, zP] = (0, Fw.useState)(fP);
      BP[0] === fP[0] && BP[1] === fP[1] && BP[2] === fP[2] || (zP(fP), null !== MP && mP({
        ...MP,
        position: AP(MP.position, AP(BP, lP(fP, -1)))
      }));
      const YP = (0, Fw.useMemo)((() => function(ww) {
          return [ww.max[0] - ww.min[0] + 1, ww.max[1] - ww.min[1] + 1, ww.max[2] - ww.min[2] + 1]
        }(ew)), [ew]),
        SP = (0, Fw.useMemo)((() => function(ww, Pw) {
          const Uw = [],
            Fw = [];
          for (const [Dw, uw] of Object.entries(ww.frequencies)) {
            const ww = Number(Dw);
            for (const [Dw, jw] of Object.entries(uw)) {
              const uw = Number(Dw);
              for (const [Dw, pw] of Object.entries(jw)) pw <= 0 || (Uw.push(ww - Pw[0], uw - Pw[1], Number(Dw) - Pw[2]), Fw.push(pw))
            }
          }
          return {
            positions: Int32Array.from(Uw),
            values: Float64Array.from(Fw),
            count: Fw.length
          }
        }(Pw, fP)), [Pw, fP]),
        iP = yw * Aw.cameraFOV / 100,
        kP = Mw.height > 0 ? Mw.width / Mw.height : 1,
        xP = (0, Fw.useMemo)((() => function(ww, Pw) {
          return {
            min: [ww.min[0] - Pw[0], ww.min[1] - Pw[1], ww.min[2] - Pw[2]],
            max: [ww.max[0] - Pw[0] + 1, ww.max[1] - Pw[1] + 1, ww.max[2] - Pw[2] + 1]
          }
        }(Qw, fP)), [Qw, fP]),
        GP = WP(xP, kP, iP),
        vP = null !== MP && void 0 !== MP ? MP : GP,
        CP = (0, Fw.useRef)({
          fittedView: GP,
          fieldOfView: iP,
          mouseSensitivity: Aw.mouseSensitivity,
          canLock: DP
        });
      CP.current = {
        fittedView: GP,
        fieldOfView: iP,
        mouseSensitivity: Aw.mouseSensitivity,
        canLock: DP
      };
      const yP = (0, Fw.useMemo)((() => {
          if (!KP) return null;
          const ww = (ww, Uw, Fw) => {
              var Dw, uw, jw;
              return null !== (Dw = null === (uw = Pw.frequencies[ww + fP[0]]) || void 0 === uw || null === (jw = uw[Uw + fP[1]]) || void 0 === jw ? void 0 : jw[Fw + fP[2]]) && void 0 !== Dw ? Dw : 0
            },
            Fw = function(ww, Pw, Uw, Fw) {
              let Dw = 0,
                uw = 1 / 0;
              for (const tw of [0, 1, 2]) {
                if (0 === Pw[tw]) {
                  if (ww[tw] < 0 || ww[tw] > Uw[tw]) return null;
                  continue
                }
                const Fw = (0 - ww[tw]) / Pw[tw],
                  jw = (Uw[tw] - ww[tw]) / Pw[tw];
                Dw = Math.max(Dw, Math.min(Fw, jw)), uw = Math.min(uw, Math.max(Fw, jw))
              }
              if (Dw > uw) return null;
              const jw = [0, 1, 2].map((Fw => Math.min(Uw[Fw] - 1, Math.max(0, Math.floor(ww[Fw] + Pw[Fw] * Dw))))),
                pw = [0, 1, 2].map((ww => Math.sign(Pw[ww]))),
                ow = [0, 1, 2].map((Uw => {
                  if (0 === pw[Uw]) return 1 / 0;
                  return ((pw[Uw] > 0 ? jw[Uw] + 1 : jw[Uw]) - ww[Uw]) / Pw[Uw]
                })),
                Lw = [0, 1, 2].map((ww => 0 === pw[ww] ? 1 / 0 : Math.abs(1 / Pw[ww])));
              let Kw = null;
              for (;;) {
                const ww = Fw(jw[0], jw[1], jw[2]);
                if (ww >= 1) return jw;
                ww > 0 && (Kw = [jw[0], jw[1], jw[2]]);
                const Pw = ow[0] < ow[1] ? ow[0] < ow[2] ? 0 : 2 : ow[1] < ow[2] ? 1 : 2;
                if (ow[Pw] > uw) return Kw;
                if (jw[Pw] += pw[Pw], ow[Pw] += Lw[Pw], jw[Pw] < 0 || jw[Pw] >= Uw[Pw]) return Kw
              }
            }(vP.position, ZP(vP), YP, ((Pw, Fw, Dw) => (0, kw.w)(ww(Pw, Fw, Dw), Uw, tw)));
          return null === Fw ? null : {
            x: Fw[0] + fP[0],
            y: Fw[1] + fP[1],
            z: Fw[2] + fP[2],
            value: ww(Fw[0], Fw[1], Fw[2])
          }
        }), [KP, Pw, fP, vP, YP, Uw, tw]),
        {
          keyHandlers: RP
        } = (0, xw.f)({
          isEnabled: KP,
          claimedKeyCodes: Vw,
          Hh: ww => {
            mP((Pw => function(ww, Pw) {
              const Uw = [Math.sin(ww.heading), 0, Math.cos(ww.heading)],
                Fw = AP(AP(lP(Uw, Pw.forward), lP(gP(ww.heading), Pw.right)), [0, Pw.up, 0]);
              return {
                ...ww,
                position: AP(ww.position, Fw)
              }
            }(null !== Pw && void 0 !== Pw ? Pw : CP.current.fittedView, ww)))
          },
          onZoomChange: dP
        });
      (0, Fw.useEffect)((() => {
        const ww = Hw.current;
        if (!ww) return;
        let Pw;
        try {
          Pw = function(ww, Pw) {
            const Uw = new Dw.d(ww, !0, {
                stencil: !1
              }, !0),
              Fw = new uw.c(Uw),
              [tw, ew, Qw] = kw.N;
            Fw.clearColor = new Lw.i(tw / 255, ew / 255, Qw / 255, 1);
            const hw = new jw.c("Heatmap3DCamera", Kw.m.Zero(), Fw);
            hw.fov = Pw, hw.minZ = .05;
            const Ew = new pw.c("Heatmap3DLight", new Kw.m(.4, 1, -.6), Fw);
            Ew.diffuse = Lw.e.White(), Ew.groundColor = Lw.e.Black(), Ew.specular = Lw.e.Black();
            const Zw = new ow.c("Heatmap3DCellMaterial", Fw);
            Zw.diffuseColor = new Lw.e(.4, .4, .4), Zw.emissiveColor = new Lw.e(.62, .62, .62), Zw.specularColor = Lw.e.Black();
            const Ww = gw("Heatmap3DCells", {
              size: 1
            }, Fw);
            Ww.material = Zw, Ww.Sy = !1, Ww.Gy = !0, Ww.isVisible = !1;
            const nw = gw("Heatmap3DTranslucentCells", {
              size: 1
            }, Fw);
            nw.material = Zw, nw.hasVertexAlpha = !0, nw.Sy = !1, nw.Gy = !0, nw.isVisible = !1;
            const sw = new ow.c("Heatmap3DSchematicMaterial", Fw);
            sw.diffuseColor = new Lw.e(.6, .6, .6), sw.emissiveColor = new Lw.e(.4, .4, .4), sw.specularColor = Lw.e.Black();
            const aw = gw("Heatmap3DSchematicBlocks", {
              size: 1
            }, Fw);
            aw.material = sw, aw.Sy = !1, aw.Gy = !0, aw.isVisible = !1;
            const Aw = dw("Heatmap3DTarget", {
              lines: EP([-.52, -.52, -.52], [.52, .52, .52])
            }, Fw);
            return Aw.color = new Lw.e(.06, .14, .23), Aw.renderingGroupId = 1, Aw.Sy = !1, Aw.isVisible = !1, {
              engine: Uw,
              OF: Fw,
              camera: hw,
              cells: Ww,
              translucentCells: nw,
              translucent: {
                nQ: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: aw,
              targetOutline: Aw,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Pw,
              needsRender: !0
            }
          }(ww, CP.current.fieldOfView)
        } catch (Uw) {
          return console.error("Failed to start the 3D heatmap", Uw), void PP(!0)
        }
        return qw.current = Pw, Pw.engine.runRenderLoop((() => {
          const ww = Pw.camera;
          ww.fov !== Pw.targetFieldOfView && (ww.fov += (Pw.targetFieldOfView - ww.fov) * (ww.fov > Pw.targetFieldOfView ? .3 : .2), Math.abs(Pw.targetFieldOfView - ww.fov) < 5e-4 && (ww.fov = Pw.targetFieldOfView), Pw.needsRender = !0), Pw.needsRender && (Pw.OF.render(), Pw.needsRender = !Pw.OF.isReady() || !Pw.engine.areAllEffectsReady())
        })), () => {
          qw.current = null, Pw.engine.dispose()
        }
      }), []), (0, Fw.useEffect)((() => {
        const ww = Hw.current;
        if (!ww) return;
        const Pw = () => {
            jP.current = !1, FP(document.pointerLockElement === ww)
          },
          Uw = () => {
            jP.current && (jP.current = !1, uP(!1))
          },
          Fw = Pw => {
            const Uw = !CP.current.canLock && document.activeElement === ww && 0 !== (1 & Pw.buttons);
            if (document.pointerLockElement !== ww && !Uw) return;
            const Fw = CP.current.mouseSensitivity * vw.f;
            mP((ww => function(ww, Pw, Uw) {
              const Fw = 2 * Math.PI;
              return {
                ...ww,
                heading: ((ww.heading + Pw) % Fw + Fw) % Fw,
                pitch: Math.max(-wP, Math.min(wP, ww.pitch + Uw))
              }
            }(null !== ww && void 0 !== ww ? ww : CP.current.fittedView, Pw.movementX * Fw, Pw.movementY * Fw)))
          };
        return document.addEventListener("pointerlockchange", Pw), document.addEventListener("pointerlockerror", Uw), document.addEventListener("pointermove", Fw), () => {
          document.removeEventListener("pointerlockchange", Pw), document.removeEventListener("pointerlockerror", Uw), document.removeEventListener("pointermove", Fw), document.pointerLockElement === ww && (0, Gw.e)()
        }
      }), []), (0, Fw.useEffect)((() => {
        const ww = qw.current;
        null !== ww && 0 !== Mw.width && 0 !== Mw.height && (ww.engine.resize(), ww.needsRender = !0)
      }), [Mw.width, Mw.height]), (0, Fw.useEffect)((() => {
        const ww = qw.current;
        null !== ww && (ww.targetFieldOfView = iP * (aP ? Rw : 1))
      }), [iP, aP]), (0, Fw.useEffect)((() => {
        const ww = qw.current;
        null !== ww && function(ww, Pw, Uw, Fw) {
          const Dw = [],
            uw = [],
            jw = [],
            pw = [];
          for (let ow = 0; ow < Pw.count; ow++) {
            const ww = Pw.values[ow],
              Lw = (0, kw.w)(ww, Uw, Fw);
            if (Lw <= 0) continue;
            const [Kw, tw, ew] = (0, kw.q)((0, kw.G)(ww, Uw)), Qw = Lw >= 1;
            (Qw ? Dw : jw).push(Pw.positions[3 * ow] + .5, Pw.positions[3 * ow + 1] + .5, Pw.positions[3 * ow + 2] + .5), (Qw ? uw : pw).push(Kw / 255, tw / 255, ew / 255, Lw)
          }
          QP(ww.cells, Float32Array.from(Dw), Float32Array.from(uw), uw.length / 4), ww.translucent = {
            nQ: Float32Array.from(jw),
            colours: Float32Array.from(pw),
            count: pw.length / 4
          }, ww.translucentSortedFrom = null, hP(ww), ww.needsRender = !0
        }(ww, SP, Uw, tw)
      }), [SP, Uw, tw]), (0, Fw.useEffect)((() => {
        const ww = qw.current;
        null !== ww && function(ww, Pw) {
          ww.chunkGridOrigin = Pw, ww.chunkGridCentre = null, eP(ww)
        }(ww, ew.min)
      }), [ew]), (0, Fw.useEffect)((() => {
        const ww = qw.current;
        null !== ww && function(ww, Pw, Uw) {
          const Fw = [],
            Dw = [];
          if (null !== Pw) {
            const {
              positions: ww,
              colours: uw,
              count: jw
            } = Pw.surface;
            for (let Pw = 0; Pw < jw; Pw++) {
              const jw = [ww[3 * Pw], ww[3 * Pw + 1], ww[3 * Pw + 2]];
              [0, 1, 2].every((ww => jw[ww] >= Uw.min[ww] - rw && jw[ww] <= Uw.max[ww] + rw)) && (Fw.push(jw[0] - Uw.min[0] + .5, jw[1] - Uw.min[1] + .5, jw[2] - Uw.min[2] + .5), Dw.push(uw[3 * Pw] / 255, uw[3 * Pw + 1] / 255, uw[3 * Pw + 2] / 255, 1))
            }
          }
          QP(ww.schematicBlocks, Float32Array.from(Fw), Float32Array.from(Dw), Dw.length / 4), ww.needsRender = !0
        }(ww, hw, ew)
      }), [hw, ew]), (0, Fw.useEffect)((() => {
        const ww = qw.current;
        null !== ww && null !== ww.chunkGrid && (ww.chunkGrid.isVisible = HP, ww.needsRender = !0)
      }), [HP, ew]), (0, Fw.useEffect)((() => {
        const ww = qw.current;
        null !== ww && function(ww, Pw, Uw) {
          const {
            camera: Fw
          } = ww;
          Fw.position.set(Pw.position[0], Pw.position[1], Pw.position[2]), Fw.rotation.set(Pw.pitch, Pw.heading, 0);
          const Dw = (Xw + 1) * fw.h.ft * Math.sqrt(3);
          Fw.maxZ = Math.max(Dw, Math.hypot(...AP(Pw.position, lP(sP({
            min: [0, 0, 0],
            max: Uw
          }), -1))) + 2 * Math.hypot(...Uw)), eP(ww), hP(ww), ww.needsRender = !0
        }(ww, vP, YP)
      }), [vP, YP]), (0, Fw.useEffect)((() => {
        const ww = qw.current;
        null !== ww && (ww.targetOutline.isVisible = null !== yP, null !== yP && ww.targetOutline.position.set(yP.x - fP[0] + .5, yP.y - fP[1] + .5, yP.z - fP[2] + .5), ww.needsRender = !0)
      }), [yP, fP]);
      return (0, Cw.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: lw,
        children: [(0, Cw.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Hw,
          style: {
            width: `${Mw.width}px`,
            height: `${Mw.height}px`
          },
          tabIndex: 0,
          "aria-label": aw("3D heatmap"),
          onClick: () => {
            const ww = Hw.current;
            if (null === ww) return;
            if (ww.focus({
                preventScroll: !0
              }), UP || !DP) return;
            const Pw = ww.requestPointerLock();
            Pw instanceof Promise ? Pw.catch((ww => {
              ww instanceof DOMException && ("WrongDocumentError" === ww.name || "NotSupportedError" === ww.name) && uP(!1)
            })) : jP.current = !0
          },
          ...RP,
          onKeyDown: ww => {
            if (KP && Ow.has(ww.code)) return ww.preventDefault(), void(() => {
              const ww = Hw.current;
              null !== ww && document.pointerLockElement === ww ? (0, Gw.e)() : null === ww || void 0 === ww || ww.blur()
            })();
            const Pw = Tw[ww.code];
            return KP && void 0 !== Pw ? (ww.preventDefault(), void Zw(Pw)) : KP && (0, xw.c)("replayPlayPause", ww.code) && !(0, xw.c)("Zoom", ww.code) ? (ww.preventDefault(), void(ww.repeat || nw())) : KP && ww.code === Jw ? (ww.preventDefault(), void Ww()) : KP && ww.code === bw ? (ww.preventDefault(), void mP(null)) : KP && ww.code === Nw ? (ww.preventDefault(), void qP((ww => !ww))) : void RP.onKeyDown(ww)
          },
          onFocus: () => {
            LP(!0)
          },
          onBlur: () => {
            LP(!1), RP.onBlur()
          }
        }), Iw && (0, Cw.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: aw("3D view isn't available in this browser.")
        }), KP && (0, Cw.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Cw.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: vP.position.map(((ww, Pw) => (ww + fP[Pw]).toFixed(2))).join(" ")
        }), HP && (0, Cw.jsx)(tP, {
          heading: vP.heading,
          pitch: vP.pitch,
          onViewFrom: ww => {
            const Pw = lP(ww, -1),
              Uw = 0 === Pw[1] ? {
                heading: Math.atan2(Pw[0], Pw[2]),
                pitch: 0
              } : {
                heading: vP.heading,
                pitch: Pw[1] < 0 ? wP : -wP
              };
            mP(WP(xP, kP, iP, Uw))
          },
          onTurn: (ww, Pw) => {
            mP((Uw => function(ww, Pw, Uw, Fw) {
              return nP(ww, Pw, {
                heading: ww.heading + Uw * oP,
                pitch: Math.max(-wP, Math.min(wP, ww.pitch + Fw * oP))
              })
            }(null !== Uw && void 0 !== Uw ? Uw : CP.current.fittedView, sP(xP), ww, Pw)))
          },
          onFlip: () => {
            mP((ww => function(ww, Pw) {
              return nP(ww, Pw, {
                heading: ww.heading + Math.PI,
                pitch: -ww.pitch
              })
            }(null !== ww && void 0 !== ww ? ww : CP.current.fittedView, sP(xP))))
          }
        }), null !== yP && (0, Cw.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === sw ? aw("studio:heatmapBlockReadout", {
            x: yP.x,
            y: yP.y,
            z: yP.z,
            count: (0, mw.O)(yP.value)
          }) : sw(yP.x, yP.y, yP.z, yP.value)
        }), (0, Cw.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Ew, (0, Cw.jsx)(Sw.W, {
            active: null === MP,
            onClick: () => {
              mP(null)
            },
            children: (0, Cw.jsx)(iw.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function tP(ww) {
      let {
        heading: Pw,
        pitch: Uw,
        onViewFrom: Dw,
        onTurn: uw,
        onFlip: jw
      } = ww;
      const {
        t: pw
      } = (0, Bw.F)(), ow = (0, Fw.useRef)(null), Lw = ZP({
        heading: Pw,
        pitch: Uw
      }), Kw = gP(Pw), tw = HP(Lw, Kw), ew = uP + jP + 2, Qw = DP.flatMap((ww => [1, -1].map((Pw => {
        const Uw = lP(ww.direction, Pw);
        return {
          ...ww,
          sign: Pw,
          direction: Uw,
          endX: ew + dP(Uw, Kw) * uP,
          endY: ew - dP(Uw, tw) * uP,
          depth: dP(Uw, Lw)
        }
      })))).sort(((ww, Pw) => Pw.depth - ww.depth));
      return (0, Cw.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * ew,
        height: 2 * ew,
        "aria-hidden": !0,
        onPointerDown: ww => {
          var Pw, Uw;
          ww.currentTarget.setPointerCapture(ww.pointerId);
          const Fw = ww.target,
            Dw = Fw.getAttribute("data-end");
          ow.current = {
            pointerId: ww.pointerId,
            x: ww.clientX,
            y: ww.clientY,
            travel: 0,
            side: null === Dw ? null : null !== (Pw = null === (Uw = Qw[Number(Dw)]) || void 0 === Uw ? void 0 : Uw.direction) && void 0 !== Pw ? Pw : null,
            isOnMiddle: Fw.hasAttribute("data-middle")
          }
        },
        onPointerMove: ww => {
          const Pw = ow.current;
          if (null === Pw || Pw.pointerId !== ww.pointerId) return;
          const Uw = ww.clientX - Pw.x,
            Fw = ww.clientY - Pw.y;
          Pw.x = ww.clientX, Pw.y = ww.clientY, Pw.travel += Math.abs(Uw) + Math.abs(Fw), Pw.travel >= LP && uw(Uw, Fw)
        },
        onPointerUp: ww => {
          const Pw = ow.current;
          ow.current = null, null === Pw || Pw.pointerId !== ww.pointerId || Pw.travel >= LP || (null !== Pw.side ? Dw(Pw.side) : Pw.isOnMiddle && jw())
        },
        onPointerCancel: () => {
          ow.current = null
        },
        children: [Qw.map(((ww, Pw) => {
          const Uw = ww.sign > 0;
          return (0, Cw.jsxs)("g", {
            children: [(0, Cw.jsx)("line", {
              x1: ew,
              y1: ew,
              x2: ww.endX,
              y2: ww.endY,
              stroke: ww.colour,
              strokeOpacity: Uw ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Cw.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Pw,
              cx: ww.endX,
              cy: ww.endY,
              r: Uw ? jP : jP - 1,
              fill: ww.colour,
              fillOpacity: Uw ? 1 : .3,
              stroke: ww.colour,
              strokeWidth: Uw ? 0 : 1.5,
              children: (0, Cw.jsx)("title", {
                children: `${pw("View from")} ${Uw?"+":"\u2212"}${ww.name}`
              })
            }), Uw && (0, Cw.jsx)("text", {
              pointerEvents: "none",
              x: ww.endX,
              y: ww.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: ww.name
            })]
          }, `${Uw?"+":"-"}${ww.name}`)
        })), (0, Cw.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: ew,
          cy: ew,
          r: pP,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Cw.jsx)("title", {
            children: pw("View from the opposite side")
          })
        })]
      })
    }

    function eP(ww) {
      var Pw, Uw, Fw;
      const {
        chunkGridOrigin: Dw,
        camera: uw
      } = ww;
      if (null === Dw) return;
      const jw = [uw.position.x, uw.position.y, uw.position.z],
        pw = [0, 2].map((ww => Math.floor((jw[ww] + Dw[ww]) / fw.h.ft))),
        ow = ww.chunkGridCentre;
      if (null !== ow && ow.every(((ww, Pw) => ww === pw[Pw]))) return;
      const tw = null === (Pw = null === (Uw = ww.chunkGrid) || void 0 === Uw ? void 0 : Uw.isVisible) || void 0 === Pw || Pw;
      null === (Fw = ww.chunkGrid) || void 0 === Fw || Fw.dispose();
      const [ew, Qw] = [0, 2].map(((ww, Pw) => {
        const Uw = [];
        for (let Fw = pw[Pw] - Xw; Fw <= pw[Pw] + Xw + 1; Fw++) Uw.push(Fw * fw.h.ft - Dw[ww]);
        return Uw
      })), hw = -Dw[1], Ew = [];
      for (const Lw of Qw) Ew.push([new Kw.m(ew[0], hw, Lw), new Kw.m(ew[ew.length - 1], hw, Lw)]);
      for (const Lw of ew) Ew.push([new Kw.m(Lw, hw, Qw[0]), new Kw.m(Lw, hw, Qw[Qw.length - 1])]);
      const Zw = dw("Heatmap3DChunkGrid", {
        lines: Ew
      }, ww.OF);
      Zw.color = new Lw.e(.45, .6, .78), Zw.Sy = !1, Zw.isVisible = tw, ww.chunkGrid = Zw, ww.chunkGridCentre = pw, ww.needsRender = !0
    }

    function QP(ww, Pw, Uw, Fw) {
      ww.vy("matrix", function(ww, Pw) {
        const Uw = new Float32Array(16 * Pw);
        for (let Fw = 0; Fw < Pw; Fw++) {
          const Pw = 16 * Fw;
          Uw[Pw] = 1, Uw[Pw + 5] = 1, Uw[Pw + 10] = 1, Uw[Pw + 12] = ww[3 * Fw], Uw[Pw + 13] = ww[3 * Fw + 1], Uw[Pw + 14] = ww[3 * Fw + 2], Uw[Pw + 15] = 1
        }
        return Uw
      }(Pw, Fw), 16, !0), ww.vy("color", Uw, 4, !0), ww.isVisible = Fw > 0
    }

    function hP(ww) {
      const {
        camera: Pw,
        translucent: Uw
      } = ww, Fw = [Pw.position.x, Pw.position.y, Pw.position.z], Dw = ww.translucentSortedFrom;
      if (null !== Dw && Math.hypot(Fw[0] - Dw[0], Fw[1] - Dw[1], Fw[2] - Dw[2]) < Iw) return;
      ww.translucentSortedFrom = Fw;
      const uw = new Float64Array(Uw.count),
        jw = new Uint32Array(Uw.count);
      for (let Lw = 0; Lw < Uw.count; Lw++) {
        const ww = Uw.nQ[3 * Lw] - Fw[0],
          Pw = Uw.nQ[3 * Lw + 1] - Fw[1],
          Dw = Uw.nQ[3 * Lw + 2] - Fw[2];
        uw[Lw] = ww * ww + Pw * Pw + Dw * Dw, jw[Lw] = Lw
      }
      jw.sort(((ww, Pw) => uw[Pw] - uw[ww]));
      const pw = new Float32Array(3 * Uw.count),
        ow = new Float32Array(4 * Uw.count);
      jw.forEach(((ww, Pw) => {
        pw.set(Uw.nQ.subarray(3 * ww, 3 * ww + 3), 3 * Pw), ow.set(Uw.colours.subarray(4 * ww, 4 * ww + 4), 4 * Pw)
      })), QP(ww.translucentCells, pw, ow, Uw.count), ww.needsRender = !0
    }

    function EP(ww, Pw) {
      const Uw = (Uw, Fw, Dw) => new Kw.m(0 === Uw ? ww[0] : Pw[0], 0 === Fw ? ww[1] : Pw[1], 0 === Dw ? ww[2] : Pw[2]),
        Fw = [];
      for (const Dw of [0, 1])
        for (const ww of [0, 1]) Fw.push([Uw(0, Dw, ww), Uw(1, Dw, ww)], [Uw(Dw, 0, ww), Uw(Dw, 1, ww)], [Uw(Dw, ww, 0), Uw(Dw, ww, 1)]);
      return Fw
    }

    function ZP(ww) {
      return [Math.sin(ww.heading) * Math.cos(ww.pitch), -Math.sin(ww.pitch), Math.cos(ww.heading) * Math.cos(ww.pitch)]
    }

    function gP(ww) {
      return [Math.cos(ww), 0, -Math.sin(ww)]
    }

    function WP(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: PP,
        pitch: UP
      };
      const Dw = [ww.max[0] - ww.min[0], ww.max[1] - ww.min[1], ww.max[2] - ww.min[2]],
        uw = ZP(Fw),
        jw = gP(Fw.heading),
        pw = HP(uw, jw),
        ow = Math.tan(Uw / 2),
        Lw = ow * Pw;
      let Kw = 1;
      for (const tw of [-Dw[0] / 2, Dw[0] / 2])
        for (const ww of [-Dw[1] / 2, Dw[1] / 2])
          for (const Pw of [-Dw[2] / 2, Dw[2] / 2]) {
            const Uw = [tw, ww, Pw],
              Fw = dP(Uw, uw);
            Kw = Math.max(Kw, Math.abs(dP(Uw, jw)) / Lw - Fw, Math.abs(dP(Uw, pw)) / ow - Fw)
          }
      return {
        position: AP([ww.min[0] + Dw[0] / 2, ww.min[1] + Dw[1] / 2, ww.min[2] + Dw[2] / 2], lP(uw, -Kw * FP)),
        heading: Fw.heading,
        pitch: Fw.pitch
      }
    }

    function nP(ww, Pw, Uw) {
      const Fw = aP(ww),
        Dw = aP(Uw),
        uw = AP(ww.position, lP(Pw, -1)),
        jw = [0, 1, 2].reduce(((ww, Pw) => AP(ww, lP(Dw[Pw], dP(uw, Fw[Pw])))), [0, 0, 0]);
      return {
        position: AP(Pw, jw),
        heading: Uw.heading,
        pitch: Uw.pitch
      }
    }

    function sP(ww) {
      return lP(AP(ww.min, ww.max), .5)
    }

    function aP(ww) {
      const Pw = ZP(ww),
        Uw = gP(ww.heading);
      return [Pw, Uw, HP(Pw, Uw)]
    }

    function AP(ww, Pw) {
      return [ww[0] + Pw[0], ww[1] + Pw[1], ww[2] + Pw[2]]
    }

    function lP(ww, Pw) {
      return [ww[0] * Pw, ww[1] * Pw, ww[2] * Pw]
    }

    function dP(ww, Pw) {
      return ww[0] * Pw[0] + ww[1] * Pw[1] + ww[2] * Pw[2]
    }

    function HP(ww, Pw) {
      return [ww[1] * Pw[2] - ww[2] * Pw[1], ww[2] * Pw[0] - ww[0] * Pw[2], ww[0] * Pw[1] - ww[1] * Pw[0]]
    }
  },
  42044: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      f: () => Dw,
      i: () => ew,
      j: () => tw,
      l: () => pw,
      m: () => hw,
      q: () => Ew,
      r: () => Lw,
      s: () => ow,
      t: () => Kw
    });
    const Fw = Math.PI / 2 - .001,
      Dw = .0066 * Math.PI / 180,
      uw = 2 * Math.PI,
      jw = 1e-9;

    function pw(ww, Pw) {
      Pw.heading = ww.heading, Pw.pitch = ww.pitch
    }

    function ow(ww, Pw) {
      const Uw = Pw - ww;
      return Uw - uw * Math.floor((Uw + Math.PI) / uw)
    }

    function Lw(ww) {
      if (!Number.isFinite(ww)) return ww;
      const Pw = ww - uw * Math.floor(ww / uw);
      return Pw < uw ? Pw : 0
    }

    function Kw(ww, Pw) {
      return ww + ow(ww, Pw)
    }

    function tw(ww) {
      return Math.max(-Fw, Math.min(Fw, ww))
    }

    function ew(ww, Pw, Uw) {
      const Fw = Math.cos(Pw);
      return Uw[0] = Fw * Math.sin(ww), Uw[1] = -Math.sin(Pw), Uw[2] = Fw * Math.cos(ww), Uw
    }

    function Qw(ww, Pw, Uw, Fw) {
      const Dw = Math.sqrt(ww * ww + Uw * Uw);
      return Dw < jw && Math.abs(Pw) < jw || (Dw >= jw && (Fw.heading = Math.atan2(ww, Uw)), Fw.pitch = tw(Math.atan2(-Pw, Dw) + 0)), Fw
    }

    function hw(ww, Pw) {
      return Qw(ww[0], ww[1], ww[2], Pw)
    }

    function Ew(ww, Pw, Uw) {
      return Qw(Pw[0] - ww[0], Pw[1] - ww[1], Pw[2] - ww[2], Uw)
    }
  },
  43583: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(4302),
      Dw = Uw(4308);

    function uw() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function jw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uw;
      (0, Dw.k)(Fw.k.PointerLock, Fw.m.Releasing, 0, 0, 0), ww()
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);