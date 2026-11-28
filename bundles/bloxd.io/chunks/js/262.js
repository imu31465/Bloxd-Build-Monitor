export const id = 262;
export const ids = [262, 268, 273];
export const modules = {
  42195: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      g: () => PJ
    });
    var eJ = cJ(40256),
      sJ = cJ(41968),
      nJ = cJ(42159),
      WJ = {};
    class PJ {
      constructor(JJ) {
        this.attachedToElement = !1, this.attached = {}, this.camera = JJ, this.checkInputs = () => {}
      }
      add(JJ) {
        const ZJ = JJ.getSimpleName();
        this.attached[ZJ] ? eJ.b.Warn("camera input of type " + ZJ + " already exists on camera") : (this.attached[ZJ] = JJ, JJ.camera = this.camera, JJ.checkInputs && (this.checkInputs = this._addCheckInputs(JJ.checkInputs.bind(JJ))), this.attachedToElement && JJ.attachControl(this.noPreventDefault))
      }
      remove(JJ) {
        for (const ZJ in this.attached) {
          const cJ = this.attached[ZJ];
          if (cJ === JJ) return cJ.detachControl(), cJ.camera = null, delete this.attached[ZJ], void this.rebuildInputCheck()
        }
      }
      removeByType(JJ) {
        for (const ZJ in this.attached) {
          const cJ = this.attached[ZJ];
          cJ.getClassName() === JJ && (cJ.detachControl(), cJ.camera = null, delete this.attached[ZJ], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(JJ) {
        const ZJ = this.checkInputs;
        return () => {
          ZJ(), JJ()
        }
      }
      attachInput(JJ) {
        this.attachedToElement && JJ.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          JJ = !nJ.b.ForceAttachControlToAlwaysPreventDefault && JJ, this.attachedToElement = !0, this.noPreventDefault = JJ;
          for (const ZJ in this.attached) this.attached[ZJ].attachControl(JJ)
        }
      }
      detachElement() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const ZJ in this.attached) this.attached[ZJ].detachControl(), JJ && (this.attached[ZJ].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const JJ in this.attached) {
          const ZJ = this.attached[JJ];
          ZJ.checkInputs && (this.checkInputs = this._addCheckInputs(ZJ.checkInputs.bind(ZJ)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(JJ) {
        const ZJ = {};
        for (const cJ in this.attached) {
          const JJ = this.attached[cJ],
            eJ = sJ.e.Serialize(JJ);
          ZJ[JJ.getClassName()] = eJ
        }
        JJ.inputsmgr = ZJ
      }
      parse(JJ) {
        const ZJ = JJ.inputsmgr;
        if (ZJ) {
          this.clear();
          for (const JJ in ZJ) {
            const cJ = WJ[JJ];
            if (cJ) {
              const eJ = ZJ[JJ],
                nJ = sJ.e.Parse((() => new cJ), eJ, null);
              this.add(nJ)
            }
          }
        } else
          for (const cJ in this.attached) {
            const ZJ = WJ[this.attached[cJ].getClassName()];
            if (ZJ) {
              const eJ = sJ.e.Parse((() => new ZJ), JJ, null);
              this.remove(this.attached[cJ]), this.add(eJ)
            }
          }
      }
    }
  },
  42198: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ.d
    });
    var eJ = cJ(42205);
    (0, eJ.g)()
  },
  42205: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => iJ,
      g: () => SJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(38579),
      WJ = cJ(38702),
      PJ = cJ(42213),
      xJ = cJ(42162),
      FJ = cJ(38627);
    let iJ = (() => {
        var JJ;
        let ZJ, cJ, xJ = PJ.c,
          FJ = [],
          iJ = [],
          hJ = [],
          SJ = [];
        return JJ = class extends xJ {
          constructor(JJ, ZJ, cJ, sJ) {
            super(JJ, cJ, sJ), this.groundColor = (0, eJ.i)(this, FJ, new WJ.b(0, 0, 0)), this.direction = ((0, eJ.i)(this, iJ), (0, eJ.i)(this, hJ, void 0)), (0, eJ.i)(this, SJ), this.direction = ZJ || nJ.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(JJ) {
            return this.direction = nJ.o.Normalize(JJ.subtract(nJ.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(JJ, ZJ) {
            const cJ = nJ.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", cJ.x, cJ.y, cJ.z, 0, ZJ), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), ZJ), this
          }
          transferToNodeMaterialEffect(JJ, ZJ) {
            const cJ = nJ.o.Normalize(this.direction);
            return JJ.setFloat3(ZJ, cJ.x, cJ.y, cJ.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = nJ.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return PJ.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(JJ, ZJ) {
            JJ["HEMILIGHT" + ZJ] = !0
          }
        }, (() => {
          const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(xJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [(0, sJ.l)()], cJ = [(0, sJ.F)()], (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "groundColor" in JJ,
              get: JJ => JJ.groundColor,
              set: (JJ, ZJ) => {
                JJ.groundColor = ZJ
              }
            },
            metadata: nJ
          }, FJ, iJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: JJ => "direction" in JJ,
              get: JJ => JJ.direction,
              set: (JJ, ZJ) => {
                JJ.direction = ZJ
              }
            },
            metadata: nJ
          }, hJ, SJ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nJ
          })
        })(), JJ
      })(),
      hJ = !1;

    function SJ() {
      hJ || (hJ = !0, xJ.c.AddNodeConstructor("Light_Type_3", ((JJ, ZJ) => () => new iJ(JJ, nJ.o.Zero(), ZJ))), (0, FJ.f)("BABYLON.HemisphericLight", iJ))
    }
  },
  38699: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      Color3: () => eJ.b,
      b: () => eJ.f
    });
    var eJ = cJ(38702);
    (0, eJ.g)()
  },
  39259: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(39268);
    class sJ {
      static GetPlanes(JJ) {
        const ZJ = [];
        for (let cJ = 0; cJ < 6; cJ++) ZJ.push(new eJ.c(0, 0, 0, 0));
        return sJ.GetPlanesToRef(JJ, ZJ), ZJ
      }
      static GetNearPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[2], ZJ.normal.y = cJ[7] + cJ[6], ZJ.normal.z = cJ[11] + cJ[10], ZJ.d = cJ[15] + cJ[14], ZJ.normalize()
      }
      static GetFarPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[2], ZJ.normal.y = cJ[7] - cJ[6], ZJ.normal.z = cJ[11] - cJ[10], ZJ.d = cJ[15] - cJ[14], ZJ.normalize()
      }
      static GetLeftPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[0], ZJ.normal.y = cJ[7] + cJ[4], ZJ.normal.z = cJ[11] + cJ[8], ZJ.d = cJ[15] + cJ[12], ZJ.normalize()
      }
      static GetRightPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[0], ZJ.normal.y = cJ[7] - cJ[4], ZJ.normal.z = cJ[11] - cJ[8], ZJ.d = cJ[15] - cJ[12], ZJ.normalize()
      }
      static GetTopPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[1], ZJ.normal.y = cJ[7] - cJ[5], ZJ.normal.z = cJ[11] - cJ[9], ZJ.d = cJ[15] - cJ[13], ZJ.normalize()
      }
      static GetBottomPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[1], ZJ.normal.y = cJ[7] + cJ[5], ZJ.normal.z = cJ[11] + cJ[9], ZJ.d = cJ[15] + cJ[13], ZJ.normalize()
      }
      static GetPlanesToRef(JJ, ZJ) {
        sJ.GetNearPlaneToRef(JJ, ZJ[0]), sJ.GetFarPlaneToRef(JJ, ZJ[1]), sJ.GetLeftPlaneToRef(JJ, ZJ[2]), sJ.GetRightPlaneToRef(JJ, ZJ[3]), sJ.GetTopPlaneToRef(JJ, ZJ[4]), sJ.GetBottomPlaneToRef(JJ, ZJ[5])
      }
      static IsPointInFrustum(JJ, ZJ) {
        for (let cJ = 0; cJ < 6; cJ++)
          if (ZJ[cJ].dotCoordinate(JJ) < 0) return !1;
        return !0
      }
    }
  },
  39268: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    var eJ = cJ(38579);
    class sJ {
      constructor(JJ, ZJ, cJ, sJ) {
        this.normal = new eJ.o(JJ, ZJ, cJ), this.d = sJ
      }
      gsJ() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sJ(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let JJ = this.normal.getHashCode();
        return JJ = 397 * JJ ^ this.d, JJ
      }
      normalize() {
        const JJ = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let ZJ = 0;
        return 0 !== JJ && (ZJ = 1 / JJ), this.normal.x *= ZJ, this.normal.y *= ZJ, this.normal.z *= ZJ, this.d *= ZJ, this
      }
      transform(JJ) {
        const ZJ = sJ._TmpMatrix;
        JJ.invertToRef(ZJ);
        const cJ = ZJ.m,
          eJ = this.normal.x,
          nJ = this.normal.y,
          WJ = this.normal.z,
          PJ = this.d,
          xJ = eJ * cJ[0] + nJ * cJ[1] + WJ * cJ[2] + PJ * cJ[3],
          FJ = eJ * cJ[4] + nJ * cJ[5] + WJ * cJ[6] + PJ * cJ[7],
          iJ = eJ * cJ[8] + nJ * cJ[9] + WJ * cJ[10] + PJ * cJ[11],
          hJ = eJ * cJ[12] + nJ * cJ[13] + WJ * cJ[14] + PJ * cJ[15];
        return new sJ(xJ, FJ, iJ, hJ)
      }
      dotCoordinate(JJ) {
        return this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z + this.d
      }
      copyFromPoints(JJ, ZJ, cJ) {
        const eJ = ZJ.x - JJ.x,
          sJ = ZJ.y - JJ.y,
          nJ = ZJ.z - JJ.z,
          WJ = cJ.x - JJ.x,
          PJ = cJ.y - JJ.y,
          xJ = cJ.z - JJ.z,
          FJ = sJ * xJ - nJ * PJ,
          iJ = nJ * WJ - eJ * xJ,
          hJ = eJ * PJ - sJ * WJ,
          SJ = Math.sqrt(FJ * FJ + iJ * iJ + hJ * hJ);
        let RJ;
        return RJ = 0 !== SJ ? 1 / SJ : 0, this.normal.x = FJ * RJ, this.normal.y = iJ * RJ, this.normal.z = hJ * RJ, this.d = -(this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z), this
      }
      isFrontFacingTo(JJ, ZJ) {
        return eJ.o.Dot(this.normal, JJ) <= ZJ
      }
      signedDistanceTo(JJ) {
        return eJ.o.Dot(JJ, this.normal) + this.d
      }
      static FromArray(JJ) {
        return new sJ(JJ[0], JJ[1], JJ[2], JJ[3])
      }
      static FromPoints(JJ, ZJ, cJ) {
        const eJ = new sJ(0, 0, 0, 0);
        return eJ.copyFromPoints(JJ, ZJ, cJ), eJ
      }
      static FromPositionAndNormal(JJ, ZJ) {
        const cJ = new sJ(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(JJ, ZJ, cJ)
      }
      static FromPositionAndNormalToRef(JJ, ZJ, cJ) {
        return cJ.normal.yV(ZJ), cJ.normal.normalize(), cJ.d = -JJ.dot(cJ.normal), cJ
      }
      static SignedDistanceToPlaneFromPositionAndNormal(JJ, ZJ, cJ) {
        const sJ = -(ZJ.x * JJ.x + ZJ.y * JJ.y + ZJ.z * JJ.z);
        return eJ.o.Dot(cJ, ZJ) + sJ
      }
    }
    sJ._TmpMatrix = eJ.e.Identity()
  },
  38576: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      Matrix: () => eJ.e,
      Quaternion: () => eJ.f,
      RegisterMathVector: () => eJ.j,
      TmpVectors: () => eJ.k,
      Vector2: () => eJ.n,
      Jt: () => eJ.o,
      Vector4: () => eJ.r
    });
    var eJ = cJ(38579);
    (0, eJ.j)()
  },
  39584: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.x = JJ, this.y = ZJ, this.width = cJ, this.height = eJ
      }
      toGlobal(JJ, ZJ) {
        return new eJ(this.x * JJ, this.y * ZJ, this.width * JJ, this.height * ZJ)
      }
      toGlobalToRef(JJ, ZJ, cJ) {
        return cJ.x = this.x * JJ, cJ.y = this.y * ZJ, cJ.width = this.width * JJ, cJ.height = this.height * ZJ, this
      }
      clone() {
        return new eJ(this.x, this.y, this.width, this.height)
      }
    }
  },
  42362: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ
    });
    var eJ = cJ(38579),
      sJ = cJ(38702),
      nJ = cJ(42366),
      WJ = cJ(42377),
      PJ = cJ(42397);

    function xJ(JJ) {
      let ZJ = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const cJ = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        nJ = [],
        xJ = JJ.width || JJ.size || 1,
        FJ = JJ.height || JJ.size || 1,
        iJ = JJ.depth || JJ.size || 1,
        hJ = JJ.wrap || !1;
      let SJ = void 0 === JJ.topBaseAt ? 1 : JJ.topBaseAt,
        RJ = void 0 === JJ.bottomBaseAt ? 0 : JJ.bottomBaseAt;
      SJ = (SJ + 4) % 4, RJ = (RJ + 4) % 4;
      let CJ = [2, 0, 3, 1][SJ],
        tJ = [2, 0, 1, 3][RJ],
        gJ = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (hJ) {
        ZJ = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], gJ = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let JJ = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          cJ = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const eJ = [17, 18, 19, 16],
          sJ = [22, 23, 20, 21];
        for (; CJ > 0;) JJ.unshift(JJ.pop()), eJ.unshift(eJ.pop()), CJ--;
        for (; tJ > 0;) cJ.unshift(cJ.pop()), sJ.unshift(sJ.pop()), tJ--;
        JJ = JJ.flat(), cJ = cJ.flat(), gJ = gJ.concat(JJ).concat(cJ), ZJ.push(eJ[0], eJ[2], eJ[3], eJ[0], eJ[1], eJ[2]), ZJ.push(sJ[0], sJ[2], sJ[3], sJ[0], sJ[1], sJ[2])
      }
      const pJ = [xJ / 2, FJ / 2, iJ / 2],
        qJ = gJ.reduce(((JJ, ZJ, cJ) => JJ.concat(ZJ * pJ[cJ % 3])), []),
        jJ = 0 === JJ.sideOrientation ? 0 : JJ.sideOrientation || WJ.b.DEFAULTSIDE,
        IJ = JJ.faceUV || new Array(6),
        wJ = JJ.faceColors,
        LJ = [];
      for (let WJ = 0; WJ < 6; WJ++) void 0 === IJ[WJ] && (IJ[WJ] = new eJ.r(0, 0, 1, 1)), wJ && void 0 === wJ[WJ] && (wJ[WJ] = new sJ.f(1, 1, 1, 1));
      for (let eJ = 0; eJ < 6; eJ++)
        if (nJ.push(IJ[eJ].z, PJ.e ? 1 - IJ[eJ].w : IJ[eJ].w), nJ.push(IJ[eJ].x, PJ.e ? 1 - IJ[eJ].w : IJ[eJ].w), nJ.push(IJ[eJ].x, PJ.e ? 1 - IJ[eJ].y : IJ[eJ].y), nJ.push(IJ[eJ].z, PJ.e ? 1 - IJ[eJ].y : IJ[eJ].y), wJ)
          for (let JJ = 0; JJ < 4; JJ++) LJ.push(wJ[eJ].r, wJ[eJ].g, wJ[eJ].b, wJ[eJ].a);
      WJ.b._ComputeSides(jJ, qJ, ZJ, cJ, nJ, JJ.frontUVs, JJ.backUVs);
      const AJ = new WJ.b;
      if (AJ.indices = ZJ, AJ.positions = qJ, AJ.normals = cJ, AJ.uvs = nJ, wJ) {
        const JJ = jJ === WJ.b.DOUBLESIDE ? LJ.concat(LJ) : LJ;
        AJ.colors = JJ
      }
      return AJ
    }

    function FJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const eJ = new nJ.b(JJ, cJ);
      ZJ.sideOrientation = nJ.b._GetDefaultSideOrientation(ZJ.sideOrientation), eJ._originalBuilderSideOrientation = ZJ.sideOrientation;
      return xJ(ZJ).applyToMesh(eJ, ZJ.updatable), eJ
    }
    let iJ = !1;
    iJ || (iJ = !0, WJ.b.CreateBox = xJ, nJ.b.CreateBox = function(JJ, ZJ) {
      return FJ(JJ, {
        size: ZJ,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  42424: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => hJ
    });
    var eJ = cJ(38579),
      sJ = cJ(42366),
      nJ = cJ(42377),
      WJ = cJ(42428),
      PJ = cJ(42085),
      xJ = cJ(40256);

    function FJ(JJ) {
      const ZJ = [],
        cJ = [],
        eJ = JJ.lines,
        sJ = JJ.colors,
        WJ = [];
      let PJ = 0;
      for (let nJ = 0; nJ < eJ.length; nJ++) {
        const JJ = eJ[nJ];
        for (let eJ = 0; eJ < JJ.length; eJ++) {
          const {
            x: xJ,
            y: FJ,
            z: iJ
          } = JJ[eJ];
          if (cJ.push(xJ, FJ, iJ), sJ) {
            const JJ = sJ[nJ],
              {
                r: ZJ,
                g: cJ,
                b: PJ,
                a: xJ
              } = JJ[eJ];
            WJ.push(ZJ, cJ, PJ, xJ)
          }
          eJ > 0 && (ZJ.push(PJ - 1), ZJ.push(PJ)), PJ++
        }
      }
      const xJ = new nJ.b;
      return xJ.indices = ZJ, xJ.positions = cJ, sJ && (xJ.colors = WJ), xJ
    }

    function iJ(JJ) {
      const ZJ = JJ.dashSize || 3,
        cJ = JJ.gapSize || 1,
        sJ = JJ.dashNb || 200,
        WJ = JJ.points,
        PJ = [],
        xJ = [],
        FJ = eJ.o.Zero();
      let iJ, hJ, SJ, RJ = 0,
        CJ = 0;
      for (SJ = 0; SJ < WJ.length - 1; SJ++) WJ[SJ + 1].subtractToRef(WJ[SJ], FJ), RJ += FJ.length();
      const tJ = RJ / sJ,
        gJ = ZJ * tJ / (ZJ + cJ);
      for (SJ = 0; SJ < WJ.length - 1; SJ++) {
        WJ[SJ + 1].subtractToRef(WJ[SJ], FJ), iJ = Math.floor(FJ.length() / tJ), FJ.normalize();
        for (let JJ = 0; JJ < iJ; JJ++) hJ = tJ * JJ, PJ.push(WJ[SJ].x + hJ * FJ.x, WJ[SJ].y + hJ * FJ.y, WJ[SJ].z + hJ * FJ.z), PJ.push(WJ[SJ].x + (hJ + gJ) * FJ.x, WJ[SJ].y + (hJ + gJ) * FJ.y, WJ[SJ].z + (hJ + gJ) * FJ.z), xJ.push(CJ, CJ + 1), CJ += 2
      }
      const pJ = new nJ.b;
      return pJ.positions = PJ, pJ.indices = xJ, pJ
    }

    function hJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const eJ = ZJ.instance,
        sJ = ZJ.lines,
        nJ = ZJ.colors;
      if (eJ) {
        const JJ = eJ.getVerticesData(PJ.j.PositionKind);
        let ZJ, cJ;
        nJ && (ZJ = eJ.getVerticesData(PJ.j.ColorKind));
        let WJ = 0,
          xJ = 0;
        for (let eJ = 0; eJ < sJ.length; eJ++) {
          const PJ = sJ[eJ];
          for (let sJ = 0; sJ < PJ.length; sJ++) JJ[WJ] = PJ[sJ].x, JJ[WJ + 1] = PJ[sJ].y, JJ[WJ + 2] = PJ[sJ].z, nJ && ZJ && (cJ = nJ[eJ], ZJ[xJ] = cJ[sJ].r, ZJ[xJ + 1] = cJ[sJ].g, ZJ[xJ + 2] = cJ[sJ].b, ZJ[xJ + 3] = cJ[sJ].a, xJ += 4), WJ += 3
        }
        return eJ.updateVerticesData(PJ.j.PositionKind, JJ, !1, !1), nJ && ZJ && eJ.updateVerticesData(PJ.j.ColorKind, ZJ, !1, !1), eJ.refreshBoundingInfo(), eJ
      }
      const xJ = !!nJ,
        iJ = new WJ.e(JJ, cJ, null, void 0, void 0, xJ, ZJ.useVertexAlpha, ZJ.material);
      return FJ(ZJ).applyToMesh(iJ, ZJ.updatable), iJ
    }

    function SJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const eJ = ZJ.colors ? [ZJ.colors] : null;
      return hJ(JJ, {
        lines: [ZJ.points],
        updatable: ZJ.updatable,
        instance: ZJ.instance,
        colors: eJ,
        useVertexAlpha: ZJ.useVertexAlpha,
        material: ZJ.material
      }, cJ)
    }

    function RJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const nJ = ZJ.points,
        PJ = ZJ.instance,
        FJ = ZJ.gapSize || 1,
        hJ = ZJ.dashSize || 3;
      if (PJ) {
        const JJ = JJ => {
          const ZJ = eJ.o.Zero(),
            cJ = JJ.length / 6;
          let sJ, WJ, xJ, FJ, iJ = 0,
            hJ = 0;
          for (xJ = 0; xJ < nJ.length - 1; xJ++) nJ[xJ + 1].subtractToRef(nJ[xJ], ZJ), iJ += ZJ.length();
          const SJ = iJ / cJ,
            RJ = PJ._creationDataStorage.dashSize,
            CJ = RJ * SJ / (RJ + PJ._creationDataStorage.gapSize);
          for (xJ = 0; xJ < nJ.length - 1; xJ++)
            for (nJ[xJ + 1].subtractToRef(nJ[xJ], ZJ), sJ = Math.floor(ZJ.length() / SJ), ZJ.normalize(), FJ = 0; FJ < sJ && hJ < JJ.length;) WJ = SJ * FJ, JJ[hJ] = nJ[xJ].x + WJ * ZJ.x, JJ[hJ + 1] = nJ[xJ].y + WJ * ZJ.y, JJ[hJ + 2] = nJ[xJ].z + WJ * ZJ.z, JJ[hJ + 3] = nJ[xJ].x + (WJ + CJ) * ZJ.x, JJ[hJ + 4] = nJ[xJ].y + (WJ + CJ) * ZJ.y, JJ[hJ + 5] = nJ[xJ].z + (WJ + CJ) * ZJ.z, hJ += 6, FJ++;
          for (; hJ < JJ.length;) JJ[hJ] = nJ[xJ].x, JJ[hJ + 1] = nJ[xJ].y, JJ[hJ + 2] = nJ[xJ].z, hJ += 3
        };
        return (ZJ.dashNb || ZJ.dashSize || ZJ.gapSize || ZJ.useVertexAlpha || ZJ.material) && xJ.b.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), PJ.updateMeshPositions(JJ, !1), PJ
      }
      const SJ = new WJ.e(JJ, cJ, null, void 0, void 0, void 0, ZJ.useVertexAlpha, ZJ.material);
      return iJ(ZJ).applyToMesh(SJ, ZJ.updatable), SJ._creationDataStorage = new sJ.h, SJ._creationDataStorage.dashSize = hJ, SJ._creationDataStorage.gapSize = FJ, SJ
    }
    let CJ = !1;
    CJ || (CJ = !0, nJ.b.CreateLineSystem = FJ, nJ.b.CreateDashedLines = iJ, sJ.b.CreateLines = function(JJ, ZJ) {
      return SJ(JJ, {
        points: ZJ,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, sJ.b.CreateDashedLines = function(JJ, ZJ, cJ, eJ, sJ) {
      return RJ(JJ, {
        points: ZJ,
        dashSize: cJ,
        gapSize: eJ,
        dashNb: sJ,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  42428: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => SJ,
      g: () => tJ
    });
    var eJ, sJ, nJ = cJ(38702),
      WJ = cJ(42085),
      PJ = cJ(42366),
      xJ = cJ(42435),
      FJ = cJ(42243),
      iJ = cJ(42440),
      hJ = cJ(41835);
    class SJ extends PJ.b {
      _isShaderMaterial(JJ) {
        return !!JJ && "ShaderMaterial" === JJ.getClassName()
      }
      constructor(JJ) {
        let ZJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          eJ = arguments.length > 5 ? arguments[5] : void 0,
          sJ = arguments.length > 6 ? arguments[6] : void 0,
          PJ = arguments.length > 7 ? arguments[7] : void 0;
        super(JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, ZJ, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = eJ, this.useVertexAlpha = sJ, this.color = new nJ.b(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, ZJ && (this.color = ZJ.color.clone(), this.alpha = ZJ.alpha, this.useVertexColor = ZJ.useVertexColor, this.useVertexAlpha = ZJ.useVertexAlpha), this.intersectionThreshold = .1;
        const xJ = {
          attributes: [WJ.j.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? xJ.defines.push("#define VERTEXALPHA") : xJ.needAlphaBlending = !1, this.useVertexColor ? (xJ.defines.push("#define VERTEXCOLOR"), xJ.attributes.push(WJ.j.ColorKind)) : (xJ.uniforms.push("color"), this._color4 = new nJ.f), PJ) this.material = PJ;
        else {
          this.rM().TC().isWebGPU && !SJ.ForceGLSL && (this._shaderLanguage = 1), xJ.shaderLanguage = this._shaderLanguage, xJ.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([cJ.e(663).then((() => cJ(55195))), cJ.e(669).then((() => cJ(55200)))]) : await Promise.all([cJ.e(645).then((() => cJ(55203))), cJ.e(651).then((() => cJ(55210)))])
          };
          const JJ = new iJ.r("colorShader", this.rM(), "color", xJ, !1);
          JJ.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(JJ)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(JJ) {
        const ZJ = this.material;
        if (ZJ === JJ) return;
        const cJ = ZJ && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(JJ), cJ && ZJ?.dispose()
      }
      _setInternalMaterial(JJ) {
        this._setMaterial(JJ), this.material && (this.material.fillMode = FJ.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(JJ) {}
      _bind(JJ, ZJ) {
        if (!this._geometry) return this;
        const cJ = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(ZJ, cJ) : this._geometry._bind(ZJ, cJ, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: JJ,
            g: ZJ,
            b: cJ
          } = this.color;
          this._color4.set(JJ, ZJ, cJ, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(JJ, ZJ, cJ) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const eJ = this.rM().TC();
        return this._unIndexed ? eJ.drawArraysType(FJ.b.LineListDrawMode, JJ.verticesStart, JJ.verticesCount, cJ) : eJ.drawElementsType(FJ.b.LineListDrawMode, JJ.indexStart, JJ.indexCount, cJ), this
      }
      dispose(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || ZJ) && this.material?.dispose(!1, !1, !0), super.dispose(JJ)
      }
      clone(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        if (ZJ && void 0 === ZJ._addToSceneRootNodes) {
          const cJ = ZJ;
          return cJ.source = this, new SJ(JJ, this.rM(), cJ.parent, cJ.source, cJ.doNotCloneChildren)
        }
        return new SJ(JJ, this.rM(), ZJ, this, cJ)
      }
      createInstance(JJ) {
        const ZJ = new RJ(JJ, this);
        if (this.mY) {
          ZJ.mY = {};
          for (const JJ in this.mY) ZJ.mY[JJ] = this.mY[JJ]
        }
        return ZJ
      }
      serialize(JJ) {
        super.serialize(JJ), JJ.color = this.color.gsJ(), JJ.alpha = this.alpha
      }
      static Parse(JJ, ZJ) {
        const cJ = new SJ(JJ.name, ZJ);
        return cJ.color = nJ.b.FromArray(JJ.color), cJ.alpha = JJ.alpha, cJ
      }
    }
    SJ.ForceGLSL = !1;
    class RJ extends xJ.e {
      constructor(JJ, ZJ) {
        super(JJ, ZJ), this.intersectionThreshold = ZJ.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let CJ = !1;

    function tJ() {
      CJ || (CJ = !0, PJ.b._LinesMeshParser = (JJ, ZJ) => SJ.Parse(JJ, ZJ))
    }(eJ = SJ.prototype).enableEdgesRendering ?? (eJ.enableEdgesRendering = (0, hJ.g)("LinesMesh", "enableEdgesRendering")), (sJ = RJ.prototype).enableEdgesRendering ?? (sJ.enableEdgesRendering = (0, hJ.g)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  40249: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(40256);
    const sJ = (JJ, ZJ, cJ) => JJ ? JJ.getClassName && "Mesh" === JJ.getClassName() ? null : !JJ.getClassName || "SubMesh" !== JJ.getClassName() && "PhysicsBody" !== JJ.getClassName() ? JJ.clone ? JJ.clone() : Array.isArray(JJ) ? JJ.slice() : cJ && "object" === typeof JJ ? {
      ...JJ
    } : null : JJ.clone(ZJ) : null;
    class nJ {
      static DeepCopy(JJ, ZJ, cJ, nJ) {
        let WJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const PJ = function(JJ) {
          const ZJ = [];
          do {
            const cJ = Object.getOwnPropertyNames(JJ);
            for (const JJ of cJ) - 1 === ZJ.indexOf(JJ) && ZJ.push(JJ)
          } while (JJ = Object.getPrototypeOf(JJ));
          return ZJ
        }(JJ);
        for (const FJ of PJ) {
          if ("_" === FJ[0] && (!nJ || -1 === nJ.indexOf(FJ))) continue;
          if (FJ.endsWith("Observable")) continue;
          if (cJ && -1 !== cJ.indexOf(FJ)) continue;
          const PJ = JJ[FJ],
            iJ = typeof PJ;
          if ("function" !== iJ) try {
            if ("object" === iJ)
              if (PJ instanceof Uint8Array) ZJ[FJ] = Uint8Array.from(PJ);
              else if (PJ instanceof Array) {
              if (ZJ[FJ] = [], PJ.length > 0)
                if ("object" == typeof PJ[0])
                  for (let JJ = 0; JJ < PJ.length; JJ++) {
                    const cJ = sJ(PJ[JJ], ZJ, WJ); - 1 === ZJ[FJ].indexOf(cJ) && ZJ[FJ].push(cJ)
                  } else ZJ[FJ] = PJ.slice(0)
            } else ZJ[FJ] = sJ(PJ, ZJ, WJ);
            else ZJ[FJ] = PJ
          } catch (xJ) {
            eJ.b.Warn(xJ.message)
          }
        }
      }
    }
  },
  39407: (JJ, ZJ, cJ) => {
    function eJ() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (JJ => {
        const ZJ = 16 * Math.random() | 0;
        return ("x" === JJ ? ZJ : 3 & ZJ | 8).toString(16)
      }))
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  40256: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      static _CheckLimit(JJ, ZJ) {
        let cJ = eJ._LogLimitOutputs[JJ];
        return cJ ? cJ.current++ : (cJ = {
          limit: ZJ,
          current: 1
        }, eJ._LogLimitOutputs[JJ] = cJ), cJ.current <= cJ.limit
      }
      static _GenerateLimitMessage(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const cJ = eJ._LogLimitOutputs[JJ];
        if (!cJ || !eJ.MessageLimitReached) return;
        const sJ = this._Levels[ZJ];
        cJ.current === cJ.limit && eJ[sJ.name](eJ.MessageLimitReached.replace(/%LIMIT%/g, "" + cJ.limit).replace(/%TYPE%/g, sJ.name ?? ""))
      }
      static _AddLogEntry(JJ) {
        eJ._LogCache = JJ + eJ._LogCache, eJ.OnNewCacheEntry && eJ.OnNewCacheEntry(JJ)
      }
      static _FormatMessage(JJ) {
        const ZJ = JJ => JJ < 10 ? "0" + JJ : "" + JJ,
          cJ = new Date;
        return "[" + ZJ(cJ.getHours()) + ":" + ZJ(cJ.getMinutes()) + ":" + ZJ(cJ.getSeconds()) + "]: " + JJ
      }
      static _LogDisabled(JJ, ZJ) {}
      static _LogEnabled() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const sJ = Array.isArray(ZJ) ? ZJ[0] : ZJ;
        if (void 0 !== cJ && !eJ._CheckLimit(sJ, cJ)) return;
        const nJ = eJ._FormatMessage(sJ),
          WJ = this._Levels[JJ],
          PJ = Array.isArray(ZJ) ? ZJ.slice(1) : [];
        WJ.logFunc && WJ.logFunc("BJS - " + nJ, ...PJ);
        const xJ = `<div style='color:${WJ.color}'>${nJ}</div><br>`;
        eJ._AddLogEntry(xJ), eJ._GenerateLimitMessage(sJ, JJ)
      }
      static get LogCache() {
        return eJ._LogCache
      }
      static ClearLogCache() {
        eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ.errorsCount = 0
      }
      static set LogLevels(JJ) {
        eJ.Log = eJ._LogDisabled, eJ.Warn = eJ._LogDisabled, eJ.Error = eJ._LogDisabled;
        const ZJ = [eJ.MessageLogLevel, eJ.WarningLogLevel, eJ.ErrorLogLevel];
        for (const cJ of ZJ)
          if ((JJ & cJ) === cJ) {
            const JJ = this._Levels[cJ];
            eJ[JJ.name] = eJ._LogEnabled.bind(eJ, cJ)
          }
      }
    }
    eJ.NoneLogLevel = 0, eJ.MessageLogLevel = 1, eJ.WarningLogLevel = 2, eJ.ErrorLogLevel = 4, eJ.AllLogLevel = 7, eJ.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ._Levels = [{}, {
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
    }], eJ.errorsCount = 0, eJ.Log = eJ._LogEnabled.bind(eJ, eJ.MessageLogLevel), eJ.Warn = eJ._LogEnabled.bind(eJ, eJ.WarningLogLevel), eJ.Error = eJ._LogEnabled.bind(eJ, eJ.ErrorLogLevel)
  },
  42033: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ.h
    });
    var eJ = cJ(42035);
    (0, eJ.e)()
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);