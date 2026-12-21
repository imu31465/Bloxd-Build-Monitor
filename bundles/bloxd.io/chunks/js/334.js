export const id = 334;
export const ids = [334];
export const modules = {
  43157: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => UR
    });
    jk(9481);
    var rk = jk(76),
      Yk = jk(43159),
      Qk = jk(43413),
      wk = jk(43547),
      Tk = jk(43583),
      ck = jk(43588),
      yk = jk(43684),
      Uk = jk(43688),
      Ak = jk(43312),
      Ck = jk(43378),
      Ek = jk(43696),
      Gk = jk(43711),
      Lk = jk(43729);

    function Dk(kk) {
      let Rk = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const jk = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        rk = [],
        Yk = kk.width || kk.size || 1,
        Qk = kk.height || kk.size || 1,
        wk = kk.depth || kk.size || 1,
        Tk = kk.wrap || !1;
      let ck = void 0 === kk.topBaseAt ? 1 : kk.topBaseAt,
        yk = void 0 === kk.bottomBaseAt ? 0 : kk.bottomBaseAt;
      ck = (ck + 4) % 4, yk = (yk + 4) % 4;
      let Uk = [2, 0, 3, 1][ck],
        Ek = [2, 0, 1, 3][yk],
        Dk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Tk) {
        Rk = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Dk = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let kk = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          jk = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const rk = [17, 18, 19, 16],
          Yk = [22, 23, 20, 21];
        for (; Uk > 0;) kk.unshift(kk.pop()), rk.unshift(rk.pop()), Uk--;
        for (; Ek > 0;) jk.unshift(jk.pop()), Yk.unshift(Yk.pop()), Ek--;
        kk = kk.flat(), jk = jk.flat(), Dk = Dk.concat(kk).concat(jk), Rk.push(rk[0], rk[2], rk[3], rk[0], rk[1], rk[2]), Rk.push(Yk[0], Yk[2], Yk[3], Yk[0], Yk[1], Yk[2])
      }
      const bk = [Yk / 2, Qk / 2, wk / 2],
        Bk = Dk.reduce(((kk, Rk, jk) => kk.concat(Rk * bk[jk % 3])), []),
        Ik = 0 === kk.sideOrientation ? 0 : kk.sideOrientation || Gk.c.DEFAULTSIDE,
        dk = kk.faceUV || new Array(6),
        lk = kk.faceColors,
        Sk = [];
      for (let Gk = 0; Gk < 6; Gk++) void 0 === dk[Gk] && (dk[Gk] = new Ak.t(0, 0, 1, 1)), lk && void 0 === lk[Gk] && (lk[Gk] = new Ck.e(1, 1, 1, 1));
      for (let Ak = 0; Ak < 6; Ak++)
        if (rk.push(dk[Ak].z, Lk.d ? 1 - dk[Ak].w : dk[Ak].w), rk.push(dk[Ak].x, Lk.d ? 1 - dk[Ak].w : dk[Ak].w), rk.push(dk[Ak].x, Lk.d ? 1 - dk[Ak].y : dk[Ak].y), rk.push(dk[Ak].z, Lk.d ? 1 - dk[Ak].y : dk[Ak].y), lk)
          for (let kk = 0; kk < 4; kk++) Sk.push(lk[Ak].r, lk[Ak].g, lk[Ak].b, lk[Ak].a);
      Gk.c._ComputeSides(Ik, Bk, Rk, jk, rk, kk.frontUVs, kk.backUVs);
      const qk = new Gk.c;
      if (qk.indices = Rk, qk.positions = Bk, qk.normals = jk, qk.uvs = rk, lk) {
        const kk = Ik === Gk.c.DOUBLESIDE ? Sk.concat(Sk) : Sk;
        qk.colors = kk
      }
      return qk
    }

    function bk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const rk = new Ek.b(kk, jk);
      Rk.sideOrientation = Ek.b._GetDefaultSideOrientation(Rk.sideOrientation), rk._originalBuilderSideOrientation = Rk.sideOrientation;
      return Dk(Rk).applyToMesh(rk, Rk.updatable), rk
    }
    let Bk = !1;
    Bk || (Bk = !0, Gk.c.CreateBox = Dk, Ek.b.CreateBox = function(kk, Rk) {
      return bk(kk, {
        size: Rk,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var Ik = jk(43750),
      dk = jk(43466),
      lk = jk(43185);

    function Sk(kk) {
      const Rk = [],
        jk = [],
        rk = kk.lines,
        Yk = kk.colors,
        Qk = [];
      let wk = 0;
      for (let ck = 0; ck < rk.length; ck++) {
        const kk = rk[ck];
        for (let rk = 0; rk < kk.length; rk++) {
          const {
            x: Tk,
            y: yk,
            z: Uk
          } = kk[rk];
          if (jk.push(Tk, yk, Uk), Yk) {
            const kk = Yk[ck],
              {
                r: Rk,
                g: jk,
                b: wk,
                a: Tk
              } = kk[rk];
            Qk.push(Rk, jk, wk, Tk)
          }
          rk > 0 && (Rk.push(wk - 1), Rk.push(wk)), wk++
        }
      }
      const Tk = new Gk.c;
      return Tk.indices = Rk, Tk.positions = jk, Yk && (Tk.colors = Qk), Tk
    }

    function qk(kk) {
      const Rk = kk.dashSize || 3,
        jk = kk.gapSize || 1,
        rk = kk.dashNb || 200,
        Yk = kk.points,
        Qk = [],
        wk = [],
        Tk = Ak.q.Zero();
      let ck, yk, Uk, Ck = 0,
        Ek = 0;
      for (Uk = 0; Uk < Yk.length - 1; Uk++) Yk[Uk + 1].subtractToRef(Yk[Uk], Tk), Ck += Tk.length();
      const Lk = Ck / rk,
        Dk = Rk * Lk / (Rk + jk);
      for (Uk = 0; Uk < Yk.length - 1; Uk++) {
        Yk[Uk + 1].subtractToRef(Yk[Uk], Tk), ck = Math.floor(Tk.length() / Lk), Tk.normalize();
        for (let kk = 0; kk < ck; kk++) yk = Lk * kk, Qk.push(Yk[Uk].x + yk * Tk.x, Yk[Uk].y + yk * Tk.y, Yk[Uk].z + yk * Tk.z), Qk.push(Yk[Uk].x + (yk + Dk) * Tk.x, Yk[Uk].y + (yk + Dk) * Tk.y, Yk[Uk].z + (yk + Dk) * Tk.z), wk.push(Ek, Ek + 1), Ek += 2
      }
      const bk = new Gk.c;
      return bk.positions = Qk, bk.indices = wk, bk
    }

    function nk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const rk = Rk.instance,
        Yk = Rk.lines,
        Qk = Rk.colors;
      if (rk) {
        const kk = rk.getVerticesData(dk.i.PositionKind);
        let Rk, jk;
        Qk && (Rk = rk.getVerticesData(dk.i.ColorKind));
        let wk = 0,
          Tk = 0;
        for (let rk = 0; rk < Yk.length; rk++) {
          const ck = Yk[rk];
          for (let Yk = 0; Yk < ck.length; Yk++) kk[wk] = ck[Yk].x, kk[wk + 1] = ck[Yk].y, kk[wk + 2] = ck[Yk].z, Qk && Rk && (jk = Qk[rk], Rk[Tk] = jk[Yk].r, Rk[Tk + 1] = jk[Yk].g, Rk[Tk + 2] = jk[Yk].b, Rk[Tk + 3] = jk[Yk].a, Tk += 4), wk += 3
        }
        return rk.updateVerticesData(dk.i.PositionKind, kk, !1, !1), Qk && Rk && rk.updateVerticesData(dk.i.ColorKind, Rk, !1, !1), rk.refreshBoundingInfo(), rk
      }
      const wk = !!Qk,
        Tk = new Ik.b(kk, jk, null, void 0, void 0, wk, Rk.useVertexAlpha, Rk.material);
      return Sk(Rk).applyToMesh(Tk, Rk.updatable), Tk
    }

    function Kk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const rk = Rk.colors ? [Rk.colors] : null;
      return nk(kk, {
        lines: [Rk.points],
        updatable: Rk.updatable,
        instance: Rk.instance,
        colors: rk,
        useVertexAlpha: Rk.useVertexAlpha,
        material: Rk.material
      }, jk)
    }

    function ak(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const rk = Rk.points,
        Yk = Rk.instance,
        Qk = Rk.gapSize || 1,
        wk = Rk.dashSize || 3;
      if (Yk) {
        const kk = kk => {
          const Rk = Ak.q.Zero(),
            jk = kk.length / 6;
          let Qk, wk, Tk, ck, yk = 0,
            Uk = 0;
          for (Tk = 0; Tk < rk.length - 1; Tk++) rk[Tk + 1].subtractToRef(rk[Tk], Rk), yk += Rk.length();
          const Ck = yk / jk,
            Ek = Yk._creationDataStorage.dashSize,
            Gk = Ek * Ck / (Ek + Yk._creationDataStorage.gapSize);
          for (Tk = 0; Tk < rk.length - 1; Tk++)
            for (rk[Tk + 1].subtractToRef(rk[Tk], Rk), Qk = Math.floor(Rk.length() / Ck), Rk.normalize(), ck = 0; ck < Qk && Uk < kk.length;) wk = Ck * ck, kk[Uk] = rk[Tk].x + wk * Rk.x, kk[Uk + 1] = rk[Tk].y + wk * Rk.y, kk[Uk + 2] = rk[Tk].z + wk * Rk.z, kk[Uk + 3] = rk[Tk].x + (wk + Gk) * Rk.x, kk[Uk + 4] = rk[Tk].y + (wk + Gk) * Rk.y, kk[Uk + 5] = rk[Tk].z + (wk + Gk) * Rk.z, Uk += 6, ck++;
          for (; Uk < kk.length;) kk[Uk] = rk[Tk].x, kk[Uk + 1] = rk[Tk].y, kk[Uk + 2] = rk[Tk].z, Uk += 3
        };
        return (Rk.dashNb || Rk.dashSize || Rk.gapSize || Rk.useVertexAlpha || Rk.material) && lk.b.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), Yk.updateMeshPositions(kk, !1), Yk
      }
      const Tk = new Ik.b(kk, jk, null, void 0, void 0, void 0, Rk.useVertexAlpha, Rk.material);
      return qk(Rk).applyToMesh(Tk, Rk.updatable), Tk._creationDataStorage = new Ek.g, Tk._creationDataStorage.dashSize = wk, Tk._creationDataStorage.gapSize = Qk, Tk
    }
    let pk = !1;
    pk || (pk = !0, Gk.c.CreateLineSystem = Sk, Gk.c.CreateDashedLines = qk, Ek.b.CreateLines = function(kk, Rk) {
      return Kk(kk, {
        points: Rk,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, Ek.b.CreateDashedLines = function(kk, Rk, jk, rk, Yk) {
      return ak(kk, {
        points: Rk,
        dashSize: jk,
        gapSize: rk,
        dashNb: Yk,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    jk(43765);
    var zk = jk(446),
      Fk = jk(933),
      Hk = jk(1528),
      Zk = jk(21),
      tk = jk(5675),
      Xk = jk(1970),
      xk = jk(1867),
      Jk = jk(9478),
      Nk = jk(9487),
      vk = jk(43772),
      fk = jk(42283),
      ik = jk(1413);
    const Vk = 1.2,
      sk = .2,
      uk = new Set(["Escape", "KeyG"]),
      Pk = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      mk = "ArrowUp",
      hk = new Set([...Object.keys(Pk), mk, "ArrowDown"]),
      gk = 32,
      ek = 1,
      Wk = 10,
      Ok = "F4",
      Mk = "Period",
      kR = Math.PI / 2 - .001,
      RR = Math.PI / 6,
      jR = Math.PI / 6,
      rR = 1.08,
      YR = [{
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
      QR = 24,
      wR = 7,
      TR = 4,
      cR = .01,
      yR = 4;

    function UR(kk) {
      let {
        heatmap: Rk,
        scale: jk,
        fullyOpaqueFrom: Ak,
        bounds: Ck,
        fitBounds: Ek,
        schematic: Gk,
        controls: Lk,
        onStepTime: Dk,
        onShowAllTime: Bk,
        onTogglePlaying: Ik,
        getReadout: dk = null
      } = kk;
      const {
        t: lk
      } = (0, Hk.D)(), {
        clientEscMenuOptions: Sk
      } = (0, Zk.p)(["clientEscMenuOptions"]), qk = (0, rk.useRef)(null), Kk = (0, rk.useRef)(null), ak = (0, rk.useRef)(null), pk = (0, tk.e)(qk), [ek, RR] = (0, rk.useState)(!1), [jR, rR] = (0, rk.useState)(!1), [YR, QR] = (0, rk.useState)(!0), wR = (0, rk.useRef)(!1), [TR, yR] = (0, rk.useState)(!1), UR = jR || !YR && TR, [lR, nR] = (0, rk.useState)(!1), [KR, aR] = (0, rk.useState)(!0), [pR, zR] = (0, rk.useState)(null), FR = Ck.min, [HR, ZR] = (0, rk.useState)(FR);
      HR[0] === FR[0] && HR[1] === FR[1] && HR[2] === FR[2] || (ZR(FR), null !== pR && zR({
        ...pR,
        position: SR(pR.position, SR(HR, qR(FR, -1)))
      }));
      const oR = (0, rk.useMemo)((() => function(kk) {
          return [kk.max[0] - kk.min[0] + 1, kk.max[1] - kk.min[1] + 1, kk.max[2] - kk.min[2] + 1]
        }(Ck)), [Ck]),
        tR = (0, rk.useMemo)((() => function(kk, Rk) {
          const jk = [],
            rk = [];
          for (const [Yk, Qk] of Object.entries(kk.frequencies)) {
            const kk = Number(Yk);
            for (const [Yk, wk] of Object.entries(Qk)) {
              const Qk = Number(Yk);
              for (const [Yk, Tk] of Object.entries(wk)) Tk <= 0 || (jk.push(kk - Rk[0], Qk - Rk[1], Number(Yk) - Rk[2]), rk.push(Tk))
            }
          }
          return {
            positions: Int32Array.from(jk),
            values: Float64Array.from(rk),
            count: rk.length
          }
        }(Rk, FR)), [Rk, FR]),
        XR = Vk * Sk.cameraFOV / 100,
        xR = pk.height > 0 ? pk.width / pk.height : 1,
        JR = (0, rk.useMemo)((() => function(kk, Rk) {
          return {
            min: [kk.min[0] - Rk[0], kk.min[1] - Rk[1], kk.min[2] - Rk[2]],
            max: [kk.max[0] - Rk[0] + 1, kk.max[1] - Rk[1] + 1, kk.max[2] - Rk[2] + 1]
          }
        }(Ek, FR)), [Ek, FR]),
        NR = BR(JR, xR, XR),
        vR = null !== pR && void 0 !== pR ? pR : NR,
        fR = (0, rk.useRef)({
          fittedView: NR,
          fieldOfView: XR,
          mouseSensitivity: Sk.mouseSensitivity,
          canLock: YR
        });
      fR.current = {
        fittedView: NR,
        fieldOfView: XR,
        mouseSensitivity: Sk.mouseSensitivity,
        canLock: YR
      };
      const iR = (0, rk.useMemo)((() => {
          if (!UR) return null;
          const kk = (kk, jk, rk) => {
              var Yk, Qk, wk;
              return null !== (Yk = null === (Qk = Rk.frequencies[kk + FR[0]]) || void 0 === Qk || null === (wk = Qk[jk + FR[1]]) || void 0 === wk ? void 0 : wk[rk + FR[2]]) && void 0 !== Yk ? Yk : 0
            },
            rk = function(kk, Rk, jk, rk) {
              let Yk = 0,
                Qk = 1 / 0;
              for (const Ak of [0, 1, 2]) {
                if (0 === Rk[Ak]) {
                  if (kk[Ak] < 0 || kk[Ak] > jk[Ak]) return null;
                  continue
                }
                const rk = (0 - kk[Ak]) / Rk[Ak],
                  wk = (jk[Ak] - kk[Ak]) / Rk[Ak];
                Yk = Math.max(Yk, Math.min(rk, wk)), Qk = Math.min(Qk, Math.max(rk, wk))
              }
              if (Yk > Qk) return null;
              const wk = [0, 1, 2].map((rk => Math.min(jk[rk] - 1, Math.max(0, Math.floor(kk[rk] + Rk[rk] * Yk))))),
                Tk = [0, 1, 2].map((kk => Math.sign(Rk[kk]))),
                ck = [0, 1, 2].map((jk => {
                  if (0 === Tk[jk]) return 1 / 0;
                  return ((Tk[jk] > 0 ? wk[jk] + 1 : wk[jk]) - kk[jk]) / Rk[jk]
                })),
                yk = [0, 1, 2].map((kk => 0 === Tk[kk] ? 1 / 0 : Math.abs(1 / Rk[kk])));
              let Uk = null;
              for (;;) {
                const kk = rk(wk[0], wk[1], wk[2]);
                if (kk >= 1) return wk;
                kk > 0 && (Uk = [wk[0], wk[1], wk[2]]);
                const Rk = ck[0] < ck[1] ? ck[0] < ck[2] ? 0 : 2 : ck[1] < ck[2] ? 1 : 2;
                if (ck[Rk] > Qk) return Uk;
                if (wk[Rk] += Tk[Rk], ck[Rk] += yk[Rk], wk[Rk] < 0 || wk[Rk] >= jk[Rk]) return Uk
              }
            }(vR.position, DR(vR), oR, ((Rk, rk, Yk) => (0, Jk.t)(kk(Rk, rk, Yk), jk, Ak)));
          return null === rk ? null : {
            x: rk[0] + FR[0],
            y: rk[1] + FR[1],
            z: rk[2] + FR[2],
            value: kk(rk[0], rk[1], rk[2])
          }
        }), [UR, Rk, FR, vR, oR, jk, Ak]),
        {
          keyHandlers: VR
        } = (0, Nk.f)({
          isEnabled: UR,
          claimedKeyCodes: hk,
          nG: kk => {
            zR((Rk => function(kk, Rk) {
              const jk = [Math.sin(kk.heading), 0, Math.cos(kk.heading)],
                rk = SR(SR(qR(jk, Rk.forward), qR(bR(kk.heading), Rk.right)), [0, Rk.up, 0]);
              return {
                ...kk,
                position: SR(kk.position, rk)
              }
            }(null !== Rk && void 0 !== Rk ? Rk : fR.current.fittedView, kk)))
          },
          onZoomChange: nR
        });
      (0, rk.useEffect)((() => {
        const kk = Kk.current;
        if (!kk) return;
        let Rk;
        try {
          Rk = function(kk, Rk) {
            const jk = new Yk.b(kk, !0, {
                stencil: !1
              }, !0),
              rk = new Qk.c(jk),
              [Ak, Ck, Ek] = Jk.I;
            rk.clearColor = new yk.h(Ak / 255, Ck / 255, Ek / 255, 1);
            const Gk = new wk.b("Heatmap3DCamera", Uk.j.Zero(), rk);
            Gk.fov = Rk, Gk.minZ = .05;
            const Lk = new Tk.e("Heatmap3DLight", new Uk.j(.4, 1, -.6), rk);
            Lk.diffuse = yk.d.White(), Lk.groundColor = yk.d.Black(), Lk.specular = yk.d.Black();
            const Dk = new ck.e("Heatmap3DCellMaterial", rk);
            Dk.diffuseColor = new yk.d(.4, .4, .4), Dk.emissiveColor = new yk.d(.62, .62, .62), Dk.specularColor = yk.d.Black();
            const Bk = bk("Heatmap3DCells", {
              size: 1
            }, rk);
            Bk.material = Dk, Bk.fN = !1, Bk.iN = !0, Bk.isVisible = !1;
            const Ik = bk("Heatmap3DTranslucentCells", {
              size: 1
            }, rk);
            Ik.material = Dk, Ik.hasVertexAlpha = !0, Ik.fN = !1, Ik.iN = !0, Ik.isVisible = !1;
            const dk = new ck.e("Heatmap3DSchematicMaterial", rk);
            dk.diffuseColor = new yk.d(.6, .6, .6), dk.emissiveColor = new yk.d(.4, .4, .4), dk.specularColor = yk.d.Black();
            const lk = bk("Heatmap3DSchematicBlocks", {
              size: 1
            }, rk);
            lk.material = dk, lk.fN = !1, lk.iN = !0, lk.isVisible = !1;
            const Sk = nk("Heatmap3DTarget", {
              lines: LR([-.52, -.52, -.52], [.52, .52, .52])
            }, rk);
            return Sk.color = new yk.d(.06, .14, .23), Sk.renderingGroupId = 1, Sk.fN = !1, Sk.isVisible = !1, {
              engine: jk,
              OR: rk,
              camera: Gk,
              cells: Bk,
              translucentCells: Ik,
              translucent: {
                EE: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: lk,
              targetOutline: Sk,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Rk,
              needsRender: !0
            }
          }(kk, fR.current.fieldOfView)
        } catch (jk) {
          return console.error("Failed to start the 3D heatmap", jk), void RR(!0)
        }
        return ak.current = Rk, Rk.engine.runRenderLoop((() => {
          const kk = Rk.camera;
          kk.fov !== Rk.targetFieldOfView && (kk.fov += (Rk.targetFieldOfView - kk.fov) * (kk.fov > Rk.targetFieldOfView ? .3 : .2), Math.abs(Rk.targetFieldOfView - kk.fov) < 5e-4 && (kk.fov = Rk.targetFieldOfView), Rk.needsRender = !0), Rk.needsRender && (Rk.OR.render(), Rk.needsRender = !Rk.OR.isReady() || !Rk.engine.areAllEffectsReady())
        })), () => {
          ak.current = null, Rk.engine.dispose()
        }
      }), []), (0, rk.useEffect)((() => {
        const kk = Kk.current;
        if (!kk) return;
        const Rk = () => {
            wR.current = !1, rR(document.pointerLockElement === kk)
          },
          jk = () => {
            wR.current && (wR.current = !1, QR(!1))
          },
          rk = Rk => {
            const jk = !fR.current.canLock && document.activeElement === kk && 0 !== (1 & Rk.buttons);
            if (document.pointerLockElement !== kk && !jk) return;
            const rk = fR.current.mouseSensitivity * fk.g;
            zR((kk => function(kk, Rk, jk) {
              const rk = 2 * Math.PI;
              return {
                ...kk,
                heading: ((kk.heading + Rk) % rk + rk) % rk,
                pitch: Math.max(-kR, Math.min(kR, kk.pitch + jk))
              }
            }(null !== kk && void 0 !== kk ? kk : fR.current.fittedView, Rk.movementX * rk, Rk.movementY * rk)))
          };
        return document.addEventListener("pointerlockchange", Rk), document.addEventListener("pointerlockerror", jk), document.addEventListener("pointermove", rk), () => {
          document.removeEventListener("pointerlockchange", Rk), document.removeEventListener("pointerlockerror", jk), document.removeEventListener("pointermove", rk), document.pointerLockElement === kk && (0, vk.d)()
        }
      }), []), (0, rk.useEffect)((() => {
        const kk = ak.current;
        null !== kk && 0 !== pk.width && 0 !== pk.height && (kk.engine.resize(), kk.needsRender = !0)
      }), [pk.width, pk.height]), (0, rk.useEffect)((() => {
        const kk = ak.current;
        null !== kk && (kk.targetFieldOfView = XR * (lR ? sk : 1))
      }), [XR, lR]), (0, rk.useEffect)((() => {
        const kk = ak.current;
        null !== kk && function(kk, Rk, jk, rk) {
          const Yk = [],
            Qk = [],
            wk = [],
            Tk = [];
          for (let ck = 0; ck < Rk.count; ck++) {
            const kk = Rk.values[ck],
              yk = (0, Jk.t)(kk, jk, rk);
            if (yk <= 0) continue;
            const [Uk, Ak, Ck] = (0, Jk.o)((0, Jk.F)(kk, jk)), Ek = yk >= 1;
            (Ek ? Yk : wk).push(Rk.positions[3 * ck] + .5, Rk.positions[3 * ck + 1] + .5, Rk.positions[3 * ck + 2] + .5), (Ek ? Qk : Tk).push(Uk / 255, Ak / 255, Ck / 255, yk)
          }
          ER(kk.cells, Float32Array.from(Yk), Float32Array.from(Qk), Qk.length / 4), kk.translucent = {
            EE: Float32Array.from(wk),
            colours: Float32Array.from(Tk),
            count: Tk.length / 4
          }, kk.translucentSortedFrom = null, GR(kk), kk.needsRender = !0
        }(kk, tR, jk, Ak)
      }), [tR, jk, Ak]), (0, rk.useEffect)((() => {
        const kk = ak.current;
        null !== kk && function(kk, Rk) {
          kk.chunkGridOrigin = Rk, kk.chunkGridCentre = null, CR(kk)
        }(kk, Ck.min)
      }), [Ck]), (0, rk.useEffect)((() => {
        const kk = ak.current;
        null !== kk && function(kk, Rk, jk) {
          const rk = [],
            Yk = [];
          if (null !== Rk) {
            const {
              positions: kk,
              colours: Qk,
              count: wk
            } = Rk.surface;
            for (let Rk = 0; Rk < wk; Rk++) {
              const wk = [kk[3 * Rk], kk[3 * Rk + 1], kk[3 * Rk + 2]];
              [0, 1, 2].every((kk => wk[kk] >= jk.min[kk] - gk && wk[kk] <= jk.max[kk] + gk)) && (rk.push(wk[0] - jk.min[0] + .5, wk[1] - jk.min[1] + .5, wk[2] - jk.min[2] + .5), Yk.push(Qk[3 * Rk] / 255, Qk[3 * Rk + 1] / 255, Qk[3 * Rk + 2] / 255, 1))
            }
          }
          ER(kk.schematicBlocks, Float32Array.from(rk), Float32Array.from(Yk), Yk.length / 4), kk.needsRender = !0
        }(kk, Gk, Ck)
      }), [Gk, Ck]), (0, rk.useEffect)((() => {
        const kk = ak.current;
        null !== kk && null !== kk.chunkGrid && (kk.chunkGrid.isVisible = KR, kk.needsRender = !0)
      }), [KR, Ck]), (0, rk.useEffect)((() => {
        const kk = ak.current;
        null !== kk && function(kk, Rk, jk) {
          const {
            camera: rk
          } = kk;
          rk.position.set(Rk.position[0], Rk.position[1], Rk.position[2]), rk.rotation.set(Rk.pitch, Rk.heading, 0);
          const Yk = (Wk + 1) * Fk.e.zA * Math.sqrt(3);
          rk.maxZ = Math.max(Yk, Math.hypot(...SR(Rk.position, qR(dR({
            min: [0, 0, 0],
            max: jk
          }), -1))) + 2 * Math.hypot(...jk)), CR(kk), GR(kk), kk.needsRender = !0
        }(kk, vR, oR)
      }), [vR, oR]), (0, rk.useEffect)((() => {
        const kk = ak.current;
        null !== kk && (kk.targetOutline.isVisible = null !== iR, null !== iR && kk.targetOutline.position.set(iR.x - FR[0] + .5, iR.y - FR[1] + .5, iR.z - FR[2] + .5), kk.needsRender = !0)
      }), [iR, FR]);
      return (0, ik.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: qk,
        children: [(0, ik.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Kk,
          style: {
            width: `${pk.width}px`,
            height: `${pk.height}px`
          },
          tabIndex: 0,
          "aria-label": lk("3D heatmap"),
          onClick: () => {
            const kk = Kk.current;
            if (null === kk) return;
            if (kk.focus({
                preventScroll: !0
              }), jR || !YR) return;
            const Rk = kk.requestPointerLock();
            Rk instanceof Promise ? Rk.catch((kk => {
              kk instanceof DOMException && ("WrongDocumentError" === kk.name || "NotSupportedError" === kk.name) && QR(!1)
            })) : wR.current = !0
          },
          ...VR,
          onKeyDown: kk => {
            if (UR && uk.has(kk.code)) return kk.preventDefault(), void(() => {
              const kk = Kk.current;
              null !== kk && document.pointerLockElement === kk ? (0, vk.d)() : null === kk || void 0 === kk || kk.blur()
            })();
            const Rk = Pk[kk.code];
            return UR && void 0 !== Rk ? (kk.preventDefault(), void Dk(Rk)) : UR && (0, Nk.d)("replayPlayPause", kk.code) && !(0, Nk.d)("Zoom", kk.code) ? (kk.preventDefault(), void(kk.repeat || Ik())) : UR && kk.code === mk ? (kk.preventDefault(), void Bk()) : UR && kk.code === Mk ? (kk.preventDefault(), void zR(null)) : UR && kk.code === Ok ? (kk.preventDefault(), void aR((kk => !kk))) : void VR.onKeyDown(kk)
          },
          onFocus: () => {
            yR(!0)
          },
          onBlur: () => {
            yR(!1), VR.onBlur()
          }
        }), ek && (0, ik.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: lk("3D view isn't available in this browser.")
        }), UR && (0, ik.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, ik.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: vR.position.map(((kk, Rk) => (kk + FR[Rk]).toFixed(2))).join(" ")
        }), KR && (0, ik.jsx)(AR, {
          heading: vR.heading,
          pitch: vR.pitch,
          onViewFrom: kk => {
            const Rk = qR(kk, -1),
              jk = 0 === Rk[1] ? {
                heading: Math.atan2(Rk[0], Rk[2]),
                pitch: 0
              } : {
                heading: vR.heading,
                pitch: Rk[1] < 0 ? kR : -kR
              };
            zR(BR(JR, xR, XR, jk))
          },
          onTurn: (kk, Rk) => {
            zR((jk => function(kk, Rk, jk, rk) {
              return IR(kk, Rk, {
                heading: kk.heading + jk * cR,
                pitch: Math.max(-kR, Math.min(kR, kk.pitch + rk * cR))
              })
            }(null !== jk && void 0 !== jk ? jk : fR.current.fittedView, dR(JR), kk, Rk)))
          },
          onFlip: () => {
            zR((kk => function(kk, Rk) {
              return IR(kk, Rk, {
                heading: kk.heading + Math.PI,
                pitch: -kk.pitch
              })
            }(null !== kk && void 0 !== kk ? kk : fR.current.fittedView, dR(JR))))
          }
        }), null !== iR && (0, ik.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === dk ? lk("studio:heatmapBlockReadout", {
            x: iR.x,
            y: iR.y,
            z: iR.z,
            count: (0, zk.N)(iR.value)
          }) : dk(iR.x, iR.y, iR.z, iR.value)
        }), (0, ik.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Lk, (0, ik.jsx)(Xk._, {
            active: null === pR,
            onClick: () => {
              zR(null)
            },
            children: (0, ik.jsx)(xk.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function AR(kk) {
      let {
        heading: Rk,
        pitch: jk,
        onViewFrom: Yk,
        onTurn: Qk,
        onFlip: wk
      } = kk;
      const {
        t: Tk
      } = (0, Hk.D)(), ck = (0, rk.useRef)(null), yk = DR({
        heading: Rk,
        pitch: jk
      }), Uk = bR(Rk), Ak = KR(yk, Uk), Ck = QR + wR + 2, Ek = YR.flatMap((kk => [1, -1].map((Rk => {
        const jk = qR(kk.direction, Rk);
        return {
          ...kk,
          sign: Rk,
          direction: jk,
          endX: Ck + nR(jk, Uk) * QR,
          endY: Ck - nR(jk, Ak) * QR,
          depth: nR(jk, yk)
        }
      })))).sort(((kk, Rk) => Rk.depth - kk.depth));
      return (0, ik.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * Ck,
        height: 2 * Ck,
        "aria-hidden": !0,
        onPointerDown: kk => {
          var Rk, jk;
          kk.currentTarget.setPointerCapture(kk.pointerId);
          const rk = kk.target,
            Yk = rk.getAttribute("data-end");
          ck.current = {
            pointerId: kk.pointerId,
            x: kk.clientX,
            y: kk.clientY,
            travel: 0,
            side: null === Yk ? null : null !== (Rk = null === (jk = Ek[Number(Yk)]) || void 0 === jk ? void 0 : jk.direction) && void 0 !== Rk ? Rk : null,
            isOnMiddle: rk.hasAttribute("data-middle")
          }
        },
        onPointerMove: kk => {
          const Rk = ck.current;
          if (null === Rk || Rk.pointerId !== kk.pointerId) return;
          const jk = kk.clientX - Rk.x,
            rk = kk.clientY - Rk.y;
          Rk.x = kk.clientX, Rk.y = kk.clientY, Rk.travel += Math.abs(jk) + Math.abs(rk), Rk.travel >= yR && Qk(jk, rk)
        },
        onPointerUp: kk => {
          const Rk = ck.current;
          ck.current = null, null === Rk || Rk.pointerId !== kk.pointerId || Rk.travel >= yR || (null !== Rk.side ? Yk(Rk.side) : Rk.isOnMiddle && wk())
        },
        onPointerCancel: () => {
          ck.current = null
        },
        children: [Ek.map(((kk, Rk) => {
          const jk = kk.sign > 0;
          return (0, ik.jsxs)("g", {
            children: [(0, ik.jsx)("line", {
              x1: Ck,
              y1: Ck,
              x2: kk.endX,
              y2: kk.endY,
              stroke: kk.colour,
              strokeOpacity: jk ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, ik.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Rk,
              cx: kk.endX,
              cy: kk.endY,
              r: jk ? wR : wR - 1,
              fill: kk.colour,
              fillOpacity: jk ? 1 : .3,
              stroke: kk.colour,
              strokeWidth: jk ? 0 : 1.5,
              children: (0, ik.jsx)("title", {
                children: `${Tk("View from")} ${jk?"+":"\u2212"}${kk.name}`
              })
            }), jk && (0, ik.jsx)("text", {
              pointerEvents: "none",
              x: kk.endX,
              y: kk.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: kk.name
            })]
          }, `${jk?"+":"-"}${kk.name}`)
        })), (0, ik.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: Ck,
          cy: Ck,
          r: TR,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, ik.jsx)("title", {
            children: Tk("View from the opposite side")
          })
        })]
      })
    }

    function CR(kk) {
      var Rk, jk, rk;
      const {
        chunkGridOrigin: Yk,
        camera: Qk
      } = kk;
      if (null === Yk) return;
      const wk = [Qk.position.x, Qk.position.y, Qk.position.z],
        Tk = [0, 2].map((kk => Math.floor((wk[kk] + Yk[kk]) / Fk.e.zA))),
        ck = kk.chunkGridCentre;
      if (null !== ck && ck.every(((kk, Rk) => kk === Tk[Rk]))) return;
      const Ak = null === (Rk = null === (jk = kk.chunkGrid) || void 0 === jk ? void 0 : jk.isVisible) || void 0 === Rk || Rk;
      null === (rk = kk.chunkGrid) || void 0 === rk || rk.dispose();
      const [Ck, Ek] = [0, 2].map(((kk, Rk) => {
        const jk = [];
        for (let rk = Tk[Rk] - Wk; rk <= Tk[Rk] + Wk + 1; rk++) jk.push(rk * Fk.e.zA - Yk[kk]);
        return jk
      })), Gk = -Yk[1], Lk = [];
      for (const yk of Ek) Lk.push([new Uk.j(Ck[0], Gk, yk), new Uk.j(Ck[Ck.length - 1], Gk, yk)]);
      for (const yk of Ck) Lk.push([new Uk.j(yk, Gk, Ek[0]), new Uk.j(yk, Gk, Ek[Ek.length - 1])]);
      const Dk = nk("Heatmap3DChunkGrid", {
        lines: Lk
      }, kk.OR);
      Dk.color = new yk.d(.45, .6, .78), Dk.fN = !1, Dk.isVisible = Ak, kk.chunkGrid = Dk, kk.chunkGridCentre = Tk, kk.needsRender = !0
    }

    function ER(kk, Rk, jk, rk) {
      kk.mN("matrix", function(kk, Rk) {
        const jk = new Float32Array(16 * Rk);
        for (let rk = 0; rk < Rk; rk++) {
          const Rk = 16 * rk;
          jk[Rk] = 1, jk[Rk + 5] = 1, jk[Rk + 10] = 1, jk[Rk + 12] = kk[3 * rk], jk[Rk + 13] = kk[3 * rk + 1], jk[Rk + 14] = kk[3 * rk + 2], jk[Rk + 15] = 1
        }
        return jk
      }(Rk, rk), 16, !0), kk.mN("color", jk, 4, !0), kk.isVisible = rk > 0
    }

    function GR(kk) {
      const {
        camera: Rk,
        translucent: jk
      } = kk, rk = [Rk.position.x, Rk.position.y, Rk.position.z], Yk = kk.translucentSortedFrom;
      if (null !== Yk && Math.hypot(rk[0] - Yk[0], rk[1] - Yk[1], rk[2] - Yk[2]) < ek) return;
      kk.translucentSortedFrom = rk;
      const Qk = new Float64Array(jk.count),
        wk = new Uint32Array(jk.count);
      for (let yk = 0; yk < jk.count; yk++) {
        const kk = jk.EE[3 * yk] - rk[0],
          Rk = jk.EE[3 * yk + 1] - rk[1],
          Yk = jk.EE[3 * yk + 2] - rk[2];
        Qk[yk] = kk * kk + Rk * Rk + Yk * Yk, wk[yk] = yk
      }
      wk.sort(((kk, Rk) => Qk[Rk] - Qk[kk]));
      const Tk = new Float32Array(3 * jk.count),
        ck = new Float32Array(4 * jk.count);
      wk.forEach(((kk, Rk) => {
        Tk.set(jk.EE.subarray(3 * kk, 3 * kk + 3), 3 * Rk), ck.set(jk.colours.subarray(4 * kk, 4 * kk + 4), 4 * Rk)
      })), ER(kk.translucentCells, Tk, ck, jk.count), kk.needsRender = !0
    }

    function LR(kk, Rk) {
      const jk = (jk, rk, Yk) => new Uk.j(0 === jk ? kk[0] : Rk[0], 0 === rk ? kk[1] : Rk[1], 0 === Yk ? kk[2] : Rk[2]),
        rk = [];
      for (const Yk of [0, 1])
        for (const kk of [0, 1]) rk.push([jk(0, Yk, kk), jk(1, Yk, kk)], [jk(Yk, 0, kk), jk(Yk, 1, kk)], [jk(Yk, kk, 0), jk(Yk, kk, 1)]);
      return rk
    }

    function DR(kk) {
      return [Math.sin(kk.heading) * Math.cos(kk.pitch), -Math.sin(kk.pitch), Math.cos(kk.heading) * Math.cos(kk.pitch)]
    }

    function bR(kk) {
      return [Math.cos(kk), 0, -Math.sin(kk)]
    }

    function BR(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: RR,
        pitch: jR
      };
      const Yk = [kk.max[0] - kk.min[0], kk.max[1] - kk.min[1], kk.max[2] - kk.min[2]],
        Qk = DR(rk),
        wk = bR(rk.heading),
        Tk = KR(Qk, wk),
        ck = Math.tan(jk / 2),
        yk = ck * Rk;
      let Uk = 1;
      for (const Ak of [-Yk[0] / 2, Yk[0] / 2])
        for (const kk of [-Yk[1] / 2, Yk[1] / 2])
          for (const Rk of [-Yk[2] / 2, Yk[2] / 2]) {
            const jk = [Ak, kk, Rk],
              rk = nR(jk, Qk);
            Uk = Math.max(Uk, Math.abs(nR(jk, wk)) / yk - rk, Math.abs(nR(jk, Tk)) / ck - rk)
          }
      return {
        position: SR([kk.min[0] + Yk[0] / 2, kk.min[1] + Yk[1] / 2, kk.min[2] + Yk[2] / 2], qR(Qk, -Uk * rR)),
        heading: rk.heading,
        pitch: rk.pitch
      }
    }

    function IR(kk, Rk, jk) {
      const rk = lR(kk),
        Yk = lR(jk),
        Qk = SR(kk.position, qR(Rk, -1)),
        wk = [0, 1, 2].reduce(((kk, Rk) => SR(kk, qR(Yk[Rk], nR(Qk, rk[Rk])))), [0, 0, 0]);
      return {
        position: SR(Rk, wk),
        heading: jk.heading,
        pitch: jk.pitch
      }
    }

    function dR(kk) {
      return qR(SR(kk.min, kk.max), .5)
    }

    function lR(kk) {
      const Rk = DR(kk),
        jk = bR(kk.heading);
      return [Rk, jk, KR(Rk, jk)]
    }

    function SR(kk, Rk) {
      return [kk[0] + Rk[0], kk[1] + Rk[1], kk[2] + Rk[2]]
    }

    function qR(kk, Rk) {
      return [kk[0] * Rk, kk[1] * Rk, kk[2] * Rk]
    }

    function nR(kk, Rk) {
      return kk[0] * Rk[0] + kk[1] * Rk[1] + kk[2] * Rk[2]
    }

    function KR(kk, Rk) {
      return [kk[1] * Rk[2] - kk[2] * Rk[1], kk[2] * Rk[0] - kk[0] * Rk[2], kk[0] * Rk[1] - kk[1] * Rk[0]]
    }
  },
  42283: (kk, Rk, jk) => {
    jk.d(Rk, {
      D: () => ck,
      F: () => Uk,
      e: () => rk,
      g: () => Yk,
      j: () => Ck,
      l: () => Ak,
      o: () => Tk,
      s: () => Gk,
      v: () => Lk,
      z: () => yk
    });
    const rk = Math.PI / 2 - .001,
      Yk = .0066 * Math.PI / 180,
      Qk = 2 * Math.PI,
      wk = 1e-9;

    function Tk(kk, Rk) {
      Rk.heading = kk.heading, Rk.pitch = kk.pitch
    }

    function ck(kk, Rk) {
      const jk = Rk - kk;
      return jk - Qk * Math.floor((jk + Math.PI) / Qk)
    }

    function yk(kk) {
      if (!Number.isFinite(kk)) return kk;
      const Rk = kk - Qk * Math.floor(kk / Qk);
      return Rk < Qk ? Rk : 0
    }

    function Uk(kk, Rk) {
      return kk + ck(kk, Rk)
    }

    function Ak(kk) {
      return Math.max(-rk, Math.min(rk, kk))
    }

    function Ck(kk, Rk, jk) {
      const rk = Math.cos(Rk);
      return jk[0] = rk * Math.sin(kk), jk[1] = -Math.sin(Rk), jk[2] = rk * Math.cos(kk), jk
    }

    function Ek(kk, Rk, jk, rk) {
      const Yk = Math.sqrt(kk * kk + jk * jk);
      return Yk < wk && Math.abs(Rk) < wk || (Yk >= wk && (rk.heading = Math.atan2(kk, jk)), rk.pitch = Ak(Math.atan2(-Rk, Yk) + 0)), rk
    }

    function Gk(kk, Rk) {
      return Ek(kk[0], kk[1], kk[2], Rk)
    }

    function Lk(kk, Rk, jk) {
      return Ek(Rk[0] - kk[0], Rk[1] - kk[1], Rk[2] - kk[2], jk)
    }
  },
  43772: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(4281),
      Yk = jk(4290);

    function Qk() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function wk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qk;
      (0, Yk.t)(rk.j.PointerLock, rk.m.Releasing, 0, 0, 0), kk()
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);