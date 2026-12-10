export const id = 292;
export const ids = [292];
export const modules = {
  41191: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => gW
    });
    or(8652);
    var mr = or(68),
      xr = or(41195),
      Vr = or(41502),
      Zr = or(41614),
      dr = or(41660),
      Rr = or(41667),
      gr = or(41782),
      Xr = or(41790),
      nr = or(41374),
      Sr = or(41457),
      Er = or(41794),
      Br = or(41805),
      Nr = or(41816);

    function Ur(rr) {
      let Wr = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const or = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        mr = [],
        xr = rr.width || rr.size || 1,
        Vr = rr.height || rr.size || 1,
        Zr = rr.depth || rr.size || 1,
        dr = rr.wrap || !1;
      let Rr = void 0 === rr.topBaseAt ? 1 : rr.topBaseAt,
        gr = void 0 === rr.bottomBaseAt ? 0 : rr.bottomBaseAt;
      Rr = (Rr + 4) % 4, gr = (gr + 4) % 4;
      let Xr = [2, 0, 3, 1][Rr],
        Er = [2, 0, 1, 3][gr],
        Ur = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (dr) {
        Wr = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Ur = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let rr = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          or = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const mr = [17, 18, 19, 16],
          xr = [22, 23, 20, 21];
        for (; Xr > 0;) rr.unshift(rr.pop()), mr.unshift(mr.pop()), Xr--;
        for (; Er > 0;) or.unshift(or.pop()), xr.unshift(xr.pop()), Er--;
        rr = rr.flat(), or = or.flat(), Ur = Ur.concat(rr).concat(or), Wr.push(mr[0], mr[2], mr[3], mr[0], mr[1], mr[2]), Wr.push(xr[0], xr[2], xr[3], xr[0], xr[1], xr[2])
      }
      const zr = [xr / 2, Vr / 2, Zr / 2],
        Dr = Ur.reduce(((rr, Wr, or) => rr.concat(Wr * zr[or % 3])), []),
        pr = 0 === rr.sideOrientation ? 0 : rr.sideOrientation || Br.c.DEFAULTSIDE,
        Kr = rr.faceUV || new Array(6),
        Lr = rr.faceColors,
        lr = [];
      for (let Br = 0; Br < 6; Br++) void 0 === Kr[Br] && (Kr[Br] = new nr.l(0, 0, 1, 1)), Lr && void 0 === Lr[Br] && (Lr[Br] = new Sr.e(1, 1, 1, 1));
      for (let nr = 0; nr < 6; nr++)
        if (mr.push(Kr[nr].z, Nr.c ? 1 - Kr[nr].w : Kr[nr].w), mr.push(Kr[nr].x, Nr.c ? 1 - Kr[nr].w : Kr[nr].w), mr.push(Kr[nr].x, Nr.c ? 1 - Kr[nr].y : Kr[nr].y), mr.push(Kr[nr].z, Nr.c ? 1 - Kr[nr].y : Kr[nr].y), Lr)
          for (let rr = 0; rr < 4; rr++) lr.push(Lr[nr].r, Lr[nr].g, Lr[nr].b, Lr[nr].a);
      Br.c._ComputeSides(pr, Dr, Wr, or, mr, rr.frontUVs, rr.backUVs);
      const Qr = new Br.c;
      if (Qr.indices = Wr, Qr.positions = Dr, Qr.normals = or, Qr.uvs = mr, Lr) {
        const rr = pr === Br.c.DOUBLESIDE ? lr.concat(lr) : lr;
        Qr.colors = rr
      }
      return Qr
    }

    function zr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const mr = new Er.e(rr, or);
      Wr.sideOrientation = Er.e._GetDefaultSideOrientation(Wr.sideOrientation), mr._originalBuilderSideOrientation = Wr.sideOrientation;
      return Ur(Wr).applyToMesh(mr, Wr.updatable), mr
    }
    let Dr = !1;
    Dr || (Dr = !0, Br.c.CreateBox = Ur, Er.e.CreateBox = function(rr, Wr) {
      return zr(rr, {
        size: Wr,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var pr = or(41835),
      Kr = or(41544),
      Lr = or(41230);

    function lr(rr) {
      const Wr = [],
        or = [],
        mr = rr.lines,
        xr = rr.colors,
        Vr = [];
      let Zr = 0;
      for (let Rr = 0; Rr < mr.length; Rr++) {
        const rr = mr[Rr];
        for (let mr = 0; mr < rr.length; mr++) {
          const {
            x: dr,
            y: gr,
            z: Xr
          } = rr[mr];
          if (or.push(dr, gr, Xr), xr) {
            const rr = xr[Rr],
              {
                r: Wr,
                g: or,
                b: Zr,
                a: dr
              } = rr[mr];
            Vr.push(Wr, or, Zr, dr)
          }
          mr > 0 && (Wr.push(Zr - 1), Wr.push(Zr)), Zr++
        }
      }
      const dr = new Br.c;
      return dr.indices = Wr, dr.positions = or, xr && (dr.colors = Vr), dr
    }

    function Qr(rr) {
      const Wr = rr.dashSize || 3,
        or = rr.gapSize || 1,
        mr = rr.dashNb || 200,
        xr = rr.points,
        Vr = [],
        Zr = [],
        dr = nr.j.Zero();
      let Rr, gr, Xr, Sr = 0,
        Er = 0;
      for (Xr = 0; Xr < xr.length - 1; Xr++) xr[Xr + 1].subtractToRef(xr[Xr], dr), Sr += dr.length();
      const Nr = Sr / mr,
        Ur = Wr * Nr / (Wr + or);
      for (Xr = 0; Xr < xr.length - 1; Xr++) {
        xr[Xr + 1].subtractToRef(xr[Xr], dr), Rr = Math.floor(dr.length() / Nr), dr.normalize();
        for (let rr = 0; rr < Rr; rr++) gr = Nr * rr, Vr.push(xr[Xr].x + gr * dr.x, xr[Xr].y + gr * dr.y, xr[Xr].z + gr * dr.z), Vr.push(xr[Xr].x + (gr + Ur) * dr.x, xr[Xr].y + (gr + Ur) * dr.y, xr[Xr].z + (gr + Ur) * dr.z), Zr.push(Er, Er + 1), Er += 2
      }
      const zr = new Br.c;
      return zr.positions = Vr, zr.indices = Zr, zr
    }

    function Fr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const mr = Wr.instance,
        xr = Wr.lines,
        Vr = Wr.colors;
      if (mr) {
        const rr = mr.getVerticesData(Kr.p.PositionKind);
        let Wr, or;
        Vr && (Wr = mr.getVerticesData(Kr.p.ColorKind));
        let Zr = 0,
          dr = 0;
        for (let mr = 0; mr < xr.length; mr++) {
          const Rr = xr[mr];
          for (let xr = 0; xr < Rr.length; xr++) rr[Zr] = Rr[xr].x, rr[Zr + 1] = Rr[xr].y, rr[Zr + 2] = Rr[xr].z, Vr && Wr && (or = Vr[mr], Wr[dr] = or[xr].r, Wr[dr + 1] = or[xr].g, Wr[dr + 2] = or[xr].b, Wr[dr + 3] = or[xr].a, dr += 4), Zr += 3
        }
        return mr.updateVerticesData(Kr.p.PositionKind, rr, !1, !1), Vr && Wr && mr.updateVerticesData(Kr.p.ColorKind, Wr, !1, !1), mr.refreshBoundingInfo(), mr
      }
      const Zr = !!Vr,
        dr = new pr.e(rr, or, null, void 0, void 0, Zr, Wr.useVertexAlpha, Wr.material);
      return lr(Wr).applyToMesh(dr, Wr.updatable), dr
    }

    function ar(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const mr = Wr.colors ? [Wr.colors] : null;
      return Fr(rr, {
        lines: [Wr.points],
        updatable: Wr.updatable,
        instance: Wr.instance,
        colors: mr,
        useVertexAlpha: Wr.useVertexAlpha,
        material: Wr.material
      }, or)
    }

    function Cr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const mr = Wr.points,
        xr = Wr.instance,
        Vr = Wr.gapSize || 1,
        Zr = Wr.dashSize || 3;
      if (xr) {
        const rr = rr => {
          const Wr = nr.j.Zero(),
            or = rr.length / 6;
          let Vr, Zr, dr, Rr, gr = 0,
            Xr = 0;
          for (dr = 0; dr < mr.length - 1; dr++) mr[dr + 1].subtractToRef(mr[dr], Wr), gr += Wr.length();
          const Sr = gr / or,
            Er = xr._creationDataStorage.dashSize,
            Br = Er * Sr / (Er + xr._creationDataStorage.gapSize);
          for (dr = 0; dr < mr.length - 1; dr++)
            for (mr[dr + 1].subtractToRef(mr[dr], Wr), Vr = Math.floor(Wr.length() / Sr), Wr.normalize(), Rr = 0; Rr < Vr && Xr < rr.length;) Zr = Sr * Rr, rr[Xr] = mr[dr].x + Zr * Wr.x, rr[Xr + 1] = mr[dr].y + Zr * Wr.y, rr[Xr + 2] = mr[dr].z + Zr * Wr.z, rr[Xr + 3] = mr[dr].x + (Zr + Br) * Wr.x, rr[Xr + 4] = mr[dr].y + (Zr + Br) * Wr.y, rr[Xr + 5] = mr[dr].z + (Zr + Br) * Wr.z, Xr += 6, Rr++;
          for (; Xr < rr.length;) rr[Xr] = mr[dr].x, rr[Xr + 1] = mr[dr].y, rr[Xr + 2] = mr[dr].z, Xr += 3
        };
        return (Wr.dashNb || Wr.dashSize || Wr.gapSize || Wr.useVertexAlpha || Wr.material) && Lr.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), xr.updateMeshPositions(rr, !1), xr
      }
      const dr = new pr.e(rr, or, null, void 0, void 0, void 0, Wr.useVertexAlpha, Wr.material);
      return Qr(Wr).applyToMesh(dr, Wr.updatable), dr._creationDataStorage = new Er.h, dr._creationDataStorage.dashSize = Zr, dr._creationDataStorage.gapSize = Vr, dr
    }
    let Ar = !1;
    Ar || (Ar = !0, Br.c.CreateLineSystem = lr, Br.c.CreateDashedLines = Qr, Er.e.CreateLines = function(rr, Wr) {
      return ar(rr, {
        points: Wr,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, Er.e.CreateDashedLines = function(rr, Wr, or, mr, xr) {
      return Cr(rr, {
        points: Wr,
        dashSize: or,
        gapSize: mr,
        dashNb: xr,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    or(41844);
    var fr = or(400),
      wr = or(860),
      Or = or(1329),
      kr = or(20),
      hr = or(5164),
      cr = or(1733),
      br = or(1644),
      Gr = or(8650),
      tr = or(8657),
      er = or(41851),
      Ir = or(40532),
      vr = or(1425);
    const Mr = 1.2,
      Jr = .2,
      qr = new Set(["Escape", "KeyG"]),
      Hr = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      ur = "ArrowUp",
      Tr = new Set([...Object.keys(Hr), ur, "ArrowDown"]),
      Yr = 32,
      sr = 1,
      yr = 10,
      ir = "F4",
      Pr = "Period",
      jr = Math.PI / 2 - .001,
      rW = Math.PI / 6,
      WW = Math.PI / 6,
      oW = 1.08,
      mW = [{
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
      xW = 24,
      VW = 7,
      ZW = 4,
      dW = .01,
      RW = 4;

    function gW(rr) {
      let {
        heatmap: Wr,
        scale: or,
        fullyOpaqueFrom: nr,
        bounds: Sr,
        fitBounds: Er,
        schematic: Br,
        controls: Nr,
        onStepTime: Ur,
        onShowAllTime: Dr,
        onTogglePlaying: pr,
        getReadout: Kr = null
      } = rr;
      const {
        t: Lr
      } = (0, Or.v)(), {
        clientEscMenuOptions: lr
      } = (0, kr.s)(["clientEscMenuOptions"]), Qr = (0, mr.useRef)(null), ar = (0, mr.useRef)(null), Cr = (0, mr.useRef)(null), Ar = (0, hr.d)(Qr), [sr, rW] = (0, mr.useState)(!1), [WW, oW] = (0, mr.useState)(!1), [mW, xW] = (0, mr.useState)(!0), VW = (0, mr.useRef)(!1), [ZW, RW] = (0, mr.useState)(!1), gW = WW || !mW && ZW, [KW, QW] = (0, mr.useState)(!1), [FW, aW] = (0, mr.useState)(!0), [CW, AW] = (0, mr.useState)(null), fW = Sr.min, [wW, OW] = (0, mr.useState)(fW);
      wW[0] === fW[0] && wW[1] === fW[1] && wW[2] === fW[2] || (OW(fW), null !== CW && AW({
        ...CW,
        position: LW(CW.position, LW(wW, lW(fW, -1)))
      }));
      const kW = (0, mr.useMemo)((() => function(rr) {
          return [rr.max[0] - rr.min[0] + 1, rr.max[1] - rr.min[1] + 1, rr.max[2] - rr.min[2] + 1]
        }(Sr)), [Sr]),
        hW = (0, mr.useMemo)((() => function(rr, Wr) {
          const or = [],
            mr = [];
          for (const [xr, Vr] of Object.entries(rr.frequencies)) {
            const rr = Number(xr);
            for (const [xr, Zr] of Object.entries(Vr)) {
              const Vr = Number(xr);
              for (const [xr, dr] of Object.entries(Zr)) dr <= 0 || (or.push(rr - Wr[0], Vr - Wr[1], Number(xr) - Wr[2]), mr.push(dr))
            }
          }
          return {
            positions: Int32Array.from(or),
            values: Float64Array.from(mr),
            count: mr.length
          }
        }(Wr, fW)), [Wr, fW]),
        cW = Mr * lr.cameraFOV / 100,
        bW = Ar.height > 0 ? Ar.width / Ar.height : 1,
        GW = (0, mr.useMemo)((() => function(rr, Wr) {
          return {
            min: [rr.min[0] - Wr[0], rr.min[1] - Wr[1], rr.min[2] - Wr[2]],
            max: [rr.max[0] - Wr[0] + 1, rr.max[1] - Wr[1] + 1, rr.max[2] - Wr[2] + 1]
          }
        }(Er, fW)), [Er, fW]),
        tW = zW(GW, bW, cW),
        eW = null !== CW && void 0 !== CW ? CW : tW,
        IW = (0, mr.useRef)({
          fittedView: tW,
          fieldOfView: cW,
          mouseSensitivity: lr.mouseSensitivity,
          canLock: mW
        });
      IW.current = {
        fittedView: tW,
        fieldOfView: cW,
        mouseSensitivity: lr.mouseSensitivity,
        canLock: mW
      };
      const vW = (0, mr.useMemo)((() => {
          if (!gW) return null;
          const rr = (rr, or, mr) => {
              var xr, Vr, Zr;
              return null !== (xr = null === (Vr = Wr.frequencies[rr + fW[0]]) || void 0 === Vr || null === (Zr = Vr[or + fW[1]]) || void 0 === Zr ? void 0 : Zr[mr + fW[2]]) && void 0 !== xr ? xr : 0
            },
            mr = function(rr, Wr, or, mr) {
              let xr = 0,
                Vr = 1 / 0;
              for (const nr of [0, 1, 2]) {
                if (0 === Wr[nr]) {
                  if (rr[nr] < 0 || rr[nr] > or[nr]) return null;
                  continue
                }
                const mr = (0 - rr[nr]) / Wr[nr],
                  Zr = (or[nr] - rr[nr]) / Wr[nr];
                xr = Math.max(xr, Math.min(mr, Zr)), Vr = Math.min(Vr, Math.max(mr, Zr))
              }
              if (xr > Vr) return null;
              const Zr = [0, 1, 2].map((mr => Math.min(or[mr] - 1, Math.max(0, Math.floor(rr[mr] + Wr[mr] * xr))))),
                dr = [0, 1, 2].map((rr => Math.sign(Wr[rr]))),
                Rr = [0, 1, 2].map((or => {
                  if (0 === dr[or]) return 1 / 0;
                  return ((dr[or] > 0 ? Zr[or] + 1 : Zr[or]) - rr[or]) / Wr[or]
                })),
                gr = [0, 1, 2].map((rr => 0 === dr[rr] ? 1 / 0 : Math.abs(1 / Wr[rr])));
              let Xr = null;
              for (;;) {
                const rr = mr(Zr[0], Zr[1], Zr[2]);
                if (rr >= 1) return Zr;
                rr > 0 && (Xr = [Zr[0], Zr[1], Zr[2]]);
                const Wr = Rr[0] < Rr[1] ? Rr[0] < Rr[2] ? 0 : 2 : Rr[1] < Rr[2] ? 1 : 2;
                if (Rr[Wr] > Vr) return Xr;
                if (Zr[Wr] += dr[Wr], Rr[Wr] += gr[Wr], Zr[Wr] < 0 || Zr[Wr] >= or[Wr]) return Xr
              }
            }(eW.position, NW(eW), kW, ((Wr, mr, xr) => (0, Gr.w)(rr(Wr, mr, xr), or, nr)));
          return null === mr ? null : {
            x: mr[0] + fW[0],
            y: mr[1] + fW[1],
            z: mr[2] + fW[2],
            value: rr(mr[0], mr[1], mr[2])
          }
        }), [gW, Wr, fW, eW, kW, or, nr]),
        {
          keyHandlers: MW
        } = (0, tr.g)({
          isEnabled: gW,
          claimedKeyCodes: Tr,
          hB: rr => {
            AW((Wr => function(rr, Wr) {
              const or = [Math.sin(rr.heading), 0, Math.cos(rr.heading)],
                mr = LW(LW(lW(or, Wr.forward), lW(UW(rr.heading), Wr.right)), [0, Wr.up, 0]);
              return {
                ...rr,
                position: LW(rr.position, mr)
              }
            }(null !== Wr && void 0 !== Wr ? Wr : IW.current.fittedView, rr)))
          },
          onZoomChange: QW
        });
      (0, mr.useEffect)((() => {
        const rr = ar.current;
        if (!rr) return;
        let Wr;
        try {
          Wr = function(rr, Wr) {
            const or = new xr.e(rr, !0, {
                stencil: !1
              }, !0),
              mr = new Vr.e(or),
              [nr, Sr, Er] = Gr.Q;
            mr.clearColor = new gr.f(nr / 255, Sr / 255, Er / 255, 1);
            const Br = new Zr.c("Heatmap3DCamera", Xr.l.Zero(), mr);
            Br.fov = Wr, Br.minZ = .05;
            const Nr = new dr.c("Heatmap3DLight", new Xr.l(.4, 1, -.6), mr);
            Nr.diffuse = gr.d.White(), Nr.groundColor = gr.d.Black(), Nr.specular = gr.d.Black();
            const Ur = new Rr.c("Heatmap3DCellMaterial", mr);
            Ur.diffuseColor = new gr.d(.4, .4, .4), Ur.emissiveColor = new gr.d(.62, .62, .62), Ur.specularColor = gr.d.Black();
            const Dr = zr("Heatmap3DCells", {
              size: 1
            }, mr);
            Dr.material = Ur, Dr.nH = !1, Dr.UH = !0, Dr.isVisible = !1;
            const pr = zr("Heatmap3DTranslucentCells", {
              size: 1
            }, mr);
            pr.material = Ur, pr.hasVertexAlpha = !0, pr.nH = !1, pr.UH = !0, pr.isVisible = !1;
            const Kr = new Rr.c("Heatmap3DSchematicMaterial", mr);
            Kr.diffuseColor = new gr.d(.6, .6, .6), Kr.emissiveColor = new gr.d(.4, .4, .4), Kr.specularColor = gr.d.Black();
            const Lr = zr("Heatmap3DSchematicBlocks", {
              size: 1
            }, mr);
            Lr.material = Kr, Lr.nH = !1, Lr.UH = !0, Lr.isVisible = !1;
            const lr = Fr("Heatmap3DTarget", {
              lines: BW([-.52, -.52, -.52], [.52, .52, .52])
            }, mr);
            return lr.color = new gr.d(.06, .14, .23), lr.renderingGroupId = 1, lr.nH = !1, lr.isVisible = !1, {
              engine: or,
              xx: mr,
              camera: Br,
              cells: Dr,
              translucentCells: pr,
              translucent: {
                KE: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Lr,
              targetOutline: lr,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Wr,
              needsRender: !0
            }
          }(rr, IW.current.fieldOfView)
        } catch (or) {
          return console.error("Failed to start the 3D heatmap", or), void rW(!0)
        }
        return Cr.current = Wr, Wr.engine.runRenderLoop((() => {
          const rr = Wr.camera;
          rr.fov !== Wr.targetFieldOfView && (rr.fov += (Wr.targetFieldOfView - rr.fov) * (rr.fov > Wr.targetFieldOfView ? .3 : .2), Math.abs(Wr.targetFieldOfView - rr.fov) < 5e-4 && (rr.fov = Wr.targetFieldOfView), Wr.needsRender = !0), Wr.needsRender && (Wr.xx.render(), Wr.needsRender = !Wr.xx.isReady() || !Wr.engine.areAllEffectsReady())
        })), () => {
          Cr.current = null, Wr.engine.dispose()
        }
      }), []), (0, mr.useEffect)((() => {
        const rr = ar.current;
        if (!rr) return;
        const Wr = () => {
            VW.current = !1, oW(document.pointerLockElement === rr)
          },
          or = () => {
            VW.current && (VW.current = !1, xW(!1))
          },
          mr = Wr => {
            const or = !IW.current.canLock && document.activeElement === rr && 0 !== (1 & Wr.buttons);
            if (document.pointerLockElement !== rr && !or) return;
            const mr = IW.current.mouseSensitivity * Ir.h;
            AW((rr => function(rr, Wr, or) {
              const mr = 2 * Math.PI;
              return {
                ...rr,
                heading: ((rr.heading + Wr) % mr + mr) % mr,
                pitch: Math.max(-jr, Math.min(jr, rr.pitch + or))
              }
            }(null !== rr && void 0 !== rr ? rr : IW.current.fittedView, Wr.movementX * mr, Wr.movementY * mr)))
          };
        return document.addEventListener("pointerlockchange", Wr), document.addEventListener("pointerlockerror", or), document.addEventListener("pointermove", mr), () => {
          document.removeEventListener("pointerlockchange", Wr), document.removeEventListener("pointerlockerror", or), document.removeEventListener("pointermove", mr), document.pointerLockElement === rr && (0, er.c)()
        }
      }), []), (0, mr.useEffect)((() => {
        const rr = Cr.current;
        null !== rr && 0 !== Ar.width && 0 !== Ar.height && (rr.engine.resize(), rr.needsRender = !0)
      }), [Ar.width, Ar.height]), (0, mr.useEffect)((() => {
        const rr = Cr.current;
        null !== rr && (rr.targetFieldOfView = cW * (KW ? Jr : 1))
      }), [cW, KW]), (0, mr.useEffect)((() => {
        const rr = Cr.current;
        null !== rr && function(rr, Wr, or, mr) {
          const xr = [],
            Vr = [],
            Zr = [],
            dr = [];
          for (let Rr = 0; Rr < Wr.count; Rr++) {
            const rr = Wr.values[Rr],
              gr = (0, Gr.w)(rr, or, mr);
            if (gr <= 0) continue;
            const [Xr, nr, Sr] = (0, Gr.q)((0, Gr.K)(rr, or)), Er = gr >= 1;
            (Er ? xr : Zr).push(Wr.positions[3 * Rr] + .5, Wr.positions[3 * Rr + 1] + .5, Wr.positions[3 * Rr + 2] + .5), (Er ? Vr : dr).push(Xr / 255, nr / 255, Sr / 255, gr)
          }
          SW(rr.cells, Float32Array.from(xr), Float32Array.from(Vr), Vr.length / 4), rr.translucent = {
            KE: Float32Array.from(Zr),
            colours: Float32Array.from(dr),
            count: dr.length / 4
          }, rr.translucentSortedFrom = null, EW(rr), rr.needsRender = !0
        }(rr, hW, or, nr)
      }), [hW, or, nr]), (0, mr.useEffect)((() => {
        const rr = Cr.current;
        null !== rr && function(rr, Wr) {
          rr.chunkGridOrigin = Wr, rr.chunkGridCentre = null, nW(rr)
        }(rr, Sr.min)
      }), [Sr]), (0, mr.useEffect)((() => {
        const rr = Cr.current;
        null !== rr && function(rr, Wr, or) {
          const mr = [],
            xr = [];
          if (null !== Wr) {
            const {
              positions: rr,
              colours: Vr,
              count: Zr
            } = Wr.surface;
            for (let Wr = 0; Wr < Zr; Wr++) {
              const Zr = [rr[3 * Wr], rr[3 * Wr + 1], rr[3 * Wr + 2]];
              [0, 1, 2].every((rr => Zr[rr] >= or.min[rr] - Yr && Zr[rr] <= or.max[rr] + Yr)) && (mr.push(Zr[0] - or.min[0] + .5, Zr[1] - or.min[1] + .5, Zr[2] - or.min[2] + .5), xr.push(Vr[3 * Wr] / 255, Vr[3 * Wr + 1] / 255, Vr[3 * Wr + 2] / 255, 1))
            }
          }
          SW(rr.schematicBlocks, Float32Array.from(mr), Float32Array.from(xr), xr.length / 4), rr.needsRender = !0
        }(rr, Br, Sr)
      }), [Br, Sr]), (0, mr.useEffect)((() => {
        const rr = Cr.current;
        null !== rr && null !== rr.chunkGrid && (rr.chunkGrid.isVisible = FW, rr.needsRender = !0)
      }), [FW, Sr]), (0, mr.useEffect)((() => {
        const rr = Cr.current;
        null !== rr && function(rr, Wr, or) {
          const {
            camera: mr
          } = rr;
          mr.position.set(Wr.position[0], Wr.position[1], Wr.position[2]), mr.rotation.set(Wr.pitch, Wr.heading, 0);
          const xr = (yr + 1) * wr.c.Gn * Math.sqrt(3);
          mr.maxZ = Math.max(xr, Math.hypot(...LW(Wr.position, lW(pW({
            min: [0, 0, 0],
            max: or
          }), -1))) + 2 * Math.hypot(...or)), nW(rr), EW(rr), rr.needsRender = !0
        }(rr, eW, kW)
      }), [eW, kW]), (0, mr.useEffect)((() => {
        const rr = Cr.current;
        null !== rr && (rr.targetOutline.isVisible = null !== vW, null !== vW && rr.targetOutline.position.set(vW.x - fW[0] + .5, vW.y - fW[1] + .5, vW.z - fW[2] + .5), rr.needsRender = !0)
      }), [vW, fW]);
      return (0, vr.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Qr,
        children: [(0, vr.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: ar,
          style: {
            width: `${Ar.width}px`,
            height: `${Ar.height}px`
          },
          tabIndex: 0,
          "aria-label": Lr("3D heatmap"),
          onClick: () => {
            const rr = ar.current;
            if (null === rr) return;
            if (rr.focus({
                preventScroll: !0
              }), WW || !mW) return;
            const Wr = rr.requestPointerLock();
            Wr instanceof Promise ? Wr.catch((rr => {
              rr instanceof DOMException && ("WrongDocumentError" === rr.name || "NotSupportedError" === rr.name) && xW(!1)
            })) : VW.current = !0
          },
          ...MW,
          onKeyDown: rr => {
            if (gW && qr.has(rr.code)) return rr.preventDefault(), void(() => {
              const rr = ar.current;
              null !== rr && document.pointerLockElement === rr ? (0, er.c)() : null === rr || void 0 === rr || rr.blur()
            })();
            const Wr = Hr[rr.code];
            return gW && void 0 !== Wr ? (rr.preventDefault(), void Ur(Wr)) : gW && (0, tr.c)("replayPlayPause", rr.code) && !(0, tr.c)("Zoom", rr.code) ? (rr.preventDefault(), void(rr.repeat || pr())) : gW && rr.code === ur ? (rr.preventDefault(), void Dr()) : gW && rr.code === Pr ? (rr.preventDefault(), void AW(null)) : gW && rr.code === ir ? (rr.preventDefault(), void aW((rr => !rr))) : void MW.onKeyDown(rr)
          },
          onFocus: () => {
            RW(!0)
          },
          onBlur: () => {
            RW(!1), MW.onBlur()
          }
        }), sr && (0, vr.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Lr("3D view isn't available in this browser.")
        }), gW && (0, vr.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, vr.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: eW.position.map(((rr, Wr) => (rr + fW[Wr]).toFixed(2))).join(" ")
        }), FW && (0, vr.jsx)(XW, {
          heading: eW.heading,
          pitch: eW.pitch,
          onViewFrom: rr => {
            const Wr = lW(rr, -1),
              or = 0 === Wr[1] ? {
                heading: Math.atan2(Wr[0], Wr[2]),
                pitch: 0
              } : {
                heading: eW.heading,
                pitch: Wr[1] < 0 ? jr : -jr
              };
            AW(zW(GW, bW, cW, or))
          },
          onTurn: (rr, Wr) => {
            AW((or => function(rr, Wr, or, mr) {
              return DW(rr, Wr, {
                heading: rr.heading + or * dW,
                pitch: Math.max(-jr, Math.min(jr, rr.pitch + mr * dW))
              })
            }(null !== or && void 0 !== or ? or : IW.current.fittedView, pW(GW), rr, Wr)))
          },
          onFlip: () => {
            AW((rr => function(rr, Wr) {
              return DW(rr, Wr, {
                heading: rr.heading + Math.PI,
                pitch: -rr.pitch
              })
            }(null !== rr && void 0 !== rr ? rr : IW.current.fittedView, pW(GW))))
          }
        }), null !== vW && (0, vr.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Kr ? Lr("studio:heatmapBlockReadout", {
            x: vW.x,
            y: vW.y,
            z: vW.z,
            count: (0, fr.D)(vW.value)
          }) : Kr(vW.x, vW.y, vW.z, vW.value)
        }), (0, vr.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Nr, (0, vr.jsx)(cr.cb, {
            active: null === CW,
            onClick: () => {
              AW(null)
            },
            children: (0, vr.jsx)(br.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function XW(rr) {
      let {
        heading: Wr,
        pitch: or,
        onViewFrom: xr,
        onTurn: Vr,
        onFlip: Zr
      } = rr;
      const {
        t: dr
      } = (0, Or.v)(), Rr = (0, mr.useRef)(null), gr = NW({
        heading: Wr,
        pitch: or
      }), Xr = UW(Wr), nr = FW(gr, Xr), Sr = xW + VW + 2, Er = mW.flatMap((rr => [1, -1].map((Wr => {
        const or = lW(rr.direction, Wr);
        return {
          ...rr,
          sign: Wr,
          direction: or,
          endX: Sr + QW(or, Xr) * xW,
          endY: Sr - QW(or, nr) * xW,
          depth: QW(or, gr)
        }
      })))).sort(((rr, Wr) => Wr.depth - rr.depth));
      return (0, vr.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * Sr,
        height: 2 * Sr,
        "aria-hidden": !0,
        onPointerDown: rr => {
          var Wr, or;
          rr.currentTarget.setPointerCapture(rr.pointerId);
          const mr = rr.target,
            xr = mr.getAttribute("data-end");
          Rr.current = {
            pointerId: rr.pointerId,
            x: rr.clientX,
            y: rr.clientY,
            travel: 0,
            side: null === xr ? null : null !== (Wr = null === (or = Er[Number(xr)]) || void 0 === or ? void 0 : or.direction) && void 0 !== Wr ? Wr : null,
            isOnMiddle: mr.hasAttribute("data-middle")
          }
        },
        onPointerMove: rr => {
          const Wr = Rr.current;
          if (null === Wr || Wr.pointerId !== rr.pointerId) return;
          const or = rr.clientX - Wr.x,
            mr = rr.clientY - Wr.y;
          Wr.x = rr.clientX, Wr.y = rr.clientY, Wr.travel += Math.abs(or) + Math.abs(mr), Wr.travel >= RW && Vr(or, mr)
        },
        onPointerUp: rr => {
          const Wr = Rr.current;
          Rr.current = null, null === Wr || Wr.pointerId !== rr.pointerId || Wr.travel >= RW || (null !== Wr.side ? xr(Wr.side) : Wr.isOnMiddle && Zr())
        },
        onPointerCancel: () => {
          Rr.current = null
        },
        children: [Er.map(((rr, Wr) => {
          const or = rr.sign > 0;
          return (0, vr.jsxs)("g", {
            children: [(0, vr.jsx)("line", {
              x1: Sr,
              y1: Sr,
              x2: rr.endX,
              y2: rr.endY,
              stroke: rr.colour,
              strokeOpacity: or ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, vr.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Wr,
              cx: rr.endX,
              cy: rr.endY,
              r: or ? VW : VW - 1,
              fill: rr.colour,
              fillOpacity: or ? 1 : .3,
              stroke: rr.colour,
              strokeWidth: or ? 0 : 1.5,
              children: (0, vr.jsx)("title", {
                children: `${dr("View from")} ${or?"+":"\u2212"}${rr.name}`
              })
            }), or && (0, vr.jsx)("text", {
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
          }, `${or?"+":"-"}${rr.name}`)
        })), (0, vr.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: Sr,
          cy: Sr,
          r: ZW,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, vr.jsx)("title", {
            children: dr("View from the opposite side")
          })
        })]
      })
    }

    function nW(rr) {
      var Wr, or, mr;
      const {
        chunkGridOrigin: xr,
        camera: Vr
      } = rr;
      if (null === xr) return;
      const Zr = [Vr.position.x, Vr.position.y, Vr.position.z],
        dr = [0, 2].map((rr => Math.floor((Zr[rr] + xr[rr]) / wr.c.Gn))),
        Rr = rr.chunkGridCentre;
      if (null !== Rr && Rr.every(((rr, Wr) => rr === dr[Wr]))) return;
      const nr = null === (Wr = null === (or = rr.chunkGrid) || void 0 === or ? void 0 : or.isVisible) || void 0 === Wr || Wr;
      null === (mr = rr.chunkGrid) || void 0 === mr || mr.dispose();
      const [Sr, Er] = [0, 2].map(((rr, Wr) => {
        const or = [];
        for (let mr = dr[Wr] - yr; mr <= dr[Wr] + yr + 1; mr++) or.push(mr * wr.c.Gn - xr[rr]);
        return or
      })), Br = -xr[1], Nr = [];
      for (const gr of Er) Nr.push([new Xr.l(Sr[0], Br, gr), new Xr.l(Sr[Sr.length - 1], Br, gr)]);
      for (const gr of Sr) Nr.push([new Xr.l(gr, Br, Er[0]), new Xr.l(gr, Br, Er[Er.length - 1])]);
      const Ur = Fr("Heatmap3DChunkGrid", {
        lines: Nr
      }, rr.xx);
      Ur.color = new gr.d(.45, .6, .78), Ur.nH = !1, Ur.isVisible = nr, rr.chunkGrid = Ur, rr.chunkGridCentre = dr, rr.needsRender = !0
    }

    function SW(rr, Wr, or, mr) {
      rr.DH("matrix", function(rr, Wr) {
        const or = new Float32Array(16 * Wr);
        for (let mr = 0; mr < Wr; mr++) {
          const Wr = 16 * mr;
          or[Wr] = 1, or[Wr + 5] = 1, or[Wr + 10] = 1, or[Wr + 12] = rr[3 * mr], or[Wr + 13] = rr[3 * mr + 1], or[Wr + 14] = rr[3 * mr + 2], or[Wr + 15] = 1
        }
        return or
      }(Wr, mr), 16, !0), rr.DH("color", or, 4, !0), rr.isVisible = mr > 0
    }

    function EW(rr) {
      const {
        camera: Wr,
        translucent: or
      } = rr, mr = [Wr.position.x, Wr.position.y, Wr.position.z], xr = rr.translucentSortedFrom;
      if (null !== xr && Math.hypot(mr[0] - xr[0], mr[1] - xr[1], mr[2] - xr[2]) < sr) return;
      rr.translucentSortedFrom = mr;
      const Vr = new Float64Array(or.count),
        Zr = new Uint32Array(or.count);
      for (let gr = 0; gr < or.count; gr++) {
        const rr = or.KE[3 * gr] - mr[0],
          Wr = or.KE[3 * gr + 1] - mr[1],
          xr = or.KE[3 * gr + 2] - mr[2];
        Vr[gr] = rr * rr + Wr * Wr + xr * xr, Zr[gr] = gr
      }
      Zr.sort(((rr, Wr) => Vr[Wr] - Vr[rr]));
      const dr = new Float32Array(3 * or.count),
        Rr = new Float32Array(4 * or.count);
      Zr.forEach(((rr, Wr) => {
        dr.set(or.KE.subarray(3 * rr, 3 * rr + 3), 3 * Wr), Rr.set(or.colours.subarray(4 * rr, 4 * rr + 4), 4 * Wr)
      })), SW(rr.translucentCells, dr, Rr, or.count), rr.needsRender = !0
    }

    function BW(rr, Wr) {
      const or = (or, mr, xr) => new Xr.l(0 === or ? rr[0] : Wr[0], 0 === mr ? rr[1] : Wr[1], 0 === xr ? rr[2] : Wr[2]),
        mr = [];
      for (const xr of [0, 1])
        for (const rr of [0, 1]) mr.push([or(0, xr, rr), or(1, xr, rr)], [or(xr, 0, rr), or(xr, 1, rr)], [or(xr, rr, 0), or(xr, rr, 1)]);
      return mr
    }

    function NW(rr) {
      return [Math.sin(rr.heading) * Math.cos(rr.pitch), -Math.sin(rr.pitch), Math.cos(rr.heading) * Math.cos(rr.pitch)]
    }

    function UW(rr) {
      return [Math.cos(rr), 0, -Math.sin(rr)]
    }

    function zW(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: rW,
        pitch: WW
      };
      const xr = [rr.max[0] - rr.min[0], rr.max[1] - rr.min[1], rr.max[2] - rr.min[2]],
        Vr = NW(mr),
        Zr = UW(mr.heading),
        dr = FW(Vr, Zr),
        Rr = Math.tan(or / 2),
        gr = Rr * Wr;
      let Xr = 1;
      for (const nr of [-xr[0] / 2, xr[0] / 2])
        for (const rr of [-xr[1] / 2, xr[1] / 2])
          for (const Wr of [-xr[2] / 2, xr[2] / 2]) {
            const or = [nr, rr, Wr],
              mr = QW(or, Vr);
            Xr = Math.max(Xr, Math.abs(QW(or, Zr)) / gr - mr, Math.abs(QW(or, dr)) / Rr - mr)
          }
      return {
        position: LW([rr.min[0] + xr[0] / 2, rr.min[1] + xr[1] / 2, rr.min[2] + xr[2] / 2], lW(Vr, -Xr * oW)),
        heading: mr.heading,
        pitch: mr.pitch
      }
    }

    function DW(rr, Wr, or) {
      const mr = KW(rr),
        xr = KW(or),
        Vr = LW(rr.position, lW(Wr, -1)),
        Zr = [0, 1, 2].reduce(((rr, Wr) => LW(rr, lW(xr[Wr], QW(Vr, mr[Wr])))), [0, 0, 0]);
      return {
        position: LW(Wr, Zr),
        heading: or.heading,
        pitch: or.pitch
      }
    }

    function pW(rr) {
      return lW(LW(rr.min, rr.max), .5)
    }

    function KW(rr) {
      const Wr = NW(rr),
        or = UW(rr.heading);
      return [Wr, or, FW(Wr, or)]
    }

    function LW(rr, Wr) {
      return [rr[0] + Wr[0], rr[1] + Wr[1], rr[2] + Wr[2]]
    }

    function lW(rr, Wr) {
      return [rr[0] * Wr, rr[1] * Wr, rr[2] * Wr]
    }

    function QW(rr, Wr) {
      return rr[0] * Wr[0] + rr[1] * Wr[1] + rr[2] * Wr[2]
    }

    function FW(rr, Wr) {
      return [rr[1] * Wr[2] - rr[2] * Wr[1], rr[2] * Wr[0] - rr[0] * Wr[2], rr[0] * Wr[1] - rr[1] * Wr[0]]
    }
  },
  40532: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Xr,
      e: () => mr,
      h: () => xr,
      i: () => Sr,
      k: () => nr,
      l: () => dr,
      p: () => Br,
      t: () => Nr,
      u: () => gr,
      y: () => Rr
    });
    const mr = Math.PI / 2 - .001,
      xr = .0066 * Math.PI / 180,
      Vr = 2 * Math.PI,
      Zr = 1e-9;

    function dr(rr, Wr) {
      Wr.heading = rr.heading, Wr.pitch = rr.pitch
    }

    function Rr(rr, Wr) {
      const or = Wr - rr;
      return or - Vr * Math.floor((or + Math.PI) / Vr)
    }

    function gr(rr) {
      if (!Number.isFinite(rr)) return rr;
      const Wr = rr - Vr * Math.floor(rr / Vr);
      return Wr < Vr ? Wr : 0
    }

    function Xr(rr, Wr) {
      return rr + Rr(rr, Wr)
    }

    function nr(rr) {
      return Math.max(-mr, Math.min(mr, rr))
    }

    function Sr(rr, Wr, or) {
      const mr = Math.cos(Wr);
      return or[0] = mr * Math.sin(rr), or[1] = -Math.sin(Wr), or[2] = mr * Math.cos(rr), or
    }

    function Er(rr, Wr, or, mr) {
      const xr = Math.sqrt(rr * rr + or * or);
      return xr < Zr && Math.abs(Wr) < Zr || (xr >= Zr && (mr.heading = Math.atan2(rr, or)), mr.pitch = nr(Math.atan2(-Wr, xr) + 0)), mr
    }

    function Br(rr, Wr) {
      return Er(rr[0], rr[1], rr[2], Wr)
    }

    function Nr(rr, Wr, or) {
      return Er(Wr[0] - rr[0], Wr[1] - rr[1], Wr[2] - rr[2], or)
    }
  },
  41851: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr
    });
    var mr = or(3903),
      xr = or(3911);

    function Vr() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Zr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vr;
      (0, xr.v)(mr.h.PointerLock, mr.l.Releasing, 0, 0, 0), rr()
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);