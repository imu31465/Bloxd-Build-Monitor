export const id = 288;
export const ids = [288, 294, 298];
export const modules = {
  43766: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      f: () => gs
    });
    var Ps = qs(41789),
      as = qs(43552),
      Ys = qs(43751),
      bs = {};
    class gs {
      constructor(ss) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
      }
      add(ss) {
        const Ms = ss.getSimpleName();
        this.attached[Ms] ? Ps.e.Warn("camera input of type " + Ms + " already exists on camera") : (this.attached[Ms] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(this.noPreventDefault))
      }
      remove(ss) {
        for (const Ms in this.attached) {
          const qs = this.attached[Ms];
          if (qs === ss) return qs.detachControl(), qs.camera = null, delete this.attached[Ms], void this.rebuildInputCheck()
        }
      }
      removeByType(ss) {
        for (const Ms in this.attached) {
          const qs = this.attached[Ms];
          qs.getClassName() === ss && (qs.detachControl(), qs.camera = null, delete this.attached[Ms], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ss) {
        const Ms = this.checkInputs;
        return () => {
          Ms(), ss()
        }
      }
      attachInput(ss) {
        this.attachedToElement && ss.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ss = !Ys.b.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
          for (const Ms in this.attached) this.attached[Ms].attachControl(ss)
        }
      }
      detachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Ms in this.attached) this.attached[Ms].detachControl(), ss && (this.attached[Ms].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ss in this.attached) {
          const Ms = this.attached[ss];
          Ms.checkInputs && (this.checkInputs = this._addCheckInputs(Ms.checkInputs.bind(Ms)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ss) {
        const Ms = {};
        for (const qs in this.attached) {
          const ss = this.attached[qs],
            Ps = as.e.Serialize(ss);
          Ms[ss.getClassName()] = Ps
        }
        ss.inputsmgr = Ms
      }
      parse(ss) {
        const Ms = ss.inputsmgr;
        if (Ms) {
          this.clear();
          for (const ss in Ms) {
            const qs = bs[ss];
            if (qs) {
              const Ps = Ms[ss],
                Ys = as.e.Parse((() => new qs), Ps, null);
              this.add(Ys)
            }
          }
        } else
          for (const qs in this.attached) {
            const Ms = bs[this.attached[qs].getClassName()];
            if (Ms) {
              const Ps = as.e.Parse((() => new Ms), ss, null);
              this.remove(this.attached[qs]), this.add(Ps)
            }
          }
      }
    }
  },
  43774: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps.c
    });
    var Ps = qs(43782);
    (0, Ps.f)()
  },
  43782: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      f: () => ds
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(40067),
      bs = qs(40196),
      gs = qs(43785),
      vs = qs(43753),
      Fs = qs(40115);
    let zs = (() => {
        var ss;
        let Ms, qs, vs = gs.e,
          Fs = [],
          zs = [],
          Xs = [],
          ds = [];
        return ss = class extends vs {
          constructor(ss, Ms, qs, as) {
            super(ss, qs, as), this.groundColor = (0, Ps.m)(this, Fs, new bs.c(0, 0, 0)), this.direction = ((0, Ps.m)(this, zs), (0, Ps.m)(this, Xs, void 0)), (0, Ps.m)(this, ds), this.direction = Ms || Ys.l.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Ys.l.Normalize(ss.subtract(Ys.l.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, Ms) {
            const qs = Ys.l.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", qs.x, qs.y, qs.z, 0, Ms), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Ms), this
          }
          transferToNodeMaterialEffect(ss, Ms) {
            const qs = Ys.l.Normalize(this.direction);
            return ss.setFloat3(Ms, qs.x, qs.y, qs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ys.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return gs.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, Ms) {
            ss["HEMILIGHT" + Ms] = !0
          }
        }, (() => {
          const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(vs[Symbol.metadata] ?? null) : void 0;
          Ms = [(0, as.o)()], qs = [(0, as.L)()], (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, Ms) => {
                ss.groundColor = Ms
              }
            },
            metadata: Ys
          }, Fs, zs), (0, Ps.i)(null, null, qs, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, Ms) => {
                ss.direction = Ms
              }
            },
            metadata: Ys
          }, Xs, ds), Ys && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ys
          })
        })(), ss
      })(),
      Xs = !1;

    function ds() {
      Xs || (Xs = !0, vs.c.AddNodeConstructor("Light_Type_3", ((ss, Ms) => () => new zs(ss, Ys.l.Zero(), Ms))), (0, Fs.e)("BABYLON.HemisphericLight", zs))
    }
  },
  40192: (ss, Ms, qs) => {
    qs.d(Ms, {
      Color3: () => Ps.c,
      c: () => Ps.f
    });
    var Ps = qs(40196);
    (0, Ps.j)()
  },
  40801: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(40809);
    class as {
      static GetPlanes(ss) {
        const Ms = [];
        for (let qs = 0; qs < 6; qs++) Ms.push(new Ps.b(0, 0, 0, 0));
        return as.GetPlanesToRef(ss, Ms), Ms
      }
      static GetNearPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[2], Ms.normal.y = qs[7] + qs[6], Ms.normal.z = qs[11] + qs[10], Ms.d = qs[15] + qs[14], Ms.normalize()
      }
      static GetFarPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[2], Ms.normal.y = qs[7] - qs[6], Ms.normal.z = qs[11] - qs[10], Ms.d = qs[15] - qs[14], Ms.normalize()
      }
      static GetLeftPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[0], Ms.normal.y = qs[7] + qs[4], Ms.normal.z = qs[11] + qs[8], Ms.d = qs[15] + qs[12], Ms.normalize()
      }
      static GetRightPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[0], Ms.normal.y = qs[7] - qs[4], Ms.normal.z = qs[11] - qs[8], Ms.d = qs[15] - qs[12], Ms.normalize()
      }
      static GetTopPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[1], Ms.normal.y = qs[7] - qs[5], Ms.normal.z = qs[11] - qs[9], Ms.d = qs[15] - qs[13], Ms.normalize()
      }
      static GetBottomPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[1], Ms.normal.y = qs[7] + qs[5], Ms.normal.z = qs[11] + qs[9], Ms.d = qs[15] + qs[13], Ms.normalize()
      }
      static GetPlanesToRef(ss, Ms) {
        as.GetNearPlaneToRef(ss, Ms[0]), as.GetFarPlaneToRef(ss, Ms[1]), as.GetLeftPlaneToRef(ss, Ms[2]), as.GetRightPlaneToRef(ss, Ms[3]), as.GetTopPlaneToRef(ss, Ms[4]), as.GetBottomPlaneToRef(ss, Ms[5])
      }
      static IsPointInFrustum(ss, Ms) {
        for (let qs = 0; qs < 6; qs++)
          if (Ms[qs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40809: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(40067);
    class as {
      constructor(ss, Ms, qs, as) {
        this.normal = new Ps.l(ss, Ms, qs), this.d = as
      }
      mbs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new as(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Ms = 0;
        return 0 !== ss && (Ms = 1 / ss), this.normal.x *= Ms, this.normal.y *= Ms, this.normal.z *= Ms, this.d *= Ms, this
      }
      transform(ss) {
        const Ms = as._TmpMatrix;
        ss.invertToRef(Ms);
        const qs = Ms.m,
          Ps = this.normal.x,
          Ys = this.normal.y,
          bs = this.normal.z,
          gs = this.d,
          vs = Ps * qs[0] + Ys * qs[1] + bs * qs[2] + gs * qs[3],
          Fs = Ps * qs[4] + Ys * qs[5] + bs * qs[6] + gs * qs[7],
          zs = Ps * qs[8] + Ys * qs[9] + bs * qs[10] + gs * qs[11],
          Xs = Ps * qs[12] + Ys * qs[13] + bs * qs[14] + gs * qs[15];
        return new as(vs, Fs, zs, Xs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Ms, qs) {
        const Ps = Ms.x - ss.x,
          as = Ms.y - ss.y,
          Ys = Ms.z - ss.z,
          bs = qs.x - ss.x,
          gs = qs.y - ss.y,
          vs = qs.z - ss.z,
          Fs = as * vs - Ys * gs,
          zs = Ys * bs - Ps * vs,
          Xs = Ps * gs - as * bs,
          ds = Math.sqrt(Fs * Fs + zs * zs + Xs * Xs);
        let os;
        return os = 0 !== ds ? 1 / ds : 0, this.normal.x = Fs * os, this.normal.y = zs * os, this.normal.z = Xs * os, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Ms) {
        return Ps.l.Dot(this.normal, ss) <= Ms
      }
      signedDistanceTo(ss) {
        return Ps.l.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new as(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Ms, qs) {
        const Ps = new as(0, 0, 0, 0);
        return Ps.copyFromPoints(ss, Ms, qs), Ps
      }
      static FromPositionAndNormal(ss, Ms) {
        const qs = new as(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Ms, qs)
      }
      static FromPositionAndNormalToRef(ss, Ms, qs) {
        return qs.normal.uL(Ms), qs.normal.normalize(), qs.d = -ss.dot(qs.normal), qs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Ms, qs) {
        const as = -(Ms.x * ss.x + Ms.y * ss.y + Ms.z * ss.z);
        return Ps.l.Dot(qs, Ms) + as
      }
    }
    as._TmpMatrix = Ps.c.Identity()
  },
  40063: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      Matrix: () => Ps.c,
      Quaternion: () => Ps.f,
      RegisterMathVector: () => Ps.g,
      TmpVectors: () => Ps.i,
      Vector2: () => Ps.k,
      uB: () => Ps.l,
      Vector4: () => Ps.o
    });
    var Ps = qs(40067);
    (0, Ps.g)()
  },
  41144: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    class Ps {
      constructor(ss, Ms, qs, Ps) {
        this.x = ss, this.y = Ms, this.width = qs, this.height = Ps
      }
      toGlobal(ss, Ms) {
        return new Ps(this.x * ss, this.y * Ms, this.width * ss, this.height * Ms)
      }
      toGlobalToRef(ss, Ms, qs) {
        return qs.x = this.x * ss, qs.y = this.y * Ms, qs.width = this.width * ss, qs.height = this.height * Ms, this
      }
      clone() {
        return new Ps(this.x, this.y, this.width, this.height)
      }
    }
  },
  43941: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs
    });
    var Ps = qs(40067),
      as = qs(40196),
      Ys = qs(43943),
      bs = qs(43956),
      gs = qs(43967);

    function vs(ss) {
      let Ms = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const qs = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Ys = [],
        vs = ss.width || ss.size || 1,
        Fs = ss.height || ss.size || 1,
        zs = ss.depth || ss.size || 1,
        Xs = ss.wrap || !1;
      let ds = void 0 === ss.topBaseAt ? 1 : ss.topBaseAt,
        os = void 0 === ss.bottomBaseAt ? 0 : ss.bottomBaseAt;
      ds = (ds + 4) % 4, os = (os + 4) % 4;
      let Bs = [2, 0, 3, 1][ds],
        Os = [2, 0, 1, 3][os],
        is = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Xs) {
        Ms = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], is = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let ss = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          qs = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const Ps = [17, 18, 19, 16],
          as = [22, 23, 20, 21];
        for (; Bs > 0;) ss.unshift(ss.pop()), Ps.unshift(Ps.pop()), Bs--;
        for (; Os > 0;) qs.unshift(qs.pop()), as.unshift(as.pop()), Os--;
        ss = ss.flat(), qs = qs.flat(), is = is.concat(ss).concat(qs), Ms.push(Ps[0], Ps[2], Ps[3], Ps[0], Ps[1], Ps[2]), Ms.push(as[0], as[2], as[3], as[0], as[1], as[2])
      }
      const Ds = [vs / 2, Fs / 2, zs / 2],
        ts = is.reduce(((ss, Ms, qs) => ss.concat(Ms * Ds[qs % 3])), []),
        Gs = 0 === ss.sideOrientation ? 0 : ss.sideOrientation || bs.e.DEFAULTSIDE,
        Zs = ss.faceUV || new Array(6),
        Us = ss.faceColors,
        Qs = [];
      for (let bs = 0; bs < 6; bs++) void 0 === Zs[bs] && (Zs[bs] = new Ps.o(0, 0, 1, 1)), Us && void 0 === Us[bs] && (Us[bs] = new as.f(1, 1, 1, 1));
      for (let Ps = 0; Ps < 6; Ps++)
        if (Ys.push(Zs[Ps].z, gs.b ? 1 - Zs[Ps].w : Zs[Ps].w), Ys.push(Zs[Ps].x, gs.b ? 1 - Zs[Ps].w : Zs[Ps].w), Ys.push(Zs[Ps].x, gs.b ? 1 - Zs[Ps].y : Zs[Ps].y), Ys.push(Zs[Ps].z, gs.b ? 1 - Zs[Ps].y : Zs[Ps].y), Us)
          for (let ss = 0; ss < 4; ss++) Qs.push(Us[Ps].r, Us[Ps].g, Us[Ps].b, Us[Ps].a);
      bs.e._ComputeSides(Gs, ts, Ms, qs, Ys, ss.frontUVs, ss.backUVs);
      const Ws = new bs.e;
      if (Ws.indices = Ms, Ws.positions = ts, Ws.normals = qs, Ws.uvs = Ys, Us) {
        const ss = Gs === bs.e.DOUBLESIDE ? Qs.concat(Qs) : Qs;
        Ws.colors = ss
      }
      return Ws
    }

    function Fs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ps = new Ys.b(ss, qs);
      Ms.sideOrientation = Ys.b._GetDefaultSideOrientation(Ms.sideOrientation), Ps._originalBuilderSideOrientation = Ms.sideOrientation;
      return vs(Ms).applyToMesh(Ps, Ms.updatable), Ps
    }
    let zs = !1;
    zs || (zs = !0, bs.e.CreateBox = vs, Ys.b.CreateBox = function(ss, Ms) {
      return Fs(ss, {
        size: Ms,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  43982: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Xs
    });
    var Ps = qs(40067),
      as = qs(43943),
      Ys = qs(43956),
      bs = qs(43991),
      gs = qs(43680),
      vs = qs(41789);

    function Fs(ss) {
      const Ms = [],
        qs = [],
        Ps = ss.lines,
        as = ss.colors,
        bs = [];
      let gs = 0;
      for (let Ys = 0; Ys < Ps.length; Ys++) {
        const ss = Ps[Ys];
        for (let Ps = 0; Ps < ss.length; Ps++) {
          const {
            x: vs,
            y: Fs,
            z: zs
          } = ss[Ps];
          if (qs.push(vs, Fs, zs), as) {
            const ss = as[Ys],
              {
                r: Ms,
                g: qs,
                b: gs,
                a: vs
              } = ss[Ps];
            bs.push(Ms, qs, gs, vs)
          }
          Ps > 0 && (Ms.push(gs - 1), Ms.push(gs)), gs++
        }
      }
      const vs = new Ys.e;
      return vs.indices = Ms, vs.positions = qs, as && (vs.colors = bs), vs
    }

    function zs(ss) {
      const Ms = ss.dashSize || 3,
        qs = ss.gapSize || 1,
        as = ss.dashNb || 200,
        bs = ss.points,
        gs = [],
        vs = [],
        Fs = Ps.l.Zero();
      let zs, Xs, ds, os = 0,
        Bs = 0;
      for (ds = 0; ds < bs.length - 1; ds++) bs[ds + 1].subtractToRef(bs[ds], Fs), os += Fs.length();
      const Os = os / as,
        is = Ms * Os / (Ms + qs);
      for (ds = 0; ds < bs.length - 1; ds++) {
        bs[ds + 1].subtractToRef(bs[ds], Fs), zs = Math.floor(Fs.length() / Os), Fs.normalize();
        for (let ss = 0; ss < zs; ss++) Xs = Os * ss, gs.push(bs[ds].x + Xs * Fs.x, bs[ds].y + Xs * Fs.y, bs[ds].z + Xs * Fs.z), gs.push(bs[ds].x + (Xs + is) * Fs.x, bs[ds].y + (Xs + is) * Fs.y, bs[ds].z + (Xs + is) * Fs.z), vs.push(Bs, Bs + 1), Bs += 2
      }
      const Ds = new Ys.e;
      return Ds.positions = gs, Ds.indices = vs, Ds
    }

    function Xs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ps = Ms.instance,
        as = Ms.lines,
        Ys = Ms.colors;
      if (Ps) {
        const ss = Ps.getVerticesData(gs.g.PositionKind);
        let Ms, qs;
        Ys && (Ms = Ps.getVerticesData(gs.g.ColorKind));
        let bs = 0,
          vs = 0;
        for (let Ps = 0; Ps < as.length; Ps++) {
          const gs = as[Ps];
          for (let as = 0; as < gs.length; as++) ss[bs] = gs[as].x, ss[bs + 1] = gs[as].y, ss[bs + 2] = gs[as].z, Ys && Ms && (qs = Ys[Ps], Ms[vs] = qs[as].r, Ms[vs + 1] = qs[as].g, Ms[vs + 2] = qs[as].b, Ms[vs + 3] = qs[as].a, vs += 4), bs += 3
        }
        return Ps.updateVerticesData(gs.g.PositionKind, ss, !1, !1), Ys && Ms && Ps.updateVerticesData(gs.g.ColorKind, Ms, !1, !1), Ps.refreshBoundingInfo(), Ps
      }
      const vs = !!Ys,
        zs = new bs.d(ss, qs, null, void 0, void 0, vs, Ms.useVertexAlpha, Ms.material);
      return Fs(Ms).applyToMesh(zs, Ms.updatable), zs
    }

    function ds(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ps = Ms.colors ? [Ms.colors] : null;
      return Xs(ss, {
        lines: [Ms.points],
        updatable: Ms.updatable,
        instance: Ms.instance,
        colors: Ps,
        useVertexAlpha: Ms.useVertexAlpha,
        material: Ms.material
      }, qs)
    }

    function os(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ys = Ms.points,
        gs = Ms.instance,
        Fs = Ms.gapSize || 1,
        Xs = Ms.dashSize || 3;
      if (gs) {
        const ss = ss => {
          const Ms = Ps.l.Zero(),
            qs = ss.length / 6;
          let as, bs, vs, Fs, zs = 0,
            Xs = 0;
          for (vs = 0; vs < Ys.length - 1; vs++) Ys[vs + 1].subtractToRef(Ys[vs], Ms), zs += Ms.length();
          const ds = zs / qs,
            os = gs._creationDataStorage.dashSize,
            Bs = os * ds / (os + gs._creationDataStorage.gapSize);
          for (vs = 0; vs < Ys.length - 1; vs++)
            for (Ys[vs + 1].subtractToRef(Ys[vs], Ms), as = Math.floor(Ms.length() / ds), Ms.normalize(), Fs = 0; Fs < as && Xs < ss.length;) bs = ds * Fs, ss[Xs] = Ys[vs].x + bs * Ms.x, ss[Xs + 1] = Ys[vs].y + bs * Ms.y, ss[Xs + 2] = Ys[vs].z + bs * Ms.z, ss[Xs + 3] = Ys[vs].x + (bs + Bs) * Ms.x, ss[Xs + 4] = Ys[vs].y + (bs + Bs) * Ms.y, ss[Xs + 5] = Ys[vs].z + (bs + Bs) * Ms.z, Xs += 6, Fs++;
          for (; Xs < ss.length;) ss[Xs] = Ys[vs].x, ss[Xs + 1] = Ys[vs].y, ss[Xs + 2] = Ys[vs].z, Xs += 3
        };
        return (Ms.dashNb || Ms.dashSize || Ms.gapSize || Ms.useVertexAlpha || Ms.material) && vs.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), gs.updateMeshPositions(ss, !1), gs
      }
      const ds = new bs.d(ss, qs, null, void 0, void 0, void 0, Ms.useVertexAlpha, Ms.material);
      return zs(Ms).applyToMesh(ds, Ms.updatable), ds._creationDataStorage = new as.i, ds._creationDataStorage.dashSize = Xs, ds._creationDataStorage.gapSize = Fs, ds
    }
    let Bs = !1;
    Bs || (Bs = !0, Ys.e.CreateLineSystem = Fs, Ys.e.CreateDashedLines = zs, as.b.CreateLines = function(ss, Ms) {
      return ds(ss, {
        points: Ms,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, as.b.CreateDashedLines = function(ss, Ms, qs, Ps, as) {
      return os(ss, {
        points: Ms,
        dashSize: qs,
        gapSize: Ps,
        dashNb: as,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  43991: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => ds,
      e: () => Os
    });
    var Ps, as, Ys = qs(40196),
      bs = qs(43680),
      gs = qs(43943),
      vs = qs(44e3),
      Fs = qs(43825),
      zs = qs(44009),
      Xs = qs(43408);
    class ds extends gs.b {
      _isShaderMaterial(ss) {
        return !!ss && "ShaderMaterial" === ss.getClassName()
      }
      constructor(ss) {
        let Ms = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ps = arguments.length > 5 ? arguments[5] : void 0,
          as = arguments.length > 6 ? arguments[6] : void 0,
          gs = arguments.length > 7 ? arguments[7] : void 0;
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Ms, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Ps, this.useVertexAlpha = as, this.color = new Ys.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Ms && (this.color = Ms.color.clone(), this.alpha = Ms.alpha, this.useVertexColor = Ms.useVertexColor, this.useVertexAlpha = Ms.useVertexAlpha), this.intersectionThreshold = .1;
        const vs = {
          attributes: [bs.g.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? vs.defines.push("#define VERTEXALPHA") : vs.needAlphaBlending = !1, this.useVertexColor ? (vs.defines.push("#define VERTEXCOLOR"), vs.attributes.push(bs.g.ColorKind)) : (vs.uniforms.push("color"), this._color4 = new Ys.f), gs) this.material = gs;
        else {
          this.kN().hB().isWebGPU && !ds.ForceGLSL && (this._shaderLanguage = 1), vs.shaderLanguage = this._shaderLanguage, vs.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([qs.e(696).then((() => qs(57436))), qs.e(702).then((() => qs(57443)))]) : await Promise.all([qs.e(678).then((() => qs(57447))), qs.e(684).then((() => qs(57455)))])
          };
          const ss = new zs.q("colorShader", this.kN(), "color", vs, !1);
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
        const Ms = this.material;
        if (Ms === ss) return;
        const qs = Ms && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ss), qs && Ms?.dispose()
      }
      _setInternalMaterial(ss) {
        this._setMaterial(ss), this.material && (this.material.fillMode = Fs.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ss) {}
      _bind(ss, Ms) {
        if (!this._geometry) return this;
        const qs = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Ms, qs) : this._geometry._bind(Ms, qs, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ss,
            g: Ms,
            b: qs
          } = this.color;
          this._color4.set(ss, Ms, qs, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ss, Ms, qs) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Ps = this.kN().hB();
        return this._unIndexed ? Ps.drawArraysType(Fs.b.LineListDrawMode, ss.verticesStart, ss.verticesCount, qs) : Ps.drawElementsType(Fs.b.LineListDrawMode, ss.indexStart, ss.indexCount, qs), this
      }
      dispose(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Ms) && this.material?.dispose(!1, !1, !0), super.dispose(ss)
      }
      clone(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        if (Ms && void 0 === Ms._addToSceneRootNodes) {
          const qs = Ms;
          return qs.source = this, new ds(ss, this.kN(), qs.parent, qs.source, qs.doNotCloneChildren)
        }
        return new ds(ss, this.kN(), Ms, this, qs)
      }
      createInstance(ss) {
        const Ms = new os(ss, this);
        if (this.Gw) {
          Ms.Gw = {};
          for (const ss in this.Gw) Ms.Gw[ss] = this.Gw[ss]
        }
        return Ms
      }
      serialize(ss) {
        super.serialize(ss), ss.color = this.color.mbs(), ss.alpha = this.alpha
      }
      static Parse(ss, Ms) {
        const qs = new ds(ss.name, Ms);
        return qs.color = Ys.c.FromArray(ss.color), qs.alpha = ss.alpha, qs
      }
    }
    ds.ForceGLSL = !1;
    class os extends vs.c {
      constructor(ss, Ms) {
        super(ss, Ms), this.intersectionThreshold = Ms.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Bs = !1;

    function Os() {
      Bs || (Bs = !0, gs.b._LinesMeshParser = (ss, Ms) => ds.Parse(ss, Ms))
    }(Ps = ds.prototype).enableEdgesRendering ?? (Ps.enableEdgesRendering = (0, Xs.k)("LinesMesh", "enableEdgesRendering")), (as = os.prototype).enableEdgesRendering ?? (as.enableEdgesRendering = (0, Xs.k)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  41785: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(41789);
    const as = (ss, Ms, qs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : qs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Ms) : null;
    class Ys {
      static DeepCopy(ss, Ms, qs, Ys) {
        let bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gs = function(ss) {
          const Ms = [];
          do {
            const qs = Object.getOwnPropertyNames(ss);
            for (const ss of qs) - 1 === Ms.indexOf(ss) && Ms.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Ms
        }(ss);
        for (const Fs of gs) {
          if ("_" === Fs[0] && (!Ys || -1 === Ys.indexOf(Fs))) continue;
          if (Fs.endsWith("Observable")) continue;
          if (qs && -1 !== qs.indexOf(Fs)) continue;
          const gs = ss[Fs],
            zs = typeof gs;
          if ("function" !== zs) try {
            if ("object" === zs)
              if (gs instanceof Uint8Array) Ms[Fs] = Uint8Array.from(gs);
              else if (gs instanceof Array) {
              if (Ms[Fs] = [], gs.length > 0)
                if ("object" == typeof gs[0])
                  for (let ss = 0; ss < gs.length; ss++) {
                    const qs = as(gs[ss], Ms, bs); - 1 === Ms[Fs].indexOf(qs) && Ms[Fs].push(qs)
                  } else Ms[Fs] = gs.slice(0)
            } else Ms[Fs] = as(gs, Ms, bs);
            else Ms[Fs] = gs
          } catch (vs) {
            Ps.e.Warn(vs.message)
          }
        }
      }
    }
  },
  40945: (ss, Ms, qs) => {
    function Ps() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Ms = 16 * Math.random() | 0;
        return ("x" === ss ? Ms : 3 & Ms | 8).toString(16)
      }))
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  41789: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      static _CheckLimit(ss, Ms) {
        let qs = Ps._LogLimitOutputs[ss];
        return qs ? qs.current++ : (qs = {
          limit: Ms,
          current: 1
        }, Ps._LogLimitOutputs[ss] = qs), qs.current <= qs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const qs = Ps._LogLimitOutputs[ss];
        if (!qs || !Ps.MessageLimitReached) return;
        const as = this._Levels[Ms];
        qs.current === qs.limit && Ps[as.name](Ps.MessageLimitReached.replace(/%LIMIT%/g, "" + qs.limit).replace(/%TYPE%/g, as.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ps._LogCache = ss + Ps._LogCache, Ps.OnNewCacheEntry && Ps.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Ms = ss => ss < 10 ? "0" + ss : "" + ss,
          qs = new Date;
        return "[" + Ms(qs.getHours()) + ":" + Ms(qs.getMinutes()) + ":" + Ms(qs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Ms) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const as = Array.isArray(Ms) ? Ms[0] : Ms;
        if (void 0 !== qs && !Ps._CheckLimit(as, qs)) return;
        const Ys = Ps._FormatMessage(as),
          bs = this._Levels[ss],
          gs = Array.isArray(Ms) ? Ms.slice(1) : [];
        bs.logFunc && bs.logFunc("BJS - " + Ys, ...gs);
        const vs = `<div style='color:${bs.color}'>${Ys}</div><br>`;
        Ps._AddLogEntry(vs), Ps._GenerateLimitMessage(as, ss)
      }
      static get LogCache() {
        return Ps._LogCache
      }
      static ClearLogCache() {
        Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ps.Log = Ps._LogDisabled, Ps.Warn = Ps._LogDisabled, Ps.Error = Ps._LogDisabled;
        const Ms = [Ps.MessageLogLevel, Ps.WarningLogLevel, Ps.ErrorLogLevel];
        for (const qs of Ms)
          if ((ss & qs) === qs) {
            const ss = this._Levels[qs];
            Ps[ss.name] = Ps._LogEnabled.bind(Ps, qs)
          }
      }
    }
    Ps.NoneLogLevel = 0, Ps.MessageLogLevel = 1, Ps.WarningLogLevel = 2, Ps.ErrorLogLevel = 4, Ps.AllLogLevel = 7, Ps.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps._Levels = [{}, {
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
    }], Ps.errorsCount = 0, Ps.Log = Ps._LogEnabled.bind(Ps, Ps.MessageLogLevel), Ps.Warn = Ps._LogEnabled.bind(Ps, Ps.WarningLogLevel), Ps.Error = Ps._LogEnabled.bind(Ps, Ps.ErrorLogLevel)
  },
  43624: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps.g
    });
    var Ps = qs(43633);
    (0, Ps.c)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);