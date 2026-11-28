export const id = 262;
export const ids = [262, 268, 273];
export const modules = {
  42054: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      i: () => Dt
    });
    var dt = bt(40187),
      qt = bt(41818),
      Kt = bt(42030),
      Wt = {};
    class Dt {
      constructor(tt) {
        this.attachedToElement = !1, this.attached = {}, this.camera = tt, this.checkInputs = () => {}
      }
      add(tt) {
        const jt = tt.getSimpleName();
        this.attached[jt] ? dt.d.Warn("camera input of type " + jt + " already exists on camera") : (this.attached[jt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(this.noPreventDefault))
      }
      remove(tt) {
        for (const jt in this.attached) {
          const bt = this.attached[jt];
          if (bt === tt) return bt.detachControl(), bt.camera = null, delete this.attached[jt], void this.rebuildInputCheck()
        }
      }
      removeByType(tt) {
        for (const jt in this.attached) {
          const bt = this.attached[jt];
          bt.getClassName() === tt && (bt.detachControl(), bt.camera = null, delete this.attached[jt], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(tt) {
        const jt = this.checkInputs;
        return () => {
          jt(), tt()
        }
      }
      attachInput(tt) {
        this.attachedToElement && tt.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          tt = !Kt.d.ForceAttachControlToAlwaysPreventDefault && tt, this.attachedToElement = !0, this.noPreventDefault = tt;
          for (const jt in this.attached) this.attached[jt].attachControl(tt)
        }
      }
      detachElement() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const jt in this.attached) this.attached[jt].detachControl(), tt && (this.attached[jt].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const tt in this.attached) {
          const jt = this.attached[tt];
          jt.checkInputs && (this.checkInputs = this._addCheckInputs(jt.checkInputs.bind(jt)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(tt) {
        const jt = {};
        for (const bt in this.attached) {
          const tt = this.attached[bt],
            dt = qt.e.Serialize(tt);
          jt[tt.getClassName()] = dt
        }
        tt.inputsmgr = jt
      }
      parse(tt) {
        const jt = tt.inputsmgr;
        if (jt) {
          this.clear();
          for (const tt in jt) {
            const bt = Wt[tt];
            if (bt) {
              const dt = jt[tt],
                Kt = qt.e.Parse((() => new bt), dt, null);
              this.add(Kt)
            }
          }
        } else
          for (const bt in this.attached) {
            const jt = Wt[this.attached[bt].getClassName()];
            if (jt) {
              const dt = qt.e.Parse((() => new jt), tt, null);
              this.remove(this.attached[bt]), this.add(dt)
            }
          }
      }
    }
  },
  42063: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt.d
    });
    var dt = bt(42070);
    (0, dt.e)()
  },
  42070: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Jt,
      e: () => pt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(38548),
      Wt = bt(38663),
      Dt = bt(42073),
      Qt = bt(42037),
      Ct = bt(38591);
    let Jt = (() => {
        var tt;
        let jt, bt, Qt = Dt.c,
          Ct = [],
          Jt = [],
          Vt = [],
          pt = [];
        return tt = class extends Qt {
          constructor(tt, jt, bt, qt) {
            super(tt, bt, qt), this.groundColor = (0, dt.l)(this, Ct, new Wt.b(0, 0, 0)), this.direction = ((0, dt.l)(this, Jt), (0, dt.l)(this, Vt, void 0)), (0, dt.l)(this, pt), this.direction = jt || Kt.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(tt) {
            return this.direction = Kt.o.Normalize(tt.subtract(Kt.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(tt, jt) {
            const bt = Kt.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", bt.x, bt.y, bt.z, 0, jt), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), jt), this
          }
          transferToNodeMaterialEffect(tt, jt) {
            const bt = Kt.o.Normalize(this.direction);
            return tt.setFloat3(jt, bt.x, bt.y, bt.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Kt.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Dt.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(tt, jt) {
            tt["HEMILIGHT" + jt] = !0
          }
        }, (() => {
          const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qt[Symbol.metadata] ?? null) : void 0;
          jt = [(0, qt.n)()], bt = [(0, qt.I)()], (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "groundColor" in tt,
              get: tt => tt.groundColor,
              set: (tt, jt) => {
                tt.groundColor = jt
              }
            },
            metadata: Kt
          }, Ct, Jt), (0, dt.i)(null, null, bt, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: tt => "direction" in tt,
              get: tt => tt.direction,
              set: (tt, jt) => {
                tt.direction = jt
              }
            },
            metadata: Kt
          }, Vt, pt), Kt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kt
          })
        })(), tt
      })(),
      Vt = !1;

    function pt() {
      Vt || (Vt = !0, Qt.b.AddNodeConstructor("Light_Type_3", ((tt, jt) => () => new Jt(tt, Kt.o.Zero(), jt))), (0, Ct.g)("BABYLON.HemisphericLight", Jt))
    }
  },
  38660: (tt, jt, bt) => {
    bt.d(jt, {
      Color3: () => dt.b,
      d: () => dt.d
    });
    var dt = bt(38663);
    (0, dt.e)()
  },
  39236: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(39243);
    class qt {
      static GetPlanes(tt) {
        const jt = [];
        for (let bt = 0; bt < 6; bt++) jt.push(new dt.c(0, 0, 0, 0));
        return qt.GetPlanesToRef(tt, jt), jt
      }
      static GetNearPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[2], jt.normal.y = bt[7] + bt[6], jt.normal.z = bt[11] + bt[10], jt.d = bt[15] + bt[14], jt.normalize()
      }
      static GetFarPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[2], jt.normal.y = bt[7] - bt[6], jt.normal.z = bt[11] - bt[10], jt.d = bt[15] - bt[14], jt.normalize()
      }
      static GetLeftPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[0], jt.normal.y = bt[7] + bt[4], jt.normal.z = bt[11] + bt[8], jt.d = bt[15] + bt[12], jt.normalize()
      }
      static GetRightPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[0], jt.normal.y = bt[7] - bt[4], jt.normal.z = bt[11] - bt[8], jt.d = bt[15] - bt[12], jt.normalize()
      }
      static GetTopPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[1], jt.normal.y = bt[7] - bt[5], jt.normal.z = bt[11] - bt[9], jt.d = bt[15] - bt[13], jt.normalize()
      }
      static GetBottomPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[1], jt.normal.y = bt[7] + bt[5], jt.normal.z = bt[11] + bt[9], jt.d = bt[15] + bt[13], jt.normalize()
      }
      static GetPlanesToRef(tt, jt) {
        qt.GetNearPlaneToRef(tt, jt[0]), qt.GetFarPlaneToRef(tt, jt[1]), qt.GetLeftPlaneToRef(tt, jt[2]), qt.GetRightPlaneToRef(tt, jt[3]), qt.GetTopPlaneToRef(tt, jt[4]), qt.GetBottomPlaneToRef(tt, jt[5])
      }
      static IsPointInFrustum(tt, jt) {
        for (let bt = 0; bt < 6; bt++)
          if (jt[bt].dotCoordinate(tt) < 0) return !1;
        return !0
      }
    }
  },
  39243: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt
    });
    var dt = bt(38548);
    class qt {
      constructor(tt, jt, bt, qt) {
        this.normal = new dt.o(tt, jt, bt), this.d = qt
      }
      RKt() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new qt(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let jt = 0;
        return 0 !== tt && (jt = 1 / tt), this.normal.x *= jt, this.normal.y *= jt, this.normal.z *= jt, this.d *= jt, this
      }
      transform(tt) {
        const jt = qt._TmpMatrix;
        tt.invertToRef(jt);
        const bt = jt.m,
          dt = this.normal.x,
          Kt = this.normal.y,
          Wt = this.normal.z,
          Dt = this.d,
          Qt = dt * bt[0] + Kt * bt[1] + Wt * bt[2] + Dt * bt[3],
          Ct = dt * bt[4] + Kt * bt[5] + Wt * bt[6] + Dt * bt[7],
          Jt = dt * bt[8] + Kt * bt[9] + Wt * bt[10] + Dt * bt[11],
          Vt = dt * bt[12] + Kt * bt[13] + Wt * bt[14] + Dt * bt[15];
        return new qt(Qt, Ct, Jt, Vt)
      }
      dotCoordinate(tt) {
        return this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z + this.d
      }
      copyFromPoints(tt, jt, bt) {
        const dt = jt.x - tt.x,
          qt = jt.y - tt.y,
          Kt = jt.z - tt.z,
          Wt = bt.x - tt.x,
          Dt = bt.y - tt.y,
          Qt = bt.z - tt.z,
          Ct = qt * Qt - Kt * Dt,
          Jt = Kt * Wt - dt * Qt,
          Vt = dt * Dt - qt * Wt,
          pt = Math.sqrt(Ct * Ct + Jt * Jt + Vt * Vt);
        let It;
        return It = 0 !== pt ? 1 / pt : 0, this.normal.x = Ct * It, this.normal.y = Jt * It, this.normal.z = Vt * It, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
      }
      isFrontFacingTo(tt, jt) {
        return dt.o.Dot(this.normal, tt) <= jt
      }
      signedDistanceTo(tt) {
        return dt.o.Dot(tt, this.normal) + this.d
      }
      static FromArray(tt) {
        return new qt(tt[0], tt[1], tt[2], tt[3])
      }
      static FromPoints(tt, jt, bt) {
        const dt = new qt(0, 0, 0, 0);
        return dt.copyFromPoints(tt, jt, bt), dt
      }
      static FromPositionAndNormal(tt, jt) {
        const bt = new qt(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(tt, jt, bt)
      }
      static FromPositionAndNormalToRef(tt, jt, bt) {
        return bt.normal.Tm(jt), bt.normal.normalize(), bt.d = -tt.dot(bt.normal), bt
      }
      static SignedDistanceToPlaneFromPositionAndNormal(tt, jt, bt) {
        const qt = -(jt.x * tt.x + jt.y * tt.y + jt.z * tt.z);
        return dt.o.Dot(bt, jt) + qt
      }
    }
    qt._TmpMatrix = dt.c.Identity()
  },
  38543: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      Matrix: () => dt.c,
      Quaternion: () => dt.e,
      RegisterMathVector: () => dt.g,
      TmpVectors: () => dt.j,
      Vector2: () => dt.n,
      sI: () => dt.o,
      Vector4: () => dt.s
    });
    var dt = bt(38548);
    (0, dt.g)()
  },
  39612: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt {
      constructor(tt, jt, bt, dt) {
        this.x = tt, this.y = jt, this.width = bt, this.height = dt
      }
      toGlobal(tt, jt) {
        return new dt(this.x * tt, this.y * jt, this.width * tt, this.height * jt)
      }
      toGlobalToRef(tt, jt, bt) {
        return bt.x = this.x * tt, bt.y = this.y * jt, bt.width = this.width * tt, bt.height = this.height * jt, this
      }
      clone() {
        return new dt(this.x, this.y, this.width, this.height)
      }
    }
  },
  42215: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct
    });
    var dt = bt(38548),
      qt = bt(38663),
      Kt = bt(42224),
      Wt = bt(42237),
      Dt = bt(42256);

    function Qt(tt) {
      let jt = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const bt = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Kt = [],
        Qt = tt.width || tt.size || 1,
        Ct = tt.height || tt.size || 1,
        Jt = tt.depth || tt.size || 1,
        Vt = tt.wrap || !1;
      let pt = void 0 === tt.topBaseAt ? 1 : tt.topBaseAt,
        It = void 0 === tt.bottomBaseAt ? 0 : tt.bottomBaseAt;
      pt = (pt + 4) % 4, It = (It + 4) % 4;
      let Tt = [2, 0, 3, 1][pt],
        nt = [2, 0, 1, 3][It],
        ot = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Vt) {
        jt = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], ot = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let tt = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          bt = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const dt = [17, 18, 19, 16],
          qt = [22, 23, 20, 21];
        for (; Tt > 0;) tt.unshift(tt.pop()), dt.unshift(dt.pop()), Tt--;
        for (; nt > 0;) bt.unshift(bt.pop()), qt.unshift(qt.pop()), nt--;
        tt = tt.flat(), bt = bt.flat(), ot = ot.concat(tt).concat(bt), jt.push(dt[0], dt[2], dt[3], dt[0], dt[1], dt[2]), jt.push(qt[0], qt[2], qt[3], qt[0], qt[1], qt[2])
      }
      const rt = [Qt / 2, Ct / 2, Jt / 2],
        it = ot.reduce(((tt, jt, bt) => tt.concat(jt * rt[bt % 3])), []),
        Rt = 0 === tt.sideOrientation ? 0 : tt.sideOrientation || Wt.d.DEFAULTSIDE,
        zt = tt.faceUV || new Array(6),
        lt = tt.faceColors,
        Bt = [];
      for (let Wt = 0; Wt < 6; Wt++) void 0 === zt[Wt] && (zt[Wt] = new dt.s(0, 0, 1, 1)), lt && void 0 === lt[Wt] && (lt[Wt] = new qt.d(1, 1, 1, 1));
      for (let dt = 0; dt < 6; dt++)
        if (Kt.push(zt[dt].z, Dt.c ? 1 - zt[dt].w : zt[dt].w), Kt.push(zt[dt].x, Dt.c ? 1 - zt[dt].w : zt[dt].w), Kt.push(zt[dt].x, Dt.c ? 1 - zt[dt].y : zt[dt].y), Kt.push(zt[dt].z, Dt.c ? 1 - zt[dt].y : zt[dt].y), lt)
          for (let tt = 0; tt < 4; tt++) Bt.push(lt[dt].r, lt[dt].g, lt[dt].b, lt[dt].a);
      Wt.d._ComputeSides(Rt, it, jt, bt, Kt, tt.frontUVs, tt.backUVs);
      const Yt = new Wt.d;
      if (Yt.indices = jt, Yt.positions = it, Yt.normals = bt, Yt.uvs = Kt, lt) {
        const tt = Rt === Wt.d.DOUBLESIDE ? Bt.concat(Bt) : Bt;
        Yt.colors = tt
      }
      return Yt
    }

    function Ct(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const dt = new Kt.d(tt, bt);
      jt.sideOrientation = Kt.d._GetDefaultSideOrientation(jt.sideOrientation), dt._originalBuilderSideOrientation = jt.sideOrientation;
      return Qt(jt).applyToMesh(dt, jt.updatable), dt
    }
    let Jt = !1;
    Jt || (Jt = !0, Wt.d.CreateBox = Qt, Kt.d.CreateBox = function(tt, jt) {
      return Ct(tt, {
        size: jt,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  42281: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Vt
    });
    var dt = bt(38548),
      qt = bt(42224),
      Kt = bt(42237),
      Wt = bt(42283),
      Dt = bt(41955),
      Qt = bt(40187);

    function Ct(tt) {
      const jt = [],
        bt = [],
        dt = tt.lines,
        qt = tt.colors,
        Wt = [];
      let Dt = 0;
      for (let Kt = 0; Kt < dt.length; Kt++) {
        const tt = dt[Kt];
        for (let dt = 0; dt < tt.length; dt++) {
          const {
            x: Qt,
            y: Ct,
            z: Jt
          } = tt[dt];
          if (bt.push(Qt, Ct, Jt), qt) {
            const tt = qt[Kt],
              {
                r: jt,
                g: bt,
                b: Dt,
                a: Qt
              } = tt[dt];
            Wt.push(jt, bt, Dt, Qt)
          }
          dt > 0 && (jt.push(Dt - 1), jt.push(Dt)), Dt++
        }
      }
      const Qt = new Kt.d;
      return Qt.indices = jt, Qt.positions = bt, qt && (Qt.colors = Wt), Qt
    }

    function Jt(tt) {
      const jt = tt.dashSize || 3,
        bt = tt.gapSize || 1,
        qt = tt.dashNb || 200,
        Wt = tt.points,
        Dt = [],
        Qt = [],
        Ct = dt.o.Zero();
      let Jt, Vt, pt, It = 0,
        Tt = 0;
      for (pt = 0; pt < Wt.length - 1; pt++) Wt[pt + 1].subtractToRef(Wt[pt], Ct), It += Ct.length();
      const nt = It / qt,
        ot = jt * nt / (jt + bt);
      for (pt = 0; pt < Wt.length - 1; pt++) {
        Wt[pt + 1].subtractToRef(Wt[pt], Ct), Jt = Math.floor(Ct.length() / nt), Ct.normalize();
        for (let tt = 0; tt < Jt; tt++) Vt = nt * tt, Dt.push(Wt[pt].x + Vt * Ct.x, Wt[pt].y + Vt * Ct.y, Wt[pt].z + Vt * Ct.z), Dt.push(Wt[pt].x + (Vt + ot) * Ct.x, Wt[pt].y + (Vt + ot) * Ct.y, Wt[pt].z + (Vt + ot) * Ct.z), Qt.push(Tt, Tt + 1), Tt += 2
      }
      const rt = new Kt.d;
      return rt.positions = Dt, rt.indices = Qt, rt
    }

    function Vt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const dt = jt.instance,
        qt = jt.lines,
        Kt = jt.colors;
      if (dt) {
        const tt = dt.getVerticesData(Dt.m.PositionKind);
        let jt, bt;
        Kt && (jt = dt.getVerticesData(Dt.m.ColorKind));
        let Wt = 0,
          Qt = 0;
        for (let dt = 0; dt < qt.length; dt++) {
          const Dt = qt[dt];
          for (let qt = 0; qt < Dt.length; qt++) tt[Wt] = Dt[qt].x, tt[Wt + 1] = Dt[qt].y, tt[Wt + 2] = Dt[qt].z, Kt && jt && (bt = Kt[dt], jt[Qt] = bt[qt].r, jt[Qt + 1] = bt[qt].g, jt[Qt + 2] = bt[qt].b, jt[Qt + 3] = bt[qt].a, Qt += 4), Wt += 3
        }
        return dt.updateVerticesData(Dt.m.PositionKind, tt, !1, !1), Kt && jt && dt.updateVerticesData(Dt.m.ColorKind, jt, !1, !1), dt.refreshBoundingInfo(), dt
      }
      const Qt = !!Kt,
        Jt = new Wt.b(tt, bt, null, void 0, void 0, Qt, jt.useVertexAlpha, jt.material);
      return Ct(jt).applyToMesh(Jt, jt.updatable), Jt
    }

    function pt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const dt = jt.colors ? [jt.colors] : null;
      return Vt(tt, {
        lines: [jt.points],
        updatable: jt.updatable,
        instance: jt.instance,
        colors: dt,
        useVertexAlpha: jt.useVertexAlpha,
        material: jt.material
      }, bt)
    }

    function It(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Kt = jt.points,
        Dt = jt.instance,
        Ct = jt.gapSize || 1,
        Vt = jt.dashSize || 3;
      if (Dt) {
        const tt = tt => {
          const jt = dt.o.Zero(),
            bt = tt.length / 6;
          let qt, Wt, Qt, Ct, Jt = 0,
            Vt = 0;
          for (Qt = 0; Qt < Kt.length - 1; Qt++) Kt[Qt + 1].subtractToRef(Kt[Qt], jt), Jt += jt.length();
          const pt = Jt / bt,
            It = Dt._creationDataStorage.dashSize,
            Tt = It * pt / (It + Dt._creationDataStorage.gapSize);
          for (Qt = 0; Qt < Kt.length - 1; Qt++)
            for (Kt[Qt + 1].subtractToRef(Kt[Qt], jt), qt = Math.floor(jt.length() / pt), jt.normalize(), Ct = 0; Ct < qt && Vt < tt.length;) Wt = pt * Ct, tt[Vt] = Kt[Qt].x + Wt * jt.x, tt[Vt + 1] = Kt[Qt].y + Wt * jt.y, tt[Vt + 2] = Kt[Qt].z + Wt * jt.z, tt[Vt + 3] = Kt[Qt].x + (Wt + Tt) * jt.x, tt[Vt + 4] = Kt[Qt].y + (Wt + Tt) * jt.y, tt[Vt + 5] = Kt[Qt].z + (Wt + Tt) * jt.z, Vt += 6, Ct++;
          for (; Vt < tt.length;) tt[Vt] = Kt[Qt].x, tt[Vt + 1] = Kt[Qt].y, tt[Vt + 2] = Kt[Qt].z, Vt += 3
        };
        return (jt.dashNb || jt.dashSize || jt.gapSize || jt.useVertexAlpha || jt.material) && Qt.d.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), Dt.updateMeshPositions(tt, !1), Dt
      }
      const pt = new Wt.b(tt, bt, null, void 0, void 0, void 0, jt.useVertexAlpha, jt.material);
      return Jt(jt).applyToMesh(pt, jt.updatable), pt._creationDataStorage = new qt.j, pt._creationDataStorage.dashSize = Vt, pt._creationDataStorage.gapSize = Ct, pt
    }
    let Tt = !1;
    Tt || (Tt = !0, Kt.d.CreateLineSystem = Ct, Kt.d.CreateDashedLines = Jt, qt.d.CreateLines = function(tt, jt) {
      return pt(tt, {
        points: jt,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, qt.d.CreateDashedLines = function(tt, jt, bt, dt, qt) {
      return It(tt, {
        points: jt,
        dashSize: bt,
        gapSize: dt,
        dashNb: qt,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  42283: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      c: () => nt
    });
    var dt, qt, Kt = bt(38663),
      Wt = bt(41955),
      Dt = bt(42224),
      Qt = bt(42287),
      Ct = bt(42101),
      Jt = bt(42289),
      Vt = bt(41707);
    class pt extends Dt.d {
      _isShaderMaterial(tt) {
        return !!tt && "ShaderMaterial" === tt.getClassName()
      }
      constructor(tt) {
        let jt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          dt = arguments.length > 5 ? arguments[5] : void 0,
          qt = arguments.length > 6 ? arguments[6] : void 0,
          Dt = arguments.length > 7 ? arguments[7] : void 0;
        super(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, jt, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = dt, this.useVertexAlpha = qt, this.color = new Kt.b(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, jt && (this.color = jt.color.clone(), this.alpha = jt.alpha, this.useVertexColor = jt.useVertexColor, this.useVertexAlpha = jt.useVertexAlpha), this.intersectionThreshold = .1;
        const Qt = {
          attributes: [Wt.m.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? Qt.defines.push("#define VERTEXALPHA") : Qt.needAlphaBlending = !1, this.useVertexColor ? (Qt.defines.push("#define VERTEXCOLOR"), Qt.attributes.push(Wt.m.ColorKind)) : (Qt.uniforms.push("color"), this._color4 = new Kt.d), Dt) this.material = Dt;
        else {
          this.Hx().HI().isWebGPU && !pt.ForceGLSL && (this._shaderLanguage = 1), Qt.shaderLanguage = this._shaderLanguage, Qt.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([bt.e(663).then((() => bt(54940))), bt.e(669).then((() => bt(54945)))]) : await Promise.all([bt.e(645).then((() => bt(54947))), bt.e(651).then((() => bt(54954)))])
          };
          const tt = new Jt.q("colorShader", this.Hx(), "color", Qt, !1);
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
        const jt = this.material;
        if (jt === tt) return;
        const bt = jt && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(tt), bt && jt?.dispose()
      }
      _setInternalMaterial(tt) {
        this._setMaterial(tt), this.material && (this.material.fillMode = Ct.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(tt) {}
      _bind(tt, jt) {
        if (!this._geometry) return this;
        const bt = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(jt, bt) : this._geometry._bind(jt, bt, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: tt,
            g: jt,
            b: bt
          } = this.color;
          this._color4.set(tt, jt, bt, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(tt, jt, bt) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const dt = this.Hx().HI();
        return this._unIndexed ? dt.drawArraysType(Ct.e.LineListDrawMode, tt.verticesStart, tt.verticesCount, bt) : dt.drawElementsType(Ct.e.LineListDrawMode, tt.indexStart, tt.indexCount, bt), this
      }
      dispose(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || jt) && this.material?.dispose(!1, !1, !0), super.dispose(tt)
      }
      clone(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        if (jt && void 0 === jt._addToSceneRootNodes) {
          const bt = jt;
          return bt.source = this, new pt(tt, this.Hx(), bt.parent, bt.source, bt.doNotCloneChildren)
        }
        return new pt(tt, this.Hx(), jt, this, bt)
      }
      createInstance(tt) {
        const jt = new It(tt, this);
        if (this.qE) {
          jt.qE = {};
          for (const tt in this.qE) jt.qE[tt] = this.qE[tt]
        }
        return jt
      }
      serialize(tt) {
        super.serialize(tt), tt.color = this.color.RKt(), tt.alpha = this.alpha
      }
      static Parse(tt, jt) {
        const bt = new pt(tt.name, jt);
        return bt.color = Kt.b.FromArray(tt.color), bt.alpha = tt.alpha, bt
      }
    }
    pt.ForceGLSL = !1;
    class It extends Qt.d {
      constructor(tt, jt) {
        super(tt, jt), this.intersectionThreshold = jt.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Tt = !1;

    function nt() {
      Tt || (Tt = !0, Dt.d._LinesMeshParser = (tt, jt) => pt.Parse(tt, jt))
    }(dt = pt.prototype).enableEdgesRendering ?? (dt.enableEdgesRendering = (0, Vt.j)("LinesMesh", "enableEdgesRendering")), (qt = It.prototype).enableEdgesRendering ?? (qt.enableEdgesRendering = (0, Vt.j)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  40185: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(40187);
    const qt = (tt, jt, bt) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : bt && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(jt) : null;
    class Kt {
      static DeepCopy(tt, jt, bt, Kt) {
        let Wt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Dt = function(tt) {
          const jt = [];
          do {
            const bt = Object.getOwnPropertyNames(tt);
            for (const tt of bt) - 1 === jt.indexOf(tt) && jt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return jt
        }(tt);
        for (const Ct of Dt) {
          if ("_" === Ct[0] && (!Kt || -1 === Kt.indexOf(Ct))) continue;
          if (Ct.endsWith("Observable")) continue;
          if (bt && -1 !== bt.indexOf(Ct)) continue;
          const Dt = tt[Ct],
            Jt = typeof Dt;
          if ("function" !== Jt) try {
            if ("object" === Jt)
              if (Dt instanceof Uint8Array) jt[Ct] = Uint8Array.from(Dt);
              else if (Dt instanceof Array) {
              if (jt[Ct] = [], Dt.length > 0)
                if ("object" == typeof Dt[0])
                  for (let tt = 0; tt < Dt.length; tt++) {
                    const bt = qt(Dt[tt], jt, Wt); - 1 === jt[Ct].indexOf(bt) && jt[Ct].push(bt)
                  } else jt[Ct] = Dt.slice(0)
            } else jt[Ct] = qt(Dt, jt, Wt);
            else jt[Ct] = Dt
          } catch (Qt) {
            dt.d.Warn(Qt.message)
          }
        }
      }
    }
  },
  39409: (tt, jt, bt) => {
    function dt() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
        const jt = 16 * Math.random() | 0;
        return ("x" === tt ? jt : 3 & jt | 8).toString(16)
      }))
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  40187: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      static _CheckLimit(tt, jt) {
        let bt = dt._LogLimitOutputs[tt];
        return bt ? bt.current++ : (bt = {
          limit: jt,
          current: 1
        }, dt._LogLimitOutputs[tt] = bt), bt.current <= bt.limit
      }
      static _GenerateLimitMessage(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const bt = dt._LogLimitOutputs[tt];
        if (!bt || !dt.MessageLimitReached) return;
        const qt = this._Levels[jt];
        bt.current === bt.limit && dt[qt.name](dt.MessageLimitReached.replace(/%LIMIT%/g, "" + bt.limit).replace(/%TYPE%/g, qt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        dt._LogCache = tt + dt._LogCache, dt.OnNewCacheEntry && dt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const jt = tt => tt < 10 ? "0" + tt : "" + tt,
          bt = new Date;
        return "[" + jt(bt.getHours()) + ":" + jt(bt.getMinutes()) + ":" + jt(bt.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, jt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const qt = Array.isArray(jt) ? jt[0] : jt;
        if (void 0 !== bt && !dt._CheckLimit(qt, bt)) return;
        const Kt = dt._FormatMessage(qt),
          Wt = this._Levels[tt],
          Dt = Array.isArray(jt) ? jt.slice(1) : [];
        Wt.logFunc && Wt.logFunc("BJS - " + Kt, ...Dt);
        const Qt = `<div style='color:${Wt.color}'>${Kt}</div><br>`;
        dt._AddLogEntry(Qt), dt._GenerateLimitMessage(qt, tt)
      }
      static get LogCache() {
        return dt._LogCache
      }
      static ClearLogCache() {
        dt._LogCache = "", dt._LogLimitOutputs = {}, dt.errorsCount = 0
      }
      static set LogLevels(tt) {
        dt.Log = dt._LogDisabled, dt.Warn = dt._LogDisabled, dt.Error = dt._LogDisabled;
        const jt = [dt.MessageLogLevel, dt.WarningLogLevel, dt.ErrorLogLevel];
        for (const bt of jt)
          if ((tt & bt) === bt) {
            const tt = this._Levels[bt];
            dt[tt.name] = dt._LogEnabled.bind(dt, bt)
          }
      }
    }
    dt.NoneLogLevel = 0, dt.MessageLogLevel = 1, dt.WarningLogLevel = 2, dt.ErrorLogLevel = 4, dt.AllLogLevel = 7, dt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", dt._LogCache = "", dt._LogLimitOutputs = {}, dt._Levels = [{}, {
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
    }], dt.errorsCount = 0, dt.Log = dt._LogEnabled.bind(dt, dt.MessageLogLevel), dt.Warn = dt._LogEnabled.bind(dt, dt.WarningLogLevel), dt.Error = dt._LogEnabled.bind(dt, dt.ErrorLogLevel)
  },
  41896: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt.f
    });
    var dt = bt(41904);
    (0, dt.c)()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);