export const id = 262;
export const ids = [262, 268, 273];
export const modules = {
  42208: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      d: () => oX
    });
    var fX = CX(40278),
      aX = CX(41994),
      nX = CX(42181),
      AX = {};
    class oX {
      constructor(XX) {
        this.attachedToElement = !1, this.attached = {}, this.camera = XX, this.checkInputs = () => {}
      }
      add(XX) {
        const RX = XX.getSimpleName();
        this.attached[RX] ? fX.e.Warn("camera input of type " + RX + " already exists on camera") : (this.attached[RX] = XX, XX.camera = this.camera, XX.checkInputs && (this.checkInputs = this._addCheckInputs(XX.checkInputs.bind(XX))), this.attachedToElement && XX.attachControl(this.noPreventDefault))
      }
      remove(XX) {
        for (const RX in this.attached) {
          const CX = this.attached[RX];
          if (CX === XX) return CX.detachControl(), CX.camera = null, delete this.attached[RX], void this.rebuildInputCheck()
        }
      }
      removeByType(XX) {
        for (const RX in this.attached) {
          const CX = this.attached[RX];
          CX.getClassName() === XX && (CX.detachControl(), CX.camera = null, delete this.attached[RX], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(XX) {
        const RX = this.checkInputs;
        return () => {
          RX(), XX()
        }
      }
      attachInput(XX) {
        this.attachedToElement && XX.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          XX = !nX.c.ForceAttachControlToAlwaysPreventDefault && XX, this.attachedToElement = !0, this.noPreventDefault = XX;
          for (const RX in this.attached) this.attached[RX].attachControl(XX)
        }
      }
      detachElement() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const RX in this.attached) this.attached[RX].detachControl(), XX && (this.attached[RX].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const XX in this.attached) {
          const RX = this.attached[XX];
          RX.checkInputs && (this.checkInputs = this._addCheckInputs(RX.checkInputs.bind(RX)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(XX) {
        const RX = {};
        for (const CX in this.attached) {
          const XX = this.attached[CX],
            fX = aX.d.Serialize(XX);
          RX[XX.getClassName()] = fX
        }
        XX.inputsmgr = RX
      }
      parse(XX) {
        const RX = XX.inputsmgr;
        if (RX) {
          this.clear();
          for (const XX in RX) {
            const CX = AX[XX];
            if (CX) {
              const fX = RX[XX],
                nX = aX.d.Parse((() => new CX), fX, null);
              this.add(nX)
            }
          }
        } else
          for (const CX in this.attached) {
            const RX = AX[this.attached[CX].getClassName()];
            if (RX) {
              const fX = aX.d.Parse((() => new RX), XX, null);
              this.remove(this.attached[CX]), this.add(fX)
            }
          }
      }
    }
  },
  42212: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX.c
    });
    var fX = CX(42217);
    (0, fX.d)()
  },
  42217: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => cX,
      d: () => hX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(38547),
      AX = CX(38664),
      oX = CX(42222),
      iX = CX(42184),
      LX = CX(38593);
    let cX = (() => {
        var XX;
        let RX, CX, iX = oX.b,
          LX = [],
          cX = [],
          dX = [],
          hX = [];
        return XX = class extends iX {
          constructor(XX, RX, CX, aX) {
            super(XX, CX, aX), this.groundColor = (0, fX.k)(this, LX, new AX.b(0, 0, 0)), this.direction = ((0, fX.k)(this, cX), (0, fX.k)(this, dX, void 0)), (0, fX.k)(this, hX), this.direction = RX || nX.r.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(XX) {
            return this.direction = nX.r.Normalize(XX.subtract(nX.r.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(XX, RX) {
            const CX = nX.r.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", CX.x, CX.y, CX.z, 0, RX), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), RX), this
          }
          transferToNodeMaterialEffect(XX, RX) {
            const CX = nX.r.Normalize(this.direction);
            return XX.setFloat3(RX, CX.x, CX.y, CX.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = nX.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return oX.b.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(XX, RX) {
            XX["HEMILIGHT" + RX] = !0
          }
        }, (() => {
          const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(iX[Symbol.metadata] ?? null) : void 0;
          RX = [(0, aX.j)()], CX = [(0, aX.G)()], (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "groundColor" in XX,
              get: XX => XX.groundColor,
              set: (XX, RX) => {
                XX.groundColor = RX
              }
            },
            metadata: nX
          }, LX, cX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: XX => "direction" in XX,
              get: XX => XX.direction,
              set: (XX, RX) => {
                XX.direction = RX
              }
            },
            metadata: nX
          }, dX, hX), nX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nX
          })
        })(), XX
      })(),
      dX = !1;

    function hX() {
      dX || (dX = !0, iX.e.AddNodeConstructor("Light_Type_3", ((XX, RX) => () => new cX(XX, nX.r.Zero(), RX))), (0, LX.f)("BABYLON.HemisphericLight", cX))
    }
  },
  38657: (XX, RX, CX) => {
    CX.d(RX, {
      Color3: () => fX.b,
      d: () => fX.d
    });
    var fX = CX(38664);
    (0, fX.h)()
  },
  39261: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(39263);
    class aX {
      static GetPlanes(XX) {
        const RX = [];
        for (let CX = 0; CX < 6; CX++) RX.push(new fX.b(0, 0, 0, 0));
        return aX.GetPlanesToRef(XX, RX), RX
      }
      static GetNearPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[2], RX.normal.y = CX[7] + CX[6], RX.normal.z = CX[11] + CX[10], RX.d = CX[15] + CX[14], RX.normalize()
      }
      static GetFarPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[2], RX.normal.y = CX[7] - CX[6], RX.normal.z = CX[11] - CX[10], RX.d = CX[15] - CX[14], RX.normalize()
      }
      static GetLeftPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[0], RX.normal.y = CX[7] + CX[4], RX.normal.z = CX[11] + CX[8], RX.d = CX[15] + CX[12], RX.normalize()
      }
      static GetRightPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[0], RX.normal.y = CX[7] - CX[4], RX.normal.z = CX[11] - CX[8], RX.d = CX[15] - CX[12], RX.normalize()
      }
      static GetTopPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[1], RX.normal.y = CX[7] - CX[5], RX.normal.z = CX[11] - CX[9], RX.d = CX[15] - CX[13], RX.normalize()
      }
      static GetBottomPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[1], RX.normal.y = CX[7] + CX[5], RX.normal.z = CX[11] + CX[9], RX.d = CX[15] + CX[13], RX.normalize()
      }
      static GetPlanesToRef(XX, RX) {
        aX.GetNearPlaneToRef(XX, RX[0]), aX.GetFarPlaneToRef(XX, RX[1]), aX.GetLeftPlaneToRef(XX, RX[2]), aX.GetRightPlaneToRef(XX, RX[3]), aX.GetTopPlaneToRef(XX, RX[4]), aX.GetBottomPlaneToRef(XX, RX[5])
      }
      static IsPointInFrustum(XX, RX) {
        for (let CX = 0; CX < 6; CX++)
          if (RX[CX].dotCoordinate(XX) < 0) return !1;
        return !0
      }
    }
  },
  39263: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = CX(38547);
    class aX {
      constructor(XX, RX, CX, aX) {
        this.normal = new fX.r(XX, RX, CX), this.d = aX
      }
      CaX() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aX(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let XX = this.normal.getHashCode();
        return XX = 397 * XX ^ this.d, XX
      }
      normalize() {
        const XX = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let RX = 0;
        return 0 !== XX && (RX = 1 / XX), this.normal.x *= RX, this.normal.y *= RX, this.normal.z *= RX, this.d *= RX, this
      }
      transform(XX) {
        const RX = aX._TmpMatrix;
        XX.invertToRef(RX);
        const CX = RX.m,
          fX = this.normal.x,
          nX = this.normal.y,
          AX = this.normal.z,
          oX = this.d,
          iX = fX * CX[0] + nX * CX[1] + AX * CX[2] + oX * CX[3],
          LX = fX * CX[4] + nX * CX[5] + AX * CX[6] + oX * CX[7],
          cX = fX * CX[8] + nX * CX[9] + AX * CX[10] + oX * CX[11],
          dX = fX * CX[12] + nX * CX[13] + AX * CX[14] + oX * CX[15];
        return new aX(iX, LX, cX, dX)
      }
      dotCoordinate(XX) {
        return this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z + this.d
      }
      copyFromPoints(XX, RX, CX) {
        const fX = RX.x - XX.x,
          aX = RX.y - XX.y,
          nX = RX.z - XX.z,
          AX = CX.x - XX.x,
          oX = CX.y - XX.y,
          iX = CX.z - XX.z,
          LX = aX * iX - nX * oX,
          cX = nX * AX - fX * iX,
          dX = fX * oX - aX * AX,
          hX = Math.sqrt(LX * LX + cX * cX + dX * dX);
        let PX;
        return PX = 0 !== hX ? 1 / hX : 0, this.normal.x = LX * PX, this.normal.y = cX * PX, this.normal.z = dX * PX, this.d = -(this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z), this
      }
      isFrontFacingTo(XX, RX) {
        return fX.r.Dot(this.normal, XX) <= RX
      }
      signedDistanceTo(XX) {
        return fX.r.Dot(XX, this.normal) + this.d
      }
      static FromArray(XX) {
        return new aX(XX[0], XX[1], XX[2], XX[3])
      }
      static FromPoints(XX, RX, CX) {
        const fX = new aX(0, 0, 0, 0);
        return fX.copyFromPoints(XX, RX, CX), fX
      }
      static FromPositionAndNormal(XX, RX) {
        const CX = new aX(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(XX, RX, CX)
      }
      static FromPositionAndNormalToRef(XX, RX, CX) {
        return CX.normal.YV(RX), CX.normal.normalize(), CX.d = -XX.dot(CX.normal), CX
      }
      static SignedDistanceToPlaneFromPositionAndNormal(XX, RX, CX) {
        const aX = -(RX.x * XX.x + RX.y * XX.y + RX.z * XX.z);
        return fX.r.Dot(CX, RX) + aX
      }
    }
    aX._TmpMatrix = fX.b.Identity()
  },
  38542: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      Matrix: () => fX.b,
      Quaternion: () => fX.f,
      RegisterMathVector: () => fX.j,
      TmpVectors: () => fX.m,
      Vector2: () => fX.n,
      tG: () => fX.r,
      Vector4: () => fX.t
    });
    var fX = CX(38547);
    (0, fX.j)()
  },
  39618: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      constructor(XX, RX, CX, fX) {
        this.x = XX, this.y = RX, this.width = CX, this.height = fX
      }
      toGlobal(XX, RX) {
        return new fX(this.x * XX, this.y * RX, this.width * XX, this.height * RX)
      }
      toGlobalToRef(XX, RX, CX) {
        return CX.x = this.x * XX, CX.y = this.y * RX, CX.width = this.width * XX, CX.height = this.height * RX, this
      }
      clone() {
        return new fX(this.x, this.y, this.width, this.height)
      }
    }
  },
  42375: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX
    });
    var fX = CX(38547),
      aX = CX(38664),
      nX = CX(42381),
      AX = CX(42393),
      oX = CX(42405);

    function iX(XX) {
      let RX = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const CX = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        nX = [],
        iX = XX.width || XX.size || 1,
        LX = XX.height || XX.size || 1,
        cX = XX.depth || XX.size || 1,
        dX = XX.wrap || !1;
      let hX = void 0 === XX.topBaseAt ? 1 : XX.topBaseAt,
        PX = void 0 === XX.bottomBaseAt ? 0 : XX.bottomBaseAt;
      hX = (hX + 4) % 4, PX = (PX + 4) % 4;
      let GX = [2, 0, 3, 1][hX],
        NX = [2, 0, 1, 3][PX],
        eX = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (dX) {
        RX = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], eX = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let XX = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          CX = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const fX = [17, 18, 19, 16],
          aX = [22, 23, 20, 21];
        for (; GX > 0;) XX.unshift(XX.pop()), fX.unshift(fX.pop()), GX--;
        for (; NX > 0;) CX.unshift(CX.pop()), aX.unshift(aX.pop()), NX--;
        XX = XX.flat(), CX = CX.flat(), eX = eX.concat(XX).concat(CX), RX.push(fX[0], fX[2], fX[3], fX[0], fX[1], fX[2]), RX.push(aX[0], aX[2], aX[3], aX[0], aX[1], aX[2])
      }
      const bX = [iX / 2, LX / 2, cX / 2],
        QX = eX.reduce(((XX, RX, CX) => XX.concat(RX * bX[CX % 3])), []),
        TX = 0 === XX.sideOrientation ? 0 : XX.sideOrientation || AX.b.DEFAULTSIDE,
        uX = XX.faceUV || new Array(6),
        jX = XX.faceColors,
        SX = [];
      for (let AX = 0; AX < 6; AX++) void 0 === uX[AX] && (uX[AX] = new fX.t(0, 0, 1, 1)), jX && void 0 === jX[AX] && (jX[AX] = new aX.d(1, 1, 1, 1));
      for (let fX = 0; fX < 6; fX++)
        if (nX.push(uX[fX].z, oX.b ? 1 - uX[fX].w : uX[fX].w), nX.push(uX[fX].x, oX.b ? 1 - uX[fX].w : uX[fX].w), nX.push(uX[fX].x, oX.b ? 1 - uX[fX].y : uX[fX].y), nX.push(uX[fX].z, oX.b ? 1 - uX[fX].y : uX[fX].y), jX)
          for (let XX = 0; XX < 4; XX++) SX.push(jX[fX].r, jX[fX].g, jX[fX].b, jX[fX].a);
      AX.b._ComputeSides(TX, QX, RX, CX, nX, XX.frontUVs, XX.backUVs);
      const zX = new AX.b;
      if (zX.indices = RX, zX.positions = QX, zX.normals = CX, zX.uvs = nX, jX) {
        const XX = TX === AX.b.DOUBLESIDE ? SX.concat(SX) : SX;
        zX.colors = XX
      }
      return zX
    }

    function LX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const fX = new nX.e(XX, CX);
      RX.sideOrientation = nX.e._GetDefaultSideOrientation(RX.sideOrientation), fX._originalBuilderSideOrientation = RX.sideOrientation;
      return iX(RX).applyToMesh(fX, RX.updatable), fX
    }
    let cX = !1;
    cX || (cX = !0, AX.b.CreateBox = iX, nX.e.CreateBox = function(XX, RX) {
      return LX(XX, {
        size: RX,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  42433: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => dX
    });
    var fX = CX(38547),
      aX = CX(42381),
      nX = CX(42393),
      AX = CX(42438),
      oX = CX(42111),
      iX = CX(40278);

    function LX(XX) {
      const RX = [],
        CX = [],
        fX = XX.lines,
        aX = XX.colors,
        AX = [];
      let oX = 0;
      for (let nX = 0; nX < fX.length; nX++) {
        const XX = fX[nX];
        for (let fX = 0; fX < XX.length; fX++) {
          const {
            x: iX,
            y: LX,
            z: cX
          } = XX[fX];
          if (CX.push(iX, LX, cX), aX) {
            const XX = aX[nX],
              {
                r: RX,
                g: CX,
                b: oX,
                a: iX
              } = XX[fX];
            AX.push(RX, CX, oX, iX)
          }
          fX > 0 && (RX.push(oX - 1), RX.push(oX)), oX++
        }
      }
      const iX = new nX.b;
      return iX.indices = RX, iX.positions = CX, aX && (iX.colors = AX), iX
    }

    function cX(XX) {
      const RX = XX.dashSize || 3,
        CX = XX.gapSize || 1,
        aX = XX.dashNb || 200,
        AX = XX.points,
        oX = [],
        iX = [],
        LX = fX.r.Zero();
      let cX, dX, hX, PX = 0,
        GX = 0;
      for (hX = 0; hX < AX.length - 1; hX++) AX[hX + 1].subtractToRef(AX[hX], LX), PX += LX.length();
      const NX = PX / aX,
        eX = RX * NX / (RX + CX);
      for (hX = 0; hX < AX.length - 1; hX++) {
        AX[hX + 1].subtractToRef(AX[hX], LX), cX = Math.floor(LX.length() / NX), LX.normalize();
        for (let XX = 0; XX < cX; XX++) dX = NX * XX, oX.push(AX[hX].x + dX * LX.x, AX[hX].y + dX * LX.y, AX[hX].z + dX * LX.z), oX.push(AX[hX].x + (dX + eX) * LX.x, AX[hX].y + (dX + eX) * LX.y, AX[hX].z + (dX + eX) * LX.z), iX.push(GX, GX + 1), GX += 2
      }
      const bX = new nX.b;
      return bX.positions = oX, bX.indices = iX, bX
    }

    function dX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const fX = RX.instance,
        aX = RX.lines,
        nX = RX.colors;
      if (fX) {
        const XX = fX.getVerticesData(oX.i.PositionKind);
        let RX, CX;
        nX && (RX = fX.getVerticesData(oX.i.ColorKind));
        let AX = 0,
          iX = 0;
        for (let fX = 0; fX < aX.length; fX++) {
          const oX = aX[fX];
          for (let aX = 0; aX < oX.length; aX++) XX[AX] = oX[aX].x, XX[AX + 1] = oX[aX].y, XX[AX + 2] = oX[aX].z, nX && RX && (CX = nX[fX], RX[iX] = CX[aX].r, RX[iX + 1] = CX[aX].g, RX[iX + 2] = CX[aX].b, RX[iX + 3] = CX[aX].a, iX += 4), AX += 3
        }
        return fX.updateVerticesData(oX.i.PositionKind, XX, !1, !1), nX && RX && fX.updateVerticesData(oX.i.ColorKind, RX, !1, !1), fX.refreshBoundingInfo(), fX
      }
      const iX = !!nX,
        cX = new AX.b(XX, CX, null, void 0, void 0, iX, RX.useVertexAlpha, RX.material);
      return LX(RX).applyToMesh(cX, RX.updatable), cX
    }

    function hX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const fX = RX.colors ? [RX.colors] : null;
      return dX(XX, {
        lines: [RX.points],
        updatable: RX.updatable,
        instance: RX.instance,
        colors: fX,
        useVertexAlpha: RX.useVertexAlpha,
        material: RX.material
      }, CX)
    }

    function PX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const nX = RX.points,
        oX = RX.instance,
        LX = RX.gapSize || 1,
        dX = RX.dashSize || 3;
      if (oX) {
        const XX = XX => {
          const RX = fX.r.Zero(),
            CX = XX.length / 6;
          let aX, AX, iX, LX, cX = 0,
            dX = 0;
          for (iX = 0; iX < nX.length - 1; iX++) nX[iX + 1].subtractToRef(nX[iX], RX), cX += RX.length();
          const hX = cX / CX,
            PX = oX._creationDataStorage.dashSize,
            GX = PX * hX / (PX + oX._creationDataStorage.gapSize);
          for (iX = 0; iX < nX.length - 1; iX++)
            for (nX[iX + 1].subtractToRef(nX[iX], RX), aX = Math.floor(RX.length() / hX), RX.normalize(), LX = 0; LX < aX && dX < XX.length;) AX = hX * LX, XX[dX] = nX[iX].x + AX * RX.x, XX[dX + 1] = nX[iX].y + AX * RX.y, XX[dX + 2] = nX[iX].z + AX * RX.z, XX[dX + 3] = nX[iX].x + (AX + GX) * RX.x, XX[dX + 4] = nX[iX].y + (AX + GX) * RX.y, XX[dX + 5] = nX[iX].z + (AX + GX) * RX.z, dX += 6, LX++;
          for (; dX < XX.length;) XX[dX] = nX[iX].x, XX[dX + 1] = nX[iX].y, XX[dX + 2] = nX[iX].z, dX += 3
        };
        return (RX.dashNb || RX.dashSize || RX.gapSize || RX.useVertexAlpha || RX.material) && iX.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), oX.updateMeshPositions(XX, !1), oX
      }
      const hX = new AX.b(XX, CX, null, void 0, void 0, void 0, RX.useVertexAlpha, RX.material);
      return cX(RX).applyToMesh(hX, RX.updatable), hX._creationDataStorage = new aX.k, hX._creationDataStorage.dashSize = dX, hX._creationDataStorage.gapSize = LX, hX
    }
    let GX = !1;
    GX || (GX = !0, nX.b.CreateLineSystem = LX, nX.b.CreateDashedLines = cX, aX.e.CreateLines = function(XX, RX) {
      return hX(XX, {
        points: RX,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, aX.e.CreateDashedLines = function(XX, RX, CX, fX, aX) {
      return PX(XX, {
        points: RX,
        dashSize: CX,
        gapSize: fX,
        dashNb: aX,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  42438: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => hX,
      e: () => NX
    });
    var fX, aX, nX = CX(38664),
      AX = CX(42111),
      oX = CX(42381),
      iX = CX(42441),
      LX = CX(42258),
      cX = CX(42445),
      dX = CX(41861);
    class hX extends oX.e {
      _isShaderMaterial(XX) {
        return !!XX && "ShaderMaterial" === XX.getClassName()
      }
      constructor(XX) {
        let RX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fX = arguments.length > 5 ? arguments[5] : void 0,
          aX = arguments.length > 6 ? arguments[6] : void 0,
          oX = arguments.length > 7 ? arguments[7] : void 0;
        super(XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, RX, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = fX, this.useVertexAlpha = aX, this.color = new nX.b(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, RX && (this.color = RX.color.clone(), this.alpha = RX.alpha, this.useVertexColor = RX.useVertexColor, this.useVertexAlpha = RX.useVertexAlpha), this.intersectionThreshold = .1;
        const iX = {
          attributes: [AX.i.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? iX.defines.push("#define VERTEXALPHA") : iX.needAlphaBlending = !1, this.useVertexColor ? (iX.defines.push("#define VERTEXCOLOR"), iX.attributes.push(AX.i.ColorKind)) : (iX.uniforms.push("color"), this._color4 = new nX.d), oX) this.material = oX;
        else {
          this.Bx().gG().isWebGPU && !hX.ForceGLSL && (this._shaderLanguage = 1), iX.shaderLanguage = this._shaderLanguage, iX.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([CX.e(663).then((() => CX(54955))), CX.e(669).then((() => CX(54959)))]) : await Promise.all([CX.e(645).then((() => CX(54965))), CX.e(651).then((() => CX(54967)))])
          };
          const XX = new cX.r("colorShader", this.Bx(), "color", iX, !1);
          XX.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(XX)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(XX) {
        const RX = this.material;
        if (RX === XX) return;
        const CX = RX && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(XX), CX && RX?.dispose()
      }
      _setInternalMaterial(XX) {
        this._setMaterial(XX), this.material && (this.material.fillMode = LX.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(XX) {}
      _bind(XX, RX) {
        if (!this._geometry) return this;
        const CX = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(RX, CX) : this._geometry._bind(RX, CX, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: XX,
            g: RX,
            b: CX
          } = this.color;
          this._color4.set(XX, RX, CX, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(XX, RX, CX) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const fX = this.Bx().gG();
        return this._unIndexed ? fX.drawArraysType(LX.e.LineListDrawMode, XX.verticesStart, XX.verticesCount, CX) : fX.drawElementsType(LX.e.LineListDrawMode, XX.indexStart, XX.indexCount, CX), this
      }
      dispose(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || RX) && this.material?.dispose(!1, !1, !0), super.dispose(XX)
      }
      clone(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        if (RX && void 0 === RX._addToSceneRootNodes) {
          const CX = RX;
          return CX.source = this, new hX(XX, this.Bx(), CX.parent, CX.source, CX.doNotCloneChildren)
        }
        return new hX(XX, this.Bx(), RX, this, CX)
      }
      createInstance(XX) {
        const RX = new PX(XX, this);
        if (this.zk) {
          RX.zk = {};
          for (const XX in this.zk) RX.zk[XX] = this.zk[XX]
        }
        return RX
      }
      serialize(XX) {
        super.serialize(XX), XX.color = this.color.CaX(), XX.alpha = this.alpha
      }
      static Parse(XX, RX) {
        const CX = new hX(XX.name, RX);
        return CX.color = nX.b.FromArray(XX.color), CX.alpha = XX.alpha, CX
      }
    }
    hX.ForceGLSL = !1;
    class PX extends iX.b {
      constructor(XX, RX) {
        super(XX, RX), this.intersectionThreshold = RX.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let GX = !1;

    function NX() {
      GX || (GX = !0, oX.e._LinesMeshParser = (XX, RX) => hX.Parse(XX, RX))
    }(fX = hX.prototype).enableEdgesRendering ?? (fX.enableEdgesRendering = (0, dX.g)("LinesMesh", "enableEdgesRendering")), (aX = PX.prototype).enableEdgesRendering ?? (aX.enableEdgesRendering = (0, dX.g)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  40274: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(40278);
    const aX = (XX, RX, CX) => XX ? XX.getClassName && "Mesh" === XX.getClassName() ? null : !XX.getClassName || "SubMesh" !== XX.getClassName() && "PhysicsBody" !== XX.getClassName() ? XX.clone ? XX.clone() : Array.isArray(XX) ? XX.slice() : CX && "object" === typeof XX ? {
      ...XX
    } : null : XX.clone(RX) : null;
    class nX {
      static DeepCopy(XX, RX, CX, nX) {
        let AX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const oX = function(XX) {
          const RX = [];
          do {
            const CX = Object.getOwnPropertyNames(XX);
            for (const XX of CX) - 1 === RX.indexOf(XX) && RX.push(XX)
          } while (XX = Object.getPrototypeOf(XX));
          return RX
        }(XX);
        for (const LX of oX) {
          if ("_" === LX[0] && (!nX || -1 === nX.indexOf(LX))) continue;
          if (LX.endsWith("Observable")) continue;
          if (CX && -1 !== CX.indexOf(LX)) continue;
          const oX = XX[LX],
            cX = typeof oX;
          if ("function" !== cX) try {
            if ("object" === cX)
              if (oX instanceof Uint8Array) RX[LX] = Uint8Array.from(oX);
              else if (oX instanceof Array) {
              if (RX[LX] = [], oX.length > 0)
                if ("object" == typeof oX[0])
                  for (let XX = 0; XX < oX.length; XX++) {
                    const CX = aX(oX[XX], RX, AX); - 1 === RX[LX].indexOf(CX) && RX[LX].push(CX)
                  } else RX[LX] = oX.slice(0)
            } else RX[LX] = aX(oX, RX, AX);
            else RX[LX] = oX
          } catch (iX) {
            fX.e.Warn(iX.message)
          }
        }
      }
    }
  },
  39424: (XX, RX, CX) => {
    function fX() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (XX => {
        const RX = 16 * Math.random() | 0;
        return ("x" === XX ? RX : 3 & RX | 8).toString(16)
      }))
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  40278: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    class fX {
      static _CheckLimit(XX, RX) {
        let CX = fX._LogLimitOutputs[XX];
        return CX ? CX.current++ : (CX = {
          limit: RX,
          current: 1
        }, fX._LogLimitOutputs[XX] = CX), CX.current <= CX.limit
      }
      static _GenerateLimitMessage(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const CX = fX._LogLimitOutputs[XX];
        if (!CX || !fX.MessageLimitReached) return;
        const aX = this._Levels[RX];
        CX.current === CX.limit && fX[aX.name](fX.MessageLimitReached.replace(/%LIMIT%/g, "" + CX.limit).replace(/%TYPE%/g, aX.name ?? ""))
      }
      static _AddLogEntry(XX) {
        fX._LogCache = XX + fX._LogCache, fX.OnNewCacheEntry && fX.OnNewCacheEntry(XX)
      }
      static _FormatMessage(XX) {
        const RX = XX => XX < 10 ? "0" + XX : "" + XX,
          CX = new Date;
        return "[" + RX(CX.getHours()) + ":" + RX(CX.getMinutes()) + ":" + RX(CX.getSeconds()) + "]: " + XX
      }
      static _LogDisabled(XX, RX) {}
      static _LogEnabled() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const aX = Array.isArray(RX) ? RX[0] : RX;
        if (void 0 !== CX && !fX._CheckLimit(aX, CX)) return;
        const nX = fX._FormatMessage(aX),
          AX = this._Levels[XX],
          oX = Array.isArray(RX) ? RX.slice(1) : [];
        AX.logFunc && AX.logFunc("BJS - " + nX, ...oX);
        const iX = `<div style='color:${AX.color}'>${nX}</div><br>`;
        fX._AddLogEntry(iX), fX._GenerateLimitMessage(aX, XX)
      }
      static get LogCache() {
        return fX._LogCache
      }
      static ClearLogCache() {
        fX._LogCache = "", fX._LogLimitOutputs = {}, fX.errorsCount = 0
      }
      static set LogLevels(XX) {
        fX.Log = fX._LogDisabled, fX.Warn = fX._LogDisabled, fX.Error = fX._LogDisabled;
        const RX = [fX.MessageLogLevel, fX.WarningLogLevel, fX.ErrorLogLevel];
        for (const CX of RX)
          if ((XX & CX) === CX) {
            const XX = this._Levels[CX];
            fX[XX.name] = fX._LogEnabled.bind(fX, CX)
          }
      }
    }
    fX.NoneLogLevel = 0, fX.MessageLogLevel = 1, fX.WarningLogLevel = 2, fX.ErrorLogLevel = 4, fX.AllLogLevel = 7, fX.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fX._LogCache = "", fX._LogLimitOutputs = {}, fX._Levels = [{}, {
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
    }], fX.errorsCount = 0, fX.Log = fX._LogEnabled.bind(fX, fX.MessageLogLevel), fX.Warn = fX._LogEnabled.bind(fX, fX.WarningLogLevel), fX.Error = fX._LogEnabled.bind(fX, fX.ErrorLogLevel)
  },
  42057: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX.g
    });
    var fX = CX(42062);
    (0, fX.c)()
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);