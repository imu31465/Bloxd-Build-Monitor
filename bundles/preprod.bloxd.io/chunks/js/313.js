export const id = 313;
export const ids = [313];
export const modules = {
  42125: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Io
    });
    gp(9052);
    var Zp = gp(64),
      Tp = gp(42133),
      zp = gp(42425),
      Op = gp(42560),
      Dp = gp(42625),
      ap = gp(42635),
      Bp = gp(42738),
      Ip = gp(42747),
      lp = gp(42311),
      bp = gp(42390),
      jp = gp(42751),
      qp = gp(42764),
      Cp = gp(42784);

    function ip(pp) {
      let op = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const gp = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Zp = [],
        Tp = pp.width || pp.size || 1,
        zp = pp.height || pp.size || 1,
        Op = pp.depth || pp.size || 1,
        Dp = pp.wrap || !1;
      let ap = void 0 === pp.topBaseAt ? 1 : pp.topBaseAt,
        Bp = void 0 === pp.bottomBaseAt ? 0 : pp.bottomBaseAt;
      ap = (ap + 4) % 4, Bp = (Bp + 4) % 4;
      let Ip = [2, 0, 3, 1][ap],
        jp = [2, 0, 1, 3][Bp],
        ip = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Dp) {
        op = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], ip = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let pp = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          gp = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const Zp = [17, 18, 19, 16],
          Tp = [22, 23, 20, 21];
        for (; Ip > 0;) pp.unshift(pp.pop()), Zp.unshift(Zp.pop()), Ip--;
        for (; jp > 0;) gp.unshift(gp.pop()), Tp.unshift(Tp.pop()), jp--;
        pp = pp.flat(), gp = gp.flat(), ip = ip.concat(pp).concat(gp), op.push(Zp[0], Zp[2], Zp[3], Zp[0], Zp[1], Zp[2]), op.push(Tp[0], Tp[2], Tp[3], Tp[0], Tp[1], Tp[2])
      }
      const Up = [Tp / 2, zp / 2, Op / 2],
        rp = ip.reduce(((pp, op, gp) => pp.concat(op * Up[gp % 3])), []),
        dp = 0 === pp.sideOrientation ? 0 : pp.sideOrientation || qp.e.DEFAULTSIDE,
        Vp = pp.faceUV || new Array(6),
        vp = pp.faceColors,
        Sp = [];
      for (let qp = 0; qp < 6; qp++) void 0 === Vp[qp] && (Vp[qp] = new lp.s(0, 0, 1, 1)), vp && void 0 === vp[qp] && (vp[qp] = new bp.c(1, 1, 1, 1));
      for (let lp = 0; lp < 6; lp++)
        if (Zp.push(Vp[lp].z, Cp.b ? 1 - Vp[lp].w : Vp[lp].w), Zp.push(Vp[lp].x, Cp.b ? 1 - Vp[lp].w : Vp[lp].w), Zp.push(Vp[lp].x, Cp.b ? 1 - Vp[lp].y : Vp[lp].y), Zp.push(Vp[lp].z, Cp.b ? 1 - Vp[lp].y : Vp[lp].y), vp)
          for (let pp = 0; pp < 4; pp++) Sp.push(vp[lp].r, vp[lp].g, vp[lp].b, vp[lp].a);
      qp.e._ComputeSides(dp, rp, op, gp, Zp, pp.frontUVs, pp.backUVs);
      const Rp = new qp.e;
      if (Rp.indices = op, Rp.positions = rp, Rp.normals = gp, Rp.uvs = Zp, vp) {
        const pp = dp === qp.e.DOUBLESIDE ? Sp.concat(Sp) : Sp;
        Rp.colors = pp
      }
      return Rp
    }

    function Up(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Zp = new jp.c(pp, gp);
      op.sideOrientation = jp.c._GetDefaultSideOrientation(op.sideOrientation), Zp._originalBuilderSideOrientation = op.sideOrientation;
      return ip(op).applyToMesh(Zp, op.updatable), Zp
    }
    let rp = !1;
    rp || (rp = !0, qp.e.CreateBox = ip, jp.c.CreateBox = function(pp, op) {
      return Up(pp, {
        size: op,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var dp = gp(42798),
      Vp = gp(42482),
      vp = gp(42162);

    function Sp(pp) {
      const op = [],
        gp = [],
        Zp = pp.lines,
        Tp = pp.colors,
        zp = [];
      let Op = 0;
      for (let ap = 0; ap < Zp.length; ap++) {
        const pp = Zp[ap];
        for (let Zp = 0; Zp < pp.length; Zp++) {
          const {
            x: Dp,
            y: Bp,
            z: Ip
          } = pp[Zp];
          if (gp.push(Dp, Bp, Ip), Tp) {
            const pp = Tp[ap],
              {
                r: op,
                g: gp,
                b: Op,
                a: Dp
              } = pp[Zp];
            zp.push(op, gp, Op, Dp)
          }
          Zp > 0 && (op.push(Op - 1), op.push(Op)), Op++
        }
      }
      const Dp = new qp.e;
      return Dp.indices = op, Dp.positions = gp, Tp && (Dp.colors = zp), Dp
    }

    function Rp(pp) {
      const op = pp.dashSize || 3,
        gp = pp.gapSize || 1,
        Zp = pp.dashNb || 200,
        Tp = pp.points,
        zp = [],
        Op = [],
        Dp = lp.r.Zero();
      let ap, Bp, Ip, bp = 0,
        jp = 0;
      for (Ip = 0; Ip < Tp.length - 1; Ip++) Tp[Ip + 1].subtractToRef(Tp[Ip], Dp), bp += Dp.length();
      const Cp = bp / Zp,
        ip = op * Cp / (op + gp);
      for (Ip = 0; Ip < Tp.length - 1; Ip++) {
        Tp[Ip + 1].subtractToRef(Tp[Ip], Dp), ap = Math.floor(Dp.length() / Cp), Dp.normalize();
        for (let pp = 0; pp < ap; pp++) Bp = Cp * pp, zp.push(Tp[Ip].x + Bp * Dp.x, Tp[Ip].y + Bp * Dp.y, Tp[Ip].z + Bp * Dp.z), zp.push(Tp[Ip].x + (Bp + ip) * Dp.x, Tp[Ip].y + (Bp + ip) * Dp.y, Tp[Ip].z + (Bp + ip) * Dp.z), Op.push(jp, jp + 1), jp += 2
      }
      const Up = new qp.e;
      return Up.positions = zp, Up.indices = Op, Up
    }

    function Fp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Zp = op.instance,
        Tp = op.lines,
        zp = op.colors;
      if (Zp) {
        const pp = Zp.getVerticesData(Vp.i.PositionKind);
        let op, gp;
        zp && (op = Zp.getVerticesData(Vp.i.ColorKind));
        let Op = 0,
          Dp = 0;
        for (let Zp = 0; Zp < Tp.length; Zp++) {
          const ap = Tp[Zp];
          for (let Tp = 0; Tp < ap.length; Tp++) pp[Op] = ap[Tp].x, pp[Op + 1] = ap[Tp].y, pp[Op + 2] = ap[Tp].z, zp && op && (gp = zp[Zp], op[Dp] = gp[Tp].r, op[Dp + 1] = gp[Tp].g, op[Dp + 2] = gp[Tp].b, op[Dp + 3] = gp[Tp].a, Dp += 4), Op += 3
        }
        return Zp.updateVerticesData(Vp.i.PositionKind, pp, !1, !1), zp && op && Zp.updateVerticesData(Vp.i.ColorKind, op, !1, !1), Zp.refreshBoundingInfo(), Zp
      }
      const Op = !!zp,
        Dp = new dp.e(pp, gp, null, void 0, void 0, Op, op.useVertexAlpha, op.material);
      return Sp(op).applyToMesh(Dp, op.updatable), Dp
    }

    function Ap(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Zp = op.colors ? [op.colors] : null;
      return Fp(pp, {
        lines: [op.points],
        updatable: op.updatable,
        instance: op.instance,
        colors: Zp,
        useVertexAlpha: op.useVertexAlpha,
        material: op.material
      }, gp)
    }

    function yp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Zp = op.points,
        Tp = op.instance,
        zp = op.gapSize || 1,
        Op = op.dashSize || 3;
      if (Tp) {
        const pp = pp => {
          const op = lp.r.Zero(),
            gp = pp.length / 6;
          let zp, Op, Dp, ap, Bp = 0,
            Ip = 0;
          for (Dp = 0; Dp < Zp.length - 1; Dp++) Zp[Dp + 1].subtractToRef(Zp[Dp], op), Bp += op.length();
          const bp = Bp / gp,
            jp = Tp._creationDataStorage.dashSize,
            qp = jp * bp / (jp + Tp._creationDataStorage.gapSize);
          for (Dp = 0; Dp < Zp.length - 1; Dp++)
            for (Zp[Dp + 1].subtractToRef(Zp[Dp], op), zp = Math.floor(op.length() / bp), op.normalize(), ap = 0; ap < zp && Ip < pp.length;) Op = bp * ap, pp[Ip] = Zp[Dp].x + Op * op.x, pp[Ip + 1] = Zp[Dp].y + Op * op.y, pp[Ip + 2] = Zp[Dp].z + Op * op.z, pp[Ip + 3] = Zp[Dp].x + (Op + qp) * op.x, pp[Ip + 4] = Zp[Dp].y + (Op + qp) * op.y, pp[Ip + 5] = Zp[Dp].z + (Op + qp) * op.z, Ip += 6, ap++;
          for (; Ip < pp.length;) pp[Ip] = Zp[Dp].x, pp[Ip + 1] = Zp[Dp].y, pp[Ip + 2] = Zp[Dp].z, Ip += 3
        };
        return (op.dashNb || op.dashSize || op.gapSize || op.useVertexAlpha || op.material) && vp.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), Tp.updateMeshPositions(pp, !1), Tp
      }
      const Dp = new dp.e(pp, gp, null, void 0, void 0, void 0, op.useVertexAlpha, op.material);
      return Rp(op).applyToMesh(Dp, op.updatable), Dp._creationDataStorage = new jp.h, Dp._creationDataStorage.dashSize = Op, Dp._creationDataStorage.gapSize = zp, Dp
    }
    let sp = !1;
    sp || (sp = !0, qp.e.CreateLineSystem = Sp, qp.e.CreateDashedLines = Rp, jp.c.CreateLines = function(pp, op) {
      return Ap(pp, {
        points: op,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, jp.c.CreateDashedLines = function(pp, op, gp, Zp, Tp) {
      return yp(pp, {
        points: op,
        dashSize: gp,
        gapSize: Zp,
        dashNb: Tp,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    gp(42812);
    var Jp = gp(421),
      Lp = gp(937),
      kp = gp(1521),
      Mp = gp(18),
      np = gp(5545),
      Xp = gp(1954),
      mp = gp(1875),
      Wp = gp(9050),
      cp = gp(9054),
      Gp = gp(42819),
      wp = gp(41542),
      Pp = gp(1620);
    const Hp = 1.2,
      Yp = .2,
      xp = new Set(["Escape", "KeyG"]),
      Qp = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Ep = "ArrowUp",
      hp = new Set([...Object.keys(Qp), Ep, "ArrowDown"]),
      tp = 32,
      ep = 1,
      fp = 10,
      Kp = "F4",
      Np = "Period",
      po = Math.PI / 2 - .001,
      oo = Math.PI / 6,
      go = Math.PI / 6,
      Zo = 1.08,
      To = [{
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
      zo = 24,
      Oo = 7,
      Do = 4,
      ao = .01,
      Bo = 4;

    function Io(pp) {
      let {
        heatmap: op,
        scale: gp,
        fullyOpaqueFrom: lp,
        bounds: bp,
        fitBounds: jp,
        schematic: qp,
        controls: Cp,
        onStepTime: ip,
        onShowAllTime: rp,
        onTogglePlaying: dp,
        getReadout: Vp = null
      } = pp;
      const {
        t: vp
      } = (0, kp.D)(), {
        clientEscMenuOptions: Sp
      } = (0, Mp.m)(["clientEscMenuOptions"]), Rp = (0, Zp.useRef)(null), Ap = (0, Zp.useRef)(null), yp = (0, Zp.useRef)(null), sp = (0, np.c)(Rp), [ep, oo] = (0, Zp.useState)(!1), [go, Zo] = (0, Zp.useState)(!1), [To, zo] = (0, Zp.useState)(!0), Oo = (0, Zp.useRef)(!1), [Do, Bo] = (0, Zp.useState)(!1), Io = go || !To && Do, [Ro, yo] = (0, Zp.useState)(!1), [so, Jo] = (0, Zp.useState)(!0), [Lo, ko] = (0, Zp.useState)(null), Mo = bp.min, [no, Xo] = (0, Zp.useState)(Mo);
      no[0] === Mo[0] && no[1] === Mo[1] && no[2] === Mo[2] || (Xo(Mo), null !== Lo && ko({
        ...Lo,
        position: Fo(Lo.position, Fo(no, Ao(Mo, -1)))
      }));
      const mo = (0, Zp.useMemo)((() => function(pp) {
          return [pp.max[0] - pp.min[0] + 1, pp.max[1] - pp.min[1] + 1, pp.max[2] - pp.min[2] + 1]
        }(bp)), [bp]),
        Wo = (0, Zp.useMemo)((() => function(pp, op) {
          const gp = [],
            Zp = [];
          for (const [Tp, zp] of Object.entries(pp.frequencies)) {
            const pp = Number(Tp);
            for (const [Tp, Op] of Object.entries(zp)) {
              const zp = Number(Tp);
              for (const [Tp, Dp] of Object.entries(Op)) Dp <= 0 || (gp.push(pp - op[0], zp - op[1], Number(Tp) - op[2]), Zp.push(Dp))
            }
          }
          return {
            positions: Int32Array.from(gp),
            values: Float64Array.from(Zp),
            count: Zp.length
          }
        }(op, Mo)), [op, Mo]),
        co = Hp * Sp.cameraFOV / 100,
        Go = sp.height > 0 ? sp.width / sp.height : 1,
        wo = (0, Zp.useMemo)((() => function(pp, op) {
          return {
            min: [pp.min[0] - op[0], pp.min[1] - op[1], pp.min[2] - op[2]],
            max: [pp.max[0] - op[0] + 1, pp.max[1] - op[1] + 1, pp.max[2] - op[2] + 1]
          }
        }(jp, Mo)), [jp, Mo]),
        Po = Vo(wo, Go, co),
        Ho = null !== Lo && void 0 !== Lo ? Lo : Po,
        uo = (0, Zp.useRef)({
          fittedView: Po,
          fieldOfView: co,
          mouseSensitivity: Sp.mouseSensitivity,
          canLock: To
        });
      uo.current = {
        fittedView: Po,
        fieldOfView: co,
        mouseSensitivity: Sp.mouseSensitivity,
        canLock: To
      };
      const Yo = (0, Zp.useMemo)((() => {
          if (!Io) return null;
          const pp = (pp, gp, Zp) => {
              var Tp, zp, Op;
              return null !== (Tp = null === (zp = op.frequencies[pp + Mo[0]]) || void 0 === zp || null === (Op = zp[gp + Mo[1]]) || void 0 === Op ? void 0 : Op[Zp + Mo[2]]) && void 0 !== Tp ? Tp : 0
            },
            Zp = function(pp, op, gp, Zp) {
              let Tp = 0,
                zp = 1 / 0;
              for (const lp of [0, 1, 2]) {
                if (0 === op[lp]) {
                  if (pp[lp] < 0 || pp[lp] > gp[lp]) return null;
                  continue
                }
                const Zp = (0 - pp[lp]) / op[lp],
                  Op = (gp[lp] - pp[lp]) / op[lp];
                Tp = Math.max(Tp, Math.min(Zp, Op)), zp = Math.min(zp, Math.max(Zp, Op))
              }
              if (Tp > zp) return null;
              const Op = [0, 1, 2].map((Zp => Math.min(gp[Zp] - 1, Math.max(0, Math.floor(pp[Zp] + op[Zp] * Tp))))),
                Dp = [0, 1, 2].map((pp => Math.sign(op[pp]))),
                ap = [0, 1, 2].map((gp => {
                  if (0 === Dp[gp]) return 1 / 0;
                  return ((Dp[gp] > 0 ? Op[gp] + 1 : Op[gp]) - pp[gp]) / op[gp]
                })),
                Bp = [0, 1, 2].map((pp => 0 === Dp[pp] ? 1 / 0 : Math.abs(1 / op[pp])));
              let Ip = null;
              for (;;) {
                const pp = Zp(Op[0], Op[1], Op[2]);
                if (pp >= 1) return Op;
                pp > 0 && (Ip = [Op[0], Op[1], Op[2]]);
                const op = ap[0] < ap[1] ? ap[0] < ap[2] ? 0 : 2 : ap[1] < ap[2] ? 1 : 2;
                if (ap[op] > zp) return Ip;
                if (Op[op] += Dp[op], ap[op] += Bp[op], Op[op] < 0 || Op[op] >= gp[op]) return Ip
              }
            }(Ho.position, Uo(Ho), mo, ((op, Zp, Tp) => (0, Wp.v)(pp(op, Zp, Tp), gp, lp)));
          return null === Zp ? null : {
            x: Zp[0] + Mo[0],
            y: Zp[1] + Mo[1],
            z: Zp[2] + Mo[2],
            value: pp(Zp[0], Zp[1], Zp[2])
          }
        }), [Io, op, Mo, Ho, mo, gp, lp]),
        {
          keyHandlers: xo
        } = (0, cp.g)({
          isEnabled: Io,
          claimedKeyCodes: hp,
          Dq: pp => {
            ko((op => function(pp, op) {
              const gp = [Math.sin(pp.heading), 0, Math.cos(pp.heading)],
                Zp = Fo(Fo(Ao(gp, op.forward), Ao(ro(pp.heading), op.right)), [0, op.up, 0]);
              return {
                ...pp,
                position: Fo(pp.position, Zp)
              }
            }(null !== op && void 0 !== op ? op : uo.current.fittedView, pp)))
          },
          onZoomChange: yo
        });
      (0, Zp.useEffect)((() => {
        const pp = Ap.current;
        if (!pp) return;
        let op;
        try {
          op = function(pp, op) {
            const gp = new Tp.c(pp, !0, {
                stencil: !1
              }, !0),
              Zp = new zp.e(gp),
              [lp, bp, jp] = Wp.L;
            Zp.clearColor = new Bp.e(lp / 255, bp / 255, jp / 255, 1);
            const qp = new Op.e("Heatmap3DCamera", Ip.j.Zero(), Zp);
            qp.fov = op, qp.minZ = .05;
            const Cp = new Dp.c("Heatmap3DLight", new Ip.j(.4, 1, -.6), Zp);
            Cp.diffuse = Bp.c.White(), Cp.groundColor = Bp.c.Black(), Cp.specular = Bp.c.Black();
            const ip = new ap.e("Heatmap3DCellMaterial", Zp);
            ip.diffuseColor = new Bp.c(.4, .4, .4), ip.emissiveColor = new Bp.c(.62, .62, .62), ip.specularColor = Bp.c.Black();
            const rp = Up("Heatmap3DCells", {
              size: 1
            }, Zp);
            rp.material = ip, rp.rG = !1, rp.sG = !0, rp.isVisible = !1;
            const dp = Up("Heatmap3DTranslucentCells", {
              size: 1
            }, Zp);
            dp.material = ip, dp.hasVertexAlpha = !0, dp.rG = !1, dp.sG = !0, dp.isVisible = !1;
            const Vp = new ap.e("Heatmap3DSchematicMaterial", Zp);
            Vp.diffuseColor = new Bp.c(.6, .6, .6), Vp.emissiveColor = new Bp.c(.4, .4, .4), Vp.specularColor = Bp.c.Black();
            const vp = Up("Heatmap3DSchematicBlocks", {
              size: 1
            }, Zp);
            vp.material = Vp, vp.rG = !1, vp.sG = !0, vp.isVisible = !1;
            const Sp = Fp("Heatmap3DTarget", {
              lines: io([-.52, -.52, -.52], [.52, .52, .52])
            }, Zp);
            return Sp.color = new Bp.c(.06, .14, .23), Sp.renderingGroupId = 1, Sp.rG = !1, Sp.isVisible = !1, {
              engine: gp,
              ip: Zp,
              camera: qp,
              cells: rp,
              translucentCells: dp,
              translucent: {
                Tj: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: vp,
              targetOutline: Sp,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: op,
              needsRender: !0
            }
          }(pp, uo.current.fieldOfView)
        } catch (gp) {
          return console.error("Failed to start the 3D heatmap", gp), void oo(!0)
        }
        return yp.current = op, op.engine.runRenderLoop((() => {
          const pp = op.camera;
          pp.fov !== op.targetFieldOfView && (pp.fov += (op.targetFieldOfView - pp.fov) * (pp.fov > op.targetFieldOfView ? .3 : .2), Math.abs(op.targetFieldOfView - pp.fov) < 5e-4 && (pp.fov = op.targetFieldOfView), op.needsRender = !0), op.needsRender && (op.ip.render(), op.needsRender = !op.ip.isReady() || !op.engine.areAllEffectsReady())
        })), () => {
          yp.current = null, op.engine.dispose()
        }
      }), []), (0, Zp.useEffect)((() => {
        const pp = Ap.current;
        if (!pp) return;
        const op = () => {
            Oo.current = !1, Zo(document.pointerLockElement === pp)
          },
          gp = () => {
            Oo.current && (Oo.current = !1, zo(!1))
          },
          Zp = op => {
            const gp = !uo.current.canLock && document.activeElement === pp && 0 !== (1 & op.buttons);
            if (document.pointerLockElement !== pp && !gp) return;
            const Zp = uo.current.mouseSensitivity * wp.h;
            ko((pp => function(pp, op, gp) {
              const Zp = 2 * Math.PI;
              return {
                ...pp,
                heading: ((pp.heading + op) % Zp + Zp) % Zp,
                pitch: Math.max(-po, Math.min(po, pp.pitch + gp))
              }
            }(null !== pp && void 0 !== pp ? pp : uo.current.fittedView, op.movementX * Zp, op.movementY * Zp)))
          };
        return document.addEventListener("pointerlockchange", op), document.addEventListener("pointerlockerror", gp), document.addEventListener("pointermove", Zp), () => {
          document.removeEventListener("pointerlockchange", op), document.removeEventListener("pointerlockerror", gp), document.removeEventListener("pointermove", Zp), document.pointerLockElement === pp && (0, Gp.b)()
        }
      }), []), (0, Zp.useEffect)((() => {
        const pp = yp.current;
        null !== pp && 0 !== sp.width && 0 !== sp.height && (pp.engine.resize(), pp.needsRender = !0)
      }), [sp.width, sp.height]), (0, Zp.useEffect)((() => {
        const pp = yp.current;
        null !== pp && (pp.targetFieldOfView = co * (Ro ? Yp : 1))
      }), [co, Ro]), (0, Zp.useEffect)((() => {
        const pp = yp.current;
        null !== pp && function(pp, op, gp, Zp) {
          const Tp = [],
            zp = [],
            Op = [],
            Dp = [];
          for (let ap = 0; ap < op.count; ap++) {
            const pp = op.values[ap],
              Bp = (0, Wp.v)(pp, gp, Zp);
            if (Bp <= 0) continue;
            const [Ip, lp, bp] = (0, Wp.m)((0, Wp.E)(pp, gp)), jp = Bp >= 1;
            (jp ? Tp : Op).push(op.positions[3 * ap] + .5, op.positions[3 * ap + 1] + .5, op.positions[3 * ap + 2] + .5), (jp ? zp : Dp).push(Ip / 255, lp / 255, bp / 255, Bp)
          }
          qo(pp.cells, Float32Array.from(Tp), Float32Array.from(zp), zp.length / 4), pp.translucent = {
            Tj: Float32Array.from(Op),
            colours: Float32Array.from(Dp),
            count: Dp.length / 4
          }, pp.translucentSortedFrom = null, Co(pp), pp.needsRender = !0
        }(pp, Wo, gp, lp)
      }), [Wo, gp, lp]), (0, Zp.useEffect)((() => {
        const pp = yp.current;
        null !== pp && function(pp, op) {
          pp.chunkGridOrigin = op, pp.chunkGridCentre = null, jo(pp)
        }(pp, bp.min)
      }), [bp]), (0, Zp.useEffect)((() => {
        const pp = yp.current;
        null !== pp && function(pp, op, gp) {
          const Zp = [],
            Tp = [];
          if (null !== op) {
            const {
              positions: pp,
              colours: zp,
              count: Op
            } = op.surface;
            for (let op = 0; op < Op; op++) {
              const Op = [pp[3 * op], pp[3 * op + 1], pp[3 * op + 2]];
              [0, 1, 2].every((pp => Op[pp] >= gp.min[pp] - tp && Op[pp] <= gp.max[pp] + tp)) && (Zp.push(Op[0] - gp.min[0] + .5, Op[1] - gp.min[1] + .5, Op[2] - gp.min[2] + .5), Tp.push(zp[3 * op] / 255, zp[3 * op + 1] / 255, zp[3 * op + 2] / 255, 1))
            }
          }
          qo(pp.schematicBlocks, Float32Array.from(Zp), Float32Array.from(Tp), Tp.length / 4), pp.needsRender = !0
        }(pp, qp, bp)
      }), [qp, bp]), (0, Zp.useEffect)((() => {
        const pp = yp.current;
        null !== pp && null !== pp.chunkGrid && (pp.chunkGrid.isVisible = so, pp.needsRender = !0)
      }), [so, bp]), (0, Zp.useEffect)((() => {
        const pp = yp.current;
        null !== pp && function(pp, op, gp) {
          const {
            camera: Zp
          } = pp;
          Zp.position.set(op.position[0], op.position[1], op.position[2]), Zp.rotation.set(op.pitch, op.heading, 0);
          const Tp = (fp + 1) * Lp.e.dl * Math.sqrt(3);
          Zp.maxZ = Math.max(Tp, Math.hypot(...Fo(op.position, Ao(So({
            min: [0, 0, 0],
            max: gp
          }), -1))) + 2 * Math.hypot(...gp)), jo(pp), Co(pp), pp.needsRender = !0
        }(pp, Ho, mo)
      }), [Ho, mo]), (0, Zp.useEffect)((() => {
        const pp = yp.current;
        null !== pp && (pp.targetOutline.isVisible = null !== Yo, null !== Yo && pp.targetOutline.position.set(Yo.x - Mo[0] + .5, Yo.y - Mo[1] + .5, Yo.z - Mo[2] + .5), pp.needsRender = !0)
      }), [Yo, Mo]);
      return (0, Pp.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Rp,
        children: [(0, Pp.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Ap,
          style: {
            width: `${sp.width}px`,
            height: `${sp.height}px`
          },
          tabIndex: 0,
          "aria-label": vp("3D heatmap"),
          onClick: () => {
            const pp = Ap.current;
            if (null === pp) return;
            if (pp.focus({
                preventScroll: !0
              }), go || !To) return;
            const op = pp.requestPointerLock();
            op instanceof Promise ? op.catch((pp => {
              pp instanceof DOMException && ("WrongDocumentError" === pp.name || "NotSupportedError" === pp.name) && zo(!1)
            })) : Oo.current = !0
          },
          ...xo,
          onKeyDown: pp => {
            if (Io && xp.has(pp.code)) return pp.preventDefault(), void(() => {
              const pp = Ap.current;
              null !== pp && document.pointerLockElement === pp ? (0, Gp.b)() : null === pp || void 0 === pp || pp.blur()
            })();
            const op = Qp[pp.code];
            return Io && void 0 !== op ? (pp.preventDefault(), void ip(op)) : Io && (0, cp.c)("replayPlayPause", pp.code) && !(0, cp.c)("Zoom", pp.code) ? (pp.preventDefault(), void(pp.repeat || dp())) : Io && pp.code === Ep ? (pp.preventDefault(), void rp()) : Io && pp.code === Np ? (pp.preventDefault(), void ko(null)) : Io && pp.code === Kp ? (pp.preventDefault(), void Jo((pp => !pp))) : void xo.onKeyDown(pp)
          },
          onFocus: () => {
            Bo(!0)
          },
          onBlur: () => {
            Bo(!1), xo.onBlur()
          }
        }), ep && (0, Pp.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: vp("3D view isn't available in this browser.")
        }), Io && (0, Pp.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Pp.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: Ho.position.map(((pp, op) => (pp + Mo[op]).toFixed(2))).join(" ")
        }), so && (0, Pp.jsx)(bo, {
          heading: Ho.heading,
          pitch: Ho.pitch,
          onViewFrom: pp => {
            const op = Ao(pp, -1),
              gp = 0 === op[1] ? {
                heading: Math.atan2(op[0], op[2]),
                pitch: 0
              } : {
                heading: Ho.heading,
                pitch: op[1] < 0 ? po : -po
              };
            ko(Vo(wo, Go, co, gp))
          },
          onTurn: (pp, op) => {
            ko((gp => function(pp, op, gp, Zp) {
              return vo(pp, op, {
                heading: pp.heading + gp * ao,
                pitch: Math.max(-po, Math.min(po, pp.pitch + Zp * ao))
              })
            }(null !== gp && void 0 !== gp ? gp : uo.current.fittedView, So(wo), pp, op)))
          },
          onFlip: () => {
            ko((pp => function(pp, op) {
              return vo(pp, op, {
                heading: pp.heading + Math.PI,
                pitch: -pp.pitch
              })
            }(null !== pp && void 0 !== pp ? pp : uo.current.fittedView, So(wo))))
          }
        }), null !== Yo && (0, Pp.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Vp ? vp("studio:heatmapBlockReadout", {
            x: Yo.x,
            y: Yo.y,
            z: Yo.z,
            count: (0, Jp.H)(Yo.value)
          }) : Vp(Yo.x, Yo.y, Yo.z, Yo.value)
        }), (0, Pp.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Cp, (0, Pp.jsx)(Xp.Y, {
            active: null === Lo,
            onClick: () => {
              ko(null)
            },
            children: (0, Pp.jsx)(mp.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function bo(pp) {
      let {
        heading: op,
        pitch: gp,
        onViewFrom: Tp,
        onTurn: zp,
        onFlip: Op
      } = pp;
      const {
        t: Dp
      } = (0, kp.D)(), ap = (0, Zp.useRef)(null), Bp = Uo({
        heading: op,
        pitch: gp
      }), Ip = ro(op), lp = so(Bp, Ip), bp = zo + Oo + 2, jp = To.flatMap((pp => [1, -1].map((op => {
        const gp = Ao(pp.direction, op);
        return {
          ...pp,
          sign: op,
          direction: gp,
          endX: bp + yo(gp, Ip) * zo,
          endY: bp - yo(gp, lp) * zo,
          depth: yo(gp, Bp)
        }
      })))).sort(((pp, op) => op.depth - pp.depth));
      return (0, Pp.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * bp,
        height: 2 * bp,
        "aria-hidden": !0,
        onPointerDown: pp => {
          var op, gp;
          pp.currentTarget.setPointerCapture(pp.pointerId);
          const Zp = pp.target,
            Tp = Zp.getAttribute("data-end");
          ap.current = {
            pointerId: pp.pointerId,
            x: pp.clientX,
            y: pp.clientY,
            travel: 0,
            side: null === Tp ? null : null !== (op = null === (gp = jp[Number(Tp)]) || void 0 === gp ? void 0 : gp.direction) && void 0 !== op ? op : null,
            isOnMiddle: Zp.hasAttribute("data-middle")
          }
        },
        onPointerMove: pp => {
          const op = ap.current;
          if (null === op || op.pointerId !== pp.pointerId) return;
          const gp = pp.clientX - op.x,
            Zp = pp.clientY - op.y;
          op.x = pp.clientX, op.y = pp.clientY, op.travel += Math.abs(gp) + Math.abs(Zp), op.travel >= Bo && zp(gp, Zp)
        },
        onPointerUp: pp => {
          const op = ap.current;
          ap.current = null, null === op || op.pointerId !== pp.pointerId || op.travel >= Bo || (null !== op.side ? Tp(op.side) : op.isOnMiddle && Op())
        },
        onPointerCancel: () => {
          ap.current = null
        },
        children: [jp.map(((pp, op) => {
          const gp = pp.sign > 0;
          return (0, Pp.jsxs)("g", {
            children: [(0, Pp.jsx)("line", {
              x1: bp,
              y1: bp,
              x2: pp.endX,
              y2: pp.endY,
              stroke: pp.colour,
              strokeOpacity: gp ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Pp.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": op,
              cx: pp.endX,
              cy: pp.endY,
              r: gp ? Oo : Oo - 1,
              fill: pp.colour,
              fillOpacity: gp ? 1 : .3,
              stroke: pp.colour,
              strokeWidth: gp ? 0 : 1.5,
              children: (0, Pp.jsx)("title", {
                children: `${Dp("View from")} ${gp?"+":"\u2212"}${pp.name}`
              })
            }), gp && (0, Pp.jsx)("text", {
              pointerEvents: "none",
              x: pp.endX,
              y: pp.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: pp.name
            })]
          }, `${gp?"+":"-"}${pp.name}`)
        })), (0, Pp.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: bp,
          cy: bp,
          r: Do,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Pp.jsx)("title", {
            children: Dp("View from the opposite side")
          })
        })]
      })
    }

    function jo(pp) {
      var op, gp, Zp;
      const {
        chunkGridOrigin: Tp,
        camera: zp
      } = pp;
      if (null === Tp) return;
      const Op = [zp.position.x, zp.position.y, zp.position.z],
        Dp = [0, 2].map((pp => Math.floor((Op[pp] + Tp[pp]) / Lp.e.dl))),
        ap = pp.chunkGridCentre;
      if (null !== ap && ap.every(((pp, op) => pp === Dp[op]))) return;
      const lp = null === (op = null === (gp = pp.chunkGrid) || void 0 === gp ? void 0 : gp.isVisible) || void 0 === op || op;
      null === (Zp = pp.chunkGrid) || void 0 === Zp || Zp.dispose();
      const [bp, jp] = [0, 2].map(((pp, op) => {
        const gp = [];
        for (let Zp = Dp[op] - fp; Zp <= Dp[op] + fp + 1; Zp++) gp.push(Zp * Lp.e.dl - Tp[pp]);
        return gp
      })), qp = -Tp[1], Cp = [];
      for (const Bp of jp) Cp.push([new Ip.j(bp[0], qp, Bp), new Ip.j(bp[bp.length - 1], qp, Bp)]);
      for (const Bp of bp) Cp.push([new Ip.j(Bp, qp, jp[0]), new Ip.j(Bp, qp, jp[jp.length - 1])]);
      const ip = Fp("Heatmap3DChunkGrid", {
        lines: Cp
      }, pp.ip);
      ip.color = new Bp.c(.45, .6, .78), ip.rG = !1, ip.isVisible = lp, pp.chunkGrid = ip, pp.chunkGridCentre = Dp, pp.needsRender = !0
    }

    function qo(pp, op, gp, Zp) {
      pp.nG("matrix", function(pp, op) {
        const gp = new Float32Array(16 * op);
        for (let Zp = 0; Zp < op; Zp++) {
          const op = 16 * Zp;
          gp[op] = 1, gp[op + 5] = 1, gp[op + 10] = 1, gp[op + 12] = pp[3 * Zp], gp[op + 13] = pp[3 * Zp + 1], gp[op + 14] = pp[3 * Zp + 2], gp[op + 15] = 1
        }
        return gp
      }(op, Zp), 16, !0), pp.nG("color", gp, 4, !0), pp.isVisible = Zp > 0
    }

    function Co(pp) {
      const {
        camera: op,
        translucent: gp
      } = pp, Zp = [op.position.x, op.position.y, op.position.z], Tp = pp.translucentSortedFrom;
      if (null !== Tp && Math.hypot(Zp[0] - Tp[0], Zp[1] - Tp[1], Zp[2] - Tp[2]) < ep) return;
      pp.translucentSortedFrom = Zp;
      const zp = new Float64Array(gp.count),
        Op = new Uint32Array(gp.count);
      for (let Bp = 0; Bp < gp.count; Bp++) {
        const pp = gp.Tj[3 * Bp] - Zp[0],
          op = gp.Tj[3 * Bp + 1] - Zp[1],
          Tp = gp.Tj[3 * Bp + 2] - Zp[2];
        zp[Bp] = pp * pp + op * op + Tp * Tp, Op[Bp] = Bp
      }
      Op.sort(((pp, op) => zp[op] - zp[pp]));
      const Dp = new Float32Array(3 * gp.count),
        ap = new Float32Array(4 * gp.count);
      Op.forEach(((pp, op) => {
        Dp.set(gp.Tj.subarray(3 * pp, 3 * pp + 3), 3 * op), ap.set(gp.colours.subarray(4 * pp, 4 * pp + 4), 4 * op)
      })), qo(pp.translucentCells, Dp, ap, gp.count), pp.needsRender = !0
    }

    function io(pp, op) {
      const gp = (gp, Zp, Tp) => new Ip.j(0 === gp ? pp[0] : op[0], 0 === Zp ? pp[1] : op[1], 0 === Tp ? pp[2] : op[2]),
        Zp = [];
      for (const Tp of [0, 1])
        for (const pp of [0, 1]) Zp.push([gp(0, Tp, pp), gp(1, Tp, pp)], [gp(Tp, 0, pp), gp(Tp, 1, pp)], [gp(Tp, pp, 0), gp(Tp, pp, 1)]);
      return Zp
    }

    function Uo(pp) {
      return [Math.sin(pp.heading) * Math.cos(pp.pitch), -Math.sin(pp.pitch), Math.cos(pp.heading) * Math.cos(pp.pitch)]
    }

    function ro(pp) {
      return [Math.cos(pp), 0, -Math.sin(pp)]
    }

    function Vo(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: oo,
        pitch: go
      };
      const Tp = [pp.max[0] - pp.min[0], pp.max[1] - pp.min[1], pp.max[2] - pp.min[2]],
        zp = Uo(Zp),
        Op = ro(Zp.heading),
        Dp = so(zp, Op),
        ap = Math.tan(gp / 2),
        Bp = ap * op;
      let Ip = 1;
      for (const lp of [-Tp[0] / 2, Tp[0] / 2])
        for (const pp of [-Tp[1] / 2, Tp[1] / 2])
          for (const op of [-Tp[2] / 2, Tp[2] / 2]) {
            const gp = [lp, pp, op],
              Zp = yo(gp, zp);
            Ip = Math.max(Ip, Math.abs(yo(gp, Op)) / Bp - Zp, Math.abs(yo(gp, Dp)) / ap - Zp)
          }
      return {
        position: Fo([pp.min[0] + Tp[0] / 2, pp.min[1] + Tp[1] / 2, pp.min[2] + Tp[2] / 2], Ao(zp, -Ip * Zo)),
        heading: Zp.heading,
        pitch: Zp.pitch
      }
    }

    function vo(pp, op, gp) {
      const Zp = Ro(pp),
        Tp = Ro(gp),
        zp = Fo(pp.position, Ao(op, -1)),
        Op = [0, 1, 2].reduce(((pp, op) => Fo(pp, Ao(Tp[op], yo(zp, Zp[op])))), [0, 0, 0]);
      return {
        position: Fo(op, Op),
        heading: gp.heading,
        pitch: gp.pitch
      }
    }

    function So(pp) {
      return Ao(Fo(pp.min, pp.max), .5)
    }

    function Ro(pp) {
      const op = Uo(pp),
        gp = ro(pp.heading);
      return [op, gp, so(op, gp)]
    }

    function Fo(pp, op) {
      return [pp[0] + op[0], pp[1] + op[1], pp[2] + op[2]]
    }

    function Ao(pp, op) {
      return [pp[0] * op, pp[1] * op, pp[2] * op]
    }

    function yo(pp, op) {
      return pp[0] * op[0] + pp[1] * op[1] + pp[2] * op[2]
    }

    function so(pp, op) {
      return [pp[1] * op[2] - pp[2] * op[1], pp[2] * op[0] - pp[0] * op[2], pp[0] * op[1] - pp[1] * op[0]]
    }
  },
  41542: (pp, op, gp) => {
    gp.d(op, {
      A: () => Bp,
      B: () => ap,
      C: () => Ip,
      e: () => Zp,
      h: () => Tp,
      l: () => bp,
      n: () => lp,
      r: () => Dp,
      t: () => qp,
      w: () => Cp
    });
    const Zp = Math.PI / 2 - .001,
      Tp = .0066 * Math.PI / 180,
      zp = 2 * Math.PI,
      Op = 1e-9;

    function Dp(pp, op) {
      op.heading = pp.heading, op.pitch = pp.pitch
    }

    function ap(pp, op) {
      const gp = op - pp;
      return gp - zp * Math.floor((gp + Math.PI) / zp)
    }

    function Bp(pp) {
      if (!Number.isFinite(pp)) return pp;
      const op = pp - zp * Math.floor(pp / zp);
      return op < zp ? op : 0
    }

    function Ip(pp, op) {
      return pp + ap(pp, op)
    }

    function lp(pp) {
      return Math.max(-Zp, Math.min(Zp, pp))
    }

    function bp(pp, op, gp) {
      const Zp = Math.cos(op);
      return gp[0] = Zp * Math.sin(pp), gp[1] = -Math.sin(op), gp[2] = Zp * Math.cos(pp), gp
    }

    function jp(pp, op, gp, Zp) {
      const Tp = Math.sqrt(pp * pp + gp * gp);
      return Tp < Op && Math.abs(op) < Op || (Tp >= Op && (Zp.heading = Math.atan2(pp, gp)), Zp.pitch = lp(Math.atan2(-op, Tp) + 0)), Zp
    }

    function qp(pp, op) {
      return jp(pp[0], pp[1], pp[2], op)
    }

    function Cp(pp, op, gp) {
      return jp(op[0] - pp[0], op[1] - pp[1], op[2] - pp[2], gp)
    }
  },
  42819: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(4213),
      Tp = gp(4220);

    function zp() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Op() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zp;
      (0, Tp.u)(Zp.f.PointerLock, Zp.h.Releasing, 0, 0, 0), pp()
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);