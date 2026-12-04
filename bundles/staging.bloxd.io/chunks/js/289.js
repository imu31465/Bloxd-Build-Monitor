export const id = 289;
export const ids = [289, 295, 299];
export const modules = {
  43957: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Xs
    });
    var fs = xs(42004),
      Bs = xs(43740),
      Gs = xs(43928),
      Ys = {};
    class Xs {
      constructor(ss) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
      }
      add(ss) {
        const ds = ss.getSimpleName();
        this.attached[ds] ? fs.d.Warn("camera input of type " + ds + " already exists on camera") : (this.attached[ds] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(this.noPreventDefault))
      }
      remove(ss) {
        for (const ds in this.attached) {
          const xs = this.attached[ds];
          if (xs === ss) return xs.detachControl(), xs.camera = null, delete this.attached[ds], void this.rebuildInputCheck()
        }
      }
      removeByType(ss) {
        for (const ds in this.attached) {
          const xs = this.attached[ds];
          xs.getClassName() === ss && (xs.detachControl(), xs.camera = null, delete this.attached[ds], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ss) {
        const ds = this.checkInputs;
        return () => {
          ds(), ss()
        }
      }
      attachInput(ss) {
        this.attachedToElement && ss.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ss = !Gs.b.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
          for (const ds in this.attached) this.attached[ds].attachControl(ss)
        }
      }
      detachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const ds in this.attached) this.attached[ds].detachControl(), ss && (this.attached[ds].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ss in this.attached) {
          const ds = this.attached[ss];
          ds.checkInputs && (this.checkInputs = this._addCheckInputs(ds.checkInputs.bind(ds)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ss) {
        const ds = {};
        for (const xs in this.attached) {
          const ss = this.attached[xs],
            fs = Bs.b.Serialize(ss);
          ds[ss.getClassName()] = fs
        }
        ss.inputsmgr = ds
      }
      parse(ss) {
        const ds = ss.inputsmgr;
        if (ds) {
          this.clear();
          for (const ss in ds) {
            const xs = Ys[ss];
            if (xs) {
              const fs = ds[ss],
                Gs = Bs.b.Parse((() => new xs), fs, null);
              this.add(Gs)
            }
          }
        } else
          for (const xs in this.attached) {
            const ds = Ys[this.attached[xs].getClassName()];
            if (ds) {
              const fs = Bs.b.Parse((() => new ds), ss, null);
              this.remove(this.attached[xs]), this.add(fs)
            }
          }
      }
    }
  },
  43965: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs.b
    });
    var fs = xs(43970);
    (0, fs.c)()
  },
  43970: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      c: () => Ks
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(40273),
      Ys = xs(40390),
      Xs = xs(43974),
      rs = xs(43930),
      Es = xs(40317);
    let qs = (() => {
        var ss;
        let ds, xs, rs = Xs.e,
          Es = [],
          qs = [],
          Ns = [],
          Ks = [];
        return ss = class extends rs {
          constructor(ss, ds, xs, Bs) {
            super(ss, xs, Bs), this.groundColor = (0, fs.l)(this, Es, new Ys.c(0, 0, 0)), this.direction = ((0, fs.l)(this, qs), (0, fs.l)(this, Ns, void 0)), (0, fs.l)(this, Ks), this.direction = ds || Gs.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Gs.o.Normalize(ss.subtract(Gs.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, ds) {
            const xs = Gs.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", xs.x, xs.y, xs.z, 0, ds), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), ds), this
          }
          transferToNodeMaterialEffect(ss, ds) {
            const xs = Gs.o.Normalize(this.direction);
            return ss.setFloat3(ds, xs.x, xs.y, xs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Gs.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Xs.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, ds) {
            ss["HEMILIGHT" + ds] = !0
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(rs[Symbol.metadata] ?? null) : void 0;
          ds = [(0, Bs.p)()], xs = [(0, Bs.H)()], (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, ds) => {
                ss.groundColor = ds
              }
            },
            metadata: Gs
          }, Es, qs), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, ds) => {
                ss.direction = ds
              }
            },
            metadata: Gs
          }, Ns, Ks), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss
      })(),
      Ns = !1;

    function Ks() {
      Ns || (Ns = !0, rs.e.AddNodeConstructor("Light_Type_3", ((ss, ds) => () => new qs(ss, Gs.o.Zero(), ds))), (0, Es.e)("BABYLON.HemisphericLight", qs))
    }
  },
  40387: (ss, ds, xs) => {
    xs.d(ds, {
      Color3: () => fs.c,
      b: () => fs.d
    });
    var fs = xs(40390);
    (0, fs.g)()
  },
  40990: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(40997);
    class Bs {
      static GetPlanes(ss) {
        const ds = [];
        for (let xs = 0; xs < 6; xs++) ds.push(new fs.b(0, 0, 0, 0));
        return Bs.GetPlanesToRef(ss, ds), ds
      }
      static GetNearPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[2], ds.normal.y = xs[7] + xs[6], ds.normal.z = xs[11] + xs[10], ds.d = xs[15] + xs[14], ds.normalize()
      }
      static GetFarPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[2], ds.normal.y = xs[7] - xs[6], ds.normal.z = xs[11] - xs[10], ds.d = xs[15] - xs[14], ds.normalize()
      }
      static GetLeftPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[0], ds.normal.y = xs[7] + xs[4], ds.normal.z = xs[11] + xs[8], ds.d = xs[15] + xs[12], ds.normalize()
      }
      static GetRightPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[0], ds.normal.y = xs[7] - xs[4], ds.normal.z = xs[11] - xs[8], ds.d = xs[15] - xs[12], ds.normalize()
      }
      static GetTopPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[1], ds.normal.y = xs[7] - xs[5], ds.normal.z = xs[11] - xs[9], ds.d = xs[15] - xs[13], ds.normalize()
      }
      static GetBottomPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[1], ds.normal.y = xs[7] + xs[5], ds.normal.z = xs[11] + xs[9], ds.d = xs[15] + xs[13], ds.normalize()
      }
      static GetPlanesToRef(ss, ds) {
        Bs.GetNearPlaneToRef(ss, ds[0]), Bs.GetFarPlaneToRef(ss, ds[1]), Bs.GetLeftPlaneToRef(ss, ds[2]), Bs.GetRightPlaneToRef(ss, ds[3]), Bs.GetTopPlaneToRef(ss, ds[4]), Bs.GetBottomPlaneToRef(ss, ds[5])
      }
      static IsPointInFrustum(ss, ds) {
        for (let xs = 0; xs < 6; xs++)
          if (ds[xs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40997: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(40273);
    class Bs {
      constructor(ss, ds, xs, Bs) {
        this.normal = new fs.o(ss, ds, xs), this.d = Bs
      }
      cGs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Bs(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let ss = this.normal.getHashCode();
        return ss = 397 * ss ^ this.d, ss
      }
      normalize() {
        const ss = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let ds = 0;
        return 0 !== ss && (ds = 1 / ss), this.normal.x *= ds, this.normal.y *= ds, this.normal.z *= ds, this.d *= ds, this
      }
      transform(ss) {
        const ds = Bs._TmpMatrix;
        ss.invertToRef(ds);
        const xs = ds.m,
          fs = this.normal.x,
          Gs = this.normal.y,
          Ys = this.normal.z,
          Xs = this.d,
          rs = fs * xs[0] + Gs * xs[1] + Ys * xs[2] + Xs * xs[3],
          Es = fs * xs[4] + Gs * xs[5] + Ys * xs[6] + Xs * xs[7],
          qs = fs * xs[8] + Gs * xs[9] + Ys * xs[10] + Xs * xs[11],
          Ns = fs * xs[12] + Gs * xs[13] + Ys * xs[14] + Xs * xs[15];
        return new Bs(rs, Es, qs, Ns)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, ds, xs) {
        const fs = ds.x - ss.x,
          Bs = ds.y - ss.y,
          Gs = ds.z - ss.z,
          Ys = xs.x - ss.x,
          Xs = xs.y - ss.y,
          rs = xs.z - ss.z,
          Es = Bs * rs - Gs * Xs,
          qs = Gs * Ys - fs * rs,
          Ns = fs * Xs - Bs * Ys,
          Ks = Math.sqrt(Es * Es + qs * qs + Ns * Ns);
        let ws;
        return ws = 0 !== Ks ? 1 / Ks : 0, this.normal.x = Es * ws, this.normal.y = qs * ws, this.normal.z = Ns * ws, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, ds) {
        return fs.o.Dot(this.normal, ss) <= ds
      }
      signedDistanceTo(ss) {
        return fs.o.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new Bs(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, ds, xs) {
        const fs = new Bs(0, 0, 0, 0);
        return fs.copyFromPoints(ss, ds, xs), fs
      }
      static FromPositionAndNormal(ss, ds) {
        const xs = new Bs(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, ds, xs)
      }
      static FromPositionAndNormalToRef(ss, ds, xs) {
        return xs.normal.Xk(ds), xs.normal.normalize(), xs.d = -ss.dot(xs.normal), xs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, ds, xs) {
        const Bs = -(ds.x * ss.x + ds.y * ss.y + ds.z * ss.z);
        return fs.o.Dot(xs, ds) + Bs
      }
    }
    Bs._TmpMatrix = fs.d.Identity()
  },
  40271: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      Matrix: () => fs.d,
      Quaternion: () => fs.f,
      RegisterMathVector: () => fs.j,
      TmpVectors: () => fs.k,
      Vector2: () => fs.m,
      kK: () => fs.o,
      Vector4: () => fs.p
    });
    var fs = xs(40273);
    (0, fs.j)()
  },
  41336: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor(ss, ds, xs, fs) {
        this.x = ss, this.y = ds, this.width = xs, this.height = fs
      }
      toGlobal(ss, ds) {
        return new fs(this.x * ss, this.y * ds, this.width * ss, this.height * ds)
      }
      toGlobalToRef(ss, ds, xs) {
        return xs.x = this.x * ss, xs.y = this.y * ds, xs.width = this.width * ss, xs.height = this.height * ds, this
      }
      clone() {
        return new fs(this.x, this.y, this.width, this.height)
      }
    }
  },
  44132: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Es
    });
    var fs = xs(40273),
      Bs = xs(40390),
      Gs = xs(44140),
      Ys = xs(44152),
      Xs = xs(44170);

    function rs(ss) {
      let ds = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const xs = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Gs = [],
        rs = ss.width || ss.size || 1,
        Es = ss.height || ss.size || 1,
        qs = ss.depth || ss.size || 1,
        Ns = ss.wrap || !1;
      let Ks = void 0 === ss.topBaseAt ? 1 : ss.topBaseAt,
        ws = void 0 === ss.bottomBaseAt ? 0 : ss.bottomBaseAt;
      Ks = (Ks + 4) % 4, ws = (ws + 4) % 4;
      let Ls = [2, 0, 3, 1][Ks],
        Vs = [2, 0, 1, 3][ws],
        Fs = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Ns) {
        ds = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Fs = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let ss = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          xs = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const fs = [17, 18, 19, 16],
          Bs = [22, 23, 20, 21];
        for (; Ls > 0;) ss.unshift(ss.pop()), fs.unshift(fs.pop()), Ls--;
        for (; Vs > 0;) xs.unshift(xs.pop()), Bs.unshift(Bs.pop()), Vs--;
        ss = ss.flat(), xs = xs.flat(), Fs = Fs.concat(ss).concat(xs), ds.push(fs[0], fs[2], fs[3], fs[0], fs[1], fs[2]), ds.push(Bs[0], Bs[2], Bs[3], Bs[0], Bs[1], Bs[2])
      }
      const is = [rs / 2, Es / 2, qs / 2],
        Os = Fs.reduce(((ss, ds, xs) => ss.concat(ds * is[xs % 3])), []),
        ps = 0 === ss.sideOrientation ? 0 : ss.sideOrientation || Ys.d.DEFAULTSIDE,
        us = ss.faceUV || new Array(6),
        gs = ss.faceColors,
        es = [];
      for (let Ys = 0; Ys < 6; Ys++) void 0 === us[Ys] && (us[Ys] = new fs.p(0, 0, 1, 1)), gs && void 0 === gs[Ys] && (gs[Ys] = new Bs.d(1, 1, 1, 1));
      for (let fs = 0; fs < 6; fs++)
        if (Gs.push(us[fs].z, Xs.b ? 1 - us[fs].w : us[fs].w), Gs.push(us[fs].x, Xs.b ? 1 - us[fs].w : us[fs].w), Gs.push(us[fs].x, Xs.b ? 1 - us[fs].y : us[fs].y), Gs.push(us[fs].z, Xs.b ? 1 - us[fs].y : us[fs].y), gs)
          for (let ss = 0; ss < 4; ss++) es.push(gs[fs].r, gs[fs].g, gs[fs].b, gs[fs].a);
      Ys.d._ComputeSides(ps, Os, ds, xs, Gs, ss.frontUVs, ss.backUVs);
      const Rs = new Ys.d;
      if (Rs.indices = ds, Rs.positions = Os, Rs.normals = xs, Rs.uvs = Gs, gs) {
        const ss = ps === Ys.d.DOUBLESIDE ? es.concat(es) : es;
        Rs.colors = ss
      }
      return Rs
    }

    function Es(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const fs = new Gs.b(ss, xs);
      ds.sideOrientation = Gs.b._GetDefaultSideOrientation(ds.sideOrientation), fs._originalBuilderSideOrientation = ds.sideOrientation;
      return rs(ds).applyToMesh(fs, ds.updatable), fs
    }
    let qs = !1;
    qs || (qs = !0, Ys.d.CreateBox = rs, Gs.b.CreateBox = function(ss, ds) {
      return Es(ss, {
        size: ds,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  44199: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ns
    });
    var fs = xs(40273),
      Bs = xs(44140),
      Gs = xs(44152),
      Ys = xs(44204),
      Xs = xs(43867),
      rs = xs(42004);

    function Es(ss) {
      const ds = [],
        xs = [],
        fs = ss.lines,
        Bs = ss.colors,
        Ys = [];
      let Xs = 0;
      for (let Gs = 0; Gs < fs.length; Gs++) {
        const ss = fs[Gs];
        for (let fs = 0; fs < ss.length; fs++) {
          const {
            x: rs,
            y: Es,
            z: qs
          } = ss[fs];
          if (xs.push(rs, Es, qs), Bs) {
            const ss = Bs[Gs],
              {
                r: ds,
                g: xs,
                b: Xs,
                a: rs
              } = ss[fs];
            Ys.push(ds, xs, Xs, rs)
          }
          fs > 0 && (ds.push(Xs - 1), ds.push(Xs)), Xs++
        }
      }
      const rs = new Gs.d;
      return rs.indices = ds, rs.positions = xs, Bs && (rs.colors = Ys), rs
    }

    function qs(ss) {
      const ds = ss.dashSize || 3,
        xs = ss.gapSize || 1,
        Bs = ss.dashNb || 200,
        Ys = ss.points,
        Xs = [],
        rs = [],
        Es = fs.o.Zero();
      let qs, Ns, Ks, ws = 0,
        Ls = 0;
      for (Ks = 0; Ks < Ys.length - 1; Ks++) Ys[Ks + 1].subtractToRef(Ys[Ks], Es), ws += Es.length();
      const Vs = ws / Bs,
        Fs = ds * Vs / (ds + xs);
      for (Ks = 0; Ks < Ys.length - 1; Ks++) {
        Ys[Ks + 1].subtractToRef(Ys[Ks], Es), qs = Math.floor(Es.length() / Vs), Es.normalize();
        for (let ss = 0; ss < qs; ss++) Ns = Vs * ss, Xs.push(Ys[Ks].x + Ns * Es.x, Ys[Ks].y + Ns * Es.y, Ys[Ks].z + Ns * Es.z), Xs.push(Ys[Ks].x + (Ns + Fs) * Es.x, Ys[Ks].y + (Ns + Fs) * Es.y, Ys[Ks].z + (Ns + Fs) * Es.z), rs.push(Ls, Ls + 1), Ls += 2
      }
      const is = new Gs.d;
      return is.positions = Xs, is.indices = rs, is
    }

    function Ns(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const fs = ds.instance,
        Bs = ds.lines,
        Gs = ds.colors;
      if (fs) {
        const ss = fs.getVerticesData(Xs.l.PositionKind);
        let ds, xs;
        Gs && (ds = fs.getVerticesData(Xs.l.ColorKind));
        let Ys = 0,
          rs = 0;
        for (let fs = 0; fs < Bs.length; fs++) {
          const Xs = Bs[fs];
          for (let Bs = 0; Bs < Xs.length; Bs++) ss[Ys] = Xs[Bs].x, ss[Ys + 1] = Xs[Bs].y, ss[Ys + 2] = Xs[Bs].z, Gs && ds && (xs = Gs[fs], ds[rs] = xs[Bs].r, ds[rs + 1] = xs[Bs].g, ds[rs + 2] = xs[Bs].b, ds[rs + 3] = xs[Bs].a, rs += 4), Ys += 3
        }
        return fs.updateVerticesData(Xs.l.PositionKind, ss, !1, !1), Gs && ds && fs.updateVerticesData(Xs.l.ColorKind, ds, !1, !1), fs.refreshBoundingInfo(), fs
      }
      const rs = !!Gs,
        qs = new Ys.e(ss, xs, null, void 0, void 0, rs, ds.useVertexAlpha, ds.material);
      return Es(ds).applyToMesh(qs, ds.updatable), qs
    }

    function Ks(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const fs = ds.colors ? [ds.colors] : null;
      return Ns(ss, {
        lines: [ds.points],
        updatable: ds.updatable,
        instance: ds.instance,
        colors: fs,
        useVertexAlpha: ds.useVertexAlpha,
        material: ds.material
      }, xs)
    }

    function ws(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Gs = ds.points,
        Xs = ds.instance,
        Es = ds.gapSize || 1,
        Ns = ds.dashSize || 3;
      if (Xs) {
        const ss = ss => {
          const ds = fs.o.Zero(),
            xs = ss.length / 6;
          let Bs, Ys, rs, Es, qs = 0,
            Ns = 0;
          for (rs = 0; rs < Gs.length - 1; rs++) Gs[rs + 1].subtractToRef(Gs[rs], ds), qs += ds.length();
          const Ks = qs / xs,
            ws = Xs._creationDataStorage.dashSize,
            Ls = ws * Ks / (ws + Xs._creationDataStorage.gapSize);
          for (rs = 0; rs < Gs.length - 1; rs++)
            for (Gs[rs + 1].subtractToRef(Gs[rs], ds), Bs = Math.floor(ds.length() / Ks), ds.normalize(), Es = 0; Es < Bs && Ns < ss.length;) Ys = Ks * Es, ss[Ns] = Gs[rs].x + Ys * ds.x, ss[Ns + 1] = Gs[rs].y + Ys * ds.y, ss[Ns + 2] = Gs[rs].z + Ys * ds.z, ss[Ns + 3] = Gs[rs].x + (Ys + Ls) * ds.x, ss[Ns + 4] = Gs[rs].y + (Ys + Ls) * ds.y, ss[Ns + 5] = Gs[rs].z + (Ys + Ls) * ds.z, Ns += 6, Es++;
          for (; Ns < ss.length;) ss[Ns] = Gs[rs].x, ss[Ns + 1] = Gs[rs].y, ss[Ns + 2] = Gs[rs].z, Ns += 3
        };
        return (ds.dashNb || ds.dashSize || ds.gapSize || ds.useVertexAlpha || ds.material) && rs.d.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), Xs.updateMeshPositions(ss, !1), Xs
      }
      const Ks = new Ys.e(ss, xs, null, void 0, void 0, void 0, ds.useVertexAlpha, ds.material);
      return qs(ds).applyToMesh(Ks, ds.updatable), Ks._creationDataStorage = new Bs.g, Ks._creationDataStorage.dashSize = Ns, Ks._creationDataStorage.gapSize = Es, Ks
    }
    let Ls = !1;
    Ls || (Ls = !0, Gs.d.CreateLineSystem = Es, Gs.d.CreateDashedLines = qs, Bs.b.CreateLines = function(ss, ds) {
      return Ks(ss, {
        points: ds,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, Bs.b.CreateDashedLines = function(ss, ds, xs, fs, Bs) {
      return ws(ss, {
        points: ds,
        dashSize: xs,
        gapSize: fs,
        dashNb: Bs,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  44204: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      f: () => Vs
    });
    var fs, Bs, Gs = xs(40390),
      Ys = xs(43867),
      Xs = xs(44140),
      rs = xs(44213),
      Es = xs(44014),
      qs = xs(44219),
      Ns = xs(43610);
    class Ks extends Xs.b {
      _isShaderMaterial(ss) {
        return !!ss && "ShaderMaterial" === ss.getClassName()
      }
      constructor(ss) {
        let ds = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fs = arguments.length > 5 ? arguments[5] : void 0,
          Bs = arguments.length > 6 ? arguments[6] : void 0,
          Xs = arguments.length > 7 ? arguments[7] : void 0;
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, ds, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = fs, this.useVertexAlpha = Bs, this.color = new Gs.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, ds && (this.color = ds.color.clone(), this.alpha = ds.alpha, this.useVertexColor = ds.useVertexColor, this.useVertexAlpha = ds.useVertexAlpha), this.intersectionThreshold = .1;
        const rs = {
          attributes: [Ys.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? rs.defines.push("#define VERTEXALPHA") : rs.needAlphaBlending = !1, this.useVertexColor ? (rs.defines.push("#define VERTEXCOLOR"), rs.attributes.push(Ys.l.ColorKind)) : (rs.uniforms.push("color"), this._color4 = new Gs.d), Xs) this.material = Xs;
        else {
          this.x_().IK().isWebGPU && !Ks.ForceGLSL && (this._shaderLanguage = 1), rs.shaderLanguage = this._shaderLanguage, rs.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([xs.e(697).then((() => xs(57449))), xs.e(703).then((() => xs(57456)))]) : await Promise.all([xs.e(679).then((() => xs(57460))), xs.e(685).then((() => xs(57466)))])
          };
          const ss = new qs.q("colorShader", this.x_(), "color", rs, !1);
          ss.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ss)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(ss) {
        const ds = this.material;
        if (ds === ss) return;
        const xs = ds && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ss), xs && ds?.dispose()
      }
      _setInternalMaterial(ss) {
        this._setMaterial(ss), this.material && (this.material.fillMode = Es.d.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ss) {}
      _bind(ss, ds) {
        if (!this._geometry) return this;
        const xs = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(ds, xs) : this._geometry._bind(ds, xs, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ss,
            g: ds,
            b: xs
          } = this.color;
          this._color4.set(ss, ds, xs, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ss, ds, xs) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const fs = this.x_().IK();
        return this._unIndexed ? fs.drawArraysType(Es.d.LineListDrawMode, ss.verticesStart, ss.verticesCount, xs) : fs.drawElementsType(Es.d.LineListDrawMode, ss.indexStart, ss.indexCount, xs), this
      }
      dispose(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || ds) && this.material?.dispose(!1, !1, !0), super.dispose(ss)
      }
      clone(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        if (ds && void 0 === ds._addToSceneRootNodes) {
          const xs = ds;
          return xs.source = this, new Ks(ss, this.x_(), xs.parent, xs.source, xs.doNotCloneChildren)
        }
        return new Ks(ss, this.x_(), ds, this, xs)
      }
      createInstance(ss) {
        const ds = new ws(ss, this);
        if (this.y_) {
          ds.y_ = {};
          for (const ss in this.y_) ds.y_[ss] = this.y_[ss]
        }
        return ds
      }
      serialize(ss) {
        super.serialize(ss), ss.color = this.color.cGs(), ss.alpha = this.alpha
      }
      static Parse(ss, ds) {
        const xs = new Ks(ss.name, ds);
        return xs.color = Gs.c.FromArray(ss.color), xs.alpha = ss.alpha, xs
      }
    }
    Ks.ForceGLSL = !1;
    class ws extends rs.b {
      constructor(ss, ds) {
        super(ss, ds), this.intersectionThreshold = ds.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Ls = !1;

    function Vs() {
      Ls || (Ls = !0, Xs.b._LinesMeshParser = (ss, ds) => Ks.Parse(ss, ds))
    }(fs = Ks.prototype).enableEdgesRendering ?? (fs.enableEdgesRendering = (0, Ns.g)("LinesMesh", "enableEdgesRendering")), (Bs = ws.prototype).enableEdgesRendering ?? (Bs.enableEdgesRendering = (0, Ns.g)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  42002: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(42004);
    const Bs = (ss, ds, xs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : xs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ds) : null;
    class Gs {
      static DeepCopy(ss, ds, xs, Gs) {
        let Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Xs = function(ss) {
          const ds = [];
          do {
            const xs = Object.getOwnPropertyNames(ss);
            for (const ss of xs) - 1 === ds.indexOf(ss) && ds.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ds
        }(ss);
        for (const Es of Xs) {
          if ("_" === Es[0] && (!Gs || -1 === Gs.indexOf(Es))) continue;
          if (Es.endsWith("Observable")) continue;
          if (xs && -1 !== xs.indexOf(Es)) continue;
          const Xs = ss[Es],
            qs = typeof Xs;
          if ("function" !== qs) try {
            if ("object" === qs)
              if (Xs instanceof Uint8Array) ds[Es] = Uint8Array.from(Xs);
              else if (Xs instanceof Array) {
              if (ds[Es] = [], Xs.length > 0)
                if ("object" == typeof Xs[0])
                  for (let ss = 0; ss < Xs.length; ss++) {
                    const xs = Bs(Xs[ss], ds, Ys); - 1 === ds[Es].indexOf(xs) && ds[Es].push(xs)
                  } else ds[Es] = Xs.slice(0)
            } else ds[Es] = Bs(Xs, ds, Ys);
            else ds[Es] = Xs
          } catch (rs) {
            fs.d.Warn(rs.message)
          }
        }
      }
    }
  },
  41150: (ss, ds, xs) => {
    function fs() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const ds = 16 * Math.random() | 0;
        return ("x" === ss ? ds : 3 & ds | 8).toString(16)
      }))
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  42004: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
      static _CheckLimit(ss, ds) {
        let xs = fs._LogLimitOutputs[ss];
        return xs ? xs.current++ : (xs = {
          limit: ds,
          current: 1
        }, fs._LogLimitOutputs[ss] = xs), xs.current <= xs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const xs = fs._LogLimitOutputs[ss];
        if (!xs || !fs.MessageLimitReached) return;
        const Bs = this._Levels[ds];
        xs.current === xs.limit && fs[Bs.name](fs.MessageLimitReached.replace(/%LIMIT%/g, "" + xs.limit).replace(/%TYPE%/g, Bs.name ?? ""))
      }
      static _AddLogEntry(ss) {
        fs._LogCache = ss + fs._LogCache, fs.OnNewCacheEntry && fs.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ds = ss => ss < 10 ? "0" + ss : "" + ss,
          xs = new Date;
        return "[" + ds(xs.getHours()) + ":" + ds(xs.getMinutes()) + ":" + ds(xs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ds) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const Bs = Array.isArray(ds) ? ds[0] : ds;
        if (void 0 !== xs && !fs._CheckLimit(Bs, xs)) return;
        const Gs = fs._FormatMessage(Bs),
          Ys = this._Levels[ss],
          Xs = Array.isArray(ds) ? ds.slice(1) : [];
        Ys.logFunc && Ys.logFunc("BJS - " + Gs, ...Xs);
        const rs = `<div style='color:${Ys.color}'>${Gs}</div><br>`;
        fs._AddLogEntry(rs), fs._GenerateLimitMessage(Bs, ss)
      }
      static get LogCache() {
        return fs._LogCache
      }
      static ClearLogCache() {
        fs._LogCache = "", fs._LogLimitOutputs = {}, fs.errorsCount = 0
      }
      static set LogLevels(ss) {
        fs.Log = fs._LogDisabled, fs.Warn = fs._LogDisabled, fs.Error = fs._LogDisabled;
        const ds = [fs.MessageLogLevel, fs.WarningLogLevel, fs.ErrorLogLevel];
        for (const xs of ds)
          if ((ss & xs) === xs) {
            const ss = this._Levels[xs];
            fs[ss.name] = fs._LogEnabled.bind(fs, xs)
          }
      }
    }
    fs.NoneLogLevel = 0, fs.MessageLogLevel = 1, fs.WarningLogLevel = 2, fs.ErrorLogLevel = 4, fs.AllLogLevel = 7, fs.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fs._LogCache = "", fs._LogLimitOutputs = {}, fs._Levels = [{}, {
      color: "white",
      logFunc: console.log,
      name: "Log"
    }, {
      color: "orange",
      logFunc: console.warn,
      name: "Warn"
    }, {}, {
      color: "red",
      logFunc: console.error,
      name: "Error"
    }], fs.errorsCount = 0, fs.Log = fs._LogEnabled.bind(fs, fs.MessageLogLevel), fs.Warn = fs._LogEnabled.bind(fs, fs.WarningLogLevel), fs.Error = fs._LogEnabled.bind(fs, fs.ErrorLogLevel)
  },
  43812: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs.h
    });
    var fs = xs(43818);
    (0, fs.e)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);