export const id = 275;
export const ids = [275, 281, 285];
export const modules = {
  43030: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      g: () => tF
    });
    var HF = pF(41093),
      oF = pF(42835),
      vF = pF(43012),
      WF = {};
    class tF {
      constructor(FF) {
        this.attachedToElement = !1, this.attached = {}, this.camera = FF, this.checkInputs = () => {}
      }
      add(FF) {
        const jF = FF.getSimpleName();
        this.attached[jF] ? HF.e.Warn("camera input of type " + jF + " already exists on camera") : (this.attached[jF] = FF, FF.camera = this.camera, FF.checkInputs && (this.checkInputs = this._addCheckInputs(FF.checkInputs.bind(FF))), this.attachedToElement && FF.attachControl(this.noPreventDefault))
      }
      remove(FF) {
        for (const jF in this.attached) {
          const pF = this.attached[jF];
          if (pF === FF) return pF.detachControl(), pF.camera = null, delete this.attached[jF], void this.rebuildInputCheck()
        }
      }
      removeByType(FF) {
        for (const jF in this.attached) {
          const pF = this.attached[jF];
          pF.getClassName() === FF && (pF.detachControl(), pF.camera = null, delete this.attached[jF], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(FF) {
        const jF = this.checkInputs;
        return () => {
          jF(), FF()
        }
      }
      attachInput(FF) {
        this.attachedToElement && FF.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          FF = !vF.e.ForceAttachControlToAlwaysPreventDefault && FF, this.attachedToElement = !0, this.noPreventDefault = FF;
          for (const jF in this.attached) this.attached[jF].attachControl(FF)
        }
      }
      detachElement() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const jF in this.attached) this.attached[jF].detachControl(), FF && (this.attached[jF].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const FF in this.attached) {
          const jF = this.attached[FF];
          jF.checkInputs && (this.checkInputs = this._addCheckInputs(jF.checkInputs.bind(jF)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(FF) {
        const jF = {};
        for (const pF in this.attached) {
          const FF = this.attached[pF],
            HF = oF.b.Serialize(FF);
          jF[FF.getClassName()] = HF
        }
        FF.inputsmgr = jF
      }
      parse(FF) {
        const jF = FF.inputsmgr;
        if (jF) {
          this.clear();
          for (const FF in jF) {
            const pF = WF[FF];
            if (pF) {
              const HF = jF[FF],
                vF = oF.b.Parse((() => new pF), HF, null);
              this.add(vF)
            }
          }
        } else
          for (const pF in this.attached) {
            const jF = WF[this.attached[pF].getClassName()];
            if (jF) {
              const HF = oF.b.Parse((() => new jF), FF, null);
              this.remove(this.attached[pF]), this.add(HF)
            }
          }
      }
    }
  },
  43033: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF.b
    });
    var HF = pF(43039);
    (0, HF.f)()
  },
  43039: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      f: () => gF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(39410),
      WF = pF(39509),
      tF = pF(43046),
      KF = pF(43015),
      zF = pF(39443);
    let CF = (() => {
        var FF;
        let jF, pF, KF = tF.d,
          zF = [],
          CF = [],
          qF = [],
          gF = [];
        return FF = class extends KF {
          constructor(FF, jF, pF, oF) {
            super(FF, pF, oF), this.groundColor = (0, HF.k)(this, zF, new WF.e(0, 0, 0)), this.direction = ((0, HF.k)(this, CF), (0, HF.k)(this, qF, void 0)), (0, HF.k)(this, gF), this.direction = jF || vF.q.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(FF) {
            return this.direction = vF.q.Normalize(FF.subtract(vF.q.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(FF, jF) {
            const pF = vF.q.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", pF.x, pF.y, pF.z, 0, jF), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), jF), this
          }
          transferToNodeMaterialEffect(FF, jF) {
            const pF = vF.q.Normalize(this.direction);
            return FF.setFloat3(jF, pF.x, pF.y, pF.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = vF.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return tF.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(FF, jF) {
            FF["HEMILIGHT" + jF] = !0
          }
        }, (() => {
          const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(KF[Symbol.metadata] ?? null) : void 0;
          jF = [(0, oF.h)()], pF = [(0, oF.F)()], (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "groundColor" in FF,
              get: FF => FF.groundColor,
              set: (FF, jF) => {
                FF.groundColor = jF
              }
            },
            metadata: vF
          }, zF, CF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: FF => "direction" in FF,
              get: FF => FF.direction,
              set: (FF, jF) => {
                FF.direction = jF
              }
            },
            metadata: vF
          }, qF, gF), vF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vF
          })
        })(), FF
      })(),
      qF = !1;

    function gF() {
      qF || (qF = !0, KF.d.AddNodeConstructor("Light_Type_3", ((FF, jF) => () => new CF(FF, vF.q.Zero(), jF))), (0, zF.d)("BABYLON.HemisphericLight", CF))
    }
  },
  39503: (FF, jF, pF) => {
    pF.d(jF, {
      Color3: () => HF.e,
      b: () => HF.h
    });
    var HF = pF(39509);
    (0, HF.j)()
  },
  40065: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(40074);
    class oF {
      static GetPlanes(FF) {
        const jF = [];
        for (let pF = 0; pF < 6; pF++) jF.push(new HF.d(0, 0, 0, 0));
        return oF.GetPlanesToRef(FF, jF), jF
      }
      static GetNearPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[2], jF.normal.y = pF[7] + pF[6], jF.normal.z = pF[11] + pF[10], jF.d = pF[15] + pF[14], jF.normalize()
      }
      static GetFarPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[2], jF.normal.y = pF[7] - pF[6], jF.normal.z = pF[11] - pF[10], jF.d = pF[15] - pF[14], jF.normalize()
      }
      static GetLeftPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[0], jF.normal.y = pF[7] + pF[4], jF.normal.z = pF[11] + pF[8], jF.d = pF[15] + pF[12], jF.normalize()
      }
      static GetRightPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[0], jF.normal.y = pF[7] - pF[4], jF.normal.z = pF[11] - pF[8], jF.d = pF[15] - pF[12], jF.normalize()
      }
      static GetTopPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[1], jF.normal.y = pF[7] - pF[5], jF.normal.z = pF[11] - pF[9], jF.d = pF[15] - pF[13], jF.normalize()
      }
      static GetBottomPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[1], jF.normal.y = pF[7] + pF[5], jF.normal.z = pF[11] + pF[9], jF.d = pF[15] + pF[13], jF.normalize()
      }
      static GetPlanesToRef(FF, jF) {
        oF.GetNearPlaneToRef(FF, jF[0]), oF.GetFarPlaneToRef(FF, jF[1]), oF.GetLeftPlaneToRef(FF, jF[2]), oF.GetRightPlaneToRef(FF, jF[3]), oF.GetTopPlaneToRef(FF, jF[4]), oF.GetBottomPlaneToRef(FF, jF[5])
      }
      static IsPointInFrustum(FF, jF) {
        for (let pF = 0; pF < 6; pF++)
          if (jF[pF].dotCoordinate(FF) < 0) return !1;
        return !0
      }
    }
  },
  40074: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    var HF = pF(39410);
    class oF {
      constructor(FF, jF, pF, oF) {
        this.normal = new HF.q(FF, jF, pF), this.d = oF
      }
      RvF() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new oF(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let FF = this.normal.getHashCode();
        return FF = 397 * FF ^ this.d, FF
      }
      normalize() {
        const FF = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let jF = 0;
        return 0 !== FF && (jF = 1 / FF), this.normal.x *= jF, this.normal.y *= jF, this.normal.z *= jF, this.d *= jF, this
      }
      transform(FF) {
        const jF = oF._TmpMatrix;
        FF.invertToRef(jF);
        const pF = jF.m,
          HF = this.normal.x,
          vF = this.normal.y,
          WF = this.normal.z,
          tF = this.d,
          KF = HF * pF[0] + vF * pF[1] + WF * pF[2] + tF * pF[3],
          zF = HF * pF[4] + vF * pF[5] + WF * pF[6] + tF * pF[7],
          CF = HF * pF[8] + vF * pF[9] + WF * pF[10] + tF * pF[11],
          qF = HF * pF[12] + vF * pF[13] + WF * pF[14] + tF * pF[15];
        return new oF(KF, zF, CF, qF)
      }
      dotCoordinate(FF) {
        return this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z + this.d
      }
      copyFromPoints(FF, jF, pF) {
        const HF = jF.x - FF.x,
          oF = jF.y - FF.y,
          vF = jF.z - FF.z,
          WF = pF.x - FF.x,
          tF = pF.y - FF.y,
          KF = pF.z - FF.z,
          zF = oF * KF - vF * tF,
          CF = vF * WF - HF * KF,
          qF = HF * tF - oF * WF,
          gF = Math.sqrt(zF * zF + CF * CF + qF * qF);
        let iF;
        return iF = 0 !== gF ? 1 / gF : 0, this.normal.x = zF * iF, this.normal.y = CF * iF, this.normal.z = qF * iF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
      }
      isFrontFacingTo(FF, jF) {
        return HF.q.Dot(this.normal, FF) <= jF
      }
      signedDistanceTo(FF) {
        return HF.q.Dot(FF, this.normal) + this.d
      }
      static FromArray(FF) {
        return new oF(FF[0], FF[1], FF[2], FF[3])
      }
      static FromPoints(FF, jF, pF) {
        const HF = new oF(0, 0, 0, 0);
        return HF.copyFromPoints(FF, jF, pF), HF
      }
      static FromPositionAndNormal(FF, jF) {
        const pF = new oF(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(FF, jF, pF)
      }
      static FromPositionAndNormalToRef(FF, jF, pF) {
        return pF.normal.wT(jF), pF.normal.normalize(), pF.d = -FF.dot(pF.normal), pF
      }
      static SignedDistanceToPlaneFromPositionAndNormal(FF, jF, pF) {
        const oF = -(jF.x * FF.x + jF.y * FF.y + jF.z * FF.z);
        return HF.q.Dot(pF, jF) + oF
      }
    }
    oF._TmpMatrix = HF.e.Identity()
  },
  39408: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      Matrix: () => HF.e,
      Quaternion: () => HF.f,
      RegisterMathVector: () => HF.i,
      TmpVectors: () => HF.m,
      Vector2: () => HF.o,
      wl: () => HF.q,
      Vector4: () => HF.r
    });
    var HF = pF(39410);
    (0, HF.i)()
  },
  40411: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    class HF {
      constructor(FF, jF, pF, HF) {
        this.x = FF, this.y = jF, this.width = pF, this.height = HF
      }
      toGlobal(FF, jF) {
        return new HF(this.x * FF, this.y * jF, this.width * FF, this.height * jF)
      }
      toGlobalToRef(FF, jF, pF) {
        return pF.x = this.x * FF, pF.y = this.y * jF, pF.width = this.width * FF, pF.height = this.height * jF, this
      }
      clone() {
        return new HF(this.x, this.y, this.width, this.height)
      }
    }
  },
  43183: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    var HF = pF(39410),
      oF = pF(39509),
      vF = pF(43187),
      WF = pF(43197),
      tF = pF(43205);

    function KF(FF) {
      let jF = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const pF = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        vF = [],
        KF = FF.width || FF.size || 1,
        zF = FF.height || FF.size || 1,
        CF = FF.depth || FF.size || 1,
        qF = FF.wrap || !1;
      let gF = void 0 === FF.topBaseAt ? 1 : FF.topBaseAt,
        iF = void 0 === FF.bottomBaseAt ? 0 : FF.bottomBaseAt;
      gF = (gF + 4) % 4, iF = (iF + 4) % 4;
      let lF = [2, 0, 3, 1][gF],
        sF = [2, 0, 1, 3][iF],
        ZF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (qF) {
        jF = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], ZF = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let FF = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          pF = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const HF = [17, 18, 19, 16],
          oF = [22, 23, 20, 21];
        for (; lF > 0;) FF.unshift(FF.pop()), HF.unshift(HF.pop()), lF--;
        for (; sF > 0;) pF.unshift(pF.pop()), oF.unshift(oF.pop()), sF--;
        FF = FF.flat(), pF = pF.flat(), ZF = ZF.concat(FF).concat(pF), jF.push(HF[0], HF[2], HF[3], HF[0], HF[1], HF[2]), jF.push(oF[0], oF[2], oF[3], oF[0], oF[1], oF[2])
      }
      const yF = [KF / 2, zF / 2, CF / 2],
        JF = ZF.reduce(((FF, jF, pF) => FF.concat(jF * yF[pF % 3])), []),
        RF = 0 === FF.sideOrientation ? 0 : FF.sideOrientation || WF.e.DEFAULTSIDE,
        DF = FF.faceUV || new Array(6),
        hF = FF.faceColors,
        bF = [];
      for (let WF = 0; WF < 6; WF++) void 0 === DF[WF] && (DF[WF] = new HF.r(0, 0, 1, 1)), hF && void 0 === hF[WF] && (hF[WF] = new oF.h(1, 1, 1, 1));
      for (let HF = 0; HF < 6; HF++)
        if (vF.push(DF[HF].z, tF.e ? 1 - DF[HF].w : DF[HF].w), vF.push(DF[HF].x, tF.e ? 1 - DF[HF].w : DF[HF].w), vF.push(DF[HF].x, tF.e ? 1 - DF[HF].y : DF[HF].y), vF.push(DF[HF].z, tF.e ? 1 - DF[HF].y : DF[HF].y), hF)
          for (let FF = 0; FF < 4; FF++) bF.push(hF[HF].r, hF[HF].g, hF[HF].b, hF[HF].a);
      WF.e._ComputeSides(RF, JF, jF, pF, vF, FF.frontUVs, FF.backUVs);
      const OF = new WF.e;
      if (OF.indices = jF, OF.positions = JF, OF.normals = pF, OF.uvs = vF, hF) {
        const FF = RF === WF.e.DOUBLESIDE ? bF.concat(bF) : bF;
        OF.colors = FF
      }
      return OF
    }

    function zF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const HF = new vF.b(FF, pF);
      jF.sideOrientation = vF.b._GetDefaultSideOrientation(jF.sideOrientation), HF._originalBuilderSideOrientation = jF.sideOrientation;
      return KF(jF).applyToMesh(HF, jF.updatable), HF
    }
    let CF = !1;
    CF || (CF = !0, WF.e.CreateBox = KF, vF.b.CreateBox = function(FF, jF) {
      return zF(FF, {
        size: jF,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  43230: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => qF
    });
    var HF = pF(39410),
      oF = pF(43187),
      vF = pF(43197),
      WF = pF(43232),
      tF = pF(42944),
      KF = pF(41093);

    function zF(FF) {
      const jF = [],
        pF = [],
        HF = FF.lines,
        oF = FF.colors,
        WF = [];
      let tF = 0;
      for (let vF = 0; vF < HF.length; vF++) {
        const FF = HF[vF];
        for (let HF = 0; HF < FF.length; HF++) {
          const {
            x: KF,
            y: zF,
            z: CF
          } = FF[HF];
          if (pF.push(KF, zF, CF), oF) {
            const FF = oF[vF],
              {
                r: jF,
                g: pF,
                b: tF,
                a: KF
              } = FF[HF];
            WF.push(jF, pF, tF, KF)
          }
          HF > 0 && (jF.push(tF - 1), jF.push(tF)), tF++
        }
      }
      const KF = new vF.e;
      return KF.indices = jF, KF.positions = pF, oF && (KF.colors = WF), KF
    }

    function CF(FF) {
      const jF = FF.dashSize || 3,
        pF = FF.gapSize || 1,
        oF = FF.dashNb || 200,
        WF = FF.points,
        tF = [],
        KF = [],
        zF = HF.q.Zero();
      let CF, qF, gF, iF = 0,
        lF = 0;
      for (gF = 0; gF < WF.length - 1; gF++) WF[gF + 1].subtractToRef(WF[gF], zF), iF += zF.length();
      const sF = iF / oF,
        ZF = jF * sF / (jF + pF);
      for (gF = 0; gF < WF.length - 1; gF++) {
        WF[gF + 1].subtractToRef(WF[gF], zF), CF = Math.floor(zF.length() / sF), zF.normalize();
        for (let FF = 0; FF < CF; FF++) qF = sF * FF, tF.push(WF[gF].x + qF * zF.x, WF[gF].y + qF * zF.y, WF[gF].z + qF * zF.z), tF.push(WF[gF].x + (qF + ZF) * zF.x, WF[gF].y + (qF + ZF) * zF.y, WF[gF].z + (qF + ZF) * zF.z), KF.push(lF, lF + 1), lF += 2
      }
      const yF = new vF.e;
      return yF.positions = tF, yF.indices = KF, yF
    }

    function qF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const HF = jF.instance,
        oF = jF.lines,
        vF = jF.colors;
      if (HF) {
        const FF = HF.getVerticesData(tF.j.PositionKind);
        let jF, pF;
        vF && (jF = HF.getVerticesData(tF.j.ColorKind));
        let WF = 0,
          KF = 0;
        for (let HF = 0; HF < oF.length; HF++) {
          const tF = oF[HF];
          for (let oF = 0; oF < tF.length; oF++) FF[WF] = tF[oF].x, FF[WF + 1] = tF[oF].y, FF[WF + 2] = tF[oF].z, vF && jF && (pF = vF[HF], jF[KF] = pF[oF].r, jF[KF + 1] = pF[oF].g, jF[KF + 2] = pF[oF].b, jF[KF + 3] = pF[oF].a, KF += 4), WF += 3
        }
        return HF.updateVerticesData(tF.j.PositionKind, FF, !1, !1), vF && jF && HF.updateVerticesData(tF.j.ColorKind, jF, !1, !1), HF.refreshBoundingInfo(), HF
      }
      const KF = !!vF,
        CF = new WF.b(FF, pF, null, void 0, void 0, KF, jF.useVertexAlpha, jF.material);
      return zF(jF).applyToMesh(CF, jF.updatable), CF
    }

    function gF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const HF = jF.colors ? [jF.colors] : null;
      return qF(FF, {
        lines: [jF.points],
        updatable: jF.updatable,
        instance: jF.instance,
        colors: HF,
        useVertexAlpha: jF.useVertexAlpha,
        material: jF.material
      }, pF)
    }

    function iF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const vF = jF.points,
        tF = jF.instance,
        zF = jF.gapSize || 1,
        qF = jF.dashSize || 3;
      if (tF) {
        const FF = FF => {
          const jF = HF.q.Zero(),
            pF = FF.length / 6;
          let oF, WF, KF, zF, CF = 0,
            qF = 0;
          for (KF = 0; KF < vF.length - 1; KF++) vF[KF + 1].subtractToRef(vF[KF], jF), CF += jF.length();
          const gF = CF / pF,
            iF = tF._creationDataStorage.dashSize,
            lF = iF * gF / (iF + tF._creationDataStorage.gapSize);
          for (KF = 0; KF < vF.length - 1; KF++)
            for (vF[KF + 1].subtractToRef(vF[KF], jF), oF = Math.floor(jF.length() / gF), jF.normalize(), zF = 0; zF < oF && qF < FF.length;) WF = gF * zF, FF[qF] = vF[KF].x + WF * jF.x, FF[qF + 1] = vF[KF].y + WF * jF.y, FF[qF + 2] = vF[KF].z + WF * jF.z, FF[qF + 3] = vF[KF].x + (WF + lF) * jF.x, FF[qF + 4] = vF[KF].y + (WF + lF) * jF.y, FF[qF + 5] = vF[KF].z + (WF + lF) * jF.z, qF += 6, zF++;
          for (; qF < FF.length;) FF[qF] = vF[KF].x, FF[qF + 1] = vF[KF].y, FF[qF + 2] = vF[KF].z, qF += 3
        };
        return (jF.dashNb || jF.dashSize || jF.gapSize || jF.useVertexAlpha || jF.material) && KF.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), tF.updateMeshPositions(FF, !1), tF
      }
      const gF = new WF.b(FF, pF, null, void 0, void 0, void 0, jF.useVertexAlpha, jF.material);
      return CF(jF).applyToMesh(gF, jF.updatable), gF._creationDataStorage = new oF.g, gF._creationDataStorage.dashSize = qF, gF._creationDataStorage.gapSize = zF, gF
    }
    let lF = !1;
    lF || (lF = !0, vF.e.CreateLineSystem = zF, vF.e.CreateDashedLines = CF, oF.b.CreateLines = function(FF, jF) {
      return gF(FF, {
        points: jF,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, oF.b.CreateDashedLines = function(FF, jF, pF, HF, oF) {
      return iF(FF, {
        points: jF,
        dashSize: pF,
        gapSize: HF,
        dashNb: oF,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  43232: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => gF,
      c: () => sF
    });
    var HF, oF, vF = pF(39509),
      WF = pF(42944),
      tF = pF(43187),
      KF = pF(43237),
      zF = pF(43073),
      CF = pF(43242),
      qF = pF(42697);
    class gF extends tF.b {
      _isShaderMaterial(FF) {
        return !!FF && "ShaderMaterial" === FF.getClassName()
      }
      constructor(FF) {
        let jF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          HF = arguments.length > 5 ? arguments[5] : void 0,
          oF = arguments.length > 6 ? arguments[6] : void 0,
          tF = arguments.length > 7 ? arguments[7] : void 0;
        super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, jF, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = HF, this.useVertexAlpha = oF, this.color = new vF.e(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, jF && (this.color = jF.color.clone(), this.alpha = jF.alpha, this.useVertexColor = jF.useVertexColor, this.useVertexAlpha = jF.useVertexAlpha), this.intersectionThreshold = .1;
        const KF = {
          attributes: [WF.j.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? KF.defines.push("#define VERTEXALPHA") : KF.needAlphaBlending = !1, this.useVertexColor ? (KF.defines.push("#define VERTEXCOLOR"), KF.attributes.push(WF.j.ColorKind)) : (KF.uniforms.push("color"), this._color4 = new vF.h), tF) this.material = tF;
        else {
          this.TE().Gl().isWebGPU && !gF.ForceGLSL && (this._shaderLanguage = 1), KF.shaderLanguage = this._shaderLanguage, KF.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([pF.e(678).then((() => pF(55993))), pF.e(684).then((() => pF(55996)))]) : await Promise.all([pF.e(660).then((() => pF(55999))), pF.e(666).then((() => pF(56002)))])
          };
          const FF = new CF.t("colorShader", this.TE(), "color", KF, !1);
          FF.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(FF)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(FF) {
        const jF = this.material;
        if (jF === FF) return;
        const pF = jF && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(FF), pF && jF?.dispose()
      }
      _setInternalMaterial(FF) {
        this._setMaterial(FF), this.material && (this.material.fillMode = zF.d.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(FF) {}
      _bind(FF, jF) {
        if (!this._geometry) return this;
        const pF = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(jF, pF) : this._geometry._bind(jF, pF, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: FF,
            g: jF,
            b: pF
          } = this.color;
          this._color4.set(FF, jF, pF, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(FF, jF, pF) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const HF = this.TE().Gl();
        return this._unIndexed ? HF.drawArraysType(zF.d.LineListDrawMode, FF.verticesStart, FF.verticesCount, pF) : HF.drawElementsType(zF.d.LineListDrawMode, FF.indexStart, FF.indexCount, pF), this
      }
      dispose(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || jF) && this.material?.dispose(!1, !1, !0), super.dispose(FF)
      }
      clone(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        if (jF && void 0 === jF._addToSceneRootNodes) {
          const pF = jF;
          return pF.source = this, new gF(FF, this.TE(), pF.parent, pF.source, pF.doNotCloneChildren)
        }
        return new gF(FF, this.TE(), jF, this, pF)
      }
      createInstance(FF) {
        const jF = new iF(FF, this);
        if (this.vU) {
          jF.vU = {};
          for (const FF in this.vU) jF.vU[FF] = this.vU[FF]
        }
        return jF
      }
      serialize(FF) {
        super.serialize(FF), FF.color = this.color.RvF(), FF.alpha = this.alpha
      }
      static Parse(FF, jF) {
        const pF = new gF(FF.name, jF);
        return pF.color = vF.e.FromArray(FF.color), pF.alpha = FF.alpha, pF
      }
    }
    gF.ForceGLSL = !1;
    class iF extends KF.b {
      constructor(FF, jF) {
        super(FF, jF), this.intersectionThreshold = jF.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let lF = !1;

    function sF() {
      lF || (lF = !0, tF.b._LinesMeshParser = (FF, jF) => gF.Parse(FF, jF))
    }(HF = gF.prototype).enableEdgesRendering ?? (HF.enableEdgesRendering = (0, qF.k)("LinesMesh", "enableEdgesRendering")), (oF = iF.prototype).enableEdgesRendering ?? (oF.enableEdgesRendering = (0, qF.k)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  41087: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(41093);
    const oF = (FF, jF, pF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : pF && "object" === typeof FF ? {
      ...FF
    } : null : FF.clone(jF) : null;
    class vF {
      static DeepCopy(FF, jF, pF, vF) {
        let WF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const tF = function(FF) {
          const jF = [];
          do {
            const pF = Object.getOwnPropertyNames(FF);
            for (const FF of pF) - 1 === jF.indexOf(FF) && jF.push(FF)
          } while (FF = Object.getPrototypeOf(FF));
          return jF
        }(FF);
        for (const zF of tF) {
          if ("_" === zF[0] && (!vF || -1 === vF.indexOf(zF))) continue;
          if (zF.endsWith("Observable")) continue;
          if (pF && -1 !== pF.indexOf(zF)) continue;
          const tF = FF[zF],
            CF = typeof tF;
          if ("function" !== CF) try {
            if ("object" === CF)
              if (tF instanceof Uint8Array) jF[zF] = Uint8Array.from(tF);
              else if (tF instanceof Array) {
              if (jF[zF] = [], tF.length > 0)
                if ("object" == typeof tF[0])
                  for (let FF = 0; FF < tF.length; FF++) {
                    const pF = oF(tF[FF], jF, WF); - 1 === jF[zF].indexOf(pF) && jF[zF].push(pF)
                  } else jF[zF] = tF.slice(0)
            } else jF[zF] = oF(tF, jF, WF);
            else jF[zF] = tF
          } catch (KF) {
            HF.e.Warn(KF.message)
          }
        }
      }
    }
  },
  40227: (FF, jF, pF) => {
    function HF() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
        const jF = 16 * Math.random() | 0;
        return ("x" === FF ? jF : 3 & jF | 8).toString(16)
      }))
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  41093: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      static _CheckLimit(FF, jF) {
        let pF = HF._LogLimitOutputs[FF];
        return pF ? pF.current++ : (pF = {
          limit: jF,
          current: 1
        }, HF._LogLimitOutputs[FF] = pF), pF.current <= pF.limit
      }
      static _GenerateLimitMessage(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const pF = HF._LogLimitOutputs[FF];
        if (!pF || !HF.MessageLimitReached) return;
        const oF = this._Levels[jF];
        pF.current === pF.limit && HF[oF.name](HF.MessageLimitReached.replace(/%LIMIT%/g, "" + pF.limit).replace(/%TYPE%/g, oF.name ?? ""))
      }
      static _AddLogEntry(FF) {
        HF._LogCache = FF + HF._LogCache, HF.OnNewCacheEntry && HF.OnNewCacheEntry(FF)
      }
      static _FormatMessage(FF) {
        const jF = FF => FF < 10 ? "0" + FF : "" + FF,
          pF = new Date;
        return "[" + jF(pF.getHours()) + ":" + jF(pF.getMinutes()) + ":" + jF(pF.getSeconds()) + "]: " + FF
      }
      static _LogDisabled(FF, jF) {}
      static _LogEnabled() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const oF = Array.isArray(jF) ? jF[0] : jF;
        if (void 0 !== pF && !HF._CheckLimit(oF, pF)) return;
        const vF = HF._FormatMessage(oF),
          WF = this._Levels[FF],
          tF = Array.isArray(jF) ? jF.slice(1) : [];
        WF.logFunc && WF.logFunc("BJS - " + vF, ...tF);
        const KF = `<div style='color:${WF.color}'>${vF}</div><br>`;
        HF._AddLogEntry(KF), HF._GenerateLimitMessage(oF, FF)
      }
      static get LogCache() {
        return HF._LogCache
      }
      static ClearLogCache() {
        HF._LogCache = "", HF._LogLimitOutputs = {}, HF.errorsCount = 0
      }
      static set LogLevels(FF) {
        HF.Log = HF._LogDisabled, HF.Warn = HF._LogDisabled, HF.Error = HF._LogDisabled;
        const jF = [HF.MessageLogLevel, HF.WarningLogLevel, HF.ErrorLogLevel];
        for (const pF of jF)
          if ((FF & pF) === pF) {
            const FF = this._Levels[pF];
            HF[FF.name] = HF._LogEnabled.bind(HF, pF)
          }
      }
    }
    HF.NoneLogLevel = 0, HF.MessageLogLevel = 1, HF.WarningLogLevel = 2, HF.ErrorLogLevel = 4, HF.AllLogLevel = 7, HF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", HF._LogCache = "", HF._LogLimitOutputs = {}, HF._Levels = [{}, {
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
    }], HF.errorsCount = 0, HF.Log = HF._LogEnabled.bind(HF, HF.MessageLogLevel), HF.Warn = HF._LogEnabled.bind(HF, HF.WarningLogLevel), HF.Error = HF._LogEnabled.bind(HF, HF.ErrorLogLevel)
  },
  42903: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF.e
    });
    var HF = pF(42907);
    (0, HF.d)()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);