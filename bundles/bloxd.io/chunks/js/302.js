export const id = 302;
export const ids = [302, 307, 311];
export const modules = {
  44759: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      g: () => Ks
    });
    var us = Gs(42727),
      ns = Gs(44535),
      cs = Gs(44732),
      Es = {};
    class Ks {
      constructor(ss) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
      }
      add(ss) {
        const ws = ss.getSimpleName();
        this.attached[ws] ? us.c.Warn("camera input of type " + ws + " already exists on camera") : (this.attached[ws] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(this.noPreventDefault))
      }
      remove(ss) {
        for (const ws in this.attached) {
          const Gs = this.attached[ws];
          if (Gs === ss) return Gs.detachControl(), Gs.camera = null, delete this.attached[ws], void this.rebuildInputCheck()
        }
      }
      removeByType(ss) {
        for (const ws in this.attached) {
          const Gs = this.attached[ws];
          Gs.getClassName() === ss && (Gs.detachControl(), Gs.camera = null, delete this.attached[ws], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ss) {
        const ws = this.checkInputs;
        return () => {
          ws(), ss()
        }
      }
      attachInput(ss) {
        this.attachedToElement && ss.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ss = !cs.e.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
          for (const ws in this.attached) this.attached[ws].attachControl(ss)
        }
      }
      detachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const ws in this.attached) this.attached[ws].detachControl(), ss && (this.attached[ws].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ss in this.attached) {
          const ws = this.attached[ss];
          ws.checkInputs && (this.checkInputs = this._addCheckInputs(ws.checkInputs.bind(ws)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ss) {
        const ws = {};
        for (const Gs in this.attached) {
          const ss = this.attached[Gs],
            us = ns.b.Serialize(ss);
          ws[ss.getClassName()] = us
        }
        ss.inputsmgr = ws
      }
      parse(ss) {
        const ws = ss.inputsmgr;
        if (ws) {
          this.clear();
          for (const ss in ws) {
            const Gs = Es[ss];
            if (Gs) {
              const us = ws[ss],
                cs = ns.b.Parse((() => new Gs), us, null);
              this.add(cs)
            }
          }
        } else
          for (const Gs in this.attached) {
            const ws = Es[this.attached[Gs].getClassName()];
            if (ws) {
              const us = ns.b.Parse((() => new ws), ss, null);
              this.remove(this.attached[Gs]), this.add(us)
            }
          }
      }
    }
  },
  44764: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us.d
    });
    var us = Gs(44767);
    (0, us.e)()
  },
  44767: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      e: () => Ps
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(41092),
      Es = Gs(41193),
      Ks = Gs(44772),
      bs = Gs(44736),
      os = Gs(41135);
    let Zs = (() => {
        var ss;
        let ws, Gs, bs = Ks.e,
          os = [],
          Zs = [],
          Us = [],
          Ps = [];
        return ss = class extends bs {
          constructor(ss, ws, Gs, ns) {
            super(ss, Gs, ns), this.groundColor = (0, us.g)(this, os, new Es.d(0, 0, 0)), this.direction = ((0, us.g)(this, Zs), (0, us.g)(this, Us, void 0)), (0, us.g)(this, Ps), this.direction = ws || cs.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = cs.o.Normalize(ss.subtract(cs.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, ws) {
            const Gs = cs.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Gs.x, Gs.y, Gs.z, 0, ws), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), ws), this
          }
          transferToNodeMaterialEffect(ss, ws) {
            const Gs = cs.o.Normalize(this.direction);
            return ss.setFloat3(ws, Gs.x, Gs.y, Gs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = cs.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Ks.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, ws) {
            ss["HEMILIGHT" + ws] = !0
          }
        }, (() => {
          const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(bs[Symbol.metadata] ?? null) : void 0;
          ws = [(0, ns.s)()], Gs = [(0, ns.L)()], (0, us.f)(null, null, ws, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, ws) => {
                ss.groundColor = ws
              }
            },
            metadata: cs
          }, os, Zs), (0, us.f)(null, null, Gs, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, ws) => {
                ss.direction = ws
              }
            },
            metadata: cs
          }, Us, Ps), cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cs
          })
        })(), ss
      })(),
      Us = !1;

    function Ps() {
      Us || (Us = !0, bs.b.AddNodeConstructor("Light_Type_3", ((ss, ws) => () => new Zs(ss, cs.o.Zero(), ws))), (0, os.c)("BABYLON.HemisphericLight", Zs))
    }
  },
  41189: (ss, ws, Gs) => {
    Gs.d(ws, {
      Color3: () => us.d,
      d: () => us.e
    });
    var us = Gs(41193);
    (0, us.i)()
  },
  41738: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(41747);
    class ns {
      static GetPlanes(ss) {
        const ws = [];
        for (let Gs = 0; Gs < 6; Gs++) ws.push(new us.e(0, 0, 0, 0));
        return ns.GetPlanesToRef(ss, ws), ws
      }
      static GetNearPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[2], ws.normal.y = Gs[7] + Gs[6], ws.normal.z = Gs[11] + Gs[10], ws.d = Gs[15] + Gs[14], ws.normalize()
      }
      static GetFarPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[2], ws.normal.y = Gs[7] - Gs[6], ws.normal.z = Gs[11] - Gs[10], ws.d = Gs[15] - Gs[14], ws.normalize()
      }
      static GetLeftPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[0], ws.normal.y = Gs[7] + Gs[4], ws.normal.z = Gs[11] + Gs[8], ws.d = Gs[15] + Gs[12], ws.normalize()
      }
      static GetRightPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[0], ws.normal.y = Gs[7] - Gs[4], ws.normal.z = Gs[11] - Gs[8], ws.d = Gs[15] - Gs[12], ws.normalize()
      }
      static GetTopPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[1], ws.normal.y = Gs[7] - Gs[5], ws.normal.z = Gs[11] - Gs[9], ws.d = Gs[15] - Gs[13], ws.normalize()
      }
      static GetBottomPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[1], ws.normal.y = Gs[7] + Gs[5], ws.normal.z = Gs[11] + Gs[9], ws.d = Gs[15] + Gs[13], ws.normalize()
      }
      static GetPlanesToRef(ss, ws) {
        ns.GetNearPlaneToRef(ss, ws[0]), ns.GetFarPlaneToRef(ss, ws[1]), ns.GetLeftPlaneToRef(ss, ws[2]), ns.GetRightPlaneToRef(ss, ws[3]), ns.GetTopPlaneToRef(ss, ws[4]), ns.GetBottomPlaneToRef(ss, ws[5])
      }
      static IsPointInFrustum(ss, ws) {
        for (let Gs = 0; Gs < 6; Gs++)
          if (ws[Gs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  41747: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(41092);
    class ns {
      constructor(ss, ws, Gs, ns) {
        this.normal = new us.o(ss, ws, Gs), this.d = ns
      }
      MJs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ns(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let ws = 0;
        return 0 !== ss && (ws = 1 / ss), this.normal.x *= ws, this.normal.y *= ws, this.normal.z *= ws, this.d *= ws, this
      }
      transform(ss) {
        const ws = ns._TmpMatrix;
        ss.invertToRef(ws);
        const Gs = ws.m,
          us = this.normal.x,
          cs = this.normal.y,
          Es = this.normal.z,
          Ks = this.d,
          bs = us * Gs[0] + cs * Gs[1] + Es * Gs[2] + Ks * Gs[3],
          os = us * Gs[4] + cs * Gs[5] + Es * Gs[6] + Ks * Gs[7],
          Zs = us * Gs[8] + cs * Gs[9] + Es * Gs[10] + Ks * Gs[11],
          Us = us * Gs[12] + cs * Gs[13] + Es * Gs[14] + Ks * Gs[15];
        return new ns(bs, os, Zs, Us)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, ws, Gs) {
        const us = ws.x - ss.x,
          ns = ws.y - ss.y,
          cs = ws.z - ss.z,
          Es = Gs.x - ss.x,
          Ks = Gs.y - ss.y,
          bs = Gs.z - ss.z,
          os = ns * bs - cs * Ks,
          Zs = cs * Es - us * bs,
          Us = us * Ks - ns * Es,
          Ps = Math.sqrt(os * os + Zs * Zs + Us * Us);
        let xs;
        return xs = 0 !== Ps ? 1 / Ps : 0, this.normal.x = os * xs, this.normal.y = Zs * xs, this.normal.z = Us * xs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, ws) {
        return us.o.Dot(this.normal, ss) <= ws
      }
      signedDistanceTo(ss) {
        return us.o.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new ns(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, ws, Gs) {
        const us = new ns(0, 0, 0, 0);
        return us.copyFromPoints(ss, ws, Gs), us
      }
      static FromPositionAndNormal(ss, ws) {
        const Gs = new ns(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, ws, Gs)
      }
      static FromPositionAndNormalToRef(ss, ws, Gs) {
        return Gs.normal.iW(ws), Gs.normal.normalize(), Gs.d = -ss.dot(Gs.normal), Gs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, ws, Gs) {
        const ns = -(ws.x * ss.x + ws.y * ss.y + ws.z * ss.z);
        return us.o.Dot(Gs, ws) + ns
      }
    }
    ns._TmpMatrix = us.d.Identity()
  },
  41090: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      Matrix: () => us.d,
      Quaternion: () => us.g,
      RegisterMathVector: () => us.j,
      TmpVectors: () => us.l,
      Vector2: () => us.m,
      AP: () => us.o,
      Vector4: () => us.s
    });
    var us = Gs(41092);
    (0, us.j)()
  },
  42067: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    class us {
      constructor(ss, ws, Gs, us) {
        this.x = ss, this.y = ws, this.width = Gs, this.height = us
      }
      toGlobal(ss, ws) {
        return new us(this.x * ss, this.y * ws, this.width * ss, this.height * ws)
      }
      toGlobalToRef(ss, ws, Gs) {
        return Gs.x = this.x * ss, Gs.y = this.y * ws, Gs.width = this.width * ss, Gs.height = this.height * ws, this
      }
      clone() {
        return new us(this.x, this.y, this.width, this.height)
      }
    }
  },
  44905: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os
    });
    var us = Gs(41092),
      ns = Gs(41193),
      cs = Gs(44907),
      Es = Gs(44917),
      Ks = Gs(44935);

    function bs(ss) {
      let ws = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const Gs = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        cs = [],
        bs = ss.width || ss.size || 1,
        os = ss.height || ss.size || 1,
        Zs = ss.depth || ss.size || 1,
        Us = ss.wrap || !1;
      let Ps = void 0 === ss.topBaseAt ? 1 : ss.topBaseAt,
        xs = void 0 === ss.bottomBaseAt ? 0 : ss.bottomBaseAt;
      Ps = (Ps + 4) % 4, xs = (xs + 4) % 4;
      let qs = [2, 0, 3, 1][Ps],
        ks = [2, 0, 1, 3][xs],
        Qs = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Us) {
        ws = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Qs = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let ss = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          Gs = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const us = [17, 18, 19, 16],
          ns = [22, 23, 20, 21];
        for (; qs > 0;) ss.unshift(ss.pop()), us.unshift(us.pop()), qs--;
        for (; ks > 0;) Gs.unshift(Gs.pop()), ns.unshift(ns.pop()), ks--;
        ss = ss.flat(), Gs = Gs.flat(), Qs = Qs.concat(ss).concat(Gs), ws.push(us[0], us[2], us[3], us[0], us[1], us[2]), ws.push(ns[0], ns[2], ns[3], ns[0], ns[1], ns[2])
      }
      const Ms = [bs / 2, os / 2, Zs / 2],
        ls = Qs.reduce(((ss, ws, Gs) => ss.concat(ws * Ms[Gs % 3])), []),
        Cs = 0 === ss.sideOrientation ? 0 : ss.sideOrientation || Es.e.DEFAULTSIDE,
        ms = ss.faceUV || new Array(6),
        gs = ss.faceColors,
        rs = [];
      for (let Es = 0; Es < 6; Es++) void 0 === ms[Es] && (ms[Es] = new us.s(0, 0, 1, 1)), gs && void 0 === gs[Es] && (gs[Es] = new ns.e(1, 1, 1, 1));
      for (let us = 0; us < 6; us++)
        if (cs.push(ms[us].z, Ks.d ? 1 - ms[us].w : ms[us].w), cs.push(ms[us].x, Ks.d ? 1 - ms[us].w : ms[us].w), cs.push(ms[us].x, Ks.d ? 1 - ms[us].y : ms[us].y), cs.push(ms[us].z, Ks.d ? 1 - ms[us].y : ms[us].y), gs)
          for (let ss = 0; ss < 4; ss++) rs.push(gs[us].r, gs[us].g, gs[us].b, gs[us].a);
      Es.e._ComputeSides(Cs, ls, ws, Gs, cs, ss.frontUVs, ss.backUVs);
      const Ds = new Es.e;
      if (Ds.indices = ws, Ds.positions = ls, Ds.normals = Gs, Ds.uvs = cs, gs) {
        const ss = Cs === Es.e.DOUBLESIDE ? rs.concat(rs) : rs;
        Ds.colors = ss
      }
      return Ds
    }

    function os(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const us = new cs.d(ss, Gs);
      ws.sideOrientation = cs.d._GetDefaultSideOrientation(ws.sideOrientation), us._originalBuilderSideOrientation = ws.sideOrientation;
      return bs(ws).applyToMesh(us, ws.updatable), us
    }
    let Zs = !1;
    Zs || (Zs = !0, Es.e.CreateBox = bs, cs.d.CreateBox = function(ss, ws) {
      return os(ss, {
        size: ws,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  44952: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Us
    });
    var us = Gs(41092),
      ns = Gs(44907),
      cs = Gs(44917),
      Es = Gs(44960),
      Ks = Gs(44657),
      bs = Gs(42727);

    function os(ss) {
      const ws = [],
        Gs = [],
        us = ss.lines,
        ns = ss.colors,
        Es = [];
      let Ks = 0;
      for (let cs = 0; cs < us.length; cs++) {
        const ss = us[cs];
        for (let us = 0; us < ss.length; us++) {
          const {
            x: bs,
            y: os,
            z: Zs
          } = ss[us];
          if (Gs.push(bs, os, Zs), ns) {
            const ss = ns[cs],
              {
                r: ws,
                g: Gs,
                b: Ks,
                a: bs
              } = ss[us];
            Es.push(ws, Gs, Ks, bs)
          }
          us > 0 && (ws.push(Ks - 1), ws.push(Ks)), Ks++
        }
      }
      const bs = new cs.e;
      return bs.indices = ws, bs.positions = Gs, ns && (bs.colors = Es), bs
    }

    function Zs(ss) {
      const ws = ss.dashSize || 3,
        Gs = ss.gapSize || 1,
        ns = ss.dashNb || 200,
        Es = ss.points,
        Ks = [],
        bs = [],
        os = us.o.Zero();
      let Zs, Us, Ps, xs = 0,
        qs = 0;
      for (Ps = 0; Ps < Es.length - 1; Ps++) Es[Ps + 1].subtractToRef(Es[Ps], os), xs += os.length();
      const ks = xs / ns,
        Qs = ws * ks / (ws + Gs);
      for (Ps = 0; Ps < Es.length - 1; Ps++) {
        Es[Ps + 1].subtractToRef(Es[Ps], os), Zs = Math.floor(os.length() / ks), os.normalize();
        for (let ss = 0; ss < Zs; ss++) Us = ks * ss, Ks.push(Es[Ps].x + Us * os.x, Es[Ps].y + Us * os.y, Es[Ps].z + Us * os.z), Ks.push(Es[Ps].x + (Us + Qs) * os.x, Es[Ps].y + (Us + Qs) * os.y, Es[Ps].z + (Us + Qs) * os.z), bs.push(qs, qs + 1), qs += 2
      }
      const Ms = new cs.e;
      return Ms.positions = Ks, Ms.indices = bs, Ms
    }

    function Us(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const us = ws.instance,
        ns = ws.lines,
        cs = ws.colors;
      if (us) {
        const ss = us.getVerticesData(Ks.h.PositionKind);
        let ws, Gs;
        cs && (ws = us.getVerticesData(Ks.h.ColorKind));
        let Es = 0,
          bs = 0;
        for (let us = 0; us < ns.length; us++) {
          const Ks = ns[us];
          for (let ns = 0; ns < Ks.length; ns++) ss[Es] = Ks[ns].x, ss[Es + 1] = Ks[ns].y, ss[Es + 2] = Ks[ns].z, cs && ws && (Gs = cs[us], ws[bs] = Gs[ns].r, ws[bs + 1] = Gs[ns].g, ws[bs + 2] = Gs[ns].b, ws[bs + 3] = Gs[ns].a, bs += 4), Es += 3
        }
        return us.updateVerticesData(Ks.h.PositionKind, ss, !1, !1), cs && ws && us.updateVerticesData(Ks.h.ColorKind, ws, !1, !1), us.refreshBoundingInfo(), us
      }
      const bs = !!cs,
        Zs = new Es.d(ss, Gs, null, void 0, void 0, bs, ws.useVertexAlpha, ws.material);
      return os(ws).applyToMesh(Zs, ws.updatable), Zs
    }

    function Ps(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const us = ws.colors ? [ws.colors] : null;
      return Us(ss, {
        lines: [ws.points],
        updatable: ws.updatable,
        instance: ws.instance,
        colors: us,
        useVertexAlpha: ws.useVertexAlpha,
        material: ws.material
      }, Gs)
    }

    function xs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const cs = ws.points,
        Ks = ws.instance,
        os = ws.gapSize || 1,
        Us = ws.dashSize || 3;
      if (Ks) {
        const ss = ss => {
          const ws = us.o.Zero(),
            Gs = ss.length / 6;
          let ns, Es, bs, os, Zs = 0,
            Us = 0;
          for (bs = 0; bs < cs.length - 1; bs++) cs[bs + 1].subtractToRef(cs[bs], ws), Zs += ws.length();
          const Ps = Zs / Gs,
            xs = Ks._creationDataStorage.dashSize,
            qs = xs * Ps / (xs + Ks._creationDataStorage.gapSize);
          for (bs = 0; bs < cs.length - 1; bs++)
            for (cs[bs + 1].subtractToRef(cs[bs], ws), ns = Math.floor(ws.length() / Ps), ws.normalize(), os = 0; os < ns && Us < ss.length;) Es = Ps * os, ss[Us] = cs[bs].x + Es * ws.x, ss[Us + 1] = cs[bs].y + Es * ws.y, ss[Us + 2] = cs[bs].z + Es * ws.z, ss[Us + 3] = cs[bs].x + (Es + qs) * ws.x, ss[Us + 4] = cs[bs].y + (Es + qs) * ws.y, ss[Us + 5] = cs[bs].z + (Es + qs) * ws.z, Us += 6, os++;
          for (; Us < ss.length;) ss[Us] = cs[bs].x, ss[Us + 1] = cs[bs].y, ss[Us + 2] = cs[bs].z, Us += 3
        };
        return (ws.dashNb || ws.dashSize || ws.gapSize || ws.useVertexAlpha || ws.material) && bs.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), Ks.updateMeshPositions(ss, !1), Ks
      }
      const Ps = new Es.d(ss, Gs, null, void 0, void 0, void 0, ws.useVertexAlpha, ws.material);
      return Zs(ws).applyToMesh(Ps, ws.updatable), Ps._creationDataStorage = new ns.h, Ps._creationDataStorage.dashSize = Us, Ps._creationDataStorage.gapSize = os, Ps
    }
    let qs = !1;
    qs || (qs = !0, cs.e.CreateLineSystem = os, cs.e.CreateDashedLines = Zs, ns.d.CreateLines = function(ss, ws) {
      return Ps(ss, {
        points: ws,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, ns.d.CreateDashedLines = function(ss, ws, Gs, us, ns) {
      return xs(ss, {
        points: ws,
        dashSize: Gs,
        gapSize: us,
        dashNb: ns,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  44960: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ps,
      f: () => ks
    });
    var us, ns, cs = Gs(41193),
      Es = Gs(44657),
      Ks = Gs(44907),
      bs = Gs(44969),
      os = Gs(44796),
      Zs = Gs(44976),
      Us = Gs(44391);
    class Ps extends Ks.d {
      _isShaderMaterial(ss) {
        return !!ss && "ShaderMaterial" === ss.getClassName()
      }
      constructor(ss) {
        let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          us = arguments.length > 5 ? arguments[5] : void 0,
          ns = arguments.length > 6 ? arguments[6] : void 0,
          Ks = arguments.length > 7 ? arguments[7] : void 0;
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, ws, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = us, this.useVertexAlpha = ns, this.color = new cs.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, ws && (this.color = ws.color.clone(), this.alpha = ws.alpha, this.useVertexColor = ws.useVertexColor, this.useVertexAlpha = ws.useVertexAlpha), this.intersectionThreshold = .1;
        const bs = {
          attributes: [Es.h.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? bs.defines.push("#define VERTEXALPHA") : bs.needAlphaBlending = !1, this.useVertexColor ? (bs.defines.push("#define VERTEXCOLOR"), bs.attributes.push(Es.h.ColorKind)) : (bs.uniforms.push("color"), this._color4 = new cs.e), Ks) this.material = Ks;
        else {
          this.RY().NP().isWebGPU && !Ps.ForceGLSL && (this._shaderLanguage = 1), bs.shaderLanguage = this._shaderLanguage, bs.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([Gs.e(710).then((() => Gs(58423))), Gs.e(716).then((() => Gs(58432)))]) : await Promise.all([Gs.e(692).then((() => Gs(58436))), Gs.e(698).then((() => Gs(58438)))])
          };
          const ss = new Zs.p("colorShader", this.RY(), "color", bs, !1);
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
        const ws = this.material;
        if (ws === ss) return;
        const Gs = ws && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ss), Gs && ws?.dispose()
      }
      _setInternalMaterial(ss) {
        this._setMaterial(ss), this.material && (this.material.fillMode = os.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ss) {}
      _bind(ss, ws) {
        if (!this._geometry) return this;
        const Gs = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(ws, Gs) : this._geometry._bind(ws, Gs, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ss,
            g: ws,
            b: Gs
          } = this.color;
          this._color4.set(ss, ws, Gs, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ss, ws, Gs) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const us = this.RY().NP();
        return this._unIndexed ? us.drawArraysType(os.b.LineListDrawMode, ss.verticesStart, ss.verticesCount, Gs) : us.drawElementsType(os.b.LineListDrawMode, ss.indexStart, ss.indexCount, Gs), this
      }
      dispose(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || ws) && this.material?.dispose(!1, !1, !0), super.dispose(ss)
      }
      clone(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        if (ws && void 0 === ws._addToSceneRootNodes) {
          const Gs = ws;
          return Gs.source = this, new Ps(ss, this.RY(), Gs.parent, Gs.source, Gs.doNotCloneChildren)
        }
        return new Ps(ss, this.RY(), ws, this, Gs)
      }
      createInstance(ss) {
        const ws = new xs(ss, this);
        if (this.U_) {
          ws.U_ = {};
          for (const ss in this.U_) ws.U_[ss] = this.U_[ss]
        }
        return ws
      }
      serialize(ss) {
        super.serialize(ss), ss.color = this.color.MJs(), ss.alpha = this.alpha
      }
      static Parse(ss, ws) {
        const Gs = new Ps(ss.name, ws);
        return Gs.color = cs.d.FromArray(ss.color), Gs.alpha = ss.alpha, Gs
      }
    }
    Ps.ForceGLSL = !1;
    class xs extends bs.d {
      constructor(ss, ws) {
        super(ss, ws), this.intersectionThreshold = ws.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let qs = !1;

    function ks() {
      qs || (qs = !0, Ks.d._LinesMeshParser = (ss, ws) => Ps.Parse(ss, ws))
    }(us = Ps.prototype).enableEdgesRendering ?? (us.enableEdgesRendering = (0, Us.j)("LinesMesh", "enableEdgesRendering")), (ns = xs.prototype).enableEdgesRendering ?? (ns.enableEdgesRendering = (0, Us.j)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  42718: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(42727);
    const ns = (ss, ws, Gs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : Gs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ws) : null;
    class cs {
      static DeepCopy(ss, ws, Gs, cs) {
        let Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ks = function(ss) {
          const ws = [];
          do {
            const Gs = Object.getOwnPropertyNames(ss);
            for (const ss of Gs) - 1 === ws.indexOf(ss) && ws.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ws
        }(ss);
        for (const os of Ks) {
          if ("_" === os[0] && (!cs || -1 === cs.indexOf(os))) continue;
          if (os.endsWith("Observable")) continue;
          if (Gs && -1 !== Gs.indexOf(os)) continue;
          const Ks = ss[os],
            Zs = typeof Ks;
          if ("function" !== Zs) try {
            if ("object" === Zs)
              if (Ks instanceof Uint8Array) ws[os] = Uint8Array.from(Ks);
              else if (Ks instanceof Array) {
              if (ws[os] = [], Ks.length > 0)
                if ("object" == typeof Ks[0])
                  for (let ss = 0; ss < Ks.length; ss++) {
                    const Gs = ns(Ks[ss], ws, Es); - 1 === ws[os].indexOf(Gs) && ws[os].push(Gs)
                  } else ws[os] = Ks.slice(0)
            } else ws[os] = ns(Ks, ws, Es);
            else ws[os] = Ks
          } catch (bs) {
            us.c.Warn(bs.message)
          }
        }
      }
    }
  },
  41901: (ss, ws, Gs) => {
    function us() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const ws = 16 * Math.random() | 0;
        return ("x" === ss ? ws : 3 & ws | 8).toString(16)
      }))
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  42727: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    class us {
      static _CheckLimit(ss, ws) {
        let Gs = us._LogLimitOutputs[ss];
        return Gs ? Gs.current++ : (Gs = {
          limit: ws,
          current: 1
        }, us._LogLimitOutputs[ss] = Gs), Gs.current <= Gs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Gs = us._LogLimitOutputs[ss];
        if (!Gs || !us.MessageLimitReached) return;
        const ns = this._Levels[ws];
        Gs.current === Gs.limit && us[ns.name](us.MessageLimitReached.replace(/%LIMIT%/g, "" + Gs.limit).replace(/%TYPE%/g, ns.name ?? ""))
      }
      static _AddLogEntry(ss) {
        us._LogCache = ss + us._LogCache, us.OnNewCacheEntry && us.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ws = ss => ss < 10 ? "0" + ss : "" + ss,
          Gs = new Date;
        return "[" + ws(Gs.getHours()) + ":" + ws(Gs.getMinutes()) + ":" + ws(Gs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ws) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const ns = Array.isArray(ws) ? ws[0] : ws;
        if (void 0 !== Gs && !us._CheckLimit(ns, Gs)) return;
        const cs = us._FormatMessage(ns),
          Es = this._Levels[ss],
          Ks = Array.isArray(ws) ? ws.slice(1) : [];
        Es.logFunc && Es.logFunc("BJS - " + cs, ...Ks);
        const bs = `<div style='color:${Es.color}'>${cs}</div><br>`;
        us._AddLogEntry(bs), us._GenerateLimitMessage(ns, ss)
      }
      static get LogCache() {
        return us._LogCache
      }
      static ClearLogCache() {
        us._LogCache = "", us._LogLimitOutputs = {}, us.errorsCount = 0
      }
      static set LogLevels(ss) {
        us.Log = us._LogDisabled, us.Warn = us._LogDisabled, us.Error = us._LogDisabled;
        const ws = [us.MessageLogLevel, us.WarningLogLevel, us.ErrorLogLevel];
        for (const Gs of ws)
          if ((ss & Gs) === Gs) {
            const ss = this._Levels[Gs];
            us[ss.name] = us._LogEnabled.bind(us, Gs)
          }
      }
    }
    us.NoneLogLevel = 0, us.MessageLogLevel = 1, us.WarningLogLevel = 2, us.ErrorLogLevel = 4, us.AllLogLevel = 7, us.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", us._LogCache = "", us._LogLimitOutputs = {}, us._Levels = [{}, {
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
    }], us.errorsCount = 0, us.Log = us._LogEnabled.bind(us, us.MessageLogLevel), us.Warn = us._LogEnabled.bind(us, us.WarningLogLevel), us.Error = us._LogEnabled.bind(us, us.ErrorLogLevel)
  },
  44588: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us.c
    });
    var us = Gs(44595);
    (0, us.b)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);