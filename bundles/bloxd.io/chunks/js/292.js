export const id = 292;
export const ids = [292];
export const modules = {
  41145: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => Dt
    });
    If(8567);
    var bf = If(77),
      ef = If(41153),
      Lf = If(41432),
      nf = If(41552),
      Ef = If(41605),
      af = If(41610),
      df = If(41721),
      sf = If(41730),
      Df = If(41332),
      zf = If(41393),
      uf = If(41739),
      Xf = If(41748),
      of = If(41766);

    function Cf(ff) {
      let tf = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const If = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        bf = [],
        ef = ff.width || ff.size || 1,
        Lf = ff.height || ff.size || 1,
        nf = ff.depth || ff.size || 1,
        Ef = ff.wrap || !1;
      let af = void 0 === ff.topBaseAt ? 1 : ff.topBaseAt,
        df = void 0 === ff.bottomBaseAt ? 0 : ff.bottomBaseAt;
      af = (af + 4) % 4, df = (df + 4) % 4;
      let sf = [2, 0, 3, 1][af],
        uf = [2, 0, 1, 3][df],
        Cf = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Ef) {
        tf = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Cf = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let ff = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          If = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const bf = [17, 18, 19, 16],
          ef = [22, 23, 20, 21];
        for (; sf > 0;) ff.unshift(ff.pop()), bf.unshift(bf.pop()), sf--;
        for (; uf > 0;) If.unshift(If.pop()), ef.unshift(ef.pop()), uf--;
        ff = ff.flat(), If = If.flat(), Cf = Cf.concat(ff).concat(If), tf.push(bf[0], bf[2], bf[3], bf[0], bf[1], bf[2]), tf.push(ef[0], ef[2], ef[3], ef[0], ef[1], ef[2])
      }
      const wf = [ef / 2, Lf / 2, nf / 2],
        Uf = Cf.reduce(((ff, tf, If) => ff.concat(tf * wf[If % 3])), []),
        Jf = 0 === ff.sideOrientation ? 0 : ff.sideOrientation || Xf.e.DEFAULTSIDE,
        rf = ff.faceUV || new Array(6),
        Tf = ff.faceColors,
        Of = [];
      for (let Xf = 0; Xf < 6; Xf++) void 0 === rf[Xf] && (rf[Xf] = new Df.p(0, 0, 1, 1)), Tf && void 0 === Tf[Xf] && (Tf[Xf] = new zf.f(1, 1, 1, 1));
      for (let Df = 0; Df < 6; Df++)
        if (bf.push(rf[Df].z, of.e ? 1 - rf[Df].w : rf[Df].w), bf.push(rf[Df].x, of.e ? 1 - rf[Df].w : rf[Df].w), bf.push(rf[Df].x, of.e ? 1 - rf[Df].y : rf[Df].y), bf.push(rf[Df].z, of.e ? 1 - rf[Df].y : rf[Df].y), Tf)
          for (let ff = 0; ff < 4; ff++) Of.push(Tf[Df].r, Tf[Df].g, Tf[Df].b, Tf[Df].a);
      Xf.e._ComputeSides(Jf, Uf, tf, If, bf, ff.frontUVs, ff.backUVs);
      const kf = new Xf.e;
      if (kf.indices = tf, kf.positions = Uf, kf.normals = If, kf.uvs = bf, Tf) {
        const ff = Jf === Xf.e.DOUBLESIDE ? Of.concat(Of) : Of;
        kf.colors = ff
      }
      return kf
    }

    function wf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const bf = new uf.d(ff, If);
      tf.sideOrientation = uf.d._GetDefaultSideOrientation(tf.sideOrientation), bf._originalBuilderSideOrientation = tf.sideOrientation;
      return Cf(tf).applyToMesh(bf, tf.updatable), bf
    }
    let Uf = !1;
    Uf || (Uf = !0, Xf.e.CreateBox = Cf, uf.d.CreateBox = function(ff, tf) {
      return wf(ff, {
        size: tf,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var Jf = If(41777),
      rf = If(41479),
      Tf = If(41192);

    function Of(ff) {
      const tf = [],
        If = [],
        bf = ff.lines,
        ef = ff.colors,
        Lf = [];
      let nf = 0;
      for (let af = 0; af < bf.length; af++) {
        const ff = bf[af];
        for (let bf = 0; bf < ff.length; bf++) {
          const {
            x: Ef,
            y: df,
            z: sf
          } = ff[bf];
          if (If.push(Ef, df, sf), ef) {
            const ff = ef[af],
              {
                r: tf,
                g: If,
                b: nf,
                a: Ef
              } = ff[bf];
            Lf.push(tf, If, nf, Ef)
          }
          bf > 0 && (tf.push(nf - 1), tf.push(nf)), nf++
        }
      }
      const Ef = new Xf.e;
      return Ef.indices = tf, Ef.positions = If, ef && (Ef.colors = Lf), Ef
    }

    function kf(ff) {
      const tf = ff.dashSize || 3,
        If = ff.gapSize || 1,
        bf = ff.dashNb || 200,
        ef = ff.points,
        Lf = [],
        nf = [],
        Ef = Df.o.Zero();
      let af, df, sf, zf = 0,
        uf = 0;
      for (sf = 0; sf < ef.length - 1; sf++) ef[sf + 1].subtractToRef(ef[sf], Ef), zf += Ef.length();
      const of = zf / bf, Cf = tf * of / (tf + If);
      for (sf = 0; sf < ef.length - 1; sf++) {
        ef[sf + 1].subtractToRef(ef[sf], Ef), af = Math.floor(Ef.length() / of), Ef.normalize();
        for (let ff = 0; ff < af; ff++) df = of * ff, Lf.push(ef[sf].x + df * Ef.x, ef[sf].y + df * Ef.y, ef[sf].z + df * Ef.z), Lf.push(ef[sf].x + (df + Cf) * Ef.x, ef[sf].y + (df + Cf) * Ef.y, ef[sf].z + (df + Cf) * Ef.z), nf.push(uf, uf + 1), uf += 2
      }
      const wf = new Xf.e;
      return wf.positions = Lf, wf.indices = nf, wf
    }

    function Kf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const bf = tf.instance,
        ef = tf.lines,
        Lf = tf.colors;
      if (bf) {
        const ff = bf.getVerticesData(rf.l.PositionKind);
        let tf, If;
        Lf && (tf = bf.getVerticesData(rf.l.ColorKind));
        let nf = 0,
          Ef = 0;
        for (let bf = 0; bf < ef.length; bf++) {
          const af = ef[bf];
          for (let ef = 0; ef < af.length; ef++) ff[nf] = af[ef].x, ff[nf + 1] = af[ef].y, ff[nf + 2] = af[ef].z, Lf && tf && (If = Lf[bf], tf[Ef] = If[ef].r, tf[Ef + 1] = If[ef].g, tf[Ef + 2] = If[ef].b, tf[Ef + 3] = If[ef].a, Ef += 4), nf += 3
        }
        return bf.updateVerticesData(rf.l.PositionKind, ff, !1, !1), Lf && tf && bf.updateVerticesData(rf.l.ColorKind, tf, !1, !1), bf.refreshBoundingInfo(), bf
      }
      const nf = !!Lf,
        Ef = new Jf.e(ff, If, null, void 0, void 0, nf, tf.useVertexAlpha, tf.material);
      return Of(tf).applyToMesh(Ef, tf.updatable), Ef
    }

    function lf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const bf = tf.colors ? [tf.colors] : null;
      return Kf(ff, {
        lines: [tf.points],
        updatable: tf.updatable,
        instance: tf.instance,
        colors: bf,
        useVertexAlpha: tf.useVertexAlpha,
        material: tf.material
      }, If)
    }

    function Bf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const bf = tf.points,
        ef = tf.instance,
        Lf = tf.gapSize || 1,
        nf = tf.dashSize || 3;
      if (ef) {
        const ff = ff => {
          const tf = Df.o.Zero(),
            If = ff.length / 6;
          let Lf, nf, Ef, af, df = 0,
            sf = 0;
          for (Ef = 0; Ef < bf.length - 1; Ef++) bf[Ef + 1].subtractToRef(bf[Ef], tf), df += tf.length();
          const zf = df / If,
            uf = ef._creationDataStorage.dashSize,
            Xf = uf * zf / (uf + ef._creationDataStorage.gapSize);
          for (Ef = 0; Ef < bf.length - 1; Ef++)
            for (bf[Ef + 1].subtractToRef(bf[Ef], tf), Lf = Math.floor(tf.length() / zf), tf.normalize(), af = 0; af < Lf && sf < ff.length;) nf = zf * af, ff[sf] = bf[Ef].x + nf * tf.x, ff[sf + 1] = bf[Ef].y + nf * tf.y, ff[sf + 2] = bf[Ef].z + nf * tf.z, ff[sf + 3] = bf[Ef].x + (nf + Xf) * tf.x, ff[sf + 4] = bf[Ef].y + (nf + Xf) * tf.y, ff[sf + 5] = bf[Ef].z + (nf + Xf) * tf.z, sf += 6, af++;
          for (; sf < ff.length;) ff[sf] = bf[Ef].x, ff[sf + 1] = bf[Ef].y, ff[sf + 2] = bf[Ef].z, sf += 3
        };
        return (tf.dashNb || tf.dashSize || tf.gapSize || tf.useVertexAlpha || tf.material) && Tf.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), ef.updateMeshPositions(ff, !1), ef
      }
      const Ef = new Jf.e(ff, If, null, void 0, void 0, void 0, tf.useVertexAlpha, tf.material);
      return kf(tf).applyToMesh(Ef, tf.updatable), Ef._creationDataStorage = new uf.k, Ef._creationDataStorage.dashSize = nf, Ef._creationDataStorage.gapSize = Lf, Ef
    }
    let Qf = !1;
    Qf || (Qf = !0, Xf.e.CreateLineSystem = Of, Xf.e.CreateDashedLines = kf, uf.d.CreateLines = function(ff, tf) {
      return lf(ff, {
        points: tf,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, uf.d.CreateDashedLines = function(ff, tf, If, bf, ef) {
      return Bf(ff, {
        points: tf,
        dashSize: If,
        gapSize: bf,
        dashNb: ef,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    If(41785);
    var Yf = If(429),
      Af = If(876),
      Sf = If(1379),
      Vf = If(22),
      jf = If(5132),
      Rf = If(1768),
      Pf = If(1686),
      yf = If(8564),
      mf = If(8569),
      hf = If(41792),
      vf = If(40541),
      Nf = If(1474);
    const Gf = 1.2,
      Zf = .2,
      xf = new Set(["Escape", "KeyG"]),
      Mf = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Wf = "ArrowUp",
      qf = new Set([...Object.keys(Mf), Wf, "ArrowDown"]),
      gf = 32,
      pf = 1,
      Ff = 10,
      Hf = "F4",
      ft = "Period",
      tt = Math.PI / 2 - .001,
      It = Math.PI / 6,
      bt = Math.PI / 6,
      et = 1.08,
      Lt = [{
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
      nt = 24,
      Et = 7,
      dt = 4,
      ct = .01,
      st = 4;

    function Dt(ff) {
      let {
        heatmap: tf,
        scale: If,
        fullyOpaqueFrom: Df,
        bounds: zf,
        fitBounds: uf,
        schematic: Xf,
        controls: of,
        onStepTime: Cf,
        onShowAllTime: Uf,
        onTogglePlaying: Jf,
        getReadout: rf = null
      } = ff;
      const {
        t: Tf
      } = (0, Sf.B)(), {
        clientEscMenuOptions: Of
      } = (0, Vf.m)(["clientEscMenuOptions"]), kf = (0, bf.useRef)(null), lf = (0, bf.useRef)(null), Bf = (0, bf.useRef)(null), Qf = (0, jf.b)(kf), [pf, It] = (0, bf.useState)(!1), [bt, et] = (0, bf.useState)(!1), [Lt, nt] = (0, bf.useState)(!0), Et = (0, bf.useRef)(!1), [dt, st] = (0, bf.useState)(!1), Dt = bt || !Lt && dt, [Ot, lt] = (0, bf.useState)(!1), [Bt, Qt] = (0, bf.useState)(!0), [Yt, At] = (0, bf.useState)(null), St = zf.min, [Vt, jt] = (0, bf.useState)(St);
      Vt[0] === St[0] && Vt[1] === St[1] && Vt[2] === St[2] || (jt(St), null !== Yt && At({
        ...Yt,
        position: kt(Yt.position, kt(Vt, Kt(St, -1)))
      }));
      const Rt = (0, bf.useMemo)((() => function(ff) {
          return [ff.max[0] - ff.min[0] + 1, ff.max[1] - ff.min[1] + 1, ff.max[2] - ff.min[2] + 1]
        }(zf)), [zf]),
        Pt = (0, bf.useMemo)((() => function(ff, tf) {
          const If = [],
            bf = [];
          for (const [ef, Lf] of Object.entries(ff.frequencies)) {
            const ff = Number(ef);
            for (const [ef, nf] of Object.entries(Lf)) {
              const Lf = Number(ef);
              for (const [ef, Ef] of Object.entries(nf)) Ef <= 0 || (If.push(ff - tf[0], Lf - tf[1], Number(ef) - tf[2]), bf.push(Ef))
            }
          }
          return {
            positions: Int32Array.from(If),
            values: Float64Array.from(bf),
            count: bf.length
          }
        }(tf, St)), [tf, St]),
        yt = Gf * Of.cameraFOV / 100,
        mt = Qf.height > 0 ? Qf.width / Qf.height : 1,
        ht = (0, bf.useMemo)((() => function(ff, tf) {
          return {
            min: [ff.min[0] - tf[0], ff.min[1] - tf[1], ff.min[2] - tf[2]],
            max: [ff.max[0] - tf[0] + 1, ff.max[1] - tf[1] + 1, ff.max[2] - tf[2] + 1]
          }
        }(uf, St)), [uf, St]),
        vt = Jt(ht, mt, yt),
        Nt = null !== Yt && void 0 !== Yt ? Yt : vt,
        Gt = (0, bf.useRef)({
          fittedView: vt,
          fieldOfView: yt,
          mouseSensitivity: Of.mouseSensitivity,
          canLock: Lt
        });
      Gt.current = {
        fittedView: vt,
        fieldOfView: yt,
        mouseSensitivity: Of.mouseSensitivity,
        canLock: Lt
      };
      const Zt = (0, bf.useMemo)((() => {
          if (!Dt) return null;
          const ff = (ff, If, bf) => {
              var ef, Lf, nf;
              return null !== (ef = null === (Lf = tf.frequencies[ff + St[0]]) || void 0 === Lf || null === (nf = Lf[If + St[1]]) || void 0 === nf ? void 0 : nf[bf + St[2]]) && void 0 !== ef ? ef : 0
            },
            bf = function(ff, tf, If, bf) {
              let ef = 0,
                Lf = 1 / 0;
              for (const Df of [0, 1, 2]) {
                if (0 === tf[Df]) {
                  if (ff[Df] < 0 || ff[Df] > If[Df]) return null;
                  continue
                }
                const bf = (0 - ff[Df]) / tf[Df],
                  nf = (If[Df] - ff[Df]) / tf[Df];
                ef = Math.max(ef, Math.min(bf, nf)), Lf = Math.min(Lf, Math.max(bf, nf))
              }
              if (ef > Lf) return null;
              const nf = [0, 1, 2].map((bf => Math.min(If[bf] - 1, Math.max(0, Math.floor(ff[bf] + tf[bf] * ef))))),
                Ef = [0, 1, 2].map((ff => Math.sign(tf[ff]))),
                af = [0, 1, 2].map((If => {
                  if (0 === Ef[If]) return 1 / 0;
                  return ((Ef[If] > 0 ? nf[If] + 1 : nf[If]) - ff[If]) / tf[If]
                })),
                df = [0, 1, 2].map((ff => 0 === Ef[ff] ? 1 / 0 : Math.abs(1 / tf[ff])));
              let sf = null;
              for (;;) {
                const ff = bf(nf[0], nf[1], nf[2]);
                if (ff >= 1) return nf;
                ff > 0 && (sf = [nf[0], nf[1], nf[2]]);
                const tf = af[0] < af[1] ? af[0] < af[2] ? 0 : 2 : af[1] < af[2] ? 1 : 2;
                if (af[tf] > Lf) return sf;
                if (nf[tf] += Ef[tf], af[tf] += df[tf], nf[tf] < 0 || nf[tf] >= If[tf]) return sf
              }
            }(Nt.position, wt(Nt), Rt, ((tf, bf, ef) => (0, yf.A)(ff(tf, bf, ef), If, Df)));
          return null === bf ? null : {
            x: bf[0] + St[0],
            y: bf[1] + St[1],
            z: bf[2] + St[2],
            value: ff(bf[0], bf[1], bf[2])
          }
        }), [Dt, tf, St, Nt, Rt, If, Df]),
        {
          keyHandlers: xt
        } = (0, mf.h)({
          isEnabled: Dt,
          claimedKeyCodes: qf,
          Yu: ff => {
            At((tf => function(ff, tf) {
              const If = [Math.sin(ff.heading), 0, Math.cos(ff.heading)],
                bf = kt(kt(Kt(If, tf.forward), Kt(Ut(ff.heading), tf.right)), [0, tf.up, 0]);
              return {
                ...ff,
                position: kt(ff.position, bf)
              }
            }(null !== tf && void 0 !== tf ? tf : Gt.current.fittedView, ff)))
          },
          onZoomChange: lt
        });
      (0, bf.useEffect)((() => {
        const ff = lf.current;
        if (!ff) return;
        let tf;
        try {
          tf = function(ff, tf) {
            const If = new ef.d(ff, !0, {
                stencil: !1
              }, !0),
              bf = new Lf.d(If),
              [Df, zf, uf] = yf.S;
            bf.clearColor = new df.g(Df / 255, zf / 255, uf / 255, 1);
            const Xf = new nf.b("Heatmap3DCamera", sf.n.Zero(), bf);
            Xf.fov = tf, Xf.minZ = .05;
            const of = new Ef.c("Heatmap3DLight", new sf.n(.4, 1, -.6), bf);
            of.diffuse = df.e.White(), of.groundColor = df.e.Black(), of.specular = df.e.Black();
            const Cf = new af.b("Heatmap3DCellMaterial", bf);
            Cf.diffuseColor = new df.e(.4, .4, .4), Cf.emissiveColor = new df.e(.62, .62, .62), Cf.specularColor = df.e.Black();
            const Uf = wf("Heatmap3DCells", {
              size: 1
            }, bf);
            Uf.material = Cf, Uf.Uy = !1, Uf.Qy = !0, Uf.isVisible = !1;
            const Jf = wf("Heatmap3DTranslucentCells", {
              size: 1
            }, bf);
            Jf.material = Cf, Jf.hasVertexAlpha = !0, Jf.Uy = !1, Jf.Qy = !0, Jf.isVisible = !1;
            const rf = new af.b("Heatmap3DSchematicMaterial", bf);
            rf.diffuseColor = new df.e(.6, .6, .6), rf.emissiveColor = new df.e(.4, .4, .4), rf.specularColor = df.e.Black();
            const Tf = wf("Heatmap3DSchematicBlocks", {
              size: 1
            }, bf);
            Tf.material = rf, Tf.Uy = !1, Tf.Qy = !0, Tf.isVisible = !1;
            const Of = Kf("Heatmap3DTarget", {
              lines: Ct([-.52, -.52, -.52], [.52, .52, .52])
            }, bf);
            return Of.color = new df.e(.06, .14, .23), Of.renderingGroupId = 1, Of.Uy = !1, Of.isVisible = !1, {
              engine: If,
              ED: bf,
              camera: Xf,
              cells: Uf,
              translucentCells: Jf,
              translucent: {
                Tz: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Tf,
              targetOutline: Of,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: tf,
              needsRender: !0
            }
          }(ff, Gt.current.fieldOfView)
        } catch (If) {
          return console.error("Failed to start the 3D heatmap", If), void It(!0)
        }
        return Bf.current = tf, tf.engine.runRenderLoop((() => {
          const ff = tf.camera;
          ff.fov !== tf.targetFieldOfView && (ff.fov += (tf.targetFieldOfView - ff.fov) * (ff.fov > tf.targetFieldOfView ? .3 : .2), Math.abs(tf.targetFieldOfView - ff.fov) < 5e-4 && (ff.fov = tf.targetFieldOfView), tf.needsRender = !0), tf.needsRender && (tf.ED.render(), tf.needsRender = !tf.ED.isReady() || !tf.engine.areAllEffectsReady())
        })), () => {
          Bf.current = null, tf.engine.dispose()
        }
      }), []), (0, bf.useEffect)((() => {
        const ff = lf.current;
        if (!ff) return;
        const tf = () => {
            Et.current = !1, et(document.pointerLockElement === ff)
          },
          If = () => {
            Et.current && (Et.current = !1, nt(!1))
          },
          bf = tf => {
            const If = !Gt.current.canLock && document.activeElement === ff && 0 !== (1 & tf.buttons);
            if (document.pointerLockElement !== ff && !If) return;
            const bf = Gt.current.mouseSensitivity * vf.f;
            At((ff => function(ff, tf, If) {
              const bf = 2 * Math.PI;
              return {
                ...ff,
                heading: ((ff.heading + tf) % bf + bf) % bf,
                pitch: Math.max(-tt, Math.min(tt, ff.pitch + If))
              }
            }(null !== ff && void 0 !== ff ? ff : Gt.current.fittedView, tf.movementX * bf, tf.movementY * bf)))
          };
        return document.addEventListener("pointerlockchange", tf), document.addEventListener("pointerlockerror", If), document.addEventListener("pointermove", bf), () => {
          document.removeEventListener("pointerlockchange", tf), document.removeEventListener("pointerlockerror", If), document.removeEventListener("pointermove", bf), document.pointerLockElement === ff && (0, hf.c)()
        }
      }), []), (0, bf.useEffect)((() => {
        const ff = Bf.current;
        null !== ff && 0 !== Qf.width && 0 !== Qf.height && (ff.engine.resize(), ff.needsRender = !0)
      }), [Qf.width, Qf.height]), (0, bf.useEffect)((() => {
        const ff = Bf.current;
        null !== ff && (ff.targetFieldOfView = yt * (Ot ? Zf : 1))
      }), [yt, Ot]), (0, bf.useEffect)((() => {
        const ff = Bf.current;
        null !== ff && function(ff, tf, If, bf) {
          const ef = [],
            Lf = [],
            nf = [],
            Ef = [];
          for (let af = 0; af < tf.count; af++) {
            const ff = tf.values[af],
              df = (0, yf.A)(ff, If, bf);
            if (df <= 0) continue;
            const [sf, Df, zf] = (0, yf.s)((0, yf.O)(ff, If)), uf = df >= 1;
            (uf ? ef : nf).push(tf.positions[3 * af] + .5, tf.positions[3 * af + 1] + .5, tf.positions[3 * af + 2] + .5), (uf ? Lf : Ef).push(sf / 255, Df / 255, zf / 255, df)
          }
          Xt(ff.cells, Float32Array.from(ef), Float32Array.from(Lf), Lf.length / 4), ff.translucent = {
            Tz: Float32Array.from(nf),
            colours: Float32Array.from(Ef),
            count: Ef.length / 4
          }, ff.translucentSortedFrom = null, ot(ff), ff.needsRender = !0
        }(ff, Pt, If, Df)
      }), [Pt, If, Df]), (0, bf.useEffect)((() => {
        const ff = Bf.current;
        null !== ff && function(ff, tf) {
          ff.chunkGridOrigin = tf, ff.chunkGridCentre = null, ut(ff)
        }(ff, zf.min)
      }), [zf]), (0, bf.useEffect)((() => {
        const ff = Bf.current;
        null !== ff && function(ff, tf, If) {
          const bf = [],
            ef = [];
          if (null !== tf) {
            const {
              positions: ff,
              colours: Lf,
              count: nf
            } = tf.surface;
            for (let tf = 0; tf < nf; tf++) {
              const nf = [ff[3 * tf], ff[3 * tf + 1], ff[3 * tf + 2]];
              [0, 1, 2].every((ff => nf[ff] >= If.min[ff] - gf && nf[ff] <= If.max[ff] + gf)) && (bf.push(nf[0] - If.min[0] + .5, nf[1] - If.min[1] + .5, nf[2] - If.min[2] + .5), ef.push(Lf[3 * tf] / 255, Lf[3 * tf + 1] / 255, Lf[3 * tf + 2] / 255, 1))
            }
          }
          Xt(ff.schematicBlocks, Float32Array.from(bf), Float32Array.from(ef), ef.length / 4), ff.needsRender = !0
        }(ff, Xf, zf)
      }), [Xf, zf]), (0, bf.useEffect)((() => {
        const ff = Bf.current;
        null !== ff && null !== ff.chunkGrid && (ff.chunkGrid.isVisible = Bt, ff.needsRender = !0)
      }), [Bt, zf]), (0, bf.useEffect)((() => {
        const ff = Bf.current;
        null !== ff && function(ff, tf, If) {
          const {
            camera: bf
          } = ff;
          bf.position.set(tf.position[0], tf.position[1], tf.position[2]), bf.rotation.set(tf.pitch, tf.heading, 0);
          const ef = (Ff + 1) * Af.d.Gs * Math.sqrt(3);
          bf.maxZ = Math.max(ef, Math.hypot(...kt(tf.position, Kt(Tt({
            min: [0, 0, 0],
            max: If
          }), -1))) + 2 * Math.hypot(...If)), ut(ff), ot(ff), ff.needsRender = !0
        }(ff, Nt, Rt)
      }), [Nt, Rt]), (0, bf.useEffect)((() => {
        const ff = Bf.current;
        null !== ff && (ff.targetOutline.isVisible = null !== Zt, null !== Zt && ff.targetOutline.position.set(Zt.x - St[0] + .5, Zt.y - St[1] + .5, Zt.z - St[2] + .5), ff.needsRender = !0)
      }), [Zt, St]);
      return (0, Nf.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: kf,
        children: [(0, Nf.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: lf,
          style: {
            width: `${Qf.width}px`,
            height: `${Qf.height}px`
          },
          tabIndex: 0,
          "aria-label": Tf("3D heatmap"),
          onClick: () => {
            const ff = lf.current;
            if (null === ff) return;
            if (ff.focus({
                preventScroll: !0
              }), bt || !Lt) return;
            const tf = ff.requestPointerLock();
            tf instanceof Promise ? tf.catch((ff => {
              ff instanceof DOMException && ("WrongDocumentError" === ff.name || "NotSupportedError" === ff.name) && nt(!1)
            })) : Et.current = !0
          },
          ...xt,
          onKeyDown: ff => {
            if (Dt && xf.has(ff.code)) return ff.preventDefault(), void(() => {
              const ff = lf.current;
              null !== ff && document.pointerLockElement === ff ? (0, hf.c)() : null === ff || void 0 === ff || ff.blur()
            })();
            const tf = Mf[ff.code];
            return Dt && void 0 !== tf ? (ff.preventDefault(), void Cf(tf)) : Dt && (0, mf.e)("replayPlayPause", ff.code) && !(0, mf.e)("Zoom", ff.code) ? (ff.preventDefault(), void(ff.repeat || Jf())) : Dt && ff.code === Wf ? (ff.preventDefault(), void Uf()) : Dt && ff.code === ft ? (ff.preventDefault(), void At(null)) : Dt && ff.code === Hf ? (ff.preventDefault(), void Qt((ff => !ff))) : void xt.onKeyDown(ff)
          },
          onFocus: () => {
            st(!0)
          },
          onBlur: () => {
            st(!1), xt.onBlur()
          }
        }), pf && (0, Nf.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Tf("3D view isn't available in this browser.")
        }), Dt && (0, Nf.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Nf.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: Nt.position.map(((ff, tf) => (ff + St[tf]).toFixed(2))).join(" ")
        }), Bt && (0, Nf.jsx)(zt, {
          heading: Nt.heading,
          pitch: Nt.pitch,
          onViewFrom: ff => {
            const tf = Kt(ff, -1),
              If = 0 === tf[1] ? {
                heading: Math.atan2(tf[0], tf[2]),
                pitch: 0
              } : {
                heading: Nt.heading,
                pitch: tf[1] < 0 ? tt : -tt
              };
            At(Jt(ht, mt, yt, If))
          },
          onTurn: (ff, tf) => {
            At((If => function(ff, tf, If, bf) {
              return rt(ff, tf, {
                heading: ff.heading + If * ct,
                pitch: Math.max(-tt, Math.min(tt, ff.pitch + bf * ct))
              })
            }(null !== If && void 0 !== If ? If : Gt.current.fittedView, Tt(ht), ff, tf)))
          },
          onFlip: () => {
            At((ff => function(ff, tf) {
              return rt(ff, tf, {
                heading: ff.heading + Math.PI,
                pitch: -ff.pitch
              })
            }(null !== ff && void 0 !== ff ? ff : Gt.current.fittedView, Tt(ht))))
          }
        }), null !== Zt && (0, Nf.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === rf ? Tf("studio:heatmapBlockReadout", {
            x: Zt.x,
            y: Zt.y,
            z: Zt.z,
            count: (0, Yf.D)(Zt.value)
          }) : rf(Zt.x, Zt.y, Zt.z, Zt.value)
        }), (0, Nf.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [of, (0, Nf.jsx)(Rf.db, {
            active: null === Yt,
            onClick: () => {
              At(null)
            },
            children: (0, Nf.jsx)(Pf.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function zt(ff) {
      let {
        heading: tf,
        pitch: If,
        onViewFrom: ef,
        onTurn: Lf,
        onFlip: nf
      } = ff;
      const {
        t: Ef
      } = (0, Sf.B)(), af = (0, bf.useRef)(null), df = wt({
        heading: tf,
        pitch: If
      }), sf = Ut(tf), Df = Bt(df, sf), zf = nt + Et + 2, uf = Lt.flatMap((ff => [1, -1].map((tf => {
        const If = Kt(ff.direction, tf);
        return {
          ...ff,
          sign: tf,
          direction: If,
          endX: zf + lt(If, sf) * nt,
          endY: zf - lt(If, Df) * nt,
          depth: lt(If, df)
        }
      })))).sort(((ff, tf) => tf.depth - ff.depth));
      return (0, Nf.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * zf,
        height: 2 * zf,
        "aria-hidden": !0,
        onPointerDown: ff => {
          var tf, If;
          ff.currentTarget.setPointerCapture(ff.pointerId);
          const bf = ff.target,
            ef = bf.getAttribute("data-end");
          af.current = {
            pointerId: ff.pointerId,
            x: ff.clientX,
            y: ff.clientY,
            travel: 0,
            side: null === ef ? null : null !== (tf = null === (If = uf[Number(ef)]) || void 0 === If ? void 0 : If.direction) && void 0 !== tf ? tf : null,
            isOnMiddle: bf.hasAttribute("data-middle")
          }
        },
        onPointerMove: ff => {
          const tf = af.current;
          if (null === tf || tf.pointerId !== ff.pointerId) return;
          const If = ff.clientX - tf.x,
            bf = ff.clientY - tf.y;
          tf.x = ff.clientX, tf.y = ff.clientY, tf.travel += Math.abs(If) + Math.abs(bf), tf.travel >= st && Lf(If, bf)
        },
        onPointerUp: ff => {
          const tf = af.current;
          af.current = null, null === tf || tf.pointerId !== ff.pointerId || tf.travel >= st || (null !== tf.side ? ef(tf.side) : tf.isOnMiddle && nf())
        },
        onPointerCancel: () => {
          af.current = null
        },
        children: [uf.map(((ff, tf) => {
          const If = ff.sign > 0;
          return (0, Nf.jsxs)("g", {
            children: [(0, Nf.jsx)("line", {
              x1: zf,
              y1: zf,
              x2: ff.endX,
              y2: ff.endY,
              stroke: ff.colour,
              strokeOpacity: If ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Nf.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": tf,
              cx: ff.endX,
              cy: ff.endY,
              r: If ? Et : Et - 1,
              fill: ff.colour,
              fillOpacity: If ? 1 : .3,
              stroke: ff.colour,
              strokeWidth: If ? 0 : 1.5,
              children: (0, Nf.jsx)("title", {
                children: `${Ef("View from")} ${If?"+":"\u2212"}${ff.name}`
              })
            }), If && (0, Nf.jsx)("text", {
              pointerEvents: "none",
              x: ff.endX,
              y: ff.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: ff.name
            })]
          }, `${If?"+":"-"}${ff.name}`)
        })), (0, Nf.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: zf,
          cy: zf,
          r: dt,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Nf.jsx)("title", {
            children: Ef("View from the opposite side")
          })
        })]
      })
    }

    function ut(ff) {
      var tf, If, bf;
      const {
        chunkGridOrigin: ef,
        camera: Lf
      } = ff;
      if (null === ef) return;
      const nf = [Lf.position.x, Lf.position.y, Lf.position.z],
        Ef = [0, 2].map((ff => Math.floor((nf[ff] + ef[ff]) / Af.d.Gs))),
        af = ff.chunkGridCentre;
      if (null !== af && af.every(((ff, tf) => ff === Ef[tf]))) return;
      const Df = null === (tf = null === (If = ff.chunkGrid) || void 0 === If ? void 0 : If.isVisible) || void 0 === tf || tf;
      null === (bf = ff.chunkGrid) || void 0 === bf || bf.dispose();
      const [zf, uf] = [0, 2].map(((ff, tf) => {
        const If = [];
        for (let bf = Ef[tf] - Ff; bf <= Ef[tf] + Ff + 1; bf++) If.push(bf * Af.d.Gs - ef[ff]);
        return If
      })), Xf = -ef[1], of = [];
      for (const df of uf) of.push([new sf.n(zf[0], Xf, df), new sf.n(zf[zf.length - 1], Xf, df)]);
      for (const df of zf) of.push([new sf.n(df, Xf, uf[0]), new sf.n(df, Xf, uf[uf.length - 1])]);
      const Cf = Kf("Heatmap3DChunkGrid", {
        lines: of
      }, ff.ED);
      Cf.color = new df.e(.45, .6, .78), Cf.Uy = !1, Cf.isVisible = Df, ff.chunkGrid = Cf, ff.chunkGridCentre = Ef, ff.needsRender = !0
    }

    function Xt(ff, tf, If, bf) {
      ff.Sy("matrix", function(ff, tf) {
        const If = new Float32Array(16 * tf);
        for (let bf = 0; bf < tf; bf++) {
          const tf = 16 * bf;
          If[tf] = 1, If[tf + 5] = 1, If[tf + 10] = 1, If[tf + 12] = ff[3 * bf], If[tf + 13] = ff[3 * bf + 1], If[tf + 14] = ff[3 * bf + 2], If[tf + 15] = 1
        }
        return If
      }(tf, bf), 16, !0), ff.Sy("color", If, 4, !0), ff.isVisible = bf > 0
    }

    function ot(ff) {
      const {
        camera: tf,
        translucent: If
      } = ff, bf = [tf.position.x, tf.position.y, tf.position.z], ef = ff.translucentSortedFrom;
      if (null !== ef && Math.hypot(bf[0] - ef[0], bf[1] - ef[1], bf[2] - ef[2]) < pf) return;
      ff.translucentSortedFrom = bf;
      const Lf = new Float64Array(If.count),
        nf = new Uint32Array(If.count);
      for (let df = 0; df < If.count; df++) {
        const ff = If.Tz[3 * df] - bf[0],
          tf = If.Tz[3 * df + 1] - bf[1],
          ef = If.Tz[3 * df + 2] - bf[2];
        Lf[df] = ff * ff + tf * tf + ef * ef, nf[df] = df
      }
      nf.sort(((ff, tf) => Lf[tf] - Lf[ff]));
      const Ef = new Float32Array(3 * If.count),
        af = new Float32Array(4 * If.count);
      nf.forEach(((ff, tf) => {
        Ef.set(If.Tz.subarray(3 * ff, 3 * ff + 3), 3 * tf), af.set(If.colours.subarray(4 * ff, 4 * ff + 4), 4 * tf)
      })), Xt(ff.translucentCells, Ef, af, If.count), ff.needsRender = !0
    }

    function Ct(ff, tf) {
      const If = (If, bf, ef) => new sf.n(0 === If ? ff[0] : tf[0], 0 === bf ? ff[1] : tf[1], 0 === ef ? ff[2] : tf[2]),
        bf = [];
      for (const ef of [0, 1])
        for (const ff of [0, 1]) bf.push([If(0, ef, ff), If(1, ef, ff)], [If(ef, 0, ff), If(ef, 1, ff)], [If(ef, ff, 0), If(ef, ff, 1)]);
      return bf
    }

    function wt(ff) {
      return [Math.sin(ff.heading) * Math.cos(ff.pitch), -Math.sin(ff.pitch), Math.cos(ff.heading) * Math.cos(ff.pitch)]
    }

    function Ut(ff) {
      return [Math.cos(ff), 0, -Math.sin(ff)]
    }

    function Jt(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: It,
        pitch: bt
      };
      const ef = [ff.max[0] - ff.min[0], ff.max[1] - ff.min[1], ff.max[2] - ff.min[2]],
        Lf = wt(bf),
        nf = Ut(bf.heading),
        Ef = Bt(Lf, nf),
        af = Math.tan(If / 2),
        df = af * tf;
      let sf = 1;
      for (const Df of [-ef[0] / 2, ef[0] / 2])
        for (const ff of [-ef[1] / 2, ef[1] / 2])
          for (const tf of [-ef[2] / 2, ef[2] / 2]) {
            const If = [Df, ff, tf],
              bf = lt(If, Lf);
            sf = Math.max(sf, Math.abs(lt(If, nf)) / df - bf, Math.abs(lt(If, Ef)) / af - bf)
          }
      return {
        position: kt([ff.min[0] + ef[0] / 2, ff.min[1] + ef[1] / 2, ff.min[2] + ef[2] / 2], Kt(Lf, -sf * et)),
        heading: bf.heading,
        pitch: bf.pitch
      }
    }

    function rt(ff, tf, If) {
      const bf = Ot(ff),
        ef = Ot(If),
        Lf = kt(ff.position, Kt(tf, -1)),
        nf = [0, 1, 2].reduce(((ff, tf) => kt(ff, Kt(ef[tf], lt(Lf, bf[tf])))), [0, 0, 0]);
      return {
        position: kt(tf, nf),
        heading: If.heading,
        pitch: If.pitch
      }
    }

    function Tt(ff) {
      return Kt(kt(ff.min, ff.max), .5)
    }

    function Ot(ff) {
      const tf = wt(ff),
        If = Ut(ff.heading);
      return [tf, If, Bt(tf, If)]
    }

    function kt(ff, tf) {
      return [ff[0] + tf[0], ff[1] + tf[1], ff[2] + tf[2]]
    }

    function Kt(ff, tf) {
      return [ff[0] * tf, ff[1] * tf, ff[2] * tf]
    }

    function lt(ff, tf) {
      return ff[0] * tf[0] + ff[1] * tf[1] + ff[2] * tf[2]
    }

    function Bt(ff, tf) {
      return [ff[1] * tf[2] - ff[2] * tf[1], ff[2] * tf[0] - ff[0] * tf[2], ff[0] * tf[1] - ff[1] * tf[0]]
    }
  },
  40541: (ff, tf, If) => {
    If.d(tf, {
      B: () => sf,
      c: () => bf,
      f: () => ef,
      g: () => zf,
      k: () => Df,
      m: () => Ef,
      p: () => Xf,
      s: () => of,
      u: () => df,
      y: () => af
    });
    const bf = Math.PI / 2 - .001,
      ef = .0066 * Math.PI / 180,
      Lf = 2 * Math.PI,
      nf = 1e-9;

    function Ef(ff, tf) {
      tf.heading = ff.heading, tf.pitch = ff.pitch
    }

    function af(ff, tf) {
      const If = tf - ff;
      return If - Lf * Math.floor((If + Math.PI) / Lf)
    }

    function df(ff) {
      if (!Number.isFinite(ff)) return ff;
      const tf = ff - Lf * Math.floor(ff / Lf);
      return tf < Lf ? tf : 0
    }

    function sf(ff, tf) {
      return ff + af(ff, tf)
    }

    function Df(ff) {
      return Math.max(-bf, Math.min(bf, ff))
    }

    function zf(ff, tf, If) {
      const bf = Math.cos(tf);
      return If[0] = bf * Math.sin(ff), If[1] = -Math.sin(tf), If[2] = bf * Math.cos(ff), If
    }

    function uf(ff, tf, If, bf) {
      const ef = Math.sqrt(ff * ff + If * If);
      return ef < nf && Math.abs(tf) < nf || (ef >= nf && (bf.heading = Math.atan2(ff, If)), bf.pitch = Df(Math.atan2(-tf, ef) + 0)), bf
    }

    function Xf(ff, tf) {
      return uf(ff[0], ff[1], ff[2], tf)
    }

    function of(ff, tf, If) {
      return uf(tf[0] - ff[0], tf[1] - ff[1], tf[2] - ff[2], If)
    }
  },
  41792: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf
    });
    var bf = If(3924),
      ef = If(3927);

    function Lf() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function nf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lf;
      (0, ef.t)(bf.l.PointerLock, bf.m.Releasing, 0, 0, 0), ff()
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);