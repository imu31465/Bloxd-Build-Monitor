export const id = 275;
export const ids = [275, 281, 285];
export const modules = {
  43251: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      e: () => Qe
    });
    var Be = Pe(41287),
      fe = Pe(43032),
      Ee = Pe(43218),
      Ne = {};
    class Qe {
      constructor(ee) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ee, this.checkInputs = () => {}
      }
      add(ee) {
        const Me = ee.getSimpleName();
        this.attached[Me] ? Be.d.Warn("camera input of type " + Me + " already exists on camera") : (this.attached[Me] = ee, ee.camera = this.camera, ee.checkInputs && (this.checkInputs = this._addCheckInputs(ee.checkInputs.bind(ee))), this.attachedToElement && ee.attachControl(this.noPreventDefault))
      }
      remove(ee) {
        for (const Me in this.attached) {
          const Pe = this.attached[Me];
          if (Pe === ee) return Pe.detachControl(), Pe.camera = null, delete this.attached[Me], void this.rebuildInputCheck()
        }
      }
      removeByType(ee) {
        for (const Me in this.attached) {
          const Pe = this.attached[Me];
          Pe.getClassName() === ee && (Pe.detachControl(), Pe.camera = null, delete this.attached[Me], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ee) {
        const Me = this.checkInputs;
        return () => {
          Me(), ee()
        }
      }
      attachInput(ee) {
        this.attachedToElement && ee.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ee = !Ee.d.ForceAttachControlToAlwaysPreventDefault && ee, this.attachedToElement = !0, this.noPreventDefault = ee;
          for (const Me in this.attached) this.attached[Me].attachControl(ee)
        }
      }
      detachElement() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Me in this.attached) this.attached[Me].detachControl(), ee && (this.attached[Me].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ee in this.attached) {
          const Me = this.attached[ee];
          Me.checkInputs && (this.checkInputs = this._addCheckInputs(Me.checkInputs.bind(Me)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ee) {
        const Me = {};
        for (const Pe in this.attached) {
          const ee = this.attached[Pe],
            Be = fe.e.Serialize(ee);
          Me[ee.getClassName()] = Be
        }
        ee.inputsmgr = Me
      }
      parse(ee) {
        const Me = ee.inputsmgr;
        if (Me) {
          this.clear();
          for (const ee in Me) {
            const Pe = Ne[ee];
            if (Pe) {
              const Be = Me[ee],
                Ee = fe.e.Parse((() => new Pe), Be, null);
              this.add(Ee)
            }
          }
        } else
          for (const Pe in this.attached) {
            const Me = Ne[this.attached[Pe].getClassName()];
            if (Me) {
              const Be = fe.e.Parse((() => new Me), ee, null);
              this.remove(this.attached[Pe]), this.add(Be)
            }
          }
      }
    }
  },
  43255: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be.c
    });
    var Be = Pe(43260);
    (0, Be.d)()
  },
  43260: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ue,
      d: () => ke
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(39549),
      Ne = Pe(39674),
      Qe = Pe(43268),
      Fe = Pe(43225),
      ge = Pe(39593);
    let Ue = (() => {
        var ee;
        let Me, Pe, Fe = Qe.e,
          ge = [],
          Ue = [],
          Ke = [],
          ke = [];
        return ee = class extends Fe {
          constructor(ee, Me, Pe, fe) {
            super(ee, Pe, fe), this.groundColor = (0, Be.m)(this, ge, new Ne.b(0, 0, 0)), this.direction = ((0, Be.m)(this, Ue), (0, Be.m)(this, Ke, void 0)), (0, Be.m)(this, ke), this.direction = Me || Ee.v.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ee) {
            return this.direction = Ee.v.Normalize(ee.subtract(Ee.v.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ee, Me) {
            const Pe = Ee.v.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Pe.x, Pe.y, Pe.z, 0, Me), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Me), this
          }
          transferToNodeMaterialEffect(ee, Me) {
            const Pe = Ee.v.Normalize(this.direction);
            return ee.setFloat3(Me, Pe.x, Pe.y, Pe.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ee.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Qe.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ee, Me) {
            ee["HEMILIGHT" + Me] = !0
          }
        }, (() => {
          const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fe[Symbol.metadata] ?? null) : void 0;
          Me = [(0, fe.l)()], Pe = [(0, fe.H)()], (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "groundColor" in ee,
              get: ee => ee.groundColor,
              set: (ee, Me) => {
                ee.groundColor = Me
              }
            },
            metadata: Ee
          }, ge, Ue), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ee => "direction" in ee,
              get: ee => ee.direction,
              set: (ee, Me) => {
                ee.direction = Me
              }
            },
            metadata: Ee
          }, Ke, ke), Ee && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ee
          })
        })(), ee
      })(),
      Ke = !1;

    function ke() {
      Ke || (Ke = !0, Fe.c.AddNodeConstructor("Light_Type_3", ((ee, Me) => () => new Ue(ee, Ee.v.Zero(), Me))), (0, ge.h)("BABYLON.HemisphericLight", Ue))
    }
  },
  39666: (ee, Me, Pe) => {
    Pe.d(Me, {
      Color3: () => Be.b,
      d: () => Be.c
    });
    var Be = Pe(39674);
    (0, Be.e)()
  },
  40247: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(40253);
    class fe {
      static GetPlanes(ee) {
        const Me = [];
        for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
        return fe.GetPlanesToRef(ee, Me), Me
      }
      static GetNearPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[2], Me.normal.y = Pe[7] + Pe[6], Me.normal.z = Pe[11] + Pe[10], Me.d = Pe[15] + Pe[14], Me.normalize()
      }
      static GetFarPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[2], Me.normal.y = Pe[7] - Pe[6], Me.normal.z = Pe[11] - Pe[10], Me.d = Pe[15] - Pe[14], Me.normalize()
      }
      static GetLeftPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[0], Me.normal.y = Pe[7] + Pe[4], Me.normal.z = Pe[11] + Pe[8], Me.d = Pe[15] + Pe[12], Me.normalize()
      }
      static GetRightPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[0], Me.normal.y = Pe[7] - Pe[4], Me.normal.z = Pe[11] - Pe[8], Me.d = Pe[15] - Pe[12], Me.normalize()
      }
      static GetTopPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[1], Me.normal.y = Pe[7] - Pe[5], Me.normal.z = Pe[11] - Pe[9], Me.d = Pe[15] - Pe[13], Me.normalize()
      }
      static GetBottomPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[1], Me.normal.y = Pe[7] + Pe[5], Me.normal.z = Pe[11] + Pe[9], Me.d = Pe[15] + Pe[13], Me.normalize()
      }
      static GetPlanesToRef(ee, Me) {
        fe.GetNearPlaneToRef(ee, Me[0]), fe.GetFarPlaneToRef(ee, Me[1]), fe.GetLeftPlaneToRef(ee, Me[2]), fe.GetRightPlaneToRef(ee, Me[3]), fe.GetTopPlaneToRef(ee, Me[4]), fe.GetBottomPlaneToRef(ee, Me[5])
      }
      static IsPointInFrustum(ee, Me) {
        for (let Pe = 0; Pe < 6; Pe++)
          if (Me[Pe].dotCoordinate(ee) < 0) return !1;
        return !0
      }
    }
  },
  40253: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(39549);
    class fe {
      constructor(ee, Me, Pe, fe) {
        this.normal = new Be.v(ee, Me, Pe), this.d = fe
      }
      GEe() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new fe(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let ee = this.normal.getHashCode();
        return ee = 397 * ee ^ this.d, ee
      }
      normalize() {
        const ee = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Me = 0;
        return 0 !== ee && (Me = 1 / ee), this.normal.x *= Me, this.normal.y *= Me, this.normal.z *= Me, this.d *= Me, this
      }
      transform(ee) {
        const Me = fe._TmpMatrix;
        ee.invertToRef(Me);
        const Pe = Me.m,
          Be = this.normal.x,
          Ee = this.normal.y,
          Ne = this.normal.z,
          Qe = this.d,
          Fe = Be * Pe[0] + Ee * Pe[1] + Ne * Pe[2] + Qe * Pe[3],
          ge = Be * Pe[4] + Ee * Pe[5] + Ne * Pe[6] + Qe * Pe[7],
          Ue = Be * Pe[8] + Ee * Pe[9] + Ne * Pe[10] + Qe * Pe[11],
          Ke = Be * Pe[12] + Ee * Pe[13] + Ne * Pe[14] + Qe * Pe[15];
        return new fe(Fe, ge, Ue, Ke)
      }
      dotCoordinate(ee) {
        return this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z + this.d
      }
      copyFromPoints(ee, Me, Pe) {
        const Be = Me.x - ee.x,
          fe = Me.y - ee.y,
          Ee = Me.z - ee.z,
          Ne = Pe.x - ee.x,
          Qe = Pe.y - ee.y,
          Fe = Pe.z - ee.z,
          ge = fe * Fe - Ee * Qe,
          Ue = Ee * Ne - Be * Fe,
          Ke = Be * Qe - fe * Ne,
          ke = Math.sqrt(ge * ge + Ue * Ue + Ke * Ke);
        let ie;
        return ie = 0 !== ke ? 1 / ke : 0, this.normal.x = ge * ie, this.normal.y = Ue * ie, this.normal.z = Ke * ie, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
      }
      isFrontFacingTo(ee, Me) {
        return Be.v.Dot(this.normal, ee) <= Me
      }
      signedDistanceTo(ee) {
        return Be.v.Dot(ee, this.normal) + this.d
      }
      static FromArray(ee) {
        return new fe(ee[0], ee[1], ee[2], ee[3])
      }
      static FromPoints(ee, Me, Pe) {
        const Be = new fe(0, 0, 0, 0);
        return Be.copyFromPoints(ee, Me, Pe), Be
      }
      static FromPositionAndNormal(ee, Me) {
        const Pe = new fe(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ee, Me, Pe)
      }
      static FromPositionAndNormalToRef(ee, Me, Pe) {
        return Pe.normal.tV(Me), Pe.normal.normalize(), Pe.d = -ee.dot(Pe.normal), Pe
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ee, Me, Pe) {
        const fe = -(Me.x * ee.x + Me.y * ee.y + Me.z * ee.z);
        return Be.v.Dot(Pe, Me) + fe
      }
    }
    fe._TmpMatrix = Be.e.Identity()
  },
  39545: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      Matrix: () => Be.e,
      Quaternion: () => Be.g,
      RegisterMathVector: () => Be.k,
      TmpVectors: () => Be.o,
      Vector2: () => Be.s,
      qd: () => Be.v,
      Vector4: () => Be.x
    });
    var Be = Pe(39549);
    (0, Be.k)()
  },
  40608: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      constructor(ee, Me, Pe, Be) {
        this.x = ee, this.y = Me, this.width = Pe, this.height = Be
      }
      toGlobal(ee, Me) {
        return new Be(this.x * ee, this.y * Me, this.width * ee, this.height * Me)
      }
      toGlobalToRef(ee, Me, Pe) {
        return Pe.x = this.x * ee, Pe.y = this.y * Me, Pe.width = this.width * ee, Pe.height = this.height * Me, this
      }
      clone() {
        return new Be(this.x, this.y, this.width, this.height)
      }
    }
  },
  43402: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge
    });
    var Be = Pe(39549),
      fe = Pe(39674),
      Ee = Pe(43411),
      Ne = Pe(43423),
      Qe = Pe(43442);

    function Fe(ee) {
      let Me = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const Pe = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Ee = [],
        Fe = ee.width || ee.size || 1,
        ge = ee.height || ee.size || 1,
        Ue = ee.depth || ee.size || 1,
        Ke = ee.wrap || !1;
      let ke = void 0 === ee.topBaseAt ? 1 : ee.topBaseAt,
        ie = void 0 === ee.bottomBaseAt ? 0 : ee.bottomBaseAt;
      ke = (ke + 4) % 4, ie = (ie + 4) % 4;
      let de = [2, 0, 3, 1][ke],
        me = [2, 0, 1, 3][ie],
        Oe = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Ke) {
        Me = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Oe = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let ee = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          Pe = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const Be = [17, 18, 19, 16],
          fe = [22, 23, 20, 21];
        for (; de > 0;) ee.unshift(ee.pop()), Be.unshift(Be.pop()), de--;
        for (; me > 0;) Pe.unshift(Pe.pop()), fe.unshift(fe.pop()), me--;
        ee = ee.flat(), Pe = Pe.flat(), Oe = Oe.concat(ee).concat(Pe), Me.push(Be[0], Be[2], Be[3], Be[0], Be[1], Be[2]), Me.push(fe[0], fe[2], fe[3], fe[0], fe[1], fe[2])
      }
      const Re = [Fe / 2, ge / 2, Ue / 2],
        ue = Oe.reduce(((ee, Me, Pe) => ee.concat(Me * Re[Pe % 3])), []),
        Ze = 0 === ee.sideOrientation ? 0 : ee.sideOrientation || Ne.c.DEFAULTSIDE,
        Se = ee.faceUV || new Array(6),
        re = ee.faceColors,
        Ie = [];
      for (let Ne = 0; Ne < 6; Ne++) void 0 === Se[Ne] && (Se[Ne] = new Be.x(0, 0, 1, 1)), re && void 0 === re[Ne] && (re[Ne] = new fe.c(1, 1, 1, 1));
      for (let Be = 0; Be < 6; Be++)
        if (Ee.push(Se[Be].z, Qe.e ? 1 - Se[Be].w : Se[Be].w), Ee.push(Se[Be].x, Qe.e ? 1 - Se[Be].w : Se[Be].w), Ee.push(Se[Be].x, Qe.e ? 1 - Se[Be].y : Se[Be].y), Ee.push(Se[Be].z, Qe.e ? 1 - Se[Be].y : Se[Be].y), re)
          for (let ee = 0; ee < 4; ee++) Ie.push(re[Be].r, re[Be].g, re[Be].b, re[Be].a);
      Ne.c._ComputeSides(Ze, ue, Me, Pe, Ee, ee.frontUVs, ee.backUVs);
      const De = new Ne.c;
      if (De.indices = Me, De.positions = ue, De.normals = Pe, De.uvs = Ee, re) {
        const ee = Ze === Ne.c.DOUBLESIDE ? Ie.concat(Ie) : Ie;
        De.colors = ee
      }
      return De
    }

    function ge(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Be = new Ee.c(ee, Pe);
      Me.sideOrientation = Ee.c._GetDefaultSideOrientation(Me.sideOrientation), Be._originalBuilderSideOrientation = Me.sideOrientation;
      return Fe(Me).applyToMesh(Be, Me.updatable), Be
    }
    let Ue = !1;
    Ue || (Ue = !0, Ne.c.CreateBox = Fe, Ee.c.CreateBox = function(ee, Me) {
      return ge(ee, {
        size: Me,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  43461: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ke
    });
    var Be = Pe(39549),
      fe = Pe(43411),
      Ee = Pe(43423),
      Ne = Pe(43465),
      Qe = Pe(43146),
      Fe = Pe(41287);

    function ge(ee) {
      const Me = [],
        Pe = [],
        Be = ee.lines,
        fe = ee.colors,
        Ne = [];
      let Qe = 0;
      for (let Ee = 0; Ee < Be.length; Ee++) {
        const ee = Be[Ee];
        for (let Be = 0; Be < ee.length; Be++) {
          const {
            x: Fe,
            y: ge,
            z: Ue
          } = ee[Be];
          if (Pe.push(Fe, ge, Ue), fe) {
            const ee = fe[Ee],
              {
                r: Me,
                g: Pe,
                b: Qe,
                a: Fe
              } = ee[Be];
            Ne.push(Me, Pe, Qe, Fe)
          }
          Be > 0 && (Me.push(Qe - 1), Me.push(Qe)), Qe++
        }
      }
      const Fe = new Ee.c;
      return Fe.indices = Me, Fe.positions = Pe, fe && (Fe.colors = Ne), Fe
    }

    function Ue(ee) {
      const Me = ee.dashSize || 3,
        Pe = ee.gapSize || 1,
        fe = ee.dashNb || 200,
        Ne = ee.points,
        Qe = [],
        Fe = [],
        ge = Be.v.Zero();
      let Ue, Ke, ke, ie = 0,
        de = 0;
      for (ke = 0; ke < Ne.length - 1; ke++) Ne[ke + 1].subtractToRef(Ne[ke], ge), ie += ge.length();
      const me = ie / fe,
        Oe = Me * me / (Me + Pe);
      for (ke = 0; ke < Ne.length - 1; ke++) {
        Ne[ke + 1].subtractToRef(Ne[ke], ge), Ue = Math.floor(ge.length() / me), ge.normalize();
        for (let ee = 0; ee < Ue; ee++) Ke = me * ee, Qe.push(Ne[ke].x + Ke * ge.x, Ne[ke].y + Ke * ge.y, Ne[ke].z + Ke * ge.z), Qe.push(Ne[ke].x + (Ke + Oe) * ge.x, Ne[ke].y + (Ke + Oe) * ge.y, Ne[ke].z + (Ke + Oe) * ge.z), Fe.push(de, de + 1), de += 2
      }
      const Re = new Ee.c;
      return Re.positions = Qe, Re.indices = Fe, Re
    }

    function Ke(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Be = Me.instance,
        fe = Me.lines,
        Ee = Me.colors;
      if (Be) {
        const ee = Be.getVerticesData(Qe.k.PositionKind);
        let Me, Pe;
        Ee && (Me = Be.getVerticesData(Qe.k.ColorKind));
        let Ne = 0,
          Fe = 0;
        for (let Be = 0; Be < fe.length; Be++) {
          const Qe = fe[Be];
          for (let fe = 0; fe < Qe.length; fe++) ee[Ne] = Qe[fe].x, ee[Ne + 1] = Qe[fe].y, ee[Ne + 2] = Qe[fe].z, Ee && Me && (Pe = Ee[Be], Me[Fe] = Pe[fe].r, Me[Fe + 1] = Pe[fe].g, Me[Fe + 2] = Pe[fe].b, Me[Fe + 3] = Pe[fe].a, Fe += 4), Ne += 3
        }
        return Be.updateVerticesData(Qe.k.PositionKind, ee, !1, !1), Ee && Me && Be.updateVerticesData(Qe.k.ColorKind, Me, !1, !1), Be.refreshBoundingInfo(), Be
      }
      const Fe = !!Ee,
        Ue = new Ne.c(ee, Pe, null, void 0, void 0, Fe, Me.useVertexAlpha, Me.material);
      return ge(Me).applyToMesh(Ue, Me.updatable), Ue
    }

    function ke(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Be = Me.colors ? [Me.colors] : null;
      return Ke(ee, {
        lines: [Me.points],
        updatable: Me.updatable,
        instance: Me.instance,
        colors: Be,
        useVertexAlpha: Me.useVertexAlpha,
        material: Me.material
      }, Pe)
    }

    function ie(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ee = Me.points,
        Qe = Me.instance,
        ge = Me.gapSize || 1,
        Ke = Me.dashSize || 3;
      if (Qe) {
        const ee = ee => {
          const Me = Be.v.Zero(),
            Pe = ee.length / 6;
          let fe, Ne, Fe, ge, Ue = 0,
            Ke = 0;
          for (Fe = 0; Fe < Ee.length - 1; Fe++) Ee[Fe + 1].subtractToRef(Ee[Fe], Me), Ue += Me.length();
          const ke = Ue / Pe,
            ie = Qe._creationDataStorage.dashSize,
            de = ie * ke / (ie + Qe._creationDataStorage.gapSize);
          for (Fe = 0; Fe < Ee.length - 1; Fe++)
            for (Ee[Fe + 1].subtractToRef(Ee[Fe], Me), fe = Math.floor(Me.length() / ke), Me.normalize(), ge = 0; ge < fe && Ke < ee.length;) Ne = ke * ge, ee[Ke] = Ee[Fe].x + Ne * Me.x, ee[Ke + 1] = Ee[Fe].y + Ne * Me.y, ee[Ke + 2] = Ee[Fe].z + Ne * Me.z, ee[Ke + 3] = Ee[Fe].x + (Ne + de) * Me.x, ee[Ke + 4] = Ee[Fe].y + (Ne + de) * Me.y, ee[Ke + 5] = Ee[Fe].z + (Ne + de) * Me.z, Ke += 6, ge++;
          for (; Ke < ee.length;) ee[Ke] = Ee[Fe].x, ee[Ke + 1] = Ee[Fe].y, ee[Ke + 2] = Ee[Fe].z, Ke += 3
        };
        return (Me.dashNb || Me.dashSize || Me.gapSize || Me.useVertexAlpha || Me.material) && Fe.d.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), Qe.updateMeshPositions(ee, !1), Qe
      }
      const ke = new Ne.c(ee, Pe, null, void 0, void 0, void 0, Me.useVertexAlpha, Me.material);
      return Ue(Me).applyToMesh(ke, Me.updatable), ke._creationDataStorage = new fe.g, ke._creationDataStorage.dashSize = Ke, ke._creationDataStorage.gapSize = ge, ke
    }
    let de = !1;
    de || (de = !0, Ee.c.CreateLineSystem = ge, Ee.c.CreateDashedLines = Ue, fe.c.CreateLines = function(ee, Me) {
      return ke(ee, {
        points: Me,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, fe.c.CreateDashedLines = function(ee, Me, Pe, Be, fe) {
      return ie(ee, {
        points: Me,
        dashSize: Pe,
        gapSize: Be,
        dashNb: fe,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  43465: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke,
      e: () => me
    });
    var Be, fe, Ee = Pe(39674),
      Ne = Pe(43146),
      Qe = Pe(43411),
      Fe = Pe(43473),
      ge = Pe(43297),
      Ue = Pe(43480),
      Ke = Pe(42895);
    class ke extends Qe.c {
      _isShaderMaterial(ee) {
        return !!ee && "ShaderMaterial" === ee.getClassName()
      }
      constructor(ee) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Be = arguments.length > 5 ? arguments[5] : void 0,
          fe = arguments.length > 6 ? arguments[6] : void 0,
          Qe = arguments.length > 7 ? arguments[7] : void 0;
        super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Me, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Be, this.useVertexAlpha = fe, this.color = new Ee.b(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Me && (this.color = Me.color.clone(), this.alpha = Me.alpha, this.useVertexColor = Me.useVertexColor, this.useVertexAlpha = Me.useVertexAlpha), this.intersectionThreshold = .1;
        const Fe = {
          attributes: [Ne.k.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? Fe.defines.push("#define VERTEXALPHA") : Fe.needAlphaBlending = !1, this.useVertexColor ? (Fe.defines.push("#define VERTEXCOLOR"), Fe.attributes.push(Ne.k.ColorKind)) : (Fe.uniforms.push("color"), this._color4 = new Ee.c), Qe) this.material = Qe;
        else {
          this.oW().xd().isWebGPU && !ke.ForceGLSL && (this._shaderLanguage = 1), Fe.shaderLanguage = this._shaderLanguage, Fe.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([Pe.e(678).then((() => Pe(56266))), Pe.e(684).then((() => Pe(56271)))]) : await Promise.all([Pe.e(660).then((() => Pe(56274))), Pe.e(666).then((() => Pe(56282)))])
          };
          const ee = new Ue.l("colorShader", this.oW(), "color", Fe, !1);
          ee.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ee)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(ee) {
        const Me = this.material;
        if (Me === ee) return;
        const Pe = Me && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ee), Pe && Me?.dispose()
      }
      _setInternalMaterial(ee) {
        this._setMaterial(ee), this.material && (this.material.fillMode = ge.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ee) {}
      _bind(ee, Me) {
        if (!this._geometry) return this;
        const Pe = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Me, Pe) : this._geometry._bind(Me, Pe, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ee,
            g: Me,
            b: Pe
          } = this.color;
          this._color4.set(ee, Me, Pe, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ee, Me, Pe) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Be = this.oW().xd();
        return this._unIndexed ? Be.drawArraysType(ge.b.LineListDrawMode, ee.verticesStart, ee.verticesCount, Pe) : Be.drawElementsType(ge.b.LineListDrawMode, ee.indexStart, ee.indexCount, Pe), this
      }
      dispose(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Me) && this.material?.dispose(!1, !1, !0), super.dispose(ee)
      }
      clone(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (Me && void 0 === Me._addToSceneRootNodes) {
          const Pe = Me;
          return Pe.source = this, new ke(ee, this.oW(), Pe.parent, Pe.source, Pe.doNotCloneChildren)
        }
        return new ke(ee, this.oW(), Me, this, Pe)
      }
      createInstance(ee) {
        const Me = new ie(ee, this);
        if (this.VY) {
          Me.VY = {};
          for (const ee in this.VY) Me.VY[ee] = this.VY[ee]
        }
        return Me
      }
      serialize(ee) {
        super.serialize(ee), ee.color = this.color.GEe(), ee.alpha = this.alpha
      }
      static Parse(ee, Me) {
        const Pe = new ke(ee.name, Me);
        return Pe.color = Ee.b.FromArray(ee.color), Pe.alpha = ee.alpha, Pe
      }
    }
    ke.ForceGLSL = !1;
    class ie extends Fe.d {
      constructor(ee, Me) {
        super(ee, Me), this.intersectionThreshold = Me.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let de = !1;

    function me() {
      de || (de = !0, Qe.c._LinesMeshParser = (ee, Me) => ke.Parse(ee, Me))
    }(Be = ke.prototype).enableEdgesRendering ?? (Be.enableEdgesRendering = (0, Ke.g)("LinesMesh", "enableEdgesRendering")), (fe = ie.prototype).enableEdgesRendering ?? (fe.enableEdgesRendering = (0, Ke.g)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  41285: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(41287);
    const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
      ...ee
    } : null : ee.clone(Me) : null;
    class Ee {
      static DeepCopy(ee, Me, Pe, Ee) {
        let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Qe = function(ee) {
          const Me = [];
          do {
            const Pe = Object.getOwnPropertyNames(ee);
            for (const ee of Pe) - 1 === Me.indexOf(ee) && Me.push(ee)
          } while (ee = Object.getPrototypeOf(ee));
          return Me
        }(ee);
        for (const ge of Qe) {
          if ("_" === ge[0] && (!Ee || -1 === Ee.indexOf(ge))) continue;
          if (ge.endsWith("Observable")) continue;
          if (Pe && -1 !== Pe.indexOf(ge)) continue;
          const Qe = ee[ge],
            Ue = typeof Qe;
          if ("function" !== Ue) try {
            if ("object" === Ue)
              if (Qe instanceof Uint8Array) Me[ge] = Uint8Array.from(Qe);
              else if (Qe instanceof Array) {
              if (Me[ge] = [], Qe.length > 0)
                if ("object" == typeof Qe[0])
                  for (let ee = 0; ee < Qe.length; ee++) {
                    const Pe = fe(Qe[ee], Me, Ne); - 1 === Me[ge].indexOf(Pe) && Me[ge].push(Pe)
                  } else Me[ge] = Qe.slice(0)
            } else Me[ge] = fe(Qe, Me, Ne);
            else Me[ge] = Qe
          } catch (Fe) {
            Be.d.Warn(Fe.message)
          }
        }
      }
    }
  },
  40391: (ee, Me, Pe) => {
    function Be() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Me = 16 * Math.random() | 0;
        return ("x" === ee ? Me : 3 & Me | 8).toString(16)
      }))
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  41287: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      static _CheckLimit(ee, Me) {
        let Pe = Be._LogLimitOutputs[ee];
        return Pe ? Pe.current++ : (Pe = {
          limit: Me,
          current: 1
        }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
      }
      static _GenerateLimitMessage(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Pe = Be._LogLimitOutputs[ee];
        if (!Pe || !Be.MessageLimitReached) return;
        const fe = this._Levels[Me];
        Pe.current === Pe.limit && Be[fe.name](Be.MessageLimitReached.replace(/%LIMIT%/g, "" + Pe.limit).replace(/%TYPE%/g, fe.name ?? ""))
      }
      static _AddLogEntry(ee) {
        Be._LogCache = ee + Be._LogCache, Be.OnNewCacheEntry && Be.OnNewCacheEntry(ee)
      }
      static _FormatMessage(ee) {
        const Me = ee => ee < 10 ? "0" + ee : "" + ee,
          Pe = new Date;
        return "[" + Me(Pe.getHours()) + ":" + Me(Pe.getMinutes()) + ":" + Me(Pe.getSeconds()) + "]: " + ee
      }
      static _LogDisabled(ee, Me) {}
      static _LogEnabled() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const fe = Array.isArray(Me) ? Me[0] : Me;
        if (void 0 !== Pe && !Be._CheckLimit(fe, Pe)) return;
        const Ee = Be._FormatMessage(fe),
          Ne = this._Levels[ee],
          Qe = Array.isArray(Me) ? Me.slice(1) : [];
        Ne.logFunc && Ne.logFunc("BJS - " + Ee, ...Qe);
        const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
        Be._AddLogEntry(Fe), Be._GenerateLimitMessage(fe, ee)
      }
      static get LogCache() {
        return Be._LogCache
      }
      static ClearLogCache() {
        Be._LogCache = "", Be._LogLimitOutputs = {}, Be.errorsCount = 0
      }
      static set LogLevels(ee) {
        Be.Log = Be._LogDisabled, Be.Warn = Be._LogDisabled, Be.Error = Be._LogDisabled;
        const Me = [Be.MessageLogLevel, Be.WarningLogLevel, Be.ErrorLogLevel];
        for (const Pe of Me)
          if ((ee & Pe) === Pe) {
            const ee = this._Levels[Pe];
            Be[ee.name] = Be._LogEnabled.bind(Be, Pe)
          }
      }
    }
    Be.NoneLogLevel = 0, Be.MessageLogLevel = 1, Be.WarningLogLevel = 2, Be.ErrorLogLevel = 4, Be.AllLogLevel = 7, Be.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Be._LogCache = "", Be._LogLimitOutputs = {}, Be._Levels = [{}, {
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
    }], Be.errorsCount = 0, Be.Log = Be._LogEnabled.bind(Be, Be.MessageLogLevel), Be.Warn = Be._LogEnabled.bind(Be, Be.WarningLogLevel), Be.Error = Be._LogEnabled.bind(Be, Be.ErrorLogLevel)
  },
  43098: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be.d
    });
    var Be = Pe(43100);
    (0, Be.b)()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);