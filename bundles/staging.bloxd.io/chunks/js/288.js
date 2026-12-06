export const id = 288;
export const ids = [288, 294, 298];
export const modules = {
  43799: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      f: () => Os
    });
    var ks = ts(41872),
      os = ts(43608),
      Es = ts(43782),
      Ps = {};
    class Os {
      constructor(ss) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
      }
      add(ss) {
        const Cs = ss.getSimpleName();
        this.attached[Cs] ? ks.e.Warn("camera input of type " + Cs + " already exists on camera") : (this.attached[Cs] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(this.noPreventDefault))
      }
      remove(ss) {
        for (const Cs in this.attached) {
          const ts = this.attached[Cs];
          if (ts === ss) return ts.detachControl(), ts.camera = null, delete this.attached[Cs], void this.rebuildInputCheck()
        }
      }
      removeByType(ss) {
        for (const Cs in this.attached) {
          const ts = this.attached[Cs];
          ts.getClassName() === ss && (ts.detachControl(), ts.camera = null, delete this.attached[Cs], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ss) {
        const Cs = this.checkInputs;
        return () => {
          Cs(), ss()
        }
      }
      attachInput(ss) {
        this.attachedToElement && ss.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ss = !Es.e.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
          for (const Cs in this.attached) this.attached[Cs].attachControl(ss)
        }
      }
      detachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Cs in this.attached) this.attached[Cs].detachControl(), ss && (this.attached[Cs].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ss in this.attached) {
          const Cs = this.attached[ss];
          Cs.checkInputs && (this.checkInputs = this._addCheckInputs(Cs.checkInputs.bind(Cs)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ss) {
        const Cs = {};
        for (const ts in this.attached) {
          const ss = this.attached[ts],
            ks = os.c.Serialize(ss);
          Cs[ss.getClassName()] = ks
        }
        ss.inputsmgr = Cs
      }
      parse(ss) {
        const Cs = ss.inputsmgr;
        if (Cs) {
          this.clear();
          for (const ss in Cs) {
            const ts = Ps[ss];
            if (ts) {
              const ks = Cs[ss],
                Es = os.c.Parse((() => new ts), ks, null);
              this.add(Es)
            }
          }
        } else
          for (const ts in this.attached) {
            const Cs = Ps[this.attached[ts].getClassName()];
            if (Cs) {
              const ks = os.c.Parse((() => new Cs), ss, null);
              this.remove(this.attached[ts]), this.add(ks)
            }
          }
      }
    }
  },
  43803: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks.e
    });
    var ks = ts(43808);
    (0, ks.h)()
  },
  43808: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      h: () => Ds
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(40170),
      Ps = ts(40282),
      Os = ts(43814),
      zs = ts(43787),
      hs = ts(40220);
    let ps = (() => {
        var ss;
        let Cs, ts, zs = Os.c,
          hs = [],
          ps = [],
          xs = [],
          Ds = [];
        return ss = class extends zs {
          constructor(ss, Cs, ts, os) {
            super(ss, ts, os), this.groundColor = (0, ks.k)(this, hs, new Ps.c(0, 0, 0)), this.direction = ((0, ks.k)(this, ps), (0, ks.k)(this, xs, void 0)), (0, ks.k)(this, Ds), this.direction = Cs || Es.r.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Es.r.Normalize(ss.subtract(Es.r.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, Cs) {
            const ts = Es.r.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", ts.x, ts.y, ts.z, 0, Cs), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Cs), this
          }
          transferToNodeMaterialEffect(ss, Cs) {
            const ts = Es.r.Normalize(this.direction);
            return ss.setFloat3(Cs, ts.x, ts.y, ts.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Es.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Os.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, Cs) {
            ss["HEMILIGHT" + Cs] = !0
          }
        }, (() => {
          const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(zs[Symbol.metadata] ?? null) : void 0;
          Cs = [(0, os.f)()], ts = [(0, os.A)()], (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, Cs) => {
                ss.groundColor = Cs
              }
            },
            metadata: Es
          }, hs, ps), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, Cs) => {
                ss.direction = Cs
              }
            },
            metadata: Es
          }, xs, Ds), Es && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Es
          })
        })(), ss
      })(),
      xs = !1;

    function Ds() {
      xs || (xs = !0, zs.e.AddNodeConstructor("Light_Type_3", ((ss, Cs) => () => new ps(ss, Es.r.Zero(), Cs))), (0, hs.g)("BABYLON.HemisphericLight", ps))
    }
  },
  40275: (ss, Cs, ts) => {
    ts.d(Cs, {
      Color3: () => ks.c,
      d: () => ks.f
    });
    var ks = ts(40282);
    (0, ks.g)()
  },
  40833: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = ts(40841);
    class os {
      static GetPlanes(ss) {
        const Cs = [];
        for (let ts = 0; ts < 6; ts++) Cs.push(new ks.c(0, 0, 0, 0));
        return os.GetPlanesToRef(ss, Cs), Cs
      }
      static GetNearPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[2], Cs.normal.y = ts[7] + ts[6], Cs.normal.z = ts[11] + ts[10], Cs.d = ts[15] + ts[14], Cs.normalize()
      }
      static GetFarPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[2], Cs.normal.y = ts[7] - ts[6], Cs.normal.z = ts[11] - ts[10], Cs.d = ts[15] - ts[14], Cs.normalize()
      }
      static GetLeftPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[0], Cs.normal.y = ts[7] + ts[4], Cs.normal.z = ts[11] + ts[8], Cs.d = ts[15] + ts[12], Cs.normalize()
      }
      static GetRightPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[0], Cs.normal.y = ts[7] - ts[4], Cs.normal.z = ts[11] - ts[8], Cs.d = ts[15] - ts[12], Cs.normalize()
      }
      static GetTopPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[1], Cs.normal.y = ts[7] - ts[5], Cs.normal.z = ts[11] - ts[9], Cs.d = ts[15] - ts[13], Cs.normalize()
      }
      static GetBottomPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[1], Cs.normal.y = ts[7] + ts[5], Cs.normal.z = ts[11] + ts[9], Cs.d = ts[15] + ts[13], Cs.normalize()
      }
      static GetPlanesToRef(ss, Cs) {
        os.GetNearPlaneToRef(ss, Cs[0]), os.GetFarPlaneToRef(ss, Cs[1]), os.GetLeftPlaneToRef(ss, Cs[2]), os.GetRightPlaneToRef(ss, Cs[3]), os.GetTopPlaneToRef(ss, Cs[4]), os.GetBottomPlaneToRef(ss, Cs[5])
      }
      static IsPointInFrustum(ss, Cs) {
        for (let ts = 0; ts < 6; ts++)
          if (Cs[ts].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40841: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(40170);
    class os {
      constructor(ss, Cs, ts, os) {
        this.normal = new ks.r(ss, Cs, ts), this.d = os
      }
      xOs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new os(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Cs = 0;
        return 0 !== ss && (Cs = 1 / ss), this.normal.x *= Cs, this.normal.y *= Cs, this.normal.z *= Cs, this.d *= Cs, this
      }
      transform(ss) {
        const Cs = os._TmpMatrix;
        ss.invertToRef(Cs);
        const ts = Cs.m,
          ks = this.normal.x,
          Es = this.normal.y,
          Ps = this.normal.z,
          Os = this.d,
          zs = ks * ts[0] + Es * ts[1] + Ps * ts[2] + Os * ts[3],
          hs = ks * ts[4] + Es * ts[5] + Ps * ts[6] + Os * ts[7],
          ps = ks * ts[8] + Es * ts[9] + Ps * ts[10] + Os * ts[11],
          xs = ks * ts[12] + Es * ts[13] + Ps * ts[14] + Os * ts[15];
        return new os(zs, hs, ps, xs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Cs, ts) {
        const ks = Cs.x - ss.x,
          os = Cs.y - ss.y,
          Es = Cs.z - ss.z,
          Ps = ts.x - ss.x,
          Os = ts.y - ss.y,
          zs = ts.z - ss.z,
          hs = os * zs - Es * Os,
          ps = Es * Ps - ks * zs,
          xs = ks * Os - os * Ps,
          Ds = Math.sqrt(hs * hs + ps * ps + xs * xs);
        let qs;
        return qs = 0 !== Ds ? 1 / Ds : 0, this.normal.x = hs * qs, this.normal.y = ps * qs, this.normal.z = xs * qs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Cs) {
        return ks.r.Dot(this.normal, ss) <= Cs
      }
      signedDistanceTo(ss) {
        return ks.r.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new os(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Cs, ts) {
        const ks = new os(0, 0, 0, 0);
        return ks.copyFromPoints(ss, Cs, ts), ks
      }
      static FromPositionAndNormal(ss, Cs) {
        const ts = new os(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Cs, ts)
      }
      static FromPositionAndNormalToRef(ss, Cs, ts) {
        return ts.normal.UW(Cs), ts.normal.normalize(), ts.d = -ss.dot(ts.normal), ts
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Cs, ts) {
        const os = -(Cs.x * ss.x + Cs.y * ss.y + Cs.z * ss.z);
        return ks.r.Dot(ts, Cs) + os
      }
    }
    os._TmpMatrix = ks.b.Identity()
  },
  40163: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      Matrix: () => ks.b,
      Quaternion: () => ks.d,
      RegisterMathVector: () => ks.g,
      TmpVectors: () => ks.j,
      Vector2: () => ks.n,
      pH: () => ks.r,
      Vector4: () => ks.u
    });
    var ks = ts(40170);
    (0, ks.g)()
  },
  41185: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    class ks {
      constructor(ss, Cs, ts, ks) {
        this.x = ss, this.y = Cs, this.width = ts, this.height = ks
      }
      toGlobal(ss, Cs) {
        return new ks(this.x * ss, this.y * Cs, this.width * ss, this.height * Cs)
      }
      toGlobalToRef(ss, Cs, ts) {
        return ts.x = this.x * ss, ts.y = this.y * Cs, ts.width = this.width * ss, ts.height = this.height * Cs, this
      }
      clone() {
        return new ks(this.x, this.y, this.width, this.height)
      }
    }
  },
  43947: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs
    });
    var ks = ts(40170),
      os = ts(40282),
      Es = ts(43954),
      Ps = ts(43967),
      Os = ts(43986);

    function zs(ss) {
      let Cs = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const ts = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Es = [],
        zs = ss.width || ss.size || 1,
        hs = ss.height || ss.size || 1,
        ps = ss.depth || ss.size || 1,
        xs = ss.wrap || !1;
      let Ds = void 0 === ss.topBaseAt ? 1 : ss.topBaseAt,
        qs = void 0 === ss.bottomBaseAt ? 0 : ss.bottomBaseAt;
      Ds = (Ds + 4) % 4, qs = (qs + 4) % 4;
      let fs = [2, 0, 3, 1][Ds],
        Hs = [2, 0, 1, 3][qs],
        Ts = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (xs) {
        Cs = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Ts = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let ss = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          ts = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const ks = [17, 18, 19, 16],
          os = [22, 23, 20, 21];
        for (; fs > 0;) ss.unshift(ss.pop()), ks.unshift(ks.pop()), fs--;
        for (; Hs > 0;) ts.unshift(ts.pop()), os.unshift(os.pop()), Hs--;
        ss = ss.flat(), ts = ts.flat(), Ts = Ts.concat(ss).concat(ts), Cs.push(ks[0], ks[2], ks[3], ks[0], ks[1], ks[2]), Cs.push(os[0], os[2], os[3], os[0], os[1], os[2])
      }
      const Ms = [zs / 2, hs / 2, ps / 2],
        ws = Ts.reduce(((ss, Cs, ts) => ss.concat(Cs * Ms[ts % 3])), []),
        Xs = 0 === ss.sideOrientation ? 0 : ss.sideOrientation || Ps.e.DEFAULTSIDE,
        As = ss.faceUV || new Array(6),
        Ss = ss.faceColors,
        us = [];
      for (let Ps = 0; Ps < 6; Ps++) void 0 === As[Ps] && (As[Ps] = new ks.u(0, 0, 1, 1)), Ss && void 0 === Ss[Ps] && (Ss[Ps] = new os.f(1, 1, 1, 1));
      for (let ks = 0; ks < 6; ks++)
        if (Es.push(As[ks].z, Os.b ? 1 - As[ks].w : As[ks].w), Es.push(As[ks].x, Os.b ? 1 - As[ks].w : As[ks].w), Es.push(As[ks].x, Os.b ? 1 - As[ks].y : As[ks].y), Es.push(As[ks].z, Os.b ? 1 - As[ks].y : As[ks].y), Ss)
          for (let ss = 0; ss < 4; ss++) us.push(Ss[ks].r, Ss[ks].g, Ss[ks].b, Ss[ks].a);
      Ps.e._ComputeSides(Xs, ws, Cs, ts, Es, ss.frontUVs, ss.backUVs);
      const ns = new Ps.e;
      if (ns.indices = Cs, ns.positions = ws, ns.normals = ts, ns.uvs = Es, Ss) {
        const ss = Xs === Ps.e.DOUBLESIDE ? us.concat(us) : us;
        ns.colors = ss
      }
      return ns
    }

    function hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const ks = new Es.b(ss, ts);
      Cs.sideOrientation = Es.b._GetDefaultSideOrientation(Cs.sideOrientation), ks._originalBuilderSideOrientation = Cs.sideOrientation;
      return zs(Cs).applyToMesh(ks, Cs.updatable), ks
    }
    let ps = !1;
    ps || (ps = !0, Ps.e.CreateBox = zs, Es.b.CreateBox = function(ss, Cs) {
      return hs(ss, {
        size: Cs,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  44009: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => xs
    });
    var ks = ts(40170),
      os = ts(43954),
      Es = ts(43967),
      Ps = ts(44016),
      Os = ts(43716),
      zs = ts(41872);

    function hs(ss) {
      const Cs = [],
        ts = [],
        ks = ss.lines,
        os = ss.colors,
        Ps = [];
      let Os = 0;
      for (let Es = 0; Es < ks.length; Es++) {
        const ss = ks[Es];
        for (let ks = 0; ks < ss.length; ks++) {
          const {
            x: zs,
            y: hs,
            z: ps
          } = ss[ks];
          if (ts.push(zs, hs, ps), os) {
            const ss = os[Es],
              {
                r: Cs,
                g: ts,
                b: Os,
                a: zs
              } = ss[ks];
            Ps.push(Cs, ts, Os, zs)
          }
          ks > 0 && (Cs.push(Os - 1), Cs.push(Os)), Os++
        }
      }
      const zs = new Es.e;
      return zs.indices = Cs, zs.positions = ts, os && (zs.colors = Ps), zs
    }

    function ps(ss) {
      const Cs = ss.dashSize || 3,
        ts = ss.gapSize || 1,
        os = ss.dashNb || 200,
        Ps = ss.points,
        Os = [],
        zs = [],
        hs = ks.r.Zero();
      let ps, xs, Ds, qs = 0,
        fs = 0;
      for (Ds = 0; Ds < Ps.length - 1; Ds++) Ps[Ds + 1].subtractToRef(Ps[Ds], hs), qs += hs.length();
      const Hs = qs / os,
        Ts = Cs * Hs / (Cs + ts);
      for (Ds = 0; Ds < Ps.length - 1; Ds++) {
        Ps[Ds + 1].subtractToRef(Ps[Ds], hs), ps = Math.floor(hs.length() / Hs), hs.normalize();
        for (let ss = 0; ss < ps; ss++) xs = Hs * ss, Os.push(Ps[Ds].x + xs * hs.x, Ps[Ds].y + xs * hs.y, Ps[Ds].z + xs * hs.z), Os.push(Ps[Ds].x + (xs + Ts) * hs.x, Ps[Ds].y + (xs + Ts) * hs.y, Ps[Ds].z + (xs + Ts) * hs.z), zs.push(fs, fs + 1), fs += 2
      }
      const Ms = new Es.e;
      return Ms.positions = Os, Ms.indices = zs, Ms
    }

    function xs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const ks = Cs.instance,
        os = Cs.lines,
        Es = Cs.colors;
      if (ks) {
        const ss = ks.getVerticesData(Os.m.PositionKind);
        let Cs, ts;
        Es && (Cs = ks.getVerticesData(Os.m.ColorKind));
        let Ps = 0,
          zs = 0;
        for (let ks = 0; ks < os.length; ks++) {
          const Os = os[ks];
          for (let os = 0; os < Os.length; os++) ss[Ps] = Os[os].x, ss[Ps + 1] = Os[os].y, ss[Ps + 2] = Os[os].z, Es && Cs && (ts = Es[ks], Cs[zs] = ts[os].r, Cs[zs + 1] = ts[os].g, Cs[zs + 2] = ts[os].b, Cs[zs + 3] = ts[os].a, zs += 4), Ps += 3
        }
        return ks.updateVerticesData(Os.m.PositionKind, ss, !1, !1), Es && Cs && ks.updateVerticesData(Os.m.ColorKind, Cs, !1, !1), ks.refreshBoundingInfo(), ks
      }
      const zs = !!Es,
        ps = new Ps.c(ss, ts, null, void 0, void 0, zs, Cs.useVertexAlpha, Cs.material);
      return hs(Cs).applyToMesh(ps, Cs.updatable), ps
    }

    function Ds(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const ks = Cs.colors ? [Cs.colors] : null;
      return xs(ss, {
        lines: [Cs.points],
        updatable: Cs.updatable,
        instance: Cs.instance,
        colors: ks,
        useVertexAlpha: Cs.useVertexAlpha,
        material: Cs.material
      }, ts)
    }

    function qs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Es = Cs.points,
        Os = Cs.instance,
        hs = Cs.gapSize || 1,
        xs = Cs.dashSize || 3;
      if (Os) {
        const ss = ss => {
          const Cs = ks.r.Zero(),
            ts = ss.length / 6;
          let os, Ps, zs, hs, ps = 0,
            xs = 0;
          for (zs = 0; zs < Es.length - 1; zs++) Es[zs + 1].subtractToRef(Es[zs], Cs), ps += Cs.length();
          const Ds = ps / ts,
            qs = Os._creationDataStorage.dashSize,
            fs = qs * Ds / (qs + Os._creationDataStorage.gapSize);
          for (zs = 0; zs < Es.length - 1; zs++)
            for (Es[zs + 1].subtractToRef(Es[zs], Cs), os = Math.floor(Cs.length() / Ds), Cs.normalize(), hs = 0; hs < os && xs < ss.length;) Ps = Ds * hs, ss[xs] = Es[zs].x + Ps * Cs.x, ss[xs + 1] = Es[zs].y + Ps * Cs.y, ss[xs + 2] = Es[zs].z + Ps * Cs.z, ss[xs + 3] = Es[zs].x + (Ps + fs) * Cs.x, ss[xs + 4] = Es[zs].y + (Ps + fs) * Cs.y, ss[xs + 5] = Es[zs].z + (Ps + fs) * Cs.z, xs += 6, hs++;
          for (; xs < ss.length;) ss[xs] = Es[zs].x, ss[xs + 1] = Es[zs].y, ss[xs + 2] = Es[zs].z, xs += 3
        };
        return (Cs.dashNb || Cs.dashSize || Cs.gapSize || Cs.useVertexAlpha || Cs.material) && zs.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), Os.updateMeshPositions(ss, !1), Os
      }
      const Ds = new Ps.c(ss, ts, null, void 0, void 0, void 0, Cs.useVertexAlpha, Cs.material);
      return ps(Cs).applyToMesh(Ds, Cs.updatable), Ds._creationDataStorage = new os.g, Ds._creationDataStorage.dashSize = xs, Ds._creationDataStorage.gapSize = hs, Ds
    }
    let fs = !1;
    fs || (fs = !0, Es.e.CreateLineSystem = hs, Es.e.CreateDashedLines = ps, os.b.CreateLines = function(ss, Cs) {
      return Ds(ss, {
        points: Cs,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, os.b.CreateDashedLines = function(ss, Cs, ts, ks, os) {
      return qs(ss, {
        points: Cs,
        dashSize: ts,
        gapSize: ks,
        dashNb: os,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  44016: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds,
      e: () => Hs
    });
    var ks, os, Es = ts(40282),
      Ps = ts(43716),
      Os = ts(43954),
      zs = ts(44024),
      hs = ts(43845),
      ps = ts(44028),
      xs = ts(43468);
    class Ds extends Os.b {
      _isShaderMaterial(ss) {
        return !!ss && "ShaderMaterial" === ss.getClassName()
      }
      constructor(ss) {
        let Cs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ks = arguments.length > 5 ? arguments[5] : void 0,
          os = arguments.length > 6 ? arguments[6] : void 0,
          Os = arguments.length > 7 ? arguments[7] : void 0;
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Cs, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = ks, this.useVertexAlpha = os, this.color = new Es.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Cs && (this.color = Cs.color.clone(), this.alpha = Cs.alpha, this.useVertexColor = Cs.useVertexColor, this.useVertexAlpha = Cs.useVertexAlpha), this.intersectionThreshold = .1;
        const zs = {
          attributes: [Ps.m.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? zs.defines.push("#define VERTEXALPHA") : zs.needAlphaBlending = !1, this.useVertexColor ? (zs.defines.push("#define VERTEXCOLOR"), zs.attributes.push(Ps.m.ColorKind)) : (zs.uniforms.push("color"), this._color4 = new Es.f), Os) this.material = Os;
        else {
          this.JY().zH().isWebGPU && !Ds.ForceGLSL && (this._shaderLanguage = 1), zs.shaderLanguage = this._shaderLanguage, zs.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([ts.e(696).then((() => ts(57425))), ts.e(702).then((() => ts(57427)))]) : await Promise.all([ts.e(678).then((() => ts(57429))), ts.e(684).then((() => ts(57431)))])
          };
          const ss = new ps.q("colorShader", this.JY(), "color", zs, !1);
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
        const Cs = this.material;
        if (Cs === ss) return;
        const ts = Cs && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ss), ts && Cs?.dispose()
      }
      _setInternalMaterial(ss) {
        this._setMaterial(ss), this.material && (this.material.fillMode = hs.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ss) {}
      _bind(ss, Cs) {
        if (!this._geometry) return this;
        const ts = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Cs, ts) : this._geometry._bind(Cs, ts, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ss,
            g: Cs,
            b: ts
          } = this.color;
          this._color4.set(ss, Cs, ts, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ss, Cs, ts) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const ks = this.JY().zH();
        return this._unIndexed ? ks.drawArraysType(hs.e.LineListDrawMode, ss.verticesStart, ss.verticesCount, ts) : ks.drawElementsType(hs.e.LineListDrawMode, ss.indexStart, ss.indexCount, ts), this
      }
      dispose(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Cs) && this.material?.dispose(!1, !1, !0), super.dispose(ss)
      }
      clone(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        if (Cs && void 0 === Cs._addToSceneRootNodes) {
          const ts = Cs;
          return ts.source = this, new Ds(ss, this.JY(), ts.parent, ts.source, ts.doNotCloneChildren)
        }
        return new Ds(ss, this.JY(), Cs, this, ts)
      }
      createInstance(ss) {
        const Cs = new qs(ss, this);
        if (this.E_) {
          Cs.E_ = {};
          for (const ss in this.E_) Cs.E_[ss] = this.E_[ss]
        }
        return Cs
      }
      serialize(ss) {
        super.serialize(ss), ss.color = this.color.xOs(), ss.alpha = this.alpha
      }
      static Parse(ss, Cs) {
        const ts = new Ds(ss.name, Cs);
        return ts.color = Es.c.FromArray(ss.color), ts.alpha = ss.alpha, ts
      }
    }
    Ds.ForceGLSL = !1;
    class qs extends zs.b {
      constructor(ss, Cs) {
        super(ss, Cs), this.intersectionThreshold = Cs.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let fs = !1;

    function Hs() {
      fs || (fs = !0, Os.b._LinesMeshParser = (ss, Cs) => Ds.Parse(ss, Cs))
    }(ks = Ds.prototype).enableEdgesRendering ?? (ks.enableEdgesRendering = (0, xs.i)("LinesMesh", "enableEdgesRendering")), (os = qs.prototype).enableEdgesRendering ?? (os.enableEdgesRendering = (0, xs.i)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  41868: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(41872);
    const os = (ss, Cs, ts) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : ts && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Cs) : null;
    class Es {
      static DeepCopy(ss, Cs, ts, Es) {
        let Ps = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Os = function(ss) {
          const Cs = [];
          do {
            const ts = Object.getOwnPropertyNames(ss);
            for (const ss of ts) - 1 === Cs.indexOf(ss) && Cs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Cs
        }(ss);
        for (const hs of Os) {
          if ("_" === hs[0] && (!Es || -1 === Es.indexOf(hs))) continue;
          if (hs.endsWith("Observable")) continue;
          if (ts && -1 !== ts.indexOf(hs)) continue;
          const Os = ss[hs],
            ps = typeof Os;
          if ("function" !== ps) try {
            if ("object" === ps)
              if (Os instanceof Uint8Array) Cs[hs] = Uint8Array.from(Os);
              else if (Os instanceof Array) {
              if (Cs[hs] = [], Os.length > 0)
                if ("object" == typeof Os[0])
                  for (let ss = 0; ss < Os.length; ss++) {
                    const ts = os(Os[ss], Cs, Ps); - 1 === Cs[hs].indexOf(ts) && Cs[hs].push(ts)
                  } else Cs[hs] = Os.slice(0)
            } else Cs[hs] = os(Os, Cs, Ps);
            else Cs[hs] = Os
          } catch (zs) {
            ks.e.Warn(zs.message)
          }
        }
      }
    }
  },
  40984: (ss, Cs, ts) => {
    function ks() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Cs = 16 * Math.random() | 0;
        return ("x" === ss ? Cs : 3 & Cs | 8).toString(16)
      }))
    }
    ts.d(Cs, {
      d: () => ks
    })
  },
  41872: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      static _CheckLimit(ss, Cs) {
        let ts = ks._LogLimitOutputs[ss];
        return ts ? ts.current++ : (ts = {
          limit: Cs,
          current: 1
        }, ks._LogLimitOutputs[ss] = ts), ts.current <= ts.limit
      }
      static _GenerateLimitMessage(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ts = ks._LogLimitOutputs[ss];
        if (!ts || !ks.MessageLimitReached) return;
        const os = this._Levels[Cs];
        ts.current === ts.limit && ks[os.name](ks.MessageLimitReached.replace(/%LIMIT%/g, "" + ts.limit).replace(/%TYPE%/g, os.name ?? ""))
      }
      static _AddLogEntry(ss) {
        ks._LogCache = ss + ks._LogCache, ks.OnNewCacheEntry && ks.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Cs = ss => ss < 10 ? "0" + ss : "" + ss,
          ts = new Date;
        return "[" + Cs(ts.getHours()) + ":" + Cs(ts.getMinutes()) + ":" + Cs(ts.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Cs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const os = Array.isArray(Cs) ? Cs[0] : Cs;
        if (void 0 !== ts && !ks._CheckLimit(os, ts)) return;
        const Es = ks._FormatMessage(os),
          Ps = this._Levels[ss],
          Os = Array.isArray(Cs) ? Cs.slice(1) : [];
        Ps.logFunc && Ps.logFunc("BJS - " + Es, ...Os);
        const zs = `<div style='color:${Ps.color}'>${Es}</div><br>`;
        ks._AddLogEntry(zs), ks._GenerateLimitMessage(os, ss)
      }
      static get LogCache() {
        return ks._LogCache
      }
      static ClearLogCache() {
        ks._LogCache = "", ks._LogLimitOutputs = {}, ks.errorsCount = 0
      }
      static set LogLevels(ss) {
        ks.Log = ks._LogDisabled, ks.Warn = ks._LogDisabled, ks.Error = ks._LogDisabled;
        const Cs = [ks.MessageLogLevel, ks.WarningLogLevel, ks.ErrorLogLevel];
        for (const ts of Cs)
          if ((ss & ts) === ts) {
            const ss = this._Levels[ts];
            ks[ss.name] = ks._LogEnabled.bind(ks, ts)
          }
      }
    }
    ks.NoneLogLevel = 0, ks.MessageLogLevel = 1, ks.WarningLogLevel = 2, ks.ErrorLogLevel = 4, ks.AllLogLevel = 7, ks.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", ks._LogCache = "", ks._LogLimitOutputs = {}, ks._Levels = [{}, {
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
    }], ks.errorsCount = 0, ks.Log = ks._LogEnabled.bind(ks, ks.MessageLogLevel), ks.Warn = ks._LogEnabled.bind(ks, ks.WarningLogLevel), ks.Error = ks._LogEnabled.bind(ks, ks.ErrorLogLevel)
  },
  43675: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks.h
    });
    var ks = ts(43680);
    (0, ks.d)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);