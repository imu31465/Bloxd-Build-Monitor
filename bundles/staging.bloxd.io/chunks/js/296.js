export const id = 296;
export const ids = [296, 302, 306];
export const modules = {
  44665: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      e: () => ne
    });
    var le = je(42668),
      Me = je(44441),
      ae = je(44635),
      Re = {};
    class ne {
      constructor(ee) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ee, this.checkInputs = () => {}
      }
      add(ee) {
        const Qe = ee.getSimpleName();
        this.attached[Qe] ? le.d.Warn("camera input of type " + Qe + " already exists on camera") : (this.attached[Qe] = ee, ee.camera = this.camera, ee.checkInputs && (this.checkInputs = this._addCheckInputs(ee.checkInputs.bind(ee))), this.attachedToElement && ee.attachControl(this.noPreventDefault))
      }
      remove(ee) {
        for (const Qe in this.attached) {
          const je = this.attached[Qe];
          if (je === ee) return je.detachControl(), je.camera = null, delete this.attached[Qe], void this.rebuildInputCheck()
        }
      }
      removeByType(ee) {
        for (const Qe in this.attached) {
          const je = this.attached[Qe];
          je.getClassName() === ee && (je.detachControl(), je.camera = null, delete this.attached[Qe], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ee) {
        const Qe = this.checkInputs;
        return () => {
          Qe(), ee()
        }
      }
      attachInput(ee) {
        this.attachedToElement && ee.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ee = !ae.b.ForceAttachControlToAlwaysPreventDefault && ee, this.attachedToElement = !0, this.noPreventDefault = ee;
          for (const Qe in this.attached) this.attached[Qe].attachControl(ee)
        }
      }
      detachElement() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Qe in this.attached) this.attached[Qe].detachControl(), ee && (this.attached[Qe].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ee in this.attached) {
          const Qe = this.attached[ee];
          Qe.checkInputs && (this.checkInputs = this._addCheckInputs(Qe.checkInputs.bind(Qe)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ee) {
        const Qe = {};
        for (const je in this.attached) {
          const ee = this.attached[je],
            le = Me.c.Serialize(ee);
          Qe[ee.getClassName()] = le
        }
        ee.inputsmgr = Qe
      }
      parse(ee) {
        const Qe = ee.inputsmgr;
        if (Qe) {
          this.clear();
          for (const ee in Qe) {
            const je = Re[ee];
            if (je) {
              const le = Qe[ee],
                ae = Me.c.Parse((() => new je), le, null);
              this.add(ae)
            }
          }
        } else
          for (const je in this.attached) {
            const Qe = Re[this.attached[je].getClassName()];
            if (Qe) {
              const le = Me.c.Parse((() => new Qe), ee, null);
              this.remove(this.attached[je]), this.add(le)
            }
          }
      }
    }
  },
  44667: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le.c
    });
    var le = je(44675);
    (0, le.e)()
  },
  44675: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => oe,
      e: () => ie
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(40916),
      Re = je(41046),
      ne = je(44679),
      Ye = je(44643),
      re = je(40959);
    let oe = (() => {
        var ee;
        let Qe, je, Ye = ne.b,
          re = [],
          oe = [],
          Ke = [],
          ie = [];
        return ee = class extends Ye {
          constructor(ee, Qe, je, Me) {
            super(ee, je, Me), this.groundColor = (0, le.k)(this, re, new Re.d(0, 0, 0)), this.direction = ((0, le.k)(this, oe), (0, le.k)(this, Ke, void 0)), (0, le.k)(this, ie), this.direction = Qe || ae.q.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ee) {
            return this.direction = ae.q.Normalize(ee.subtract(ae.q.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ee, Qe) {
            const je = ae.q.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", je.x, je.y, je.z, 0, Qe), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Qe), this
          }
          transferToNodeMaterialEffect(ee, Qe) {
            const je = ae.q.Normalize(this.direction);
            return ee.setFloat3(Qe, je.x, je.y, je.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = ae.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return ne.b.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ee, Qe) {
            ee["HEMILIGHT" + Qe] = !0
          }
        }, (() => {
          const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ye[Symbol.metadata] ?? null) : void 0;
          Qe = [(0, Me.l)()], je = [(0, Me.G)()], (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "groundColor" in ee,
              get: ee => ee.groundColor,
              set: (ee, Qe) => {
                ee.groundColor = Qe
              }
            },
            metadata: ae
          }, re, oe), (0, le.h)(null, null, je, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ee => "direction" in ee,
              get: ee => ee.direction,
              set: (ee, Qe) => {
                ee.direction = Qe
              }
            },
            metadata: ae
          }, Ke, ie), ae && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ae
          })
        })(), ee
      })(),
      Ke = !1;

    function ie() {
      Ke || (Ke = !0, Ye.b.AddNodeConstructor("Light_Type_3", ((ee, Qe) => () => new oe(ee, ae.q.Zero(), Qe))), (0, re.e)("BABYLON.HemisphericLight", oe))
    }
  },
  41040: (ee, Qe, je) => {
    je.d(Qe, {
      Color3: () => le.d,
      e: () => le.h
    });
    var le = je(41046);
    (0, le.j)()
  },
  41610: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(41618);
    class Me {
      static GetPlanes(ee) {
        const Qe = [];
        for (let je = 0; je < 6; je++) Qe.push(new le.c(0, 0, 0, 0));
        return Me.GetPlanesToRef(ee, Qe), Qe
      }
      static GetNearPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[2], Qe.normal.y = je[7] + je[6], Qe.normal.z = je[11] + je[10], Qe.d = je[15] + je[14], Qe.normalize()
      }
      static GetFarPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[2], Qe.normal.y = je[7] - je[6], Qe.normal.z = je[11] - je[10], Qe.d = je[15] - je[14], Qe.normalize()
      }
      static GetLeftPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[0], Qe.normal.y = je[7] + je[4], Qe.normal.z = je[11] + je[8], Qe.d = je[15] + je[12], Qe.normalize()
      }
      static GetRightPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[0], Qe.normal.y = je[7] - je[4], Qe.normal.z = je[11] - je[8], Qe.d = je[15] - je[12], Qe.normalize()
      }
      static GetTopPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[1], Qe.normal.y = je[7] - je[5], Qe.normal.z = je[11] - je[9], Qe.d = je[15] - je[13], Qe.normalize()
      }
      static GetBottomPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[1], Qe.normal.y = je[7] + je[5], Qe.normal.z = je[11] + je[9], Qe.d = je[15] + je[13], Qe.normalize()
      }
      static GetPlanesToRef(ee, Qe) {
        Me.GetNearPlaneToRef(ee, Qe[0]), Me.GetFarPlaneToRef(ee, Qe[1]), Me.GetLeftPlaneToRef(ee, Qe[2]), Me.GetRightPlaneToRef(ee, Qe[3]), Me.GetTopPlaneToRef(ee, Qe[4]), Me.GetBottomPlaneToRef(ee, Qe[5])
      }
      static IsPointInFrustum(ee, Qe) {
        for (let je = 0; je < 6; je++)
          if (Qe[je].dotCoordinate(ee) < 0) return !1;
        return !0
      }
    }
  },
  41618: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(40916);
    class Me {
      constructor(ee, Qe, je, Me) {
        this.normal = new le.q(ee, Qe, je), this.d = Me
      }
      XRe() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Me(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Qe = 0;
        return 0 !== ee && (Qe = 1 / ee), this.normal.x *= Qe, this.normal.y *= Qe, this.normal.z *= Qe, this.d *= Qe, this
      }
      transform(ee) {
        const Qe = Me._TmpMatrix;
        ee.invertToRef(Qe);
        const je = Qe.m,
          le = this.normal.x,
          ae = this.normal.y,
          Re = this.normal.z,
          ne = this.d,
          Ye = le * je[0] + ae * je[1] + Re * je[2] + ne * je[3],
          re = le * je[4] + ae * je[5] + Re * je[6] + ne * je[7],
          oe = le * je[8] + ae * je[9] + Re * je[10] + ne * je[11],
          Ke = le * je[12] + ae * je[13] + Re * je[14] + ne * je[15];
        return new Me(Ye, re, oe, Ke)
      }
      dotCoordinate(ee) {
        return this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z + this.d
      }
      copyFromPoints(ee, Qe, je) {
        const le = Qe.x - ee.x,
          Me = Qe.y - ee.y,
          ae = Qe.z - ee.z,
          Re = je.x - ee.x,
          ne = je.y - ee.y,
          Ye = je.z - ee.z,
          re = Me * Ye - ae * ne,
          oe = ae * Re - le * Ye,
          Ke = le * ne - Me * Re,
          ie = Math.sqrt(re * re + oe * oe + Ke * Ke);
        let Ae;
        return Ae = 0 !== ie ? 1 / ie : 0, this.normal.x = re * Ae, this.normal.y = oe * Ae, this.normal.z = Ke * Ae, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
      }
      isFrontFacingTo(ee, Qe) {
        return le.q.Dot(this.normal, ee) <= Qe
      }
      signedDistanceTo(ee) {
        return le.q.Dot(ee, this.normal) + this.d
      }
      static FromArray(ee) {
        return new Me(ee[0], ee[1], ee[2], ee[3])
      }
      static FromPoints(ee, Qe, je) {
        const le = new Me(0, 0, 0, 0);
        return le.copyFromPoints(ee, Qe, je), le
      }
      static FromPositionAndNormal(ee, Qe) {
        const je = new Me(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ee, Qe, je)
      }
      static FromPositionAndNormalToRef(ee, Qe, je) {
        return je.normal.fC(Qe), je.normal.normalize(), je.d = -ee.dot(je.normal), je
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ee, Qe, je) {
        const Me = -(Qe.x * ee.x + Qe.y * ee.y + Qe.z * ee.z);
        return le.q.Dot(je, Qe) + Me
      }
    }
    Me._TmpMatrix = le.b.Identity()
  },
  40907: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      Matrix: () => le.b,
      Quaternion: () => le.f,
      RegisterMathVector: () => le.j,
      TmpVectors: () => le.m,
      Vector2: () => le.o,
      Qf: () => le.q,
      Vector4: () => le.u
    });
    var le = je(40916);
    (0, le.j)()
  },
  41958: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor(ee, Qe, je, le) {
        this.x = ee, this.y = Qe, this.width = je, this.height = le
      }
      toGlobal(ee, Qe) {
        return new le(this.x * ee, this.y * Qe, this.width * ee, this.height * Qe)
      }
      toGlobalToRef(ee, Qe, je) {
        return je.x = this.x * ee, je.y = this.y * Qe, je.width = this.width * ee, je.height = this.height * Qe, this
      }
      clone() {
        return new le(this.x, this.y, this.width, this.height)
      }
    }
  },
  44831: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re
    });
    var le = je(40916),
      Me = je(41046),
      ae = je(44840),
      Re = je(44852),
      ne = je(44871);

    function Ye(ee) {
      let Qe = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const je = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        ae = [],
        Ye = ee.width || ee.size || 1,
        re = ee.height || ee.size || 1,
        oe = ee.depth || ee.size || 1,
        Ke = ee.wrap || !1;
      let ie = void 0 === ee.topBaseAt ? 1 : ee.topBaseAt,
        Ae = void 0 === ee.bottomBaseAt ? 0 : ee.bottomBaseAt;
      ie = (ie + 4) % 4, Ae = (Ae + 4) % 4;
      let we = [2, 0, 3, 1][ie],
        fe = [2, 0, 1, 3][Ae],
        Ne = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Ke) {
        Qe = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Ne = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let ee = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          je = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const le = [17, 18, 19, 16],
          Me = [22, 23, 20, 21];
        for (; we > 0;) ee.unshift(ee.pop()), le.unshift(le.pop()), we--;
        for (; fe > 0;) je.unshift(je.pop()), Me.unshift(Me.pop()), fe--;
        ee = ee.flat(), je = je.flat(), Ne = Ne.concat(ee).concat(je), Qe.push(le[0], le[2], le[3], le[0], le[1], le[2]), Qe.push(Me[0], Me[2], Me[3], Me[0], Me[1], Me[2])
      }
      const Pe = [Ye / 2, re / 2, oe / 2],
        me = Ne.reduce(((ee, Qe, je) => ee.concat(Qe * Pe[je % 3])), []),
        pe = 0 === ee.sideOrientation ? 0 : ee.sideOrientation || Re.b.DEFAULTSIDE,
        ce = ee.faceUV || new Array(6),
        ve = ee.faceColors,
        Se = [];
      for (let Re = 0; Re < 6; Re++) void 0 === ce[Re] && (ce[Re] = new le.u(0, 0, 1, 1)), ve && void 0 === ve[Re] && (ve[Re] = new Me.h(1, 1, 1, 1));
      for (let le = 0; le < 6; le++)
        if (ae.push(ce[le].z, ne.e ? 1 - ce[le].w : ce[le].w), ae.push(ce[le].x, ne.e ? 1 - ce[le].w : ce[le].w), ae.push(ce[le].x, ne.e ? 1 - ce[le].y : ce[le].y), ae.push(ce[le].z, ne.e ? 1 - ce[le].y : ce[le].y), ve)
          for (let ee = 0; ee < 4; ee++) Se.push(ve[le].r, ve[le].g, ve[le].b, ve[le].a);
      Re.b._ComputeSides(pe, me, Qe, je, ae, ee.frontUVs, ee.backUVs);
      const he = new Re.b;
      if (he.indices = Qe, he.positions = me, he.normals = je, he.uvs = ae, ve) {
        const ee = pe === Re.b.DOUBLESIDE ? Se.concat(Se) : Se;
        he.colors = ee
      }
      return he
    }

    function re(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const le = new ae.b(ee, je);
      Qe.sideOrientation = ae.b._GetDefaultSideOrientation(Qe.sideOrientation), le._originalBuilderSideOrientation = Qe.sideOrientation;
      return Ye(Qe).applyToMesh(le, Qe.updatable), le
    }
    let oe = !1;
    oe || (oe = !0, Re.b.CreateBox = Ye, ae.b.CreateBox = function(ee, Qe) {
      return re(ee, {
        size: Qe,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  44895: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke
    });
    var le = je(40916),
      Me = je(44840),
      ae = je(44852),
      Re = je(44899),
      ne = je(44558),
      Ye = je(42668);

    function re(ee) {
      const Qe = [],
        je = [],
        le = ee.lines,
        Me = ee.colors,
        Re = [];
      let ne = 0;
      for (let ae = 0; ae < le.length; ae++) {
        const ee = le[ae];
        for (let le = 0; le < ee.length; le++) {
          const {
            x: Ye,
            y: re,
            z: oe
          } = ee[le];
          if (je.push(Ye, re, oe), Me) {
            const ee = Me[ae],
              {
                r: Qe,
                g: je,
                b: ne,
                a: Ye
              } = ee[le];
            Re.push(Qe, je, ne, Ye)
          }
          le > 0 && (Qe.push(ne - 1), Qe.push(ne)), ne++
        }
      }
      const Ye = new ae.b;
      return Ye.indices = Qe, Ye.positions = je, Me && (Ye.colors = Re), Ye
    }

    function oe(ee) {
      const Qe = ee.dashSize || 3,
        je = ee.gapSize || 1,
        Me = ee.dashNb || 200,
        Re = ee.points,
        ne = [],
        Ye = [],
        re = le.q.Zero();
      let oe, Ke, ie, Ae = 0,
        we = 0;
      for (ie = 0; ie < Re.length - 1; ie++) Re[ie + 1].subtractToRef(Re[ie], re), Ae += re.length();
      const fe = Ae / Me,
        Ne = Qe * fe / (Qe + je);
      for (ie = 0; ie < Re.length - 1; ie++) {
        Re[ie + 1].subtractToRef(Re[ie], re), oe = Math.floor(re.length() / fe), re.normalize();
        for (let ee = 0; ee < oe; ee++) Ke = fe * ee, ne.push(Re[ie].x + Ke * re.x, Re[ie].y + Ke * re.y, Re[ie].z + Ke * re.z), ne.push(Re[ie].x + (Ke + Ne) * re.x, Re[ie].y + (Ke + Ne) * re.y, Re[ie].z + (Ke + Ne) * re.z), Ye.push(we, we + 1), we += 2
      }
      const Pe = new ae.b;
      return Pe.positions = ne, Pe.indices = Ye, Pe
    }

    function Ke(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const le = Qe.instance,
        Me = Qe.lines,
        ae = Qe.colors;
      if (le) {
        const ee = le.getVerticesData(ne.m.PositionKind);
        let Qe, je;
        ae && (Qe = le.getVerticesData(ne.m.ColorKind));
        let Re = 0,
          Ye = 0;
        for (let le = 0; le < Me.length; le++) {
          const ne = Me[le];
          for (let Me = 0; Me < ne.length; Me++) ee[Re] = ne[Me].x, ee[Re + 1] = ne[Me].y, ee[Re + 2] = ne[Me].z, ae && Qe && (je = ae[le], Qe[Ye] = je[Me].r, Qe[Ye + 1] = je[Me].g, Qe[Ye + 2] = je[Me].b, Qe[Ye + 3] = je[Me].a, Ye += 4), Re += 3
        }
        return le.updateVerticesData(ne.m.PositionKind, ee, !1, !1), ae && Qe && le.updateVerticesData(ne.m.ColorKind, Qe, !1, !1), le.refreshBoundingInfo(), le
      }
      const Ye = !!ae,
        oe = new Re.e(ee, je, null, void 0, void 0, Ye, Qe.useVertexAlpha, Qe.material);
      return re(Qe).applyToMesh(oe, Qe.updatable), oe
    }

    function ie(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const le = Qe.colors ? [Qe.colors] : null;
      return Ke(ee, {
        lines: [Qe.points],
        updatable: Qe.updatable,
        instance: Qe.instance,
        colors: le,
        useVertexAlpha: Qe.useVertexAlpha,
        material: Qe.material
      }, je)
    }

    function Ae(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const ae = Qe.points,
        ne = Qe.instance,
        re = Qe.gapSize || 1,
        Ke = Qe.dashSize || 3;
      if (ne) {
        const ee = ee => {
          const Qe = le.q.Zero(),
            je = ee.length / 6;
          let Me, Re, Ye, re, oe = 0,
            Ke = 0;
          for (Ye = 0; Ye < ae.length - 1; Ye++) ae[Ye + 1].subtractToRef(ae[Ye], Qe), oe += Qe.length();
          const ie = oe / je,
            Ae = ne._creationDataStorage.dashSize,
            we = Ae * ie / (Ae + ne._creationDataStorage.gapSize);
          for (Ye = 0; Ye < ae.length - 1; Ye++)
            for (ae[Ye + 1].subtractToRef(ae[Ye], Qe), Me = Math.floor(Qe.length() / ie), Qe.normalize(), re = 0; re < Me && Ke < ee.length;) Re = ie * re, ee[Ke] = ae[Ye].x + Re * Qe.x, ee[Ke + 1] = ae[Ye].y + Re * Qe.y, ee[Ke + 2] = ae[Ye].z + Re * Qe.z, ee[Ke + 3] = ae[Ye].x + (Re + we) * Qe.x, ee[Ke + 4] = ae[Ye].y + (Re + we) * Qe.y, ee[Ke + 5] = ae[Ye].z + (Re + we) * Qe.z, Ke += 6, re++;
          for (; Ke < ee.length;) ee[Ke] = ae[Ye].x, ee[Ke + 1] = ae[Ye].y, ee[Ke + 2] = ae[Ye].z, Ke += 3
        };
        return (Qe.dashNb || Qe.dashSize || Qe.gapSize || Qe.useVertexAlpha || Qe.material) && Ye.d.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), ne.updateMeshPositions(ee, !1), ne
      }
      const ie = new Re.e(ee, je, null, void 0, void 0, void 0, Qe.useVertexAlpha, Qe.material);
      return oe(Qe).applyToMesh(ie, Qe.updatable), ie._creationDataStorage = new Me.f, ie._creationDataStorage.dashSize = Ke, ie._creationDataStorage.gapSize = re, ie
    }
    let we = !1;
    we || (we = !0, ae.b.CreateLineSystem = re, ae.b.CreateDashedLines = oe, Me.b.CreateLines = function(ee, Qe) {
      return ie(ee, {
        points: Qe,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, Me.b.CreateDashedLines = function(ee, Qe, je, le, Me) {
      return Ae(ee, {
        points: Qe,
        dashSize: je,
        gapSize: le,
        dashNb: Me,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  44899: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ie,
      i: () => fe
    });
    var le, Me, ae = je(41046),
      Re = je(44558),
      ne = je(44840),
      Ye = je(44902),
      re = je(44709),
      oe = je(44909),
      Ke = je(44307);
    class ie extends ne.b {
      _isShaderMaterial(ee) {
        return !!ee && "ShaderMaterial" === ee.getClassName()
      }
      constructor(ee) {
        let Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          le = arguments.length > 5 ? arguments[5] : void 0,
          Me = arguments.length > 6 ? arguments[6] : void 0,
          ne = arguments.length > 7 ? arguments[7] : void 0;
        super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Qe, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = le, this.useVertexAlpha = Me, this.color = new ae.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Qe && (this.color = Qe.color.clone(), this.alpha = Qe.alpha, this.useVertexColor = Qe.useVertexColor, this.useVertexAlpha = Qe.useVertexAlpha), this.intersectionThreshold = .1;
        const Ye = {
          attributes: [Re.m.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? Ye.defines.push("#define VERTEXALPHA") : Ye.needAlphaBlending = !1, this.useVertexColor ? (Ye.defines.push("#define VERTEXCOLOR"), Ye.attributes.push(Re.m.ColorKind)) : (Ye.uniforms.push("color"), this._color4 = new ae.h), ne) this.material = ne;
        else {
          this.yE().Dw().isWebGPU && !ie.ForceGLSL && (this._shaderLanguage = 1), Ye.shaderLanguage = this._shaderLanguage, Ye.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([je.e(706).then((() => je(58324))), je.e(712).then((() => je(58332)))]) : await Promise.all([je.e(688).then((() => je(58340))), je.e(694).then((() => je(58346)))])
          };
          const ee = new oe.t("colorShader", this.yE(), "color", Ye, !1);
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
        const Qe = this.material;
        if (Qe === ee) return;
        const je = Qe && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ee), je && Qe?.dispose()
      }
      _setInternalMaterial(ee) {
        this._setMaterial(ee), this.material && (this.material.fillMode = re.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ee) {}
      _bind(ee, Qe) {
        if (!this._geometry) return this;
        const je = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Qe, je) : this._geometry._bind(Qe, je, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ee,
            g: Qe,
            b: je
          } = this.color;
          this._color4.set(ee, Qe, je, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ee, Qe, je) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const le = this.yE().Dw();
        return this._unIndexed ? le.drawArraysType(re.b.LineListDrawMode, ee.verticesStart, ee.verticesCount, je) : le.drawElementsType(re.b.LineListDrawMode, ee.indexStart, ee.indexCount, je), this
      }
      dispose(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Qe) && this.material?.dispose(!1, !1, !0), super.dispose(ee)
      }
      clone(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 ? arguments[2] : void 0;
        if (Qe && void 0 === Qe._addToSceneRootNodes) {
          const je = Qe;
          return je.source = this, new ie(ee, this.yE(), je.parent, je.source, je.doNotCloneChildren)
        }
        return new ie(ee, this.yE(), Qe, this, je)
      }
      createInstance(ee) {
        const Qe = new Ae(ee, this);
        if (this.eZ) {
          Qe.eZ = {};
          for (const ee in this.eZ) Qe.eZ[ee] = this.eZ[ee]
        }
        return Qe
      }
      serialize(ee) {
        super.serialize(ee), ee.color = this.color.XRe(), ee.alpha = this.alpha
      }
      static Parse(ee, Qe) {
        const je = new ie(ee.name, Qe);
        return je.color = ae.d.FromArray(ee.color), je.alpha = ee.alpha, je
      }
    }
    ie.ForceGLSL = !1;
    class Ae extends Ye.d {
      constructor(ee, Qe) {
        super(ee, Qe), this.intersectionThreshold = Qe.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let we = !1;

    function fe() {
      we || (we = !0, ne.b._LinesMeshParser = (ee, Qe) => ie.Parse(ee, Qe))
    }(le = ie.prototype).enableEdgesRendering ?? (le.enableEdgesRendering = (0, Ke.k)("LinesMesh", "enableEdgesRendering")), (Me = Ae.prototype).enableEdgesRendering ?? (Me.enableEdgesRendering = (0, Ke.k)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  42664: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(42668);
    const Me = (ee, Qe, je) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : je && "object" === typeof ee ? {
      ...ee
    } : null : ee.clone(Qe) : null;
    class ae {
      static DeepCopy(ee, Qe, je, ae) {
        let Re = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ne = function(ee) {
          const Qe = [];
          do {
            const je = Object.getOwnPropertyNames(ee);
            for (const ee of je) - 1 === Qe.indexOf(ee) && Qe.push(ee)
          } while (ee = Object.getPrototypeOf(ee));
          return Qe
        }(ee);
        for (const re of ne) {
          if ("_" === re[0] && (!ae || -1 === ae.indexOf(re))) continue;
          if (re.endsWith("Observable")) continue;
          if (je && -1 !== je.indexOf(re)) continue;
          const ne = ee[re],
            oe = typeof ne;
          if ("function" !== oe) try {
            if ("object" === oe)
              if (ne instanceof Uint8Array) Qe[re] = Uint8Array.from(ne);
              else if (ne instanceof Array) {
              if (Qe[re] = [], ne.length > 0)
                if ("object" == typeof ne[0])
                  for (let ee = 0; ee < ne.length; ee++) {
                    const je = Me(ne[ee], Qe, Re); - 1 === Qe[re].indexOf(je) && Qe[re].push(je)
                  } else Qe[re] = ne.slice(0)
            } else Qe[re] = Me(ne, Qe, Re);
            else Qe[re] = ne
          } catch (Ye) {
            le.d.Warn(Ye.message)
          }
        }
      }
    }
  },
  41789: (ee, Qe, je) => {
    function le() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Qe = 16 * Math.random() | 0;
        return ("x" === ee ? Qe : 3 & Qe | 8).toString(16)
      }))
    }
    je.d(Qe, {
      d: () => le
    })
  },
  42668: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    class le {
      static _CheckLimit(ee, Qe) {
        let je = le._LogLimitOutputs[ee];
        return je ? je.current++ : (je = {
          limit: Qe,
          current: 1
        }, le._LogLimitOutputs[ee] = je), je.current <= je.limit
      }
      static _GenerateLimitMessage(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const je = le._LogLimitOutputs[ee];
        if (!je || !le.MessageLimitReached) return;
        const Me = this._Levels[Qe];
        je.current === je.limit && le[Me.name](le.MessageLimitReached.replace(/%LIMIT%/g, "" + je.limit).replace(/%TYPE%/g, Me.name ?? ""))
      }
      static _AddLogEntry(ee) {
        le._LogCache = ee + le._LogCache, le.OnNewCacheEntry && le.OnNewCacheEntry(ee)
      }
      static _FormatMessage(ee) {
        const Qe = ee => ee < 10 ? "0" + ee : "" + ee,
          je = new Date;
        return "[" + Qe(je.getHours()) + ":" + Qe(je.getMinutes()) + ":" + Qe(je.getSeconds()) + "]: " + ee
      }
      static _LogDisabled(ee, Qe) {}
      static _LogEnabled() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const Me = Array.isArray(Qe) ? Qe[0] : Qe;
        if (void 0 !== je && !le._CheckLimit(Me, je)) return;
        const ae = le._FormatMessage(Me),
          Re = this._Levels[ee],
          ne = Array.isArray(Qe) ? Qe.slice(1) : [];
        Re.logFunc && Re.logFunc("BJS - " + ae, ...ne);
        const Ye = `<div style='color:${Re.color}'>${ae}</div><br>`;
        le._AddLogEntry(Ye), le._GenerateLimitMessage(Me, ee)
      }
      static get LogCache() {
        return le._LogCache
      }
      static ClearLogCache() {
        le._LogCache = "", le._LogLimitOutputs = {}, le.errorsCount = 0
      }
      static set LogLevels(ee) {
        le.Log = le._LogDisabled, le.Warn = le._LogDisabled, le.Error = le._LogDisabled;
        const Qe = [le.MessageLogLevel, le.WarningLogLevel, le.ErrorLogLevel];
        for (const je of Qe)
          if ((ee & je) === je) {
            const ee = this._Levels[je];
            le[ee.name] = le._LogEnabled.bind(le, je)
          }
      }
    }
    le.NoneLogLevel = 0, le.MessageLogLevel = 1, le.WarningLogLevel = 2, le.ErrorLogLevel = 4, le.AllLogLevel = 7, le.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", le._LogCache = "", le._LogLimitOutputs = {}, le._Levels = [{}, {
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
    }], le.errorsCount = 0, le.Log = le._LogEnabled.bind(le, le.MessageLogLevel), le.Warn = le._LogEnabled.bind(le, le.WarningLogLevel), le.Error = le._LogEnabled.bind(le, le.ErrorLogLevel)
  },
  44504: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le.i
    });
    var le = je(44513);
    (0, le.e)()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);