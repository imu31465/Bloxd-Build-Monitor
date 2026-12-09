export const id = 302;
export const ids = [302, 307, 311];
export const modules = {
  45069: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      g: () => Ut
    });
    var Lt = ht(42964),
      Rt = ht(44854),
      At = ht(45044),
      bt = {};
    class Ut {
      constructor(tt) {
        this.attachedToElement = !1, this.attached = {}, this.camera = tt, this.checkInputs = () => {}
      }
      add(tt) {
        const pt = tt.getSimpleName();
        this.attached[pt] ? Lt.c.Warn("camera input of type " + pt + " already exists on camera") : (this.attached[pt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(this.noPreventDefault))
      }
      remove(tt) {
        for (const pt in this.attached) {
          const ht = this.attached[pt];
          if (ht === tt) return ht.detachControl(), ht.camera = null, delete this.attached[pt], void this.rebuildInputCheck()
        }
      }
      removeByType(tt) {
        for (const pt in this.attached) {
          const ht = this.attached[pt];
          ht.getClassName() === tt && (ht.detachControl(), ht.camera = null, delete this.attached[pt], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(tt) {
        const pt = this.checkInputs;
        return () => {
          pt(), tt()
        }
      }
      attachInput(tt) {
        this.attachedToElement && tt.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          tt = !At.c.ForceAttachControlToAlwaysPreventDefault && tt, this.attachedToElement = !0, this.noPreventDefault = tt;
          for (const pt in this.attached) this.attached[pt].attachControl(tt)
        }
      }
      detachElement() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const pt in this.attached) this.attached[pt].detachControl(), tt && (this.attached[pt].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const tt in this.attached) {
          const pt = this.attached[tt];
          pt.checkInputs && (this.checkInputs = this._addCheckInputs(pt.checkInputs.bind(pt)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(tt) {
        const pt = {};
        for (const ht in this.attached) {
          const tt = this.attached[ht],
            Lt = Rt.d.Serialize(tt);
          pt[tt.getClassName()] = Lt
        }
        tt.inputsmgr = pt
      }
      parse(tt) {
        const pt = tt.inputsmgr;
        if (pt) {
          this.clear();
          for (const tt in pt) {
            const ht = bt[tt];
            if (ht) {
              const Lt = pt[tt],
                At = Rt.d.Parse((() => new ht), Lt, null);
              this.add(At)
            }
          }
        } else
          for (const ht in this.attached) {
            const pt = bt[this.attached[ht].getClassName()];
            if (pt) {
              const Lt = Rt.d.Parse((() => new pt), tt, null);
              this.remove(this.attached[ht]), this.add(Lt)
            }
          }
      }
    }
  },
  45076: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt.b
    });
    var Lt = ht(45082);
    (0, Lt.c)()
  },
  45082: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      c: () => Tt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(41225),
      bt = ht(41329),
      Ut = ht(45084),
      Gt = ht(45047),
      et = ht(41278);
    let kt = (() => {
        var tt;
        let pt, ht, Gt = Ut.d,
          et = [],
          kt = [],
          mt = [],
          Tt = [];
        return tt = class extends Gt {
          constructor(tt, pt, ht, Rt) {
            super(tt, ht, Rt), this.groundColor = (0, Lt.l)(this, et, new bt.c(0, 0, 0)), this.direction = ((0, Lt.l)(this, kt), (0, Lt.l)(this, mt, void 0)), (0, Lt.l)(this, Tt), this.direction = pt || At.s.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(tt) {
            return this.direction = At.s.Normalize(tt.subtract(At.s.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(tt, pt) {
            const ht = At.s.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", ht.x, ht.y, ht.z, 0, pt), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), pt), this
          }
          transferToNodeMaterialEffect(tt, pt) {
            const ht = At.s.Normalize(this.direction);
            return tt.setFloat3(pt, ht.x, ht.y, ht.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = At.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Ut.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(tt, pt) {
            tt["HEMILIGHT" + pt] = !0
          }
        }, (() => {
          const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gt[Symbol.metadata] ?? null) : void 0;
          pt = [(0, Rt.m)()], ht = [(0, Rt.H)()], (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "groundColor" in tt,
              get: tt => tt.groundColor,
              set: (tt, pt) => {
                tt.groundColor = pt
              }
            },
            metadata: At
          }, et, kt), (0, Lt.h)(null, null, ht, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: tt => "direction" in tt,
              get: tt => tt.direction,
              set: (tt, pt) => {
                tt.direction = pt
              }
            },
            metadata: At
          }, mt, Tt), At && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: At
          })
        })(), tt
      })(),
      mt = !1;

    function Tt() {
      mt || (mt = !0, Gt.c.AddNodeConstructor("Light_Type_3", ((tt, pt) => () => new kt(tt, At.s.Zero(), pt))), (0, et.e)("BABYLON.HemisphericLight", kt))
    }
  },
  41327: (tt, pt, ht) => {
    ht.d(pt, {
      Color3: () => Lt.c,
      d: () => Lt.e
    });
    var Lt = ht(41329);
    (0, Lt.g)()
  },
  41955: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(41957);
    class Rt {
      static GetPlanes(tt) {
        const pt = [];
        for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
        return Rt.GetPlanesToRef(tt, pt), pt
      }
      static GetNearPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[2], pt.normal.y = ht[7] + ht[6], pt.normal.z = ht[11] + ht[10], pt.d = ht[15] + ht[14], pt.normalize()
      }
      static GetFarPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
      }
      static GetLeftPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[0], pt.normal.y = ht[7] + ht[4], pt.normal.z = ht[11] + ht[8], pt.d = ht[15] + ht[12], pt.normalize()
      }
      static GetRightPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[0], pt.normal.y = ht[7] - ht[4], pt.normal.z = ht[11] - ht[8], pt.d = ht[15] - ht[12], pt.normalize()
      }
      static GetTopPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[1], pt.normal.y = ht[7] - ht[5], pt.normal.z = ht[11] - ht[9], pt.d = ht[15] - ht[13], pt.normalize()
      }
      static GetBottomPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[1], pt.normal.y = ht[7] + ht[5], pt.normal.z = ht[11] + ht[9], pt.d = ht[15] + ht[13], pt.normalize()
      }
      static GetPlanesToRef(tt, pt) {
        Rt.GetNearPlaneToRef(tt, pt[0]), Rt.GetFarPlaneToRef(tt, pt[1]), Rt.GetLeftPlaneToRef(tt, pt[2]), Rt.GetRightPlaneToRef(tt, pt[3]), Rt.GetTopPlaneToRef(tt, pt[4]), Rt.GetBottomPlaneToRef(tt, pt[5])
      }
      static IsPointInFrustum(tt, pt) {
        for (let ht = 0; ht < 6; ht++)
          if (pt[ht].dotCoordinate(tt) < 0) return !1;
        return !0
      }
    }
  },
  41957: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(41225);
    class Rt {
      constructor(tt, pt, ht, Rt) {
        this.normal = new Lt.s(tt, pt, ht), this.d = Rt
      }
      bUt() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Rt(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let tt = this.normal.getHashCode();
        return tt = 397 * tt ^ this.d, tt
      }
      normalize() {
        const tt = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let pt = 0;
        return 0 !== tt && (pt = 1 / tt), this.normal.x *= pt, this.normal.y *= pt, this.normal.z *= pt, this.d *= pt, this
      }
      transform(tt) {
        const pt = Rt._TmpMatrix;
        tt.invertToRef(pt);
        const ht = pt.m,
          Lt = this.normal.x,
          At = this.normal.y,
          bt = this.normal.z,
          Ut = this.d,
          Gt = Lt * ht[0] + At * ht[1] + bt * ht[2] + Ut * ht[3],
          et = Lt * ht[4] + At * ht[5] + bt * ht[6] + Ut * ht[7],
          kt = Lt * ht[8] + At * ht[9] + bt * ht[10] + Ut * ht[11],
          mt = Lt * ht[12] + At * ht[13] + bt * ht[14] + Ut * ht[15];
        return new Rt(Gt, et, kt, mt)
      }
      dotCoordinate(tt) {
        return this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z + this.d
      }
      copyFromPoints(tt, pt, ht) {
        const Lt = pt.x - tt.x,
          Rt = pt.y - tt.y,
          At = pt.z - tt.z,
          bt = ht.x - tt.x,
          Ut = ht.y - tt.y,
          Gt = ht.z - tt.z,
          et = Rt * Gt - At * Ut,
          kt = At * bt - Lt * Gt,
          mt = Lt * Ut - Rt * bt,
          Tt = Math.sqrt(et * et + kt * kt + mt * mt);
        let Ot;
        return Ot = 0 !== Tt ? 1 / Tt : 0, this.normal.x = et * Ot, this.normal.y = kt * Ot, this.normal.z = mt * Ot, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
      }
      isFrontFacingTo(tt, pt) {
        return Lt.s.Dot(this.normal, tt) <= pt
      }
      signedDistanceTo(tt) {
        return Lt.s.Dot(tt, this.normal) + this.d
      }
      static FromArray(tt) {
        return new Rt(tt[0], tt[1], tt[2], tt[3])
      }
      static FromPoints(tt, pt, ht) {
        const Lt = new Rt(0, 0, 0, 0);
        return Lt.copyFromPoints(tt, pt, ht), Lt
      }
      static FromPositionAndNormal(tt, pt) {
        const ht = new Rt(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(tt, pt, ht)
      }
      static FromPositionAndNormalToRef(tt, pt, ht) {
        return ht.normal.Jw(pt), ht.normal.normalize(), ht.d = -tt.dot(ht.normal), ht
      }
      static SignedDistanceToPlaneFromPositionAndNormal(tt, pt, ht) {
        const Rt = -(pt.x * tt.x + pt.y * tt.y + pt.z * tt.z);
        return Lt.s.Dot(ht, pt) + Rt
      }
    }
    Rt._TmpMatrix = Lt.c.Identity()
  },
  41223: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      Matrix: () => Lt.c,
      Quaternion: () => Lt.g,
      RegisterMathVector: () => Lt.k,
      TmpVectors: () => Lt.n,
      Vector2: () => Lt.p,
      ar: () => Lt.s,
      Vector4: () => Lt.w
    });
    var Lt = ht(41225);
    (0, Lt.k)()
  },
  42300: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    class Lt {
      constructor(tt, pt, ht, Lt) {
        this.x = tt, this.y = pt, this.width = ht, this.height = Lt
      }
      toGlobal(tt, pt) {
        return new Lt(this.x * tt, this.y * pt, this.width * tt, this.height * pt)
      }
      toGlobalToRef(tt, pt, ht) {
        return ht.x = this.x * tt, ht.y = this.y * pt, ht.width = this.width * tt, ht.height = this.height * pt, this
      }
      clone() {
        return new Lt(this.x, this.y, this.width, this.height)
      }
    }
  },
  45238: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et
    });
    var Lt = ht(41225),
      Rt = ht(41329),
      At = ht(45242),
      bt = ht(45254),
      Ut = ht(45274);

    function Gt(tt) {
      let pt = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const ht = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        At = [],
        Gt = tt.width || tt.size || 1,
        et = tt.height || tt.size || 1,
        kt = tt.depth || tt.size || 1,
        mt = tt.wrap || !1;
      let Tt = void 0 === tt.topBaseAt ? 1 : tt.topBaseAt,
        Ot = void 0 === tt.bottomBaseAt ? 0 : tt.bottomBaseAt;
      Tt = (Tt + 4) % 4, Ot = (Ot + 4) % 4;
      let rt = [2, 0, 3, 1][Tt],
        ft = [2, 0, 1, 3][Ot],
        Kt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (mt) {
        pt = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Kt = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let tt = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          ht = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const Lt = [17, 18, 19, 16],
          Rt = [22, 23, 20, 21];
        for (; rt > 0;) tt.unshift(tt.pop()), Lt.unshift(Lt.pop()), rt--;
        for (; ft > 0;) ht.unshift(ht.pop()), Rt.unshift(Rt.pop()), ft--;
        tt = tt.flat(), ht = ht.flat(), Kt = Kt.concat(tt).concat(ht), pt.push(Lt[0], Lt[2], Lt[3], Lt[0], Lt[1], Lt[2]), pt.push(Rt[0], Rt[2], Rt[3], Rt[0], Rt[1], Rt[2])
      }
      const it = [Gt / 2, et / 2, kt / 2],
        qt = Kt.reduce(((tt, pt, ht) => tt.concat(pt * it[ht % 3])), []),
        ot = 0 === tt.sideOrientation ? 0 : tt.sideOrientation || bt.b.DEFAULTSIDE,
        It = tt.faceUV || new Array(6),
        Qt = tt.faceColors,
        Yt = [];
      for (let bt = 0; bt < 6; bt++) void 0 === It[bt] && (It[bt] = new Lt.w(0, 0, 1, 1)), Qt && void 0 === Qt[bt] && (Qt[bt] = new Rt.e(1, 1, 1, 1));
      for (let Lt = 0; Lt < 6; Lt++)
        if (At.push(It[Lt].z, Ut.d ? 1 - It[Lt].w : It[Lt].w), At.push(It[Lt].x, Ut.d ? 1 - It[Lt].w : It[Lt].w), At.push(It[Lt].x, Ut.d ? 1 - It[Lt].y : It[Lt].y), At.push(It[Lt].z, Ut.d ? 1 - It[Lt].y : It[Lt].y), Qt)
          for (let tt = 0; tt < 4; tt++) Yt.push(Qt[Lt].r, Qt[Lt].g, Qt[Lt].b, Qt[Lt].a);
      bt.b._ComputeSides(ot, qt, pt, ht, At, tt.frontUVs, tt.backUVs);
      const Bt = new bt.b;
      if (Bt.indices = pt, Bt.positions = qt, Bt.normals = ht, Bt.uvs = At, Qt) {
        const tt = ot === bt.b.DOUBLESIDE ? Yt.concat(Yt) : Yt;
        Bt.colors = tt
      }
      return Bt
    }

    function et(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Lt = new At.b(tt, ht);
      pt.sideOrientation = At.b._GetDefaultSideOrientation(pt.sideOrientation), Lt._originalBuilderSideOrientation = pt.sideOrientation;
      return Gt(pt).applyToMesh(Lt, pt.updatable), Lt
    }
    let kt = !1;
    kt || (kt = !0, bt.b.CreateBox = Gt, At.b.CreateBox = function(tt, pt) {
      return et(tt, {
        size: pt,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  45300: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt
    });
    var Lt = ht(41225),
      Rt = ht(45242),
      At = ht(45254),
      bt = ht(45304),
      Ut = ht(44980),
      Gt = ht(42964);

    function et(tt) {
      const pt = [],
        ht = [],
        Lt = tt.lines,
        Rt = tt.colors,
        bt = [];
      let Ut = 0;
      for (let At = 0; At < Lt.length; At++) {
        const tt = Lt[At];
        for (let Lt = 0; Lt < tt.length; Lt++) {
          const {
            x: Gt,
            y: et,
            z: kt
          } = tt[Lt];
          if (ht.push(Gt, et, kt), Rt) {
            const tt = Rt[At],
              {
                r: pt,
                g: ht,
                b: Ut,
                a: Gt
              } = tt[Lt];
            bt.push(pt, ht, Ut, Gt)
          }
          Lt > 0 && (pt.push(Ut - 1), pt.push(Ut)), Ut++
        }
      }
      const Gt = new At.b;
      return Gt.indices = pt, Gt.positions = ht, Rt && (Gt.colors = bt), Gt
    }

    function kt(tt) {
      const pt = tt.dashSize || 3,
        ht = tt.gapSize || 1,
        Rt = tt.dashNb || 200,
        bt = tt.points,
        Ut = [],
        Gt = [],
        et = Lt.s.Zero();
      let kt, mt, Tt, Ot = 0,
        rt = 0;
      for (Tt = 0; Tt < bt.length - 1; Tt++) bt[Tt + 1].subtractToRef(bt[Tt], et), Ot += et.length();
      const ft = Ot / Rt,
        Kt = pt * ft / (pt + ht);
      for (Tt = 0; Tt < bt.length - 1; Tt++) {
        bt[Tt + 1].subtractToRef(bt[Tt], et), kt = Math.floor(et.length() / ft), et.normalize();
        for (let tt = 0; tt < kt; tt++) mt = ft * tt, Ut.push(bt[Tt].x + mt * et.x, bt[Tt].y + mt * et.y, bt[Tt].z + mt * et.z), Ut.push(bt[Tt].x + (mt + Kt) * et.x, bt[Tt].y + (mt + Kt) * et.y, bt[Tt].z + (mt + Kt) * et.z), Gt.push(rt, rt + 1), rt += 2
      }
      const it = new At.b;
      return it.positions = Ut, it.indices = Gt, it
    }

    function mt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Lt = pt.instance,
        Rt = pt.lines,
        At = pt.colors;
      if (Lt) {
        const tt = Lt.getVerticesData(Ut.l.PositionKind);
        let pt, ht;
        At && (pt = Lt.getVerticesData(Ut.l.ColorKind));
        let bt = 0,
          Gt = 0;
        for (let Lt = 0; Lt < Rt.length; Lt++) {
          const Ut = Rt[Lt];
          for (let Rt = 0; Rt < Ut.length; Rt++) tt[bt] = Ut[Rt].x, tt[bt + 1] = Ut[Rt].y, tt[bt + 2] = Ut[Rt].z, At && pt && (ht = At[Lt], pt[Gt] = ht[Rt].r, pt[Gt + 1] = ht[Rt].g, pt[Gt + 2] = ht[Rt].b, pt[Gt + 3] = ht[Rt].a, Gt += 4), bt += 3
        }
        return Lt.updateVerticesData(Ut.l.PositionKind, tt, !1, !1), At && pt && Lt.updateVerticesData(Ut.l.ColorKind, pt, !1, !1), Lt.refreshBoundingInfo(), Lt
      }
      const Gt = !!At,
        kt = new bt.b(tt, ht, null, void 0, void 0, Gt, pt.useVertexAlpha, pt.material);
      return et(pt).applyToMesh(kt, pt.updatable), kt
    }

    function Tt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Lt = pt.colors ? [pt.colors] : null;
      return mt(tt, {
        lines: [pt.points],
        updatable: pt.updatable,
        instance: pt.instance,
        colors: Lt,
        useVertexAlpha: pt.useVertexAlpha,
        material: pt.material
      }, ht)
    }

    function Ot(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const At = pt.points,
        Ut = pt.instance,
        et = pt.gapSize || 1,
        mt = pt.dashSize || 3;
      if (Ut) {
        const tt = tt => {
          const pt = Lt.s.Zero(),
            ht = tt.length / 6;
          let Rt, bt, Gt, et, kt = 0,
            mt = 0;
          for (Gt = 0; Gt < At.length - 1; Gt++) At[Gt + 1].subtractToRef(At[Gt], pt), kt += pt.length();
          const Tt = kt / ht,
            Ot = Ut._creationDataStorage.dashSize,
            rt = Ot * Tt / (Ot + Ut._creationDataStorage.gapSize);
          for (Gt = 0; Gt < At.length - 1; Gt++)
            for (At[Gt + 1].subtractToRef(At[Gt], pt), Rt = Math.floor(pt.length() / Tt), pt.normalize(), et = 0; et < Rt && mt < tt.length;) bt = Tt * et, tt[mt] = At[Gt].x + bt * pt.x, tt[mt + 1] = At[Gt].y + bt * pt.y, tt[mt + 2] = At[Gt].z + bt * pt.z, tt[mt + 3] = At[Gt].x + (bt + rt) * pt.x, tt[mt + 4] = At[Gt].y + (bt + rt) * pt.y, tt[mt + 5] = At[Gt].z + (bt + rt) * pt.z, mt += 6, et++;
          for (; mt < tt.length;) tt[mt] = At[Gt].x, tt[mt + 1] = At[Gt].y, tt[mt + 2] = At[Gt].z, mt += 3
        };
        return (pt.dashNb || pt.dashSize || pt.gapSize || pt.useVertexAlpha || pt.material) && Gt.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), Ut.updateMeshPositions(tt, !1), Ut
      }
      const Tt = new bt.b(tt, ht, null, void 0, void 0, void 0, pt.useVertexAlpha, pt.material);
      return kt(pt).applyToMesh(Tt, pt.updatable), Tt._creationDataStorage = new Rt.g, Tt._creationDataStorage.dashSize = mt, Tt._creationDataStorage.gapSize = et, Tt
    }
    let rt = !1;
    rt || (rt = !0, At.b.CreateLineSystem = et, At.b.CreateDashedLines = kt, Rt.b.CreateLines = function(tt, pt) {
      return Tt(tt, {
        points: pt,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, Rt.b.CreateDashedLines = function(tt, pt, ht, Lt, Rt) {
      return Ot(tt, {
        points: pt,
        dashSize: ht,
        gapSize: Lt,
        dashNb: Rt,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  45304: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt,
      e: () => ft
    });
    var Lt, Rt, At = ht(41329),
      bt = ht(44980),
      Ut = ht(45242),
      Gt = ht(45308),
      et = ht(45120),
      kt = ht(45312),
      mt = ht(44716);
    class Tt extends Ut.b {
      _isShaderMaterial(tt) {
        return !!tt && "ShaderMaterial" === tt.getClassName()
      }
      constructor(tt) {
        let pt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Lt = arguments.length > 5 ? arguments[5] : void 0,
          Rt = arguments.length > 6 ? arguments[6] : void 0,
          Ut = arguments.length > 7 ? arguments[7] : void 0;
        super(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, pt, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Lt, this.useVertexAlpha = Rt, this.color = new At.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, pt && (this.color = pt.color.clone(), this.alpha = pt.alpha, this.useVertexColor = pt.useVertexColor, this.useVertexAlpha = pt.useVertexAlpha), this.intersectionThreshold = .1;
        const Gt = {
          attributes: [bt.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? Gt.defines.push("#define VERTEXALPHA") : Gt.needAlphaBlending = !1, this.useVertexColor ? (Gt.defines.push("#define VERTEXCOLOR"), Gt.attributes.push(bt.l.ColorKind)) : (Gt.uniforms.push("color"), this._color4 = new At.e), Ut) this.material = Ut;
        else {
          this.bJ().Vr().isWebGPU && !Tt.ForceGLSL && (this._shaderLanguage = 1), Gt.shaderLanguage = this._shaderLanguage, Gt.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([ht.e(710).then((() => ht(58710))), ht.e(716).then((() => ht(58713)))]) : await Promise.all([ht.e(692).then((() => ht(58721))), ht.e(698).then((() => ht(58723)))])
          };
          const tt = new kt.o("colorShader", this.bJ(), "color", Gt, !1);
          tt.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(tt)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(tt) {
        const pt = this.material;
        if (pt === tt) return;
        const ht = pt && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(tt), ht && pt?.dispose()
      }
      _setInternalMaterial(tt) {
        this._setMaterial(tt), this.material && (this.material.fillMode = et.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(tt) {}
      _bind(tt, pt) {
        if (!this._geometry) return this;
        const ht = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(pt, ht) : this._geometry._bind(pt, ht, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: tt,
            g: pt,
            b: ht
          } = this.color;
          this._color4.set(tt, pt, ht, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(tt, pt, ht) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Lt = this.bJ().Vr();
        return this._unIndexed ? Lt.drawArraysType(et.b.LineListDrawMode, tt.verticesStart, tt.verticesCount, ht) : Lt.drawElementsType(et.b.LineListDrawMode, tt.indexStart, tt.indexCount, ht), this
      }
      dispose(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || pt) && this.material?.dispose(!1, !1, !0), super.dispose(tt)
      }
      clone(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        if (pt && void 0 === pt._addToSceneRootNodes) {
          const ht = pt;
          return ht.source = this, new Tt(tt, this.bJ(), ht.parent, ht.source, ht.doNotCloneChildren)
        }
        return new Tt(tt, this.bJ(), pt, this, ht)
      }
      createInstance(tt) {
        const pt = new Ot(tt, this);
        if (this.R6) {
          pt.R6 = {};
          for (const tt in this.R6) pt.R6[tt] = this.R6[tt]
        }
        return pt
      }
      serialize(tt) {
        super.serialize(tt), tt.color = this.color.bUt(), tt.alpha = this.alpha
      }
      static Parse(tt, pt) {
        const ht = new Tt(tt.name, pt);
        return ht.color = At.c.FromArray(tt.color), ht.alpha = tt.alpha, ht
      }
    }
    Tt.ForceGLSL = !1;
    class Ot extends Gt.c {
      constructor(tt, pt) {
        super(tt, pt), this.intersectionThreshold = pt.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let rt = !1;

    function ft() {
      rt || (rt = !0, Ut.b._LinesMeshParser = (tt, pt) => Tt.Parse(tt, pt))
    }(Lt = Tt.prototype).enableEdgesRendering ?? (Lt.enableEdgesRendering = (0, mt.j)("LinesMesh", "enableEdgesRendering")), (Rt = Ot.prototype).enableEdgesRendering ?? (Rt.enableEdgesRendering = (0, mt.j)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  42956: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(42964);
    const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(pt) : null;
    class At {
      static DeepCopy(tt, pt, ht, At) {
        let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ut = function(tt) {
          const pt = [];
          do {
            const ht = Object.getOwnPropertyNames(tt);
            for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return pt
        }(tt);
        for (const et of Ut) {
          if ("_" === et[0] && (!At || -1 === At.indexOf(et))) continue;
          if (et.endsWith("Observable")) continue;
          if (ht && -1 !== ht.indexOf(et)) continue;
          const Ut = tt[et],
            kt = typeof Ut;
          if ("function" !== kt) try {
            if ("object" === kt)
              if (Ut instanceof Uint8Array) pt[et] = Uint8Array.from(Ut);
              else if (Ut instanceof Array) {
              if (pt[et] = [], Ut.length > 0)
                if ("object" == typeof Ut[0])
                  for (let tt = 0; tt < Ut.length; tt++) {
                    const ht = Rt(Ut[tt], pt, bt); - 1 === pt[et].indexOf(ht) && pt[et].push(ht)
                  } else pt[et] = Ut.slice(0)
            } else pt[et] = Rt(Ut, pt, bt);
            else pt[et] = Ut
          } catch (Gt) {
            Lt.c.Warn(Gt.message)
          }
        }
      }
    }
  },
  42119: (tt, pt, ht) => {
    function Lt() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
        const pt = 16 * Math.random() | 0;
        return ("x" === tt ? pt : 3 & pt | 8).toString(16)
      }))
    }
    ht.d(pt, {
      e: () => Lt
    })
  },
  42964: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    class Lt {
      static _CheckLimit(tt, pt) {
        let ht = Lt._LogLimitOutputs[tt];
        return ht ? ht.current++ : (ht = {
          limit: pt,
          current: 1
        }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
      }
      static _GenerateLimitMessage(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ht = Lt._LogLimitOutputs[tt];
        if (!ht || !Lt.MessageLimitReached) return;
        const Rt = this._Levels[pt];
        ht.current === ht.limit && Lt[Rt.name](Lt.MessageLimitReached.replace(/%LIMIT%/g, "" + ht.limit).replace(/%TYPE%/g, Rt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        Lt._LogCache = tt + Lt._LogCache, Lt.OnNewCacheEntry && Lt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const pt = tt => tt < 10 ? "0" + tt : "" + tt,
          ht = new Date;
        return "[" + pt(ht.getHours()) + ":" + pt(ht.getMinutes()) + ":" + pt(ht.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, pt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Rt = Array.isArray(pt) ? pt[0] : pt;
        if (void 0 !== ht && !Lt._CheckLimit(Rt, ht)) return;
        const At = Lt._FormatMessage(Rt),
          bt = this._Levels[tt],
          Ut = Array.isArray(pt) ? pt.slice(1) : [];
        bt.logFunc && bt.logFunc("BJS - " + At, ...Ut);
        const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
        Lt._AddLogEntry(Gt), Lt._GenerateLimitMessage(Rt, tt)
      }
      static get LogCache() {
        return Lt._LogCache
      }
      static ClearLogCache() {
        Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt.errorsCount = 0
      }
      static set LogLevels(tt) {
        Lt.Log = Lt._LogDisabled, Lt.Warn = Lt._LogDisabled, Lt.Error = Lt._LogDisabled;
        const pt = [Lt.MessageLogLevel, Lt.WarningLogLevel, Lt.ErrorLogLevel];
        for (const ht of pt)
          if ((tt & ht) === ht) {
            const tt = this._Levels[ht];
            Lt[tt.name] = Lt._LogEnabled.bind(Lt, ht)
          }
      }
    }
    Lt.NoneLogLevel = 0, Lt.MessageLogLevel = 1, Lt.WarningLogLevel = 2, Lt.ErrorLogLevel = 4, Lt.AllLogLevel = 7, Lt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt._Levels = [{}, {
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
    }], Lt.errorsCount = 0, Lt.Log = Lt._LogEnabled.bind(Lt, Lt.MessageLogLevel), Lt.Warn = Lt._LogEnabled.bind(Lt, Lt.WarningLogLevel), Lt.Error = Lt._LogEnabled.bind(Lt, Lt.ErrorLogLevel)
  },
  44918: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt.g
    });
    var Lt = ht(44923);
    (0, Lt.c)()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);